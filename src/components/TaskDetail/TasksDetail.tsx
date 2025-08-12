interface TaskDetailProps {
  selectedTask: any;
}
import { useNavigate } from "react-router-dom";
import localIcon from "../../assets/index";
import useTranslation from "@/hooks/useTranslation";

const TasksDetail: React.FC<TaskDetailProps> = ({ selectedTask }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  // console.log(selectedTask?.region, "selectedTask in task detail");
  return (
    <>
      <div className="flex flex-row justify-between">
        <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
          <span className="font-medium">Title</span>
          <span>-</span>
          <span className="block break-words sm:max-w-[400px] md:max-w-[400px] lg:max-w-[600px] xl:max-w-[1000px]">
            {selectedTask?.title}
          </span>

          <span className="font-medium">{t("Task")}</span>
          <span>-</span>
          <span className="block w-full max-w-full break-words sm:max-w-[400px] md:max-w-[400px] lg:max-w-[600px] xl:max-w-[1000px]">
            {selectedTask?.description}
          </span>

          <span className="font-medium">{t("employee")}</span>
          <span>-</span>
          <span>{selectedTask?.assignor?.name}</span>

          <span className="font-medium">{t("Customer")}</span>
          <span>-</span>
          <span>{selectedTask?.customer?.name}</span>

          <span className="font-medium">{t("Address")}</span>
          <span>-</span>
          <span>{selectedTask?.customer?.location?.title}</span>

          <span className="font-medium">{t("Date")}</span>
          <span>-</span>
          <span>{selectedTask?.start_date}</span>
        </div>
        <div>
          <div
            className="flex cursor-pointer flex-row items-center gap-2 rounded-md border border-gray-100 px-4 py-2"
            onClick={() => {
              navigate(
                `/taskdiscussion/${selectedTask?.id}?TownshipId=${selectedTask?.region?.id}`,
              );
            }}
          >
            <img src={localIcon?.chat} alt="chat" className="h-4 w-4" />
            <span>{t("Discussion")}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {selectedTask?.attachment_ids?.map((image: string, index: number) => (
          <img src={image} alt="" key={index} className="w-1/3" />
        ))}
      </div>
    </>
  );
};

export default TasksDetail;
