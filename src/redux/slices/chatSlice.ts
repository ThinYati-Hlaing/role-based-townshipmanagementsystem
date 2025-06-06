import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ChatMessage, ChatState, Message } from "../../types/chat";

const initialState: ChatState = {
  messages: [],
  messageIds: [],
};

const transformMessage = (
  msg: Message,
  currentUserId?: string | number,
): ChatMessage => {
  const attachment = msg.attachment_ids?.[0];
  const mimetype = attachment?.mimetype || "";

  const isImage = mimetype.startsWith("image");
  const isVideo = mimetype.startsWith("application/octet-stream");
  const isPdf = mimetype === "application/pdf";

  return {
    position: msg.user._id === currentUserId ? "right" : "left",
    type: "text",
    text: msg.text || "",
    date: new Date(msg.createdAt),
    // title: msg.user.name,
    // avatar: msg.user.image,
    image: isImage ? attachment.image_url : undefined,
    video: isVideo ? attachment.image_url : undefined,
    pdf: isPdf ? attachment.image_url : undefined,
    is_edited: msg.is_edited,
    is_deleted: msg.is_delete_message,
  };
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessages: (
      state,
      action: PayloadAction<{
        newMessages: Message[];
        prepend?: boolean;
        currentUserId?: string | number;
      }>,
    ) => {
      const { newMessages, prepend = false, currentUserId } = action.payload;
      const transformed = newMessages.map((msg) =>
        transformMessage(msg, currentUserId),
      );

      const filtered = transformed.filter(
        (newMsg) =>
          !state.messages.some(
            (existing) => existing.date.getTime() === newMsg.date.getTime(),
          ),
      );

      if (filtered.length > 0) {
        state.messages = prepend
          ? [...filtered, ...state.messages]
          : [...state.messages, ...filtered];
      }

      transformed.forEach((newMsg) => {
        const idx = state.messages.findIndex(
          (existing) => existing.date.getTime() === newMsg.date.getTime(),
        );
        if (idx !== -1) {
          state.messages[idx] = { ...state.messages[idx], ...newMsg };
        } else {
          state.messages.push(newMsg);
        }
      });

      state.messages.sort((a, b) => a.date.getTime() - b.date.getTime());
    },

    resetMessages: (state) => {
      state.messages = [];
      state.messageIds = [];
    },
  },
});

export const { addMessages, resetMessages } = chatSlice.actions;
export default chatSlice.reducer;
