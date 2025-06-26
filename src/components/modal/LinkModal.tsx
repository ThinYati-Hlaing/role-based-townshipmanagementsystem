import React, { useEffect } from "react";
import LinkUnlinkTasks from "../TaskDetail/LinkUnlinkTasks";
import LocalIcon from "../../assets/index";
import {
  useGetTaskListsQuery,
  useLinkRelatedTasksMutation,
} from "../../services/endpoints/task.api";
import { useParams } from "react-router-dom";
import useTranslation from "@/hooks/useTranslation";

type LinkModalProps = {
  onClick?: () => void;
  selectedTasks: number[];
  setSelectedTasks?: React.Dispatch<React.SetStateAction<number[]>>;
  onSave: () => void;
  townshipId: number;
};
const LinkModal: React.FC<LinkModalProps> = ({
  onClick,
  selectedTasks,
  setSelectedTasks,
  onSave,
  townshipId,
}) => {
  const { taskId } = useParams();
  const id = Number(taskId);
  const { t } = useTranslation();
  const taskParams = {
    per_page: 99999,
    origin_task_id: id,
  };

  const { data: taskList } = useGetTaskListsQuery({
    id: townshipId,
    params: taskParams,
  });
  const tasks = taskList?.data;

  const toggleTask = (taskId: number): void => {
    if (setSelectedTasks) {
      setSelectedTasks((prev) =>
        prev.includes(taskId)
          ? prev.filter((id) => id !== taskId)
          : [...prev, taskId],
      );
    }
  };
  const todoTasks = tasks?.filter((task: any) => task.status === "to_do");
  const inProgressTasks = tasks?.filter(
    (task: any) => task.status === "in_progress",
  );
  const doneTasks = tasks?.filter((task: any) => task.status === "done");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  const [linkRelatedTask] = useLinkRelatedTasksMutation();

  const handleLinkTask = async () => {
    try {
      await linkRelatedTask({
        id,
        data: {
          related_task_ids: selectedTasks,
        },
      }).unwrap();

      onSave();
      onClick?.();
    } catch (error) {
      console.error("Failed to link related tasks", error);
    }
  };

  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="max-h-screen w-[80%] rounded-lg bg-white p-4 shadow-lg">
          <div className="mb-2 flex flex-row items-center justify-between">
            <input
              type="search"
              name="task"
              id="task"
              placeholder="Search"
              className="w-full rounded-lg border border-[color:var(--color-yellow-300)] px-2 py-1 shadow focus:outline-none"
            />
            <img
              src={LocalIcon.BlackClose}
              alt=""
              className="h-8 w-8 cursor-pointer"
              onClick={onClick}
            />
          </div>
          <div className="mb-4 flex flex-wrap gap-2 rounded-lg border border-dashed border-[color:var(--color-neutral-300)] p-4">
            {selectedTasks.map((taskId) => {
              const task = tasks?.find((t: any) => t.id === taskId);
              return (
                <div
                  key={taskId}
                  className="flex max-w-100 items-center gap-1 rounded-full bg-[color:var(--color-green-100)] px-3 py-1 text-sm shadow"
                >
                  <span className="max-w-[10rem] truncate overflow-hidden whitespace-nowrap">
                    {task?.title}
                  </span>
                  <div onClick={() => toggleTask(taskId)}>
                    <img
                      src={LocalIcon.deleteCircle}
                      alt=""
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <LinkUnlinkTasks
                title={todoTasks}
                status={t("to do")}
                selectedTasks={selectedTasks}
                toggleTask={toggleTask}
              />
            </div>
            <div>
              <LinkUnlinkTasks
                title={inProgressTasks}
                status={t("in progress")}
                selectedTasks={selectedTasks}
                toggleTask={toggleTask}
              />
            </div>
            <div>
              <LinkUnlinkTasks
                title={doneTasks}
                status={t("done")}
                selectedTasks={selectedTasks}
                toggleTask={toggleTask}
              />
            </div>
          </div>

          <div className="flex flex-row items-center justify-start gap-2">
            <button
              className="mt-4 cursor-pointer rounded-lg border border-[color:var(--color-neutral-300)] px-3 py-1 shadow-lg"
              onClick={onClick}
            >
              {t("Cancel")}
            </button>
            <button
              className="mt-4 cursor-pointer rounded-lg bg-[color:var(--color-green-500)] px-3 py-1 text-white shadow-lg"
              onClick={handleLinkTask}
            >
              {t("Save")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LinkModal;
