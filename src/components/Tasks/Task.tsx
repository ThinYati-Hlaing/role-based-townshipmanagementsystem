import React from "react";
import { useNavigate } from "react-router-dom";

type CardTitleProps = {
  title: string;
  tasks: {
    id?: number;
    title?: string;
    assignor?: { name: string };
    description?: string;
    status?: string;
    start_date?: string;
    end_date?: string;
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
  console.log(tasks, "task");
  return (
    <>
      <div className="custom-scrollbar relative h-[calc(100vh-100px)] w-full overflow-y-auto rounded bg-[#f5f5f5]">
        <div className="sticky top-0 z-10 w-full bg-[#f5f5f5] pt-2 pb-2">
          <span className="sub-title-3 p-4">{title}</span>
        </div>

        {tasks?.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="mx-2 cursor-pointer space-y-2 rounded-lg bg-[#FBE9B8] p-2 shadow-md"
                onClick={() =>
                  navigate(`/task-detail/${task?.id}`, {
                    state: { townshipId, address, state },
                  })
                }
              >
                <p className="body-2 block max-w-[200px] truncate leading-[30px]">
                  {task.title}
                </p>
                <p className="body-3 line-clamp-3 block max-w-[200px] truncate leading-[30px]">
                  {task.description}
                </p>
                <p className="body-3 text-sm leading-[30px]">
                  Assign by:{" "}
                  <span className="text-sm"> {task?.assignor?.name}</span>
                </p>
                {(task?.status === "done" ||
                  task?.status === "in_progress") && (
                  <p className="text-sm">
                    start date:{" "}
                    <span className="text-sm">{task?.start_date}</span>
                  </p>
                )}
                {task?.status === "done" && (
                  <p className="text-sm">
                    end date: <span className="text-sm">{task?.end_date}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No tasks available.</p>
        )}
      </div>
    </>
  );
};
export default Task;
