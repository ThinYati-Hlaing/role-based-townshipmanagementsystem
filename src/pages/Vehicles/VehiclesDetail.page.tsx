import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import {
  useGetVehicleDetailQuery,
  useMaintenanceRequestMutation,
} from "@/services/endpoints/vehicles.api";
import { useState } from "react";
import { PhotoUpload } from "../../components/index";
import { useForm } from "react-hook-form";

type UploadedPhoto = {
  id: string;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

export default function VehiclesDetailPage() {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const [maintenanceRequestModal, setMaintenanceRequestModal] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);

  const { data: vehicleDetail } = useGetVehicleDetailQuery(vehicleId);

  const [maintenanceRequest] = useMaintenanceRequestMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const onSubmit = async (formData: any) => {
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

  return (
    <div>
      <div className="flex flex-row items-center space-x-4 p-4">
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
      <div className="flex flex-row items-center justify-between p-4">
        <span>Maintenance Request</span>
        <button
          className="ml-4 cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]"
          onClick={() => setMaintenanceRequestModal(true)}
        >
          Maintenance Request
        </button>
      </div>
      {maintenanceRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-1/3 rounded-lg bg-white p-4 shadow-lg"
          >
            <div>
              <span>Request Maintenance</span>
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
