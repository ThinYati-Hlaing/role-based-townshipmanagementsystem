import { useState, useTransition } from "react";
import {
  TasksDetail,
  PlansReportsDetail,
  LinksDetail,
  MediaDetail,
  LogsDetail,
} from "../index";
import { useNavigate, useParams } from "react-router-dom";
import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import { useGetTaskDetailQuery } from "@/services/endpoints/task.api";
import useTranslation from "@/hooks/useTranslation";

interface MenuDetailProps {
  townshipId: number;
}

const MenuDetail: React.FC<MenuDetailProps> = ({ townshipId }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: profile } = useGetProfileQuery({});
  const { taskId } = useParams();
  const id = Number(taskId);
  const { data: task } = useGetTaskDetailQuery({ id });

  const myTask = task?.assignor?.id === profile?.id;

  const [activeTab, setActiveTab] = useState("Tasks");
  const menuNames = ["Tasks", "Plans & Reports", "Link", "Media", "Logs"];

  return (
    <div className="m-4">
      {/* Buttons */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row gap-4">
          {menuNames.map((tab) => (
            <button
              key={tab}
              className={`cursor-pointer rounded-lg px-4 py-2 shadow-md ${
                activeTab === tab
                  ? "bg-[color:var(--color-green-200)] text-[color:var(--color-green-800)]"
                  : "bg-[color:var(--color-green-50)] text-[color:var(--color-green-600)]"
              } hover:bg-[color:var(--color-green-200)]`}
              onClick={() => setActiveTab(tab)}
            >
              {t(tab)}
            </button>
          ))}
        </div>
        <div className="flex flex-row">
          {myTask && (
            <button
              className="cursor-pointer rounded-lg bg-[color:var(--color-yellow-500)] px-4 py-2 shadow-md hover:bg-[color:var(--color-yellow-600)]"
              onClick={() =>
                navigate(`/update-task/${task.id}`, {
                  state: { task, townshipId },
                })
              }
            >
              {t("update")}
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}

      <div className="mt-4 rounded-lg p-4">
        {activeTab === "Tasks" && <TasksDetail selectedTask={task} />}
        {activeTab === "Plans & Reports" && (
          <PlansReportsDetail selectedTask={task} townshipId={townshipId} />
        )}
        {activeTab === "Link" && (
          <LinksDetail selectedTask={task} townshipId={townshipId} />
        )}
        {activeTab === "Media" && <MediaDetail selectedTask={task} />}
        {activeTab === "Logs" && <LogsDetail selectedTask={task} />}
      </div>
    </div>
  );
};
export default MenuDetail;
