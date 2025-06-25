import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import {
  useGetMaintenanceRequestListQuery,
  useGetVehicleDetailQuery,
  useMaintenanceRequestMutation,
} from "@/services/endpoints/vehicles.api";
import { useState } from "react";
import { PhotoUpload } from "../../components/index";
import { useForm } from "react-hook-form";
import MaintenanceRequest from "@/components/Vehicles/MaintenaceRequest";
import useTranslation from "@/hooks/useTranslation";

type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

type MaintenanceFormInputs = {
  title: string;
  reason?: string;
  date: string;
  estimate_cost?: string;
};

export default function VehiclesDetailPage() {
  const { vehicleId } = useParams();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [maintenanceRequestModal, setMaintenanceRequestModal] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [showCarUsesTable, setShowCarUsesTable] = useState(false);

  const { data: vehicleDetail } = useGetVehicleDetailQuery(vehicleId);

  const [maintenanceRequest] = useMaintenanceRequestMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MaintenanceFormInputs>();
  const onSubmit = async (formData: MaintenanceFormInputs) => {
    try {
      await maintenanceRequest({
        id: vehicleId,
        data: {
          title: formData.title,
          reason: formData.reason,
          date: formData.date,
          estimate_cost: Number(formData.estimate_cost),
          attachment_ids: photos.map((p) => p.id),
        },
      }).unwrap();

      setMaintenanceRequestModal(false);
      reset({
        title: "",
        reason: "",
        date: "",
        estimate_cost: "",
      });
      setPhotos([]);
    } catch (err) {
      console.error("Maintenance request failed", err);
    }
  };

  const { data: maintenanceRequestList } = useGetMaintenanceRequestListQuery({
    params: {
      per_page: 99999,
      status: "",
      vehicle_id: vehicleId,
    },
  });

  const pending = maintenanceRequestList?.data?.filter(
    (task: { status: string }) => task.status === "pending",
  );
  const approve = maintenanceRequestList?.data?.filter(
    (task: { status: string }) => task.status === "approve",
  );
  const reject = maintenanceRequestList?.data?.filter(
    (task: { status: string }) => task.status === "reject",
  );

  return (
    <div>
      <div className="flex flex-row items-center space-x-4 p-4 pb-0">
        <img
          src={localIcon?.back}
          alt=""
          width={10}
          height={10}
          onClick={() => navigate("/vehicles")}
          className="cursor-pointer"
        />
        <span className="sub-title-3">Vehicle Detail</span>
      </div>
      <div className="flex flex-row items-center space-x-4 p-4">
        {vehicleDetail?.image ? (
          <img src={vehicleDetail?.image} alt="" width={200} height={200} />
        ) : (
          <img src={localIcon?.car} alt="" width={200} height={200} />
        )}
        <div>
          <span className="sub-title-3">{vehicleDetail?.model}</span>
          <div className="grid grid-cols-[100px_10px_auto] gap-x-2 gap-y-1">
            <span className="font-medium">{t("Type")}</span>
            <span>-</span>
            <span>{vehicleDetail?.type?.type_name}</span>

            <span className="font-medium">{t("status")}</span>
            <span>-</span>
            <span>
              {vehicleDetail?.status === "service in" ? (
                <span>Available</span>
              ) : (
                <span>Unavailable</span>
              )}
            </span>

            <span className="font-medium">{t("Condition")}</span>
            <span>-</span>
            <span>{vehicleDetail?.condition?.condition_name}</span>

            <span className="font-medium">{t("Brand")}</span>
            <span>-</span>
            <span>{vehicleDetail?.model}</span>

            <span className="font-medium">{t("Note")}</span>
            <span>-</span>
            <span>{vehicleDetail?.note}</span>
          </div>
        </div>
      </div>
      <div className="px-4">
        <div
          className="flex cursor-pointer flex-row items-center justify-between gap-4 rounded-md border border-gray-100 p-2 shadow"
          onClick={() => setShowCarUsesTable(!showCarUsesTable)}
        >
          <span>Car Uses</span>
          <div className="flex flex-row items-center justify-end gap-2">
            <img src={localIcon.smallDown} />
          </div>
        </div>
      </div>
      {showCarUsesTable && (
        <div className="overflow-x-auto p-4 pt-0">
          <table className="w-full min-w-[500px] table-auto shadow-md">
            <thead className="bg-[color:var(--color-yellow-100)] px-4 py-4">
              <tr>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-center text-[color:var(--color-neutral-1)]">
                  No
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-center text-[color:var(--color-neutral-1)]">
                  Username
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-center text-[color:var(--color-neutral-1)]">
                  Received_at
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-center text-[color:var(--color-neutral-1)]">
                  Returned_at
                </th>
              </tr>
            </thead>
            <tbody>
              {vehicleDetail?.history?.length > 0 ? (
                vehicleDetail?.history?.map(
                  (
                    caruses: {
                      id: number;
                      user: {
                        id: number;
                        name: string;
                      };
                      state: {
                        id: number;
                        name: string;
                      };
                      region: {
                        id: number;
                        name: string;
                      };
                      received_at: string;
                      returned_at: string;
                    },
                    index: number,
                  ) => (
                    <tr key={caruses.id}>
                      <td className="border-b border-[#DDDDDD] px-4 py-4 text-[color:var(--color-neutral-1)]">
                        {index + 1}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        {caruses?.user?.name}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        {caruses?.received_at}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        {caruses?.returned_at}
                      </td>
                    </tr>
                  ),
                )
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="border border-[#DDDDDD] px-4 py-2 text-center"
                  >
                    No uses available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-2 flex flex-row items-center justify-between bg-[color:var(--color-yellow-50)] p-2">
        <span>Maintenance List</span>
        <button
          className="ml-4 cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]"
          onClick={() => setMaintenanceRequestModal(true)}
        >
          {t("Request Maintenance")}
        </button>
      </div>

      <div className="flex flex-row gap-4 p-4">
        <MaintenanceRequest
          title={t("Pending")}
          status={pending}
          // townshipId={checkInOuttownshipId}
          // address={selectedAddress}
          // state={selectedState}
        />
        <MaintenanceRequest
          title={t("Approve")}
          status={approve}
          // townshipId={checkInOuttownshipId}
          // address={selectedAddress}
          // state={selectedState}
        />
        <MaintenanceRequest
          title={t("Reject")}
          status={reject}
          // townshipId={checkInOuttownshipId}
          // address={selectedAddress}
          // state={selectedState}
        />
      </div>

      {maintenanceRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-1/3 rounded-lg bg-white p-4 shadow-lg"
          >
            <div>
              <div className="mb-2 flex flex-row items-center justify-between">
                <span>{t("Request Maintenance")}</span>
                <img
                  src={localIcon.BlackClose}
                  alt="close"
                  width={30}
                  height={30}
                  className="cursor-pointer"
                  onClick={() => setMaintenanceRequestModal(false)}
                />
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder="Title *"
                  className="w-full rounded border border-[color:var(--color-green-400)] p-2 focus:outline-none"
                  {...register("title", {
                    required: "Title is required",
                  })}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">Title is required</p>
                )}
              </div>
              <div className="mb-2">
                <textarea
                  placeholder="Reason"
                  className="h-25 w-full rounded border border-[color:var(--color-green-400)] p-2 focus:outline-none"
                  {...register("reason")}
                ></textarea>
              </div>
              <div className="mb-2">
                <input
                  type="date"
                  id="date"
                  className="w-full rounded border border-[color:var(--color-green-400)] p-2 focus:outline-none"
                  {...register("date", {
                    required: "Date is required",
                  })}
                />
              </div>
              <div className="mb-2">
                <input
                  type="text"
                  placeholder="Estimated Cost"
                  className="w-full rounded border border-[color:var(--color-green-400)] p-2 focus:outline-none"
                  {...register("estimate_cost")}
                />
              </div>
              <div>
                <PhotoUpload
                  photo={photos}
                  setPhoto={setPhotos}
                  onePhoto={false}
                  filename="maintenance_req_file"
                />
              </div>
              <div className="flex w-full flex-row items-center justify-between space-x-4">
                <button
                  className="w-full cursor-pointer rounded-md border border-gray-300 px-4 py-2 shadow-md hover:bg-gray-200"
                  onClick={() => {
                    reset({
                      title: "",
                      reason: "",
                      date: "",
                      estimate_cost: "",
                    });
                    setPhotos([]);
                    setMaintenanceRequestModal(false);
                  }}
                >
                  Cancel
                </button>
                <button className="w-full cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]">
                  Save
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
