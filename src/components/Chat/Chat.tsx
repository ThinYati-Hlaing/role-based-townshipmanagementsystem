import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import {
  useLazyGetDiscussionDetailQuery,
  useLazyGetOldMessageListQuery,
} from "@/services/endpoints/chat.api";
import { useEffect, useState } from "react";
import {
  MessageList as RawMessageList,
  Input as RawInput,
  Button as RawButton,
} from "react-chat-elements";
import "react-chat-elements/dist/main.css";

const MessageList = RawMessageList as any;
const Input = RawInput as any;
const Button = RawButton as any;
type ChatProps = { id: number };

export default function Chat({ id }: ChatProps) {
  console.log(id, "iddd");
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage = {
      position: "right",
      type: "text",
      text: input,
      date: new Date(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };

  const [getOldMessage] = useLazyGetOldMessageListQuery();
  const [getDiscussionDetailFun] = useLazyGetDiscussionDetailQuery();

  const { data: userProfile } = useGetProfileQuery({});

  useEffect(() => {
    getInitializeData();
  }, []);

  const getInitializeData = async () => {
    getDiscussionDetail();
  };

  const getOldMessageFun = async (pointerId) => {
    const params = {
      pointer_id: pointerId,
      before_pointer: 4,
      after_pointer: 4,
      include_pointer: true,
    };
    const response = await getOldMessage({ data: params, id: id });
    setMessages(
      response.data?.data?.map((msg) => ({
        position: msg.user._id === userProfile?.id ? "right" : "left",
        type: "text",
        text: msg.text,
        date: new Date(msg.createdAt),
        title: msg.user.name,
        avatar: msg.user.image,
      })),
    );
    console.log(response, "oldmessage");
  };

  const getDiscussionDetail = async () => {
    const response = await getDiscussionDetailFun({ id: id });
    getOldMessageFun(response?.last_message_id);
    console.log("response", response);
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
      <MessageList
        className="message-list"
        lockable={true}
        toBottomHeight={"100%"}
        dataSource={messages}
      />

      <div style={{ display: "flex", gap: 8, marginTop: "4px" }}>
        <Input
          placeholder="Type a message..."
          value={input}
          onChange={(e: any) => setInput(e.target.value)}
          onKeyPress={(e: React.KeyboardEvent) =>
            e.key === "Enter" && handleSend()
          }
        />
        <Button text="Send" onClick={handleSend} />
      </div>
    </div>
  );
}
