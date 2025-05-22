import { useUnlinkRelatedTasksMutation } from "@/services/endpoints/task.api";
import { useParams } from "react-router-dom";

type LinkUnlinkPros = {
  title: any;
  status: string;
  selectedTasks?: any;
  toggleTask?: any;
};
const LinkedTasks: React.FC<LinkUnlinkPros> = ({
  title,
  status,
  selectedTasks,
  toggleTask,
}) => {
  const { taskId } = useParams();
  const id = Number(taskId);

  const [unlinkTasks] = useUnlinkRelatedTasksMutation();

  const handleUnlink = async (relatedTaskId: number) => {
    try {
      await unlinkTasks({
        taskDetailId: id,
        unlinkId: relatedTaskId,
      }).unwrap();
      console.log("Task unlinked successfully");
    } catch (error) {
      console.error("Failed to unlink task:", error);
    }
  };

  return (
    <div className="custom-scrollbar h-[calc(100vh-200px)] overflow-y-auto rounded-lg bg-[#f5f5f5] p-2 shadow-md">
      <div className="subtitle-1 p-2">{status}</div>
      <div className="rounded-lg p-2">
        {title?.length > 0 ? (
          title.map((task: any) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`mb-4 cursor-pointer rounded-lg p-4 shadow-md ${
                selectedTasks.includes(task.id)
                  ? "bg-[color:var(--color-green-300)]"
                  : "bg-[color:var(--color-green-100)]"
              }`}
            >
              <div className="flex flex-row items-center justify-between">
                <p className="subtitle-1 block max-w-[200px] truncate leading-[30px]">
                  {task.title}
                </p>
                <button
                  className="cursor-pointer rounded-lg bg-[color:var(--color-neutral-100)] px-2 text-xs text-[color:var(--color-blue-300)] underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnlink(task.id);
                  }}
                >
                  Unlink
                </button>
              </div>
              <p className="line-clamp-3 block max-w-[200px] truncate leading-[30px]">
                {task.description}
              </p>
              <p>Assign by: {task.assignor.name}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No tasks available.</p>
        )}
      </div>
    </div>
  );
};
export default LinkedTasks;
