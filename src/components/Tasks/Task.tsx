import React from "react";
import { useNavigate } from "react-router-dom";

type CardTitleProps = {
  title: string;
  tasks: {
    id?: number;
    title?: string;
    assignor?: { name: string };
    description?: string;
  }[];
  townshipId?: number | null;
  address?: string;
  state?: string;
};

const Task: React.FC<CardTitleProps> = ({
  title,
  tasks,
  townshipId,
  address,
  state,
}) => {
  const navigate = useNavigate();
  return (
    <div className="custom-scrollbar h-[calc(100vh-100px)] w-full overflow-y-auto rounded bg-[#f5f5f5] p-4">
      <h6 className="body-1 mb-4 font-bold">{title}</h6>

      {tasks?.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="cursor-pointer rounded-lg bg-[#FBE9B8] p-4 shadow-md"
              onClick={() =>
                navigate(`/task-detail/${task?.id}`, {
                  state: { townshipId, address, state },
                })
              }
            >
              <p className="subtitle-1 block max-w-[200px] truncate leading-[30px]">
                {task.title}
              </p>
              <p className="line-clamp-3 block max-w-[200px] truncate leading-[30px]">
                {task.description}
              </p>
              <p className="subtitle-3 text-sm leading-[30px]">
                Assign by: {task?.assignor?.name}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No tasks available.</p>
      )}
    </div>
  );
};
export default Task;
