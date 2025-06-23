import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import { useGetTaskDetailQuery } from "@/services/endpoints/task.api";
import Chat from "../Chat/Chat";

export default function TaskDiscussion() {
  const navigate = useNavigate();
  const { id } = useParams();
  const taskId = Number(id);

  console.log(id, "id in discussion");
  const { data: taskDetail, isLoading } = useGetTaskDetailQuery({ id: taskId });
  console.log(taskDetail?.discussion?.id, "task in discussion");
  return (
    <div>
      <div className="flex flex-row items-center space-x-4 p-2 pb-0">
        <img
          src={localIcon.back}
          alt="back"
          className="cursor-pointer"
          onClick={() => navigate("/team-task")}
        />
        <span>Team Task</span>
      </div>
      <div className="over-flow-y-auto custom-scrollbar h-screen overflow-hidden rounded-md bg-[color:var(--color-blue-50)] shadow-md">
        <div className="absolute bottom-1 w-full">
          {isLoading ? (
            <div className="flex justify-center py-4">
              <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
            </div>
          ) : taskDetail?.discussion?.id ? (
            <Chat id={taskDetail.discussion.id} data={taskDetail.discussion} />
          ) : (
            <div className="top-3">No data available.</div>
          )}
        </div>
      </div>
      {/* <div>
        {taskDetail?.discussion?.id ? (
          <Chat id={taskDetail?.discussion?.id} data={taskDetail?.discussion} />
        ) : (
          <div>No data available</div>
        )}
      </div> */}
    </div>
  );
}
