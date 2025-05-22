import { Link, useLocation, useParams } from "react-router-dom";
import LocalIcon from "../../assets/index";
import { Breadcrumb } from "../index";
import { HeaderDetail, MenuDetail } from "../../components/index";
import { useGetTaskDetailQuery } from "../../services/endpoints/task.api";

const TaskDetail = () => {
  const location = useLocation();
  // const task = location.state?.task;
  const townshipId = location?.state?.townshipId;
  console.log(townshipId, "lll");
  const { taskId } = useParams();
  const id = Number(taskId);
  console.log(id, "kkkk");

  const { data: taskDetail } = useGetTaskDetailQuery({ id });

  // if (!task) {
  //   return <p className="text-red-500">Task data not found!</p>;
  // }

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "My Tasks", path: "/team-task" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-row items-center gap-2 p-4 pb-0">
        <Link to="/team-task">
          {" "}
          <img src={LocalIcon.back} alt="" />
        </Link>
        <span>Task Detail</span>
      </div>
      <HeaderDetail task={taskDetail} />
      <MenuDetail townshipId={townshipId} />
    </>
  );
};

export default TaskDetail;
