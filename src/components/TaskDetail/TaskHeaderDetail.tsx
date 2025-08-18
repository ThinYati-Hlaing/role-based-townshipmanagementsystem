import { useState } from "react";
import LocalIcon from "../../assets/index";
import localIcon from "../../assets/index";
import { useEditTaskMutation } from "@/services/endpoints/task.api";
import useTranslation from "@/hooks/useTranslation";
interface HeaderDetailProps {
  task: any;
}

const TaskHeaderDetail: React.FC<HeaderDetailProps> = ({ task }) => {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(task?.status);

  const openModal = () => {
    setModalOpen(true);
  };

  const [editTask] = useEditTaskMutation();

  const handleStatusUpdate = async () => {
    try {
      const response = await editTask({
        id: task?.id,
        data: { status: selectedStatus },
      }).unwrap();
      if (response?.success === true) {
        console.log(response, "response");
        setModalOpen(false);
      } else {
        setModalOpen(false);
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };

  return (
    <div>
      <div className="m-4 rounded-lg border border-gray-300 p-2 shadow-lg">
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.calendar_icon} alt="" className="h-10 w-10" />
          <span>
            {t("Date")} - {task?.create_date}
          </span>
        </div>
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.map} alt="" className="h-10 w-10" />
          <span>
            {t("Region")} - {task?.region?.state?.name}, {task?.region?.name}
          </span>
        </div>
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.status} alt="" className="h-10 w-10" />
          <span>
            {t("status")} -{" "}
            {task?.status == "to_do"
              ? "To Do"
              : task?.status == "done"
                ? "Done"
                : "In Progress"}{" "}
            {task?.status == "to_do" && task?.can_update == true ? (
              <button
                className="cursor-pointer text-blue-500"
                onClick={openModal}
              >
                {/* Status {t("update")} */}
                Status Update
              </button>
            ) : task?.status == "in_progress" && task?.can_update == true ? (
              <button
                className="cursor-pointer text-blue-500"
                onClick={openModal}
              >
                {/* Status {t("update")} */}
                Status Update
              </button>
            ) : (
              ""
            )}
          </span>
        </div>
        {modalOpen && (
          <div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
              <div className="w-[400px] rounded-lg bg-white p-4 shadow-lg">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold">Task Status</span>
                  <img
                    src={localIcon.BlackClose}
                    alt=""
                    width={20}
                    height={20}
                    className="cursor-pointer"
                    onClick={() => setModalOpen(false)}
                  />
                </div>
                <div className="mb-4">
                  <select
                    id="status"
                    name="status"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-none sm:text-sm"
                  >
                    {task?.can_update === true ? (
                      <>
                        <option value="to_do">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                      </>
                    ) : (
                      <option value={task?.status}>{task?.status}</option>
                    )}
                  </select>
                </div>
                <div className="flex justify-end">
                  <button
                    className="w-full rounded-md bg-[var(--color-green-500)] px-4 py-2 text-white hover:bg-[var(--color-green-600)]"
                    onClick={handleStatusUpdate}
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default TaskHeaderDetail;
