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
  console.log(title, "titleeeee");
  return (
    <>
      <div>{status}</div>
      <div className="rounded-lg p-2 shadow-md">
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
              <p className="subtitle-1 leading-[30px]">{task.title}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No tasks available.</p>
        )}
      </div>
    </>
  );
};
export default LinkUnlinkTasks;
