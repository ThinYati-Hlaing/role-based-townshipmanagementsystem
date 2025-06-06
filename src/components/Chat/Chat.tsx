import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessages, resetMessages } from "../../redux/slices/chatSlice";
import { RootState } from "../../redux/store";
import { Message } from "../../types/chat";
import {
  MessageList as RawMessageList,
  Input as RawInput,
  Button as RawButton,
} from "react-chat-elements";
import "react-chat-elements/dist/main.css";
import {
  useLazyGetNewMessageListQuery,
  useLazyGetOldMessageListQuery,
  useLazyGetDiscussionDetailQuery,
  useCreateMessageMutation,
} from "@/services/endpoints/chat.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { db } from "../../Firebase/firebase.ts";
import { onValue, ref, Unsubscribe } from "firebase/database";

const MessageList = RawMessageList as any;
const Input = RawInput as any;
const Button = RawButton as any;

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
  const hasFetchedRef = useRef(false);
  const [input, setInput] = useState("");

  const dispatch = useDispatch();
  const messages = useSelector((state: RootState) => state.chat.messages);
  const { data: userProfile } = useGetProfileQuery({});
  const [createMessage] = useCreateMessageMutation();
  const [getNewMessage] = useLazyGetNewMessageListQuery();
  const [getOldMessages] = useLazyGetOldMessageListQuery();
  const [getDiscussionDetailFun] = useLazyGetDiscussionDetailQuery();
  const discussion = data;

  useEffect(() => {
    if (id) {
      dispatch(resetMessages());
      getInitializeData();
    }
  }, [id]);

  useEffect(() => {
    if (!discussion?.id || hasFetchedRef.current) return;

    const dbref = ref(db, `chats/${discussion?.unique_key}/latest_message_id`);

    listenerRef.current = onValue(dbref, async () => {
      if (isInitialRef.current) {
        isInitialRef.current = false;
        return;
      }

      try {
        const response = (await getNewMessage({
          id: discussion.id,
        }).unwrap()) as {
          data: Message[];
        };
        dispatch(addMessages({ newMessages: response.data }));
      } catch (error) {
        console.error("Error fetching new messages", error);
      }
    });

    hasFetchedRef.current = true;

    return () => {
      if (listenerRef.current) {
        listenerRef.current(); // unsub from Firebase
        listenerRef.current = null;
      }
      isInitialRef.current = true;
      hasFetchedRef.current = false;
    };
  }, [discussion?.id, getNewMessage, dispatch]);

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

  const getOldMessageFun = async (pointerId: string | number) => {
    const params = {
      pointer_id: pointerId,
      before_pointer: 4,
      after_pointer: 4,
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

    const tempMessage: Message = {
      _id: Date.now(),
      text: input,
      createdAt: new Date().toISOString(),
      user: {
        _id: userProfile?.id ?? 0,
        name: userProfile?.name ?? "Unknown",
        image: userProfile?.image ?? "",
      },
      attachment_ids: [],
    };

    dispatch(
      addMessages({
        newMessages: [tempMessage],
        currentUserId: userProfile?.id,
      }),
    );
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

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
      <MessageList
        className="message-list"
        lockable={true}
        toBottomHeight="100%"
        dataSource={messages}
      />

      <div style={{ display: "flex", gap: 8, marginTop: "4px" }}>
        <Input
          placeholder="Type a message..."
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
          onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) =>
            e.key === "Enter" && handleSend()
          }
        />
        <Button text="Send" onClick={handleSend} />
      </div>
    </div>
  );
}
