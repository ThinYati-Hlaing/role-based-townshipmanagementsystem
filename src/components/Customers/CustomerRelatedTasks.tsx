import useTranslation from "@/hooks/useTranslation";
import React from "react";

interface CustomerRelatedTasksProps {
  tasks: [
    {
      id: number;
      title: string;
      assignor: { id: number; name: string };
      description: string;
    },
  ];
  title: string;
}
const CustomerRelatedTasks: React.FC<CustomerRelatedTasksProps> = ({
  tasks,
  title,
}) => {
  const { t } = useTranslation();
  return (
    <div>
      <div className="custom-scrollbar h-[calc(100vh-100px)] w-full overflow-y-auto rounded bg-[#f5f5f5] p-4">
        <span className="sub-title-3 mb-4">{title}</span>
        {tasks?.length > 0 ? (
          <div className="flex flex-col gap-4">
            {tasks?.map((task) => (
              <div
                key={task.id}
                className="cursor-pointer rounded-lg bg-[#FBE9B8] p-4 shadow-md"
              >
                <p className="subtitle-1 leading-[30px]">{task.title}</p>
                <p className="line-clamp-3 leading-[30px]">
                  {task.description}
                </p>
                <p className="subtitle-3 text-sm leading-[30px]">
                  {t("Assign By")}: {task.assignor.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No tasks available.</p>
        )}
      </div>
    </div>
  );
};

export default CustomerRelatedTasks;
