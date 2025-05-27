import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import PhotoUpload from "../uploadFile/PhotoUpload";

type MaintenanceReportFormProps = {
  onSubmit: (data: any) => void;
  defaultValues?: Partial<FormValues>;
  initialPhotos?: UploadedPhoto[];
  setMaintenanceReportFormVisible?: any;
  setEditingMaintenanceReport?: any;
};
type FormValues = {
  actual_cost: string;
  location: string;
  report_date: string;
  remark: string;
  report_attachment_ids: string[];
};
type UploadedPhoto = {
  id: string | number;
  file_url: string; // was likely image_url before
  type: "image" | "file";
  name?: string;
};
export default function MaintenanceReportForm({
  onSubmit,
  defaultValues,
  initialPhotos = [],
  setEditingMaintenanceReport,
  setMaintenanceReportFormVisible,
}: MaintenanceReportFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    defaultValues,
  });
  const [photos, setPhotos] = useState<UploadedPhoto[]>(initialPhotos);

  useEffect(() => {
    if (initialPhotos?.length) {
      setPhotos(initialPhotos);
    }
  }, [initialPhotos]);

  const submitForm = (data: FormValues) => {
    onSubmit({
      ...data,
      attachment_ids: photos?.map((p) => p.id),
    });
  };
  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="mb-4 space-y-4 rounded-md bg-white p-4"
    >
      <div>
        <input
          type="text"
          {...register("actual_cost", { required: "Actual cost is required" })}
          placeholder="Total Cost *"
          className={`w-full rounded-md border ${
            errors.actual_cost
              ? "border-red-500"
              : "border-[color:var(--color-green-400)]"
          } p-2 focus:outline-none`}
        />
        {errors.actual_cost && (
          <p className="text-sm text-red-500">{errors.actual_cost.message}</p>
        )}
      </div>
      <div>
        <input
          type="text"
          {...register("location", { required: "Location is required" })}
          placeholder="Location *"
          className={`w-full rounded-md border ${
            errors.location
              ? "border-red-500"
              : "border-[color:var(--color-green-400)]"
          } p-2 focus:outline-none`}
        />
        {errors.location && (
          <p className="text-sm text-red-500">{errors.location.message}</p>
        )}
      </div>
      <div>
        <input
          type="date"
          {...register("report_date", { required: "Report date is required" })}
          className={`w-full rounded-md border ${
            errors.report_date
              ? "border-red-500"
              : "border-[color:var(--color-green-400)]"
          } p-2 focus:outline-none`}
          placeholder="Report Date *"
        />
        {errors.report_date && (
          <p className="text-sm text-red-500">{errors.report_date.message}</p>
        )}
      </div>
      <div>
        <textarea
          {...register("remark")}
          className="h-20 w-full rounded-md border border-[color:var(--color-green-400)] p-2 focus:outline-none"
          placeholder="Remark"
        />
      </div>
      <div>
        <PhotoUpload
          photo={photos}
          setPhoto={setPhotos}
          onePhoto={false}
          filename="maintenance_report_file"
        />
      </div>
      <div className="flex w-full flex-row items-center justify-between space-x-4">
        <button
          type="submit"
          className="mt-4 w-full cursor-pointer rounded-md border border-[color:var(--color-neutral-400)] px-4 py-2 shadow-md"
          onClick={() => {
            setMaintenanceReportFormVisible(false);
            setEditingMaintenanceReport(null);
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="mt-4 w-full cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white shadow-md hover:bg-[color:var(--color-green-600)]"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
