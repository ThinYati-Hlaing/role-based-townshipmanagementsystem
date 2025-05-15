import {
  useGetMaintenanceRequestDetailQuery,
  useMaintenanceReportMutation,
} from "@/services/endpoints/vehicles.api";
import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import { useState } from "react";
import { MaintenanceReportForm } from "../../components/index";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";

export default function MaintenanceRequestDetailPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [maintenanceReportFormVisible, setMaintenanceReportFormVisible] =
    useState(false);
  const [showMaintenanceDetail, setShowMaintenanceDetail] = useState(true);
  const [showMaintenanceDetailUpdateForm, setShowMaintenanceDetailUpdateForm] =
    useState(false);

  const { data: user } = useGetProfileQuery({});
  console.log(user, "user");

  const { data: maintenanceRequestDetail } =
    useGetMaintenanceRequestDetailQuery(requestId);

  const [maintenanceReport] = useMaintenanceReportMutation();
  const handleReportSubmit = async (formData: any) => {
    try {
      await maintenanceReport({
        id: requestId,
        data: {
          actual_cost: Number(formData.actual_cost),
          location: formData.location,
          date: formData.report_date,
          remark: formData.remark,
          attachment_ids: formData.attachment_ids,
        },
      }).unwrap();

      setMaintenanceReportFormVisible(false);
    } catch (err) {
      console.error("Maintenance report failed", err);
    }
  };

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
        {showMaintenanceDetail && (
          <div>
            <div className="rounded-lg border border-gray-300 p-4 shadow-md">
              <div className="flex flex-row items-center justify-between">
                <span>{maintenanceRequestDetail?.name}</span>
                {maintenanceRequestDetail?.state === "pending" && (
                  <button
                    className="cursor-pointer rounded-md bg-[color:var(--color-yellow-500)] px-4 py-2 shadow-md"
                    onClick={() => {
                      setShowMaintenanceDetailUpdateForm(true);
                      setShowMaintenanceDetail(false);
                    }}
                  >
                    Update
                  </button>
                )}
              </div>
              <div className="grid h-[200px] grid-cols-[200px_10px_auto] gap-x-2 gap-y-1">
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
                {maintenanceRequestDetail?.state === "approve" && (
                  <>
                    <span>{maintenanceRequestDetail?.estimated_cost} Ks</span>
                    <span className="font-medium">Approved By</span>
                    <span>-</span>
                    <span>{maintenanceRequestDetail?.approved_by?.name}</span>
                    <span className="font-medium">Approved Date</span>
                    <span>-</span>
                    <span>{maintenanceRequestDetail?.approved_at}</span>
                  </>
                )}
              </div>
            </div>
            {user?.user_role?.name !== "Area Manager" &&
              maintenanceRequestDetail?.forward_approval === true && (
                <div className="mt-4">
                  <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[color:var(--color-blue-500)] px-4 py-2 text-[color:var(--color-blue-500)] shadow-md">
                    Forward to Manager
                    <img src={localIcon?.forward} alt="forwardtomanager" />
                  </button>
                </div>
              )}

            <div className="mt-4 flex w-full flex-row items-center justify-between space-x-4">
              {maintenanceRequestDetail?.state === "pending" && (
                <>
                  <button
                    className="w-full cursor-pointer rounded-md border border-[color:var(--color-red-400)] px-4 py-2 text-[color:var(--color-red-400)] shadow-md"
                    onClick={() => {}}
                  >
                    Reject
                  </button>
                  <button
                    className="w-full cursor-pointer rounded-md border border-[color:var(--color-green-400)] px-4 py-2 text-[color:var(--color-green-400)] shadow-md"
                    onClick={() => {}}
                  >
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        )}
        {showMaintenanceDetailUpdateForm && (
          <div className="rounded-lg border border-gray-300 p-4 shadow-md">
            <form action="">
              <div>
                <input
                  type="text"
                  className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                  placeholder="Title *"
                />
              </div>
              <div>
                <textarea
                  name="reason"
                  className="mb-2 h-20 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                  placeholder="Reason"
                ></textarea>
              </div>
              <div>
                <input
                  type="date"
                  className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="text"
                  className="w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                  placeholder="Estimate Cost *"
                />
              </div>
            </form>
          </div>
        )}

        <div className="custom-scrollbar h-screen overflow-y-auto rounded-lg bg-[color:var(--color-yellow-50)] p-4 shadow-md">
          <div className="mb-2 flex flex-row items-center justify-between">
            <span>Report</span>
            <button
              className="cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]"
              onClick={() => setMaintenanceReportFormVisible(true)}
            >
              Add Report
            </button>
          </div>
          {maintenanceReportFormVisible && (
            <div>
              <MaintenanceReportForm onSubmit={handleReportSubmit} />
            </div>
          )}
          {maintenanceRequestDetail?.reports?.length > 0 ? (
            <div>
              {maintenanceRequestDetail?.reports
                ?.slice()
                ?.reverse()
                ?.map(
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
                      className="mb-2 rounded-lg bg-white p-4 shadow"
                    >
                      <div className="flex flex-row space-x-4">
                        <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
                          <span className="font-medium">Total Cost</span>
                          <span>-</span>
                          <span>{report?.total_cost}</span>
                          <span className="font-medium">Location</span>
                          <span>-</span>
                          <span>{report?.location}</span>
                          <span className="font-medium">Date</span>
                          <span>-</span>
                          <span>{report?.report_date}</span>
                          <span className="font-medium">Remark</span>
                          <span>-</span>
                          <span>{report?.remark}</span>
                        </div>
                        <div className="cursor-pointer">
                          <img src={localIcon?.edit} alt="" />
                        </div>
                      </div>
                      <div className="mt-2 flex flex-row items-center space-x-2">
                        {report?.report_attachment_ids?.map(
                          (attachment: any) => (
                            <div key={attachment?.id} className="relative">
                              {attachment?.mimetype === "image/png" ||
                              attachment?.mimetype === "image/jpg" ||
                              attachment?.mimetype === "image/jpeg" ? (
                                <img
                                  src={attachment.image_url}
                                  alt="report"
                                  className="h-20 w-20 rounded-md object-cover"
                                />
                              ) : (
                                <a
                                  href={attachment.image_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex h-20 w-20 items-center justify-center rounded-md border border-gray-300 p-2 text-center text-sm text-blue-600 hover:underline"
                                >
                                  <img
                                    src={localIcon.file}
                                    alt="file"
                                    className="mb-2"
                                    width={100}
                                    height={100}
                                  />
                                </a>
                              )}
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ),
                )}
            </div>
          ) : (
            <p className="translate-x-4 translate-y-1/2 transform p-4 text-gray-500">
              <img
                src={localIcon?.file_error}
                alt=""
                width={200}
                height={200}
              />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
