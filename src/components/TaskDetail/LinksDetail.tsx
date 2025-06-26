import { useState } from "react";
import LinkModal from "../modal/LinkModal";
import { useGetTaskDetailQuery } from "../../services/endpoints/task.api";
import LinkedTasks from "./LinkedTasks";
import useTranslation from "@/hooks/useTranslation";

interface LinkDetailProps {
  selectedTask: any;
  townshipId: number;
}

const LinksDetail: React.FC<LinkDetailProps> = ({
  selectedTask,
  townshipId,
}) => {
  const { t } = useTranslation();
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [linkedTasks, setLinkedTasks] = useState<number[]>([]);
  const [selectedTasks, setSelectedTasks] = useState<number[]>([]);
  console.log(selectedTasks, "selectedTasks");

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

      <div className="grid grid-cols-3 gap-2">
        <div>
          <LinkedTasks
            title={todoTasks}
            status={t("to do")}
            selectedTasks={linkedTasks}
            toggleTask={toggleTask}
          />
        </div>
        <div>
          <LinkedTasks
            title={inProgressTasks}
            status={t("in progress")}
            selectedTasks={linkedTasks}
            toggleTask={toggleTask}
          />
        </div>
        <div>
          <LinkedTasks
            title={doneTasks}
            status={t("done")}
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
          townshipId={townshipId}
        />
      )}
    </>
  );
};

export default LinksDetail;
