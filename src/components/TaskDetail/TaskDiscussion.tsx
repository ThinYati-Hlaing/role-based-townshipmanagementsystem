import { Link, useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import { useGetTaskDetailQuery } from "@/services/endpoints/task.api";
import Chat from "../Chat/Chat";

export default function TaskDiscussion() {
  const navigate = useNavigate();
  const { id } = useParams();
  const taskId = Number(id);

  console.log(id, "id in discussion");
  const { data: taskDetail, isLoading } = useGetTaskDetailQuery({ id: taskId });
  console.log(taskDetail, "taskDetail in task discussion");

  return (
    <div>
      <div className="flex flex-row items-center space-x-4 p-2 pb-0">
        <img
          src={localIcon.back}
          alt="back"
          className="cursor-pointer"
          onClick={() => navigate("/tasks")}
        />
        <span>Discussion</span>
      </div>
      <div className="grid grid-cols-[3fr_1fr] gap-4 p-4">
        <div className="over-flow-y-auto custom-scrollbar relative h-[calc(100vh-160px)] overflow-hidden rounded-md bg-[color:var(--color-blue-50)] shadow-md">
          <div className="absolute bottom-1 w-full">
            {isLoading ? (
              <div className="flex justify-center py-4">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
              </div>
            ) : taskDetail?.discussion?.id ? (
              <Chat
                id={taskDetail.discussion.id}
                data={taskDetail.discussion}
              />
            ) : (
              <div className="absolute bottom-80 w-full px-4">
                No data available.
              </div>
            )}
          </div>
        </div>
        <div>
          <div className="mb-4 max-h-[200px] overflow-y-scroll rounded-md bg-[color:var(--color-green-50)] p-4">
            {taskDetail?.assignee?.length > 0 ? (
              <div>
                <span className="text-lg font-semibold">
                  Members ({taskDetail?.assignee?.length})
                </span>
                {taskDetail.assignee.map((a: any, index: number) => (
                  <div
                    key={index}
                    className="flex cursor-pointer flex-col border-b border-gray-400 p-4"
                    onClick={() =>
                      navigate(
                        `/employee-profile/${a.id}?region=${taskDetail?.region?.id}&status=In Service`,
                      )
                    }
                  >
                    {a.name}
                  </div>
                ))}
              </div>
            ) : (
              <>No members found</>
            )}
          </div>
          <div className="max-h-[200px] overflow-y-scroll rounded-md bg-[color:var(--color-green-50)] p-4">
            <div className="subtitle-1 font-semibold">Task</div>
            <div className="subtitle-3 font-semibold">{taskDetail?.title}</div>
            <div className="subtitle-3">{taskDetail?.description}</div>
            <Link
              className="cursor-pointer text-blue-300 underline"
              to={`/task-detail/${taskDetail?.id}`}
            >
              Task Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
