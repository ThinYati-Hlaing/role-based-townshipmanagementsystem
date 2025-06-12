import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessages, resetMessages } from "../../redux/slices/chatSlice";
import { RootState } from "../../redux/store";
import { Message } from "../../types/chat";
import {
  // MessageList as RawMessageList,
  // Input as RawInput,
  // Button as RawButton,
  MessageBox,
} from "react-chat-elements";
import "react-chat-elements/dist/main.css";
import {
  useLazyGetNewMessageListQuery,
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
  useCreateMessageMutation,
  useUpdateMessageMutation,
  useDeleteMessageMutation,
  useSendAttachmentMutation,
} from "@/services/endpoints/chat.api";
// import { useLazyGetEmployeeListQuery } from "@/services/endpoints/employeeList.api.ts";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { db } from "../../Firebase/firebase.ts";
import { onValue, ref, Unsubscribe } from "firebase/database";
import localIcon from "../../assets/index";
import { ChatMessage } from "../../types/chat";

// const MessageList = RawMessageList as any;
// const Input = RawInput as any;
// const Button = RawButton as any;

type ChatProps = {
  id: number;
  data: {
    id: number;
    unique_key: string;
  };
};

type DiscussionDetailResponse = {
  last_message_id?: string | number;
};

export default function Chat({ id, data }: ChatProps) {
  const listenerRef = useRef<Unsubscribe | null>(null);
  const isInitialRef = useRef(true);
  const updateListenerRef = useRef<Unsubscribe | null>(null);
  const isUpdateInitialRef = useRef(true);
  const deleteListenerRef = useRef<Unsubscribe | null>(null);
  const isDeleteInitialRef = useRef(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // const hasFetchedRef = useRef(false);
  const [input, setInput] = useState("");
  // const [sendUpdate, setSendUpdate] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<ChatMessage | null>(
    null,
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editMessage, setEditMessage] = useState<ChatMessage | null>(null);
  const [editInput, setEditInput] = useState(""); // Holds the new edited text
  // const [employeeList, setEmployeeList] = useState([]);

  const dispatch = useDispatch();
  const messages = useSelector((state: RootState) => state.chat.messages);
  const { data: userProfile } = useGetProfileQuery({});
  const [createMessage] = useCreateMessageMutation();
  const [updateMessage] = useUpdateMessageMutation();
  const [deleteMessage] = useDeleteMessageMutation();
  const [getNewMessage] = useLazyGetNewMessageListQuery();
  const [getOldMessages] = useLazyGetOldMessageListQuery();
  const [getDiscussionDetailFun] = useLazyGetDiscussionDetailQuery();
  const [onSendAttachment] = useSendAttachmentMutation();
  // const [getEmployeeListFun, { data: employeeListData }] =
  //   useLazyGetEmployeeListQuery();
  const discussion = data;

  useEffect(() => {
    if (id) {
      dispatch(resetMessages());
      getInitializeData();
      console.log("This is useeffect funcion");
      getNewMessageFun();
    }
  }, [id]);

  useEffect(() => {
    // if (!discussion?.id || hasFetchedRef.current) return;

    const dbref = ref(db, `chats/${discussion?.unique_key}/latest_message_id`);

    listenerRef.current = onValue(dbref, async () => {
      if (isInitialRef.current === true) {
        isInitialRef.current = false;
        return;
      }

      getNewMessageFun();
    });

    return () => {
      if (listenerRef.current) {
        listenerRef.current(); // unsub from Firebase
        listenerRef.current = null;
      }
      isInitialRef.current = true;
    };
  }, []);

  useEffect(() => {
    const updateRef = ref(db, `chats/${discussion.unique_key}/message_edited`);
    updateListenerRef.current = onValue(updateRef, () => {
      console.log(
        "update message firebase trigger",
        isUpdateInitialRef.current,
      );
      if (isUpdateInitialRef.current === true) {
        isUpdateInitialRef.current = false;
        return;
      }

      console.log("this is message selected ......", selectedMessage, messages);

      if (selectedMessage?.record?.id === userProfile?.id) {
        console.log("This is current message");
        getOldMessageFun(selectedMessage?.id);
      } else {
        console.log("This is the other message", messages?.[0]?.id);
        getOldMessageFun(messages?.[0]?.id);
      }
    });

    return () => {
      if (updateListenerRef.current) {
        updateListenerRef.current(); // detach Firebase listener
        updateListenerRef.current = null;
      }
      isUpdateInitialRef.current = true;
    };
  }, []);

  useEffect(() => {
    const deleteRef = ref(db, `chats/${discussion.unique_key}/message_deleted`);
    deleteListenerRef.current = onValue(deleteRef, () => {
      console.log(
        "delete message firebase trigger",
        isDeleteInitialRef.current,
      );
      if (isDeleteInitialRef.current === true) {
        isDeleteInitialRef.current = false;
        return;
      }

      if (selectedMessage?.record?._id === userProfile?.id) {
        getOldMessageFun(selectedMessage?.id);
      } else {
        getOldMessageFun(messages?.[0]?.id);
      }
    });

    return () => {
      if (deleteListenerRef.current) {
        deleteListenerRef.current(); // detach Firebase listener
        deleteListenerRef.current = null;
      }
      isDeleteInitialRef.current = true;
    };
  }, []);

  const getInitializeData = async () => {
    try {
      const response = (await getDiscussionDetailFun({
        id,
      }).unwrap()) as DiscussionDetailResponse;
      const pointerId = response?.last_message_id;
      if (pointerId) {
        await getOldMessageFun(pointerId);
      } else {
        console.warn("No pointerId found in discussion detail response.");
      }
    } catch (err) {
      console.error("Failed to get discussion detail", err);
    }
  };

  const getNewMessageFun = async () => {
    console.log("calll get new message", messages);
    try {
      const response = (await getNewMessage({
        id: discussion.id,
      }).unwrap()) as Message[];
      console.log("response get new message", response);

      dispatch(
        addMessages({ newMessages: response, currentUserId: userProfile?.id }),
      );
    } catch (error) {
      console.error("Error fetching new messages", error);
    }
  };

  const getOldMessageFun = async (pointerId: string | number | undefined) => {
    const params = {
      pointer_id: pointerId,
      before_pointer: 10,
      after_pointer: 10,
      include_pointer: true,
    };
    const response = (await getOldMessages({ data: params, id }).unwrap()) as {
      data: Message[];
    };
    const rawMessages: Message[] = response.data;

    dispatch(
      addMessages({ newMessages: rawMessages, currentUserId: userProfile?.id }),
    );
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    setInput("");

    try {
      await createMessage({
        id: discussion.id,
        data: {
          message: input,
          attachment_ids: [],
        },
      }).unwrap();
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  const handleDeleteMessage = async (messageId: number | string) => {
    console.log("this is delete function", messageId);

    try {
      await deleteMessage({
        id: discussion.id,
        messageId,
      }).unwrap();
    } catch (err) {
      console.error("Failed to delete message", err);
    }
  };

  const handleEditMessage = (msg: ChatMessage) => {
    setEditMessage(msg);
    setEditInput(msg.text);
  };
  const handleSaveEditedMessage = async () => {
    if (!editMessage) return;

    try {
      await updateMessage({
        id: discussion.id,
        messageId: editMessage.id,
        data: { message: editInput },
      }).unwrap();

      setEditMessage(null);
      setEditInput("");
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const handleMediaUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    // formData.append("message", ""); // If message text is required, you can set it here
    formData.append("file", file); // Name this to match your API spec

    try {
      await onSendAttachment({
        id: discussion.id,
        data: formData,
      }).unwrap();

      event.target.value = ""; // Reset file input
    } catch (error) {
      console.error("Failed to upload media", error);
    }
  };

  console.log(messages, "messagess");

  return (
    <div>
      <div className="custom-scrollbar max-h-[calc(100vh-120px)] overflow-hidden overflow-y-auto">
        {messages.map((msg: any) => (
          <div
            key={msg.id}
            onMouseEnter={() => {
              setHoveredId(msg.id);
              setSelectedMessage(msg);
            }}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              position: "relative",
              marginBottom: "2px",
              width: "auto",
            }}
          >
            {msg?.is_deleted !== true &&
              !editMessage &&
              msg?.position === "right" && (
                <div
                  className={`icon-panel ${hoveredId === msg.id ? "show" : ""}`}
                  style={{
                    position: "absolute",
                    top: 0,
                    right: msg.position === "right" ? 60 : 8,
                    display: "flex",
                    gap: 8,
                    background: "white",
                    padding: "4px",
                    borderRadius: "6px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    zIndex: 1,
                  }}
                >
                  {msg.type === "text" && (
                    <img
                      src={localIcon?.customerAddressEdit}
                      className="h-5 w-5 cursor-pointer"
                      onClick={() => handleEditMessage(msg)}
                    />
                  )}
                  <img
                    src={localIcon?.customerAddressDelete}
                    className="h-5 w-5 cursor-pointer"
                    onClick={() => {
                      setSelectedMessage(msg);
                      setShowDeleteConfirm(true);
                    }}
                  />
                </div>
              )}

            {editMessage?.id === msg?.id ? (
              <div className="flex flex-col items-end justify-end">
                <input
                  type="text"
                  value={editInput}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEditInput(e.target.value)
                  }
                  className="mr-4 rounded-md border border-[color:var(--color-green-500)] p-2 focus:outline-none"
                />
                <div className="mt-2 mr-4 flex flex-row items-end justify-end gap-4">
                  <button
                    className="cursor-pointer rounded-md border border-[color:var(--color-neutral-500)] px-2 py-1 text-sm text-[color:var(--color-neutral-500)]"
                    onClick={() => setEditMessage(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className={`cursor-pointer rounded-md border border-[color:var(--color-green-500)] px-2 py-1 text-sm text-white ${!editInput.trim() || editInput === editMessage?.text ? "cursor-not-allowed bg-[color:var(--color-green-500)] opacity-50" : "bg-[color:var(--color-green-500)]"}`}
                    onClick={handleSaveEditedMessage}
                    disabled={
                      !editInput.trim() || editInput === editMessage?.text
                    }
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <MessageBox
                id={msg.id}
                position={msg.record._id === userProfile?.id ? "right" : "left"}
                type={msg.type}
                data={msg.type !== "text" && msg.data ? msg.data : undefined}
                text={msg.is_deleted ? "deleted message" : msg.text}
                date={msg.is_deleted ?  new Date(0) : new Date(msg.date)}
                className={`${msg.is_deleted ? "deleted-message" : ""} ${msg.position === "left" ? "incoming-message" : "outgoing-message"}`}
                title=""
                focus={false}
                titleColor=""
                forwarded={false}
                reply={false}
                removeButton={false}
                status={`${msg?.is_deleted ? "sent" : "received"}`}
                replyButton={false}
                notch={true}
                retracted={false}
                onDownload={() => {
                  if (msg.data.uri) {
                    window.open(msg.data.uri, "_blank");
                  }
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex w-full flex-row items-center gap-4">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleMediaUpload}
          accept="image/*,video/*,audio/*,.pdf"
          className="hidden"
        />
        <img
          src={localIcon?.plus}
          alt="sendmedia"
          className="ml-4 cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        />
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
          onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) =>
            e.key === "Enter" && handleSend()
          }
          className="w-full rounded-md border border-[color:var(--color-neutral-500)] p-2 focus:outline-none"
        />

        <img
          src={localIcon?.sent}
          alt="sent"
          onClick={handleSend}
          className="mr-4 h-10 w-10 cursor-pointer"
        />
      </div>

      {showDeleteConfirm && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
          <div className="relative rounded-lg bg-white p-4 shadow-lg">
            <p>Are you sure you want to delete this message?</p>
            <div className="mt-4 flex flex-row items-end justify-end gap-4">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setSelectedMessage(null);
                }}
                className="cursor-pointer rounded-md border border-[color:var(--color-neutral-600)] p-2 text-[color:var(--color-neutral-500)]"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await handleDeleteMessage(selectedMessage.id);
                  setShowDeleteConfirm(false);
                  setSelectedMessage(null);
                }}
                className="cursor-pointer rounded-md border border-[color:var(--color-red-600)] p-2 text-[color:var(--color-red-500)]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
