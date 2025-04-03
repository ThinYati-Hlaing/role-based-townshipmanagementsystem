import { useLocation } from "react-router-dom";

const TaskDetail = () => {
  const location = useLocation();
  const task = location.state?.task;

  if (!task) {
    return <p className="text-red-500">Task data not found!</p>;
  }

  return (
    <>
      <div>
        <div className="flex flex-row"></div>
      </div>
      <div className="p-4">
        <h1 className="text-xl font-bold">{task.title}</h1>
        <p className="text-gray-700">{task.description}</p>
        <p className="text-sm text-gray-500">
          Assigned by: {task.assignor.name}
        </p>
      </div>
    </>
  );
};

export default TaskDetail;
