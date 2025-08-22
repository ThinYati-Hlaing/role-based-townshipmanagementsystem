import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addMessages,
  resetMessages,
  updateMessageInList,
} from "../../redux/slices/chatSlice";
import { RootState } from "../../redux/store";
import { Message } from "../../types/chat";
import { MessageBox } from "react-chat-elements";
import "react-chat-elements/dist/main.css";
import {
  useLazyGetNewMessageListQuery,
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
  useLazyGetMentionListQuery,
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
import CustomMessageBubble from "../CustomMessage/CustomMessageBubble.tsx";
import { useSearchParams } from "react-router-dom";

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
  const [searchParams] = useSearchParams();
  const townshipId = searchParams.get("TownshipId");
  const listenerRef = useRef<Unsubscribe | null>(null);
  const isInitialRef = useRef(true);
  const updateListenerRef = useRef<Unsubscribe | null>(null);
  const isUpdateInitialRef = useRef(true);
  const deleteListenerRef = useRef<Unsubscribe | null>(null);
  const isDeleteInitialRef = useRef(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mentionTriggerIndexRef = useRef<number | null>(null); // position of `@`
  const inputRef = useRef<HTMLInputElement>(null); // For new message input
  const editInputRef = useRef<HTMLInputElement>(null); // For edit input
  const messageContainerRef = useRef<HTMLDivElement>(null);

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
  const [employeeList, setEmployeeList] = useState<EmployeeListType[]>([]);
  const [showMentionList, setShowMentionList] = useState(false);
  const [mentionSearch, setMentionSearch] = useState("");
  const [mentionIndex, _] = useState(0); // for keyboard nav
  const [isFetchingOld, setIsFetchingOld] = useState(false);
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
  const [getMentionList] = useLazyGetMentionListQuery();

  const discussion = data;

  useEffect(() => {
    const param: any = {};
    if (townshipId) {
      param.township_id = townshipId;
    }
    const fetchEmployees = async () => {
      try {
        const response = await getMentionList({ data: param }).unwrap();
        setEmployeeList(response as EmployeeListType[]);
      } catch (err) {}
    };

    fetchEmployees();
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(resetMessages());
      getInitializeData();
      getNewMessageFun();
    }
  }, [id]);

  useEffect(() => {
    // if (!discussion?.id || hasFetchedRef.current) return;
    if (!discussion?.unique_key) return;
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
  }, [discussion?.unique_key]);

  useEffect(() => {
    const updateRef = ref(db, `chats/${discussion.unique_key}/message_edited`);
    updateListenerRef.current = onValue(updateRef, () => {
      if (isUpdateInitialRef.current === true) {
        isUpdateInitialRef.current = false;
        return;
      }
      if (selectedMessage?.record?.id === userProfile?.id) {
        // console.log("Own message edited — skipping re-fetch.");
        return;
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
      if (isDeleteInitialRef.current === true) {
        isDeleteInitialRef.current = false;
        return;
      }

      if (selectedMessage?.record?._id === userProfile?.id) {
        getOldMessageFun(selectedMessage?.id, false);
      } else {
        getOldMessageFun(messages?.[0]?.id, false);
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
        await getOldMessageFun(pointerId, false);
        setTimeout(() => {
          if (messageContainerRef.current) {
            messageContainerRef.current.scrollTop =
              messageContainerRef.current.scrollHeight;
          }
        }, 50);
      } else {
      }
    } catch (err) {
      console.error("Failed to get discussion detail", err);
    }
  };

  const getNewMessageFun = async () => {
    // console.log("calll get new message", messages);
    try {
      const response = (await getNewMessage({
        id: discussion.id,
      }).unwrap()) as Message[];
      // console.log("response get new message", response);

      dispatch(
        addMessages({ newMessages: response, currentUserId: userProfile?.id }),
      );
    } catch (error) {
      console.error("Error fetching new messages", error);
    }
  };

  const getOldMessageFun = async (
    pointerId: string | number | undefined,
    usePointer = true,
  ) => {
    const params: any = {
      pointer_id: pointerId,
      include_pointer: true,
    };
    if (usePointer) {
      params.before_pointer = 4;
      params.after_pointer = 4;
    }
    const response = (await getOldMessages({ data: params, id }).unwrap()) as {
      data: Message[];
    };
    const rawMessages: Message[] = response.data;

    if (usePointer) {
      const previousScrollHeight = messageContainerRef.current?.scrollHeight;

      setTimeout(() => {
        const newScrollHeight = messageContainerRef.current?.scrollHeight;
        if (
          previousScrollHeight &&
          newScrollHeight &&
          messageContainerRef.current
        ) {
          messageContainerRef.current.scrollTop =
            newScrollHeight - previousScrollHeight;
        }
      }, 50);
    }

    dispatch(
      addMessages({ newMessages: rawMessages, currentUserId: userProfile?.id }),
    );
  };

  const handleScroll = () => {
    const container = messageContainerRef.current;
    if (!container || isFetchingOld) return;

    if (container.scrollTop < 50) {
      // near the top, load older messages
      setIsFetchingOld(true);
      const firstMessage = messages?.[0]; // assuming messages are ordered newest-last
      getOldMessageFun(firstMessage?.id, true).finally(() => {
        setIsFetchingOld(false);
      });
    }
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
    // console.log("this is delete function", messageId);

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

      // await getOldMessageFun(editMessage.id);
      dispatch(updateMessageInList({ id: editMessage.id, newText: editInput }));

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

  const handleMentionSelect = (employee: EmployeeListType) => {
    if (mentionTriggerIndexRef.current == null) return;

    const name = employee.name;
    const textToInsert = `@${name} `;

    const cursorIndex = mentionTriggerIndexRef.current;
    const searchLength = mentionSearch.length;

    if (editMessage) {
      const before = editInput.slice(0, cursorIndex);
      const after = editInput.slice(cursorIndex + searchLength + 1);
      const newEditInput = `${before}${textToInsert}${after}`;
      setEditInput(newEditInput);

      // Move cursor position
      setTimeout(() => {
        editInputRef.current?.focus();
        const pos = before.length + textToInsert.length;
        editInputRef.current?.setSelectionRange(pos, pos);
      }, 0);
    } else {
      const before = input.slice(0, cursorIndex);
      const after = input.slice(cursorIndex + searchLength + 1);
      const newInput = `${before}${textToInsert}${after}`;
      setInput(newInput);

      // Move cursor position
      setTimeout(() => {
        inputRef.current?.focus();
        const pos = before.length + textToInsert.length;
        inputRef.current?.setSelectionRange(pos, pos);
      }, 0);
    }

    // Reset mention state
    setShowMentionList(false);
    setMentionSearch("");
    mentionTriggerIndexRef.current = null;
  };

  return (
    <div>
      <div
        ref={messageContainerRef}
        onScroll={handleScroll}
        className="custom-scrollbar max-h-[calc(100vh-160px)] overflow-hidden overflow-y-auto pt-[100px]"
      >
        {messages.map((msg: any) => {
          // console.log(msg.data, "message type");
          const isHovered = hoveredId === msg.id;
          const isEditable =
            msg?.is_deleted !== true &&
            !editMessage &&
            msg?.position === "right";
          return (
            <div
              key={msg.id}
              className={`relative mb-[2px] flex ${
                msg.record._id === userProfile?.id
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                onMouseEnter={() => {
                  setHoveredId(msg.id);
                  setSelectedMessage(msg);
                }}
                onMouseLeave={() => setHoveredId(null)}
                className="max-w-[75%]" // prevent full width
              >
                {isEditable && isHovered && (
                  // <div className="relative">
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 60,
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
                  // </div>
                )}

                {editMessage?.id === msg?.id ? (
                  <div className="flex flex-col items-end justify-end">
                    <input
                      type="text"
                      ref={editInputRef}
                      value={editInput}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const val = e.target.value;
                        setEditInput(val);

                        const cursor = e.target.selectionStart ?? val.length;
                        const slice = val.slice(0, cursor);
                        const match = slice.match(/@(\w*)$/); // detects text after last "@"

                        if (match) {
                          setShowMentionList(true);
                          setMentionSearch(match[1] ?? "");
                          mentionTriggerIndexRef.current =
                            cursor - match[0].length;
                        } else {
                          setShowMentionList(false);
                          setMentionSearch("");
                          mentionTriggerIndexRef.current = null;
                        }
                      }}
                      className="mr-4 rounded-md border border-[color:var(--color-green-500)] p-2 focus:outline-none"
                    />
                    <div className="mt-2 mr-4 flex flex-row items-end justify-end gap-4">
                      <button
                        key={msg.id}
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
                ) : msg.type === "text" ? (
                  <CustomMessageBubble
                    key={msg.id}
                    text={msg.text}
                    isOwn={msg.record._id === userProfile?.id}
                    isDeleted={msg.is_deleted}
                    employeeList={employeeList}
                    date={msg.date}
                  />
                ) : msg.type === "video" && msg.data?.uri ? (
                  <div
                    className={`mb-2 rounded-md p-2 shadow-md ${
                      msg.record._id === userProfile?.id
                        ? "mr-4 justify-end bg-[#e6f6ee]"
                        : "ml-4 justify-start bg-[#fef8e8]"
                    }`}
                  >
                    {msg.is_deleted ? (
                      <span className="p-3 text-sm text-gray-100 italic">
                        deleted-message
                      </span>
                    ) : (
                      <>
                        <video
                          controls
                          className="max-w-[300px] rounded-md"
                          src={msg.data.uri}
                        >
                          Your browser does not support the video tag.
                        </video>
                        <div className="mt-1 text-right text-xs text-gray-500">
                          {new Date(msg.date).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </>
                    )}
                  </div>
                ) : msg.type === "photo" && msg.data?.uri ? (
                  <div
                    className={`mb-2 rounded-md p-1 shadow-md ${
                      msg.record._id === userProfile?.id
                        ? "mr-4 justify-end bg-[#e6f6ee]"
                        : "ml-4 justify-start bg-[#fef8e8]"
                    }`}
                  >
                    {msg.is_deleted ? (
                      <span className="p-3 text-sm text-gray-100 italic">
                        deleted - message
                      </span>
                    ) : (
                      <>
                        <img
                          src={msg.data.uri}
                          alt="Image message"
                          className="h-[200px] w-[200px] rounded-md object-cover"
                        />
                        <div className="mt-1 text-right text-xs text-gray-500">
                          {new Date(msg.date).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </>
                    )}
                  </div>
                ) : msg.type === "file" && msg.data?.uri ? (
                  <div
                    className={`mb-2 rounded-md p-2 shadow ${
                      msg.record._id === userProfile?.id
                        ? "mr-4 justify-end bg-[#e6f6ee]"
                        : "ml-4 justify-start bg-[#fef8e8]"
                    }`}
                  >
                    {msg.is_deleted ? (
                      <span className="p-3 text-sm text-gray-100 italic">
                        deleted-message
                      </span>
                    ) : (
                      <>
                        <div className="flex flex-row items-center gap-2">
                          <img src={localIcon.PDF} alt="pdffile" />
                          <a
                            href={msg.data.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-500 hover:underline"
                          >
                            <p className="text-sm font-medium break-words text-blue-800">
                              {msg.data?.uri.split("/").pop() || "File"}
                            </p>
                          </a>
                        </div>
                        <div className="mt-1 text-right text-xs text-gray-500">
                          {new Date(msg.date).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <MessageBox
                    id={msg.id}
                    position={
                      msg.record._id === userProfile?.id ? "right" : "left"
                    }
                    type={msg.is_deleted ? "text" : msg.type}
                    data={
                      msg.type !== "text" && msg.data ? msg.data : undefined
                    }
                    // text={msg.is_deleted ? "deleted message" : msg.text}
                    text={msg.text}
                    date={new Date(msg.date)}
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
                      if (msg.data.uri && !msg.is_deleted) {
                        window.open(msg.data.uri, "_blank");
                      }
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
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
          ref={inputRef}
          value={input}
          onChange={(e) => {
            const val = e.target.value;
            setInput(val);

            const cursor = e.target.selectionStart ?? val.length;
            const slice = val.slice(0, cursor);
            const match = slice.match(/@(\w*)$/); // detects text after last "@"

            if (match) {
              setShowMentionList(true);
              setMentionSearch(match[1] ?? "");
              mentionTriggerIndexRef.current = cursor - match[0].length;
            } else {
              setShowMentionList(false);
              setMentionSearch("");
              mentionTriggerIndexRef.current = null;
            }
          }}
          onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) =>
            e.key === "Enter" && handleSend()
          }
          className="w-full rounded-md border border-[color:var(--color-neutral-500)] p-2 focus:outline-none"
        />

        <img
          src={localIcon?.Sent}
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
      {/* {showMentionList && mentionSearch && (
        <div className="custom-scrollbar absolute bottom-[60px] left-[60px] z-50 max-h-[200px] w-[250px] overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg">
          {employeeList
            .filter((e) =>
              e.name.toLowerCase().includes(mentionSearch.toLowerCase()),
            )
            .map((employee, i) => (
              <div
                key={`${employee.id}-${i}`}
                className={`cursor-pointer p-2 hover:bg-gray-100 ${i === mentionIndex ? "bg-gray-200" : ""}`}
                onClick={() => handleMentionSelect(employee)}
              >
                {employee.name}
              </div>
            ))}
        </div>
      )} */}
      {showMentionList && (
        <div className="custom-scrollbar absolute bottom-[60px] left-[60px] z-50 max-h-[200px] w-[250px] overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg">
          {employeeList
            .filter(
              (e) =>
                mentionSearch
                  ? e.name.toLowerCase().includes(mentionSearch.toLowerCase())
                  : true, // show all if empty
            )
            .map((employee, i) => (
              <div
                key={`${employee.id}-${i}`}
                className={`cursor-pointer p-2 hover:bg-gray-100 ${i === mentionIndex ? "bg-gray-200" : ""}`}
                onClick={() => handleMentionSelect(employee)}
              >
                {employee.name}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
