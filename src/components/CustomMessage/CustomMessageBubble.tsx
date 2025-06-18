import React from "react";
import DOMPurify from "dompurify";

interface CustomMessageBubbleProps {
  text: string;
  isOwn: boolean;
  isDeleted?: boolean;
  employeeList: { name: string }[];
  date: Date;
}

const timeAgo = (date: Date) => {
  const now = new Date();
  const diffMs = now?.getTime() - date?.getTime();
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) return `${diffSec} second${diffSec !== 1 ? "s" : ""} ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? "s" : ""} ago`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} hour${diffHour !== 1 ? "s" : ""} ago`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`;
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
  const bubbleColor = isOwn ? "bg-[#e6f6ee]" : "bg-[#e6f6ee]";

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
              {timeAgo(date)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CustomMessageBubble;
