import React from "react";
import DOMPurify from "dompurify";

interface CustomMessageBubbleProps {
  text: string;
  isOwn: boolean;
  isDeleted?: boolean;
  employeeList: { name: string }[];
  date: Date;
}

const formatTime = (date: Date) => {
  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const formatTextWithMentions = (
  text: string,
  employeeList: { name: string }[],
) => {
  let formatted = text;
  employeeList.forEach((emp) => {
    const escapedName = emp.name.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
    const regex = new RegExp(`@${escapedName}`, "g");
    formatted = formatted.replace(
      regex,
      `<span style="color:#2b6cb0;">@${emp.name}</span>`,
    );
  });
  return DOMPurify.sanitize(formatted);
};

const CustomMessageBubble: React.FC<CustomMessageBubbleProps> = ({
  text,
  isOwn,
  isDeleted,
  employeeList,
  date,
}) => {
  const alignment = isOwn ? "justify-end mr-4" : "justify-start ml-4";
  const bubbleColor = isOwn ? "bg-[#e6f6ee]" : "bg-[#fef8e8]";

  return (
    <div className={`flex ${alignment} mb-2`}>
      <div className={`rounded-md px-3 py-2 shadow-sm ${bubbleColor}`}>
        {isDeleted ? (
          <span className="text-sm text-gray-400 italic">deleted message</span>
        ) : (
          <>
            <span
              className="break-words text-gray-900"
              dangerouslySetInnerHTML={{
                __html: formatTextWithMentions(text, employeeList),
              }}
            />
            <div className="mt-1 flex justify-end text-xs text-gray-400">
              {formatTime(date)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomMessageBubble;
