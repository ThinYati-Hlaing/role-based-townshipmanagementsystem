import {
  useUpdateMaintenanceRequestMutation,
  useGetMaintenanceRequestDetailQuery,
  useMaintenanceReportMutation,
  useApproveMaintenanceRequestMutation,
  useUpdateMaintenanceReportMutation,
  useGetVehicleDetailQuery,
} from "@/services/endpoints/vehicles.api";
import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import { useEffect, useState } from "react";
import { MaintenanceReportForm } from "../../components/index";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { useForm } from "react-hook-form";

type UploadedPhoto = {
  id: string;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

export default function MaintenanceRequestDetailPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [maintenanceReportFormVisible, setMaintenanceReportFormVisible] =
    useState(false);
  const [editingMaintenanceReport, setEditingMaintenanceReport] = useState<{
    id: number;
    location: string;
    remark: string;
    report_attachement_ids: {
      id: number;
      image_url: string;
      mimetype: string;
      name?: string;
    }[];
    report_date: string;
    total_cost: number;
  } | null>(null);
  console.log(editingMaintenanceReport, "edittng");

  const [showMaintenanceDetail, setShowMaintenanceDetail] = useState(true);
  const [showMaintenanceDetailUpdateForm, setShowMaintenanceDetailUpdateForm] =
    useState(false);

  const { data: user } = useGetProfileQuery({});

  const { data: maintenanceRequestDetail } =
    useGetMaintenanceRequestDetailQuery(requestId);
  const vehicleId = maintenanceRequestDetail?.vehicle?.id;

  const maintenanceRequestUser =
    user?.id === maintenanceRequestDetail?.created_by?.id;

  const { data: vehicleDetail } = useGetVehicleDetailQuery(vehicleId);
  console.log(vehicleDetail, "vehicledetailll");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      id: maintenanceRequestDetail?.id || null,
      title: maintenanceRequestDetail?.name || "",
      reason: maintenanceRequestDetail?.reason || "",
      request_date: maintenanceRequestDetail?.request_date || "",
      estimated_cost: maintenanceRequestDetail?.estimated_cost || "",
    },
  });
  const [updateMaintenanceRequest] = useUpdateMaintenanceRequestMutation();

  const handleUpdateMaintenanceRequest = async (formData: {
    id: number;
    title: string;
    reason: string;
    request_date: string;
    estimated_cost: string;
  }) => {
    try {
      await updateMaintenanceRequest({
        id: requestId,
        data: {
          title: formData.title,
          reason: formData.reason,
          request_date: formData.request_date,
          estimated_cost: Number(formData.estimated_cost),
        },
      }).unwrap();

      setShowMaintenanceDetail(true);
      setShowMaintenanceDetailUpdateForm(false);
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  useEffect(() => {
    if (maintenanceRequestDetail) {
      reset({
        title: maintenanceRequestDetail.name || "",
        reason: maintenanceRequestDetail.reason || "",
        request_date: maintenanceRequestDetail.request_date || "",
        estimated_cost: maintenanceRequestDetail.estimated_cost || "",
      });
    }
  }, [maintenanceRequestDetail, reset]);

  const [maintenanceReport] = useMaintenanceReportMutation();
  const [updateMaintenanceReport] = useUpdateMaintenanceReportMutation();

  const handleReportSubmit = async (formData: {
    actual_cost: number;
    location: string;
    report_date: string;
    remark: string;
    attachment_ids: string;
  }) => {
    try {
      const data: any = {
        actual_cost: Number(formData.actual_cost),
        location: formData.location,
        date: formData.report_date,
        remark: formData.remark,
        attachment_ids: formData.attachment_ids,
      };

      if (editingMaintenanceReport) {
        // console.log("Updating Report (PUT)");
        data.total_cost = Number(formData.actual_cost);
        await updateMaintenanceReport({
          id: editingMaintenanceReport.id,
          data,
        }).unwrap();
      } else {
        await maintenanceReport({
          id: requestId,
          data,
        }).unwrap();
      }

      setEditingMaintenanceReport(null);
      setMaintenanceReportFormVisible(false);
    } catch (err) {
      console.error("Maintenance report failed", err);
    }
  };

  const initialPhotos: UploadedPhoto[] =
    editingMaintenanceReport?.report_attachement_ids?.map(
      (attachement: {
        id: number;
        image_url: string;
        mimetype: string;
        name?: string;
      }) => {
        const isImage = attachement.mimetype?.startsWith("image/");
        return {
          id: String(attachement.id),
          file_url: attachement.image_url,
          type: isImage ? "image" : "file",
          name: attachement.name,
        };
      },
    ) || [];

  const [updateMaintenanceRequestState] =
    useApproveMaintenanceRequestMutation();

  const handleApproveRequest = async () => {
    try {
      await updateMaintenanceRequestState({
        id: requestId,
        state: "approve",
      }).unwrap();
      navigate("/vehicles");
    } catch (err) {
      console.error("Failed to approve request", err);
    }
  };

  const handleRejectRequest = async () => {
    try {
      await updateMaintenanceRequestState({
        id: requestId,
        state: "reject",
      }).unwrap();
      navigate("/vehicles");
    } catch (err) {
      console.error("Failed to reject request", err);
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

      <div className="grid grid-cols-[2fr_1fr] gap-4">
        <div>
          <div className="flex flex-row items-center space-x-4 p-4">
            {vehicleDetail?.image ? (
              <img
                src={vehicleDetail?.image}
                alt=""
                className="h-30 w-full object-cover"
              />
            ) : (
              <img
                src={localIcon?.car}
                alt=""
                className="h-30 w-full object-cover"
              />
            )}
            <div>
              <span className="sub-title-3">{vehicleDetail?.model}</span>
              <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
                <span className="font-medium">Type</span>
                <span>-</span>
                <span>{vehicleDetail?.type?.type_name}</span>

                <span className="font-medium">Status</span>
                <span>-</span>
                <span>
                  {vehicleDetail?.status === "service in" ? (
                    <span>Available</span>
                  ) : (
                    <span>Unavailable</span>
                  )}
                </span>

                <span className="font-medium">Condition</span>
                <span>-</span>
                <span>{vehicleDetail?.condition?.condition_name}</span>

                <span className="font-medium">Brand</span>
                <span>-</span>
                <span>{vehicleDetail?.model}</span>

                <span className="font-medium">Note</span>
                <span>-</span>
                <span>{vehicleDetail?.note}</span>
              </div>
            </div>
          </div>
          {showMaintenanceDetail && (
            <div>
              <div className="rounded-lg border border-gray-300 p-4 shadow-md">
                <div className="flex flex-row items-center justify-between">
                  <span>{maintenanceRequestDetail?.name}</span>
                  {maintenanceRequestDetail?.state === "pending" &&
                    maintenanceRequestUser && (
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
                  <span>{maintenanceRequestDetail?.request_date}</span>
                  <span className="font-medium">Estimated Cost</span>
                  <span>-</span>
                  <span>{maintenanceRequestDetail?.estimated_cost} Ks</span>

                  {maintenanceRequestDetail?.state === "approve" && (
                    <>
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
              {maintenanceRequestDetail?.forward_approval === true && (
                <div className="mt-4">
                  <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-[color:var(--color-blue-500)] px-4 py-2 text-[color:var(--color-blue-500)] shadow-md">
                    Forward to Manager
                    <img src={localIcon?.forward} alt="forwardtomanager" />
                  </button>
                </div>
              )}

              <div className="mt-4 flex w-full flex-row items-center justify-between space-x-4">
                {maintenanceRequestDetail?.state === "pending" &&
                  user?.functional_access?.maintenance_approval_permission ===
                    true && (
                    <>
                      <button
                        className="w-full cursor-pointer rounded-md border border-[color:var(--color-red-400)] px-4 py-2 text-[color:var(--color-red-400)] shadow-md"
                        onClick={handleRejectRequest}
                      >
                        Reject
                      </button>
                      <button
                        className="w-full cursor-pointer rounded-md border border-[color:var(--color-green-400)] px-4 py-2 text-[color:var(--color-green-400)] shadow-md"
                        onClick={handleApproveRequest}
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
              <form onSubmit={handleSubmit(handleUpdateMaintenanceRequest)}>
                <div>
                  <input
                    {...register("title", { required: "Title is required" })}
                    type="text"
                    className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                    placeholder="Title *"
                  />
                  {errors.title && (
                    <p className="text-sm text-red-500">Title is required</p>
                  )}
                </div>
                <div>
                  <textarea
                    {...register("reason")}
                    name="reason"
                    className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                    placeholder="Reason"
                  ></textarea>
                  {errors.reason && (
                    <p className="text-sm text-red-500">Reason is required</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("request_date", {
                      required: "Date is required",
                    })}
                    type="date"
                    className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                  />
                  {errors.request_date && (
                    <p className="text-sm text-red-500">Date is required</p>
                  )}
                </div>
                <div>
                  <input
                    {...register("estimated_cost", {
                      required: "Estimate cost is required",
                    })}
                    type="text"
                    className="mb-2 w-full rounded-md border border-[color:var(--color-green-400)] px-4 py-2 focus:outline-none"
                    placeholder="Estimate Cost *"
                  />
                </div>
                <div className="mt-4 flex w-full flex-row items-center justify-between space-x-4">
                  <button
                    className="w-full cursor-pointer rounded-md border border-[color:var(--color-neutral-400)] px-4 py-2 shadow-md"
                    onClick={() => {
                      setShowMaintenanceDetail(true);
                      setShowMaintenanceDetailUpdateForm(false);
                    }}
                  >
                    Cancel
                  </button>
                  <button className="w-full cursor-pointer rounded-md bg-[color:var(--color-yellow-400)] px-4 py-2 shadow-md hover:bg-[color:var(--color-yellow-600)]">
                    Update
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="custom-scrollbar h-screen overflow-y-auto rounded-lg bg-[color:var(--color-yellow-50)] p-4 shadow-md">
          {!maintenanceReportFormVisible && (
            <div className="mb-2 flex flex-row items-center justify-between">
              <span>Report</span>
              {maintenanceRequestDetail?.state !== "reject" && (
                <button
                  className="cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]"
                  onClick={() => setMaintenanceReportFormVisible(true)}
                >
                  Add Report
                </button>
              )}
            </div>
          )}

          {maintenanceReportFormVisible && (
            <div>
              <MaintenanceReportForm
                onSubmit={handleReportSubmit}
                defaultValues={{
                  actual_cost: editingMaintenanceReport?.total_cost.toString(),
                  location: editingMaintenanceReport?.location,
                  report_date: editingMaintenanceReport?.report_date,
                  remark: editingMaintenanceReport?.remark,
                }}
                initialPhotos={initialPhotos}
                setMaintenanceReportFormVisible={
                  setMaintenanceReportFormVisible
                }
                setEditingMaintenanceReport={setEditingMaintenanceReport}
              />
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
                    report_attachment_ids: {
                      id: number;
                      mimetype: string;
                      image_url: string;
                    }[];
                  }) => (
                    <div
                      key={report.id}
                      className="mb-2 w-auto rounded-lg bg-white p-4 shadow"
                    >
                      <div className="flex justify-between space-x-4">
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
                          <span className="font-medium">{report?.remark}</span>
                        </div>
                        {maintenanceRequestDetail?.state !== "reject" && (
                          <div className="cursor-pointer">
                            <img
                              src={localIcon?.edit}
                              alt=""
                              onClick={() => {
                                setEditingMaintenanceReport({
                                  id: report.id,
                                  total_cost: report.total_cost,
                                  location: report.location,
                                  report_date: report.report_date,
                                  remark: report.remark,
                                  report_attachement_ids:
                                    report.report_attachment_ids.map((att) => ({
                                      ...att,
                                    })),
                                });
                                setMaintenanceReportFormVisible(true);
                              }}
                            />
                          </div>
                        )}
                      </div>
                      <div className="mt-2 flex flex-row items-center space-x-2">
                        {report?.report_attachment_ids?.map(
                          (attachment: {
                            id: number;
                            mimetype: string;
                            image_url: string;
                          }) => (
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
            <div className="flex h-screen items-center justify-center text-gray-500">
              <img
                src={localIcon?.file_error}
                alt=""
                width={200}
                height={200}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
