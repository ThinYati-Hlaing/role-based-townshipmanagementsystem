import { useState, FC } from "react";
import LinkModal from "../modal/LinkModal";
import { useGetTaskDetailQuery } from "../../services/endpoints/task.api";
import LinkUnlinkTasks from "./LinkUnlinkTasks";

interface LinkDetailProps {
  selectedTask: any;
}

const LinksDetail: React.FC<LinkDetailProps> = ({ selectedTask }) => {
  console.log(selectedTask, "selectedTask");
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [linkedTasks, setLinkedTasks] = useState<number[]>([]);
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);
  console.log(linkedTasks, "linkedTasks");

  const { data: taskDetail } = useGetTaskDetailQuery({ id: selectedTask?.id });
  const tasks = taskDetail?.related_tasks?.data;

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

  return (
    <>
      <div className="mb-2 flex flex-row items-center justify-between">
        <span>Linked Task</span>
        <button
          className="cursor-pointer rounded bg-[color:var(--color-green-500)] px-2 py-1 text-white"
          onClick={() => {
            setShowLinkModal(true);
          }}
        >
          + Add
        </button>
      </div>
      {/* <div className="mt-2 flex flex-wrap gap-2">
        {linkedTasks.map((taskId) => (
          <div
            key={taskId}
            className="rounded bg-[color:var(--color-yellow-100)] px-3 py-1 text-sm shadow"
          >
            Task #{taskId}
          </div>
        ))}
      </div> */}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <LinkUnlinkTasks
            title={todoTasks}
            status={"To Do"}
            selectedTasks={linkedTasks}
            toggleTask={toggleTask}
          />
        </div>
        <div>
          <LinkUnlinkTasks
            title={inProgressTasks}
            status={"In Progress"}
            selectedTasks={linkedTasks}
            toggleTask={toggleTask}
          />
        </div>
        <div>
          <LinkUnlinkTasks
            title={doneTasks}
            status={"Done"}
            selectedTasks={linkedTasks}
            toggleTask={toggleTask}
          />
        </div>
      </div>
      {showLinkModal && (
        <LinkModal
          onClick={() => setShowLinkModal(false)}
          selectedTasks={linkedTasks}
          setSelectedTasks={setLinkedTasks}
          onSave={() => setShowLinkModal(false)}
        />
      )}
    </>
  );
};

export default LinksDetail;
