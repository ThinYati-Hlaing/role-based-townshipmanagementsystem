import React from "react";
import { useNavigate } from "react-router-dom";

type CardTitleProps = {
  title: string;
  status: {
    id: number;
    title: string;
    create_by: {
      id: number;
      name: string;
    };
    vehicle_id: {
      id: number;
      name: string;
    };
    reason: string;
    date: string;
  }[];
  townshipId?: number;
};

const MaintenanceRequest: React.FC<CardTitleProps> = ({ title, status }) => {
  console.log(status, "status");
  const navigate = useNavigate();
  return (
    <div className="custom-scrollbar h-[calc(100vh-100px)] w-full overflow-y-auto rounded bg-[#f5f5f5]">
      <div className="sticky top-0 z-10 w-full bg-[#f5f5f5] pt-2 pb-2">
        <span className="sub-title-3 p-4">{title}</span>
      </div>

      {status?.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {status?.map(
            (requestStatus: {
              id: number;
              title: string;
              create_by: {
                id: number;
                name: string;
              };
              vehicle_id: {
                id: number;
                name: string;
              };
              reason: string;
              date: string;
            }) => (
              <div
                key={requestStatus.id}
                className="mx-2 cursor-pointer space-y-2 rounded-lg bg-[color:var(--color-blue-50)] p-2 shadow-md"
                onClick={() =>
                  navigate(`/maintenance-request-detail/${requestStatus.id}`)
                }
              >
                <p className="sub-title-3 leading-[30px]">
                  {requestStatus?.title}
                </p>
                <div className="grid grid-cols-[70px_10px_auto] gap-x-2 gap-y-1">
                  <span className="body-3">Username</span>
                  <span>-</span>
                  <span className="body-3">
                    {requestStatus?.create_by?.name}
                  </span>
                  <span className="body-3">Vehicle</span>
                  <span>-</span>
                  <span className="body-3">
                    {requestStatus?.vehicle_id?.name}
                  </span>
                  <span className="body-3">Reason</span>
                  <span>-</span>
                  <span className="body-3">{requestStatus?.reason}</span>
                  <span className="body-3">Date</span>
                  <span>-</span>
                  <span className="body-3">{requestStatus?.date}</span>
                </div>
              </div>
            ),
          )}
        </div>
      ) : (
        <p className="p-4 text-gray-500">No tasks available.</p>
      )}
    </div>
  );
};
export default MaintenanceRequest;
