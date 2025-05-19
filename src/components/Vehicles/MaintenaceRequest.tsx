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
    <div className="custom-scrollbar h-[calc(100vh-100px)] w-full overflow-y-auto rounded bg-[#f5f5f5] p-4">
      <h6 className="body-1 mb-4 font-bold">{title}</h6>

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
                className="cursor-pointer rounded-lg bg-[#FBE9B8] p-4 shadow-md"
                onClick={() =>
                  navigate(`/maintenance-request-detail/${requestStatus.id}`)
                }
              >
                <p className="subtitle-1 leading-[30px]">
                  {requestStatus?.title}
                </p>
                <div className="grid grid-cols-[70px_10px_auto] gap-x-2 gap-y-1">
                  <span className="font-medium">Username</span>
                  <span>-</span>
                  <span>{requestStatus?.create_by?.name}</span>
                  <span className="font-medium">Vehicle</span>
                  <span>-</span>
                  <span>{requestStatus?.vehicle_id?.name}</span>
                  <span className="font-medium">Reason</span>
                  <span>-</span>
                  <span>{requestStatus?.reason}</span>
                  <span className="font-medium">Date</span>
                  <span>-</span>
                  <span>{requestStatus?.date}</span>
                </div>
              </div>
            ),
          )}
        </div>
      ) : (
        <p className="text-gray-500">No tasks available.</p>
      )}
    </div>
  );
};
export default MaintenanceRequest;
