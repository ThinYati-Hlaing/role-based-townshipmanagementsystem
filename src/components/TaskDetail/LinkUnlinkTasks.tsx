import useTranslation from "@/hooks/useTranslation";

type LinkUnlinkPros = {
  title: any;
  status: string;
  selectedTasks?: any;
  toggleTask?: any;
};
const LinkUnlinkTasks: React.FC<LinkUnlinkPros> = ({
  title,
  status,
  selectedTasks,
  toggleTask,
}) => {
  const { t } = useTranslation();
  return (
    <div className="custom-scrollbar h-[calc(100vh-200px)] overflow-y-auto rounded-lg bg-[#f5f5f5] shadow-md">
      <div className="sticky top-0 z-10 w-full bg-[#f5f5f5] pt-2 pb-2">
        <span className="sub-title-3 p-4">{status}</span>
      </div>
      <div className="space-y-2 rounded-lg p-2">
        {title?.length > 0 ? (
          title.map((task: any) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer rounded-lg p-2 shadow-md ${
                selectedTasks.includes(task.id)
                  ? "bg-[color:var(--color-green-300)]"
                  : "bg-[color:var(--color-green-100)]"
              }`}
            >
              <p className="subtitle-1 block max-w-[200px] truncate leading-[30px]">
                {task.title}
              </p>
              <p className="line-clamp-3 block max-w-[200px] truncate leading-[30px]">
                {task.description}
              </p>
              <p>
                {t("Assign By")}: {task.assignor.name}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No tasks available.</p>
        )}
      </div>
    </div>
  );
};
export default LinkUnlinkTasks;
