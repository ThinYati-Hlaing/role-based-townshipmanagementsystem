import LocalIcon from "../../assets/index";
interface HeaderDetailProps {
  task: any;
}

const HeaderDetail: React.FC<HeaderDetailProps> = ({ task }) => {
  return (
    <div>
      <div className="m-4 rounded-lg border border-gray-300 p-2 shadow-lg">
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.calendar_icon} alt="" className="h-10 w-10" />
          <span>Date - {task?.create_date}</span>
        </div>
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.map} alt="" className="h-10 w-10" />
          <span>Region - {task?.customer?.location?.name}</span>
        </div>
        <div className="flex flex-row items-center gap-2">
          <img src={LocalIcon.status} alt="" className="h-10 w-10" />
          <span>
            Status - {task?.status}{" "}
            {task?.can_update == "true" ? (
              <a href="#" className="text-blue-600">
                Status update
              </a>
            ) : null}
          </span>
        </div>
      </div>
    </div>
  );
};
export default HeaderDetail;
