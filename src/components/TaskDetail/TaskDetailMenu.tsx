import { useState } from "react";
import {
  TasksDetail,
  PlansReportsDetail,
  LinksDetail,
  MediaDetail,
  LogsDetail,
} from "../index";
import { useNavigate } from "react-router-dom";

interface MenuDetailProps {
  task: any;
  townshipId: number;
}

const MenuDetail: React.FC<MenuDetailProps> = ({ task, townshipId }) => {
  const navigate = useNavigate();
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
              {tab}
            </button>
          ))}
        </div>
        <div className="flex flex-row">
          <button
            className="cursor-pointer rounded-lg bg-[color:var(--color-yellow-500)] px-4 py-2 shadow-md hover:bg-[color:var(--color-yellow-600)]"
            onClick={() =>
              navigate(`/update-task/${task.id}`, {
                state: { task, townshipId },
              })
            }
          >
            Update Task
          </button>
        </div>
      </div>

      {/* Content Section */}

      <div className="mt-4 rounded-lg p-4">
        {activeTab === "Tasks" && <TasksDetail selectedTask={task} />}
        {activeTab === "Plans & Reports" && (
          <PlansReportsDetail selectedTask={task} townshipId={townshipId} />
        )}
        {activeTab === "Link" && <LinksDetail selectedTask={task} />}
        {activeTab === "Media" && <MediaDetail selectedTask={task} />}
        {activeTab === "Logs" && <LogsDetail selectedTask={task} />}
      </div>
    </div>
  );
};
export default MenuDetail;
