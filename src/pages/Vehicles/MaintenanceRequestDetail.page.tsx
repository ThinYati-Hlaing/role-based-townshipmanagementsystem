import { useGetMaintenanceRequestDetailQuery } from "@/services/endpoints/vehicles.api";
import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";

export default function MaintenanceRequestDetailPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const { data: maintenanceRequestDetail } =
    useGetMaintenanceRequestDetailQuery(requestId);
  console.log(maintenanceRequestDetail, "maintenanceRequestDetail");

  return (
    <div className="p-4">
      <div className="mb-4 flex flex-row items-center space-x-4">
        <img
          src={localIcon.back}
          alt="back"
          onClick={() => navigate("/vehicles")}
          className="cursor-pointer"
        />
        <span>Maintenance Detail</span>
      </div>
      <div className="grid grid-cols-[600px_auto] gap-4">
        <div className="grid grid-cols-[200px_10px_auto] gap-x-2 gap-y-1 rounded-lg border border-gray-300 p-4 shadow-md">
          <span className="font-medium">Username</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.created_by?.name}</span>
          <span className="font-medium">Reason</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.reason}</span>
          <span className="font-medium">Date</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.date}</span>
          <span className="font-medium">Estimated Cost</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.estimated_cost} Ks</span>
          <span className="font-medium">Approved By</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.approved_by?.name}</span>
          <span className="font-medium">Approved Date</span>
          <span>-</span>
          <span>{maintenanceRequestDetail?.approved_at}</span>
        </div>
        <div className="bg-[color:var(--color-yellow-50)]">
          <div className="flex flex-row items-center justify-between p-4">
            <span>Report</span>
            <button className="rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]">
              Add Report
            </button>
          </div>
          {maintenanceRequestDetail?.reports?.length > 0 ? (
            <div className="rounded-lg bg-white p-4 shadow">
              {maintenanceRequestDetail?.reports?.map(
                (report: {
                  id: number;
                  total_cost: number;
                  location: string;
                  report_date: string;
                  remark: string;
                  report_attachment_ids: string[];
                }) => (
                  <div
                    key={report.id}
                    className="mb-4 rounded-lg bg-[#FBE9B8] p-4 shadow-md"
                  >
                    <p className="subtitle-1 leading-[30px]">
                      {report?.total_cost} Ks
                    </p>
                    <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
                      <span className="font-medium">Location</span>
                      <span>-</span>
                      <span>{report?.location}</span>
                      <span className="font-medium">Date</span>
                      <span>-</span>
                      <span>{report?.report_date}</span>
                    </div>
                  </div>
                ),
              )}
            </div>
          ) : (
            <p className="text-gray-500">No reports available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
