import { useState, FC } from "react";
import LinkModal from "../modal/LinkModal";

const LinksDetail: FC = () => {
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [linkedTasks, setLinkedTasks] = useState<number[]>([]);
  console.log(linkedTasks, "linkedTasks");

  return (
    <>
      <div className="flex flex-row items-center justify-between">
        <span>Linked Task</span>
        <button
          className="cursor-pointer rounded bg-[color:var(--color-green-500)] px-2 py-1 text-white"
          onClick={() => setShowLinkModal(true)}
        >
          + Add
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {linkedTasks.map((taskId) => (
          <div
            key={taskId}
            className="rounded bg-[color:var(--color-yellow-100)] px-3 py-1 text-sm shadow"
          >
            Task #{taskId}
          </div>
        ))}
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
