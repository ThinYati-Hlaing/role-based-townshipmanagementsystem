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
  // const isAudio = mimetype.startsWith("application/octet-stream");
  const isPdf = mimetype === "application/pdf";

  console.log(msg.user._id, "currentUserId", currentUserId);

  return {
    id: msg._id,
    position: msg.user._id === currentUserId ? "right" : "left",
    type: isImage ? "photo" : isVideo ? "video" : isPdf ? "file" : "text",
    data:
      (isImage || isVideo || isPdf) && attachment?.image_url
        ? {
            uri: attachment.image_url,
            status: {
              click: false,
              loading: 0,
            },
          }
        : undefined,
    text: msg.text || "",
    date: new Date(msg.createdAt),
    // title: msg.user.name,
    // avatar: msg.user.image,
    // image: isImage && attachment ? attachment.image_url : undefined,
    // video: isVideo && attachment ? attachment.image_url : undefined,
    // pdf: isPdf && attachment ? attachment.image_url : undefined,
    is_edited: msg.is_edited,
    is_deleted: msg.is_delete_message,
    record: msg?.user,
  };
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessages: (
      state,
      action: PayloadAction<{
        newMessages?: Message[];
        prepend?: boolean;
        currentUserId?: string | number;
      }>,
    ) => {
      const { newMessages, prepend = false, currentUserId } = action.payload;
      const transformed = newMessages?.map((msg) =>
        transformMessage(msg, currentUserId),
      );

      const filtered = transformed?.filter(
        (newMsg) =>
          !state.messages.some(
            (existing) => existing.date.getTime() === newMsg.date.getTime(),
          ),
      );

      if ((filtered ?? []).length > 0) {
        state.messages = prepend
          ? [...(filtered ?? []), ...state.messages]
          : [...state.messages, ...(filtered ?? [])];
      }

      transformed?.forEach((newMsg) => {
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
    updateMessageInList: (
      state,
      action: PayloadAction<{ id: string | number; newText: string }>,
    ) => {
      const { id, newText } = action.payload;
      const msgIndex = state.messages.findIndex((msg) => msg.id === id);
      if (msgIndex !== -1) {
        state.messages[msgIndex].text = newText;
        state.messages[msgIndex].is_edited = true;
      }
    },
  },
});

export const { addMessages, resetMessages, updateMessageInList } =
  chatSlice.actions;
export default chatSlice.reducer;
