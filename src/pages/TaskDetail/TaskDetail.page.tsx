import { Link, useLocation } from "react-router-dom";
import LocalIcon from "../../assets/index";
import { DefaultLayout, HeaderDetail, MenuDetail } from "../index";
import { useGetTaskDetailQuery } from "../../services/endpoints/task.api";

const TaskDetail = () => {
  const location = useLocation();
  const task = location.state?.task;
  const townshipId = location.state?.townshipId;

  if (!task) {
    return <p className="text-red-500">Task data not found!</p>;
  }

  const {
    data: taskDetail,
    isLoading,
    isError,
  } = useGetTaskDetailQuery({ id: task.id });

  return (
    <DefaultLayout>
      <div className="flex flex-row items-center gap-2 p-4 pb-0">
        <Link to="/team-task">
          {" "}
          <img src={LocalIcon.back} alt="" />
        </Link>
        <span>Task Detail</span>
      </div>
      <HeaderDetail task={taskDetail} />
      <MenuDetail task={taskDetail} townshipId={townshipId} />
      {/* <div className="p-4">
        <h1 className="text-xl font-bold">{task.title}</h1>
        <p className="text-gray-700">{task.description}</p>
        <p className="text-sm text-gray-500">
          Assigned by: {task.assignor.name}
        </p>
      </div> */}
    </DefaultLayout>
  );
};

export default TaskDetail;
