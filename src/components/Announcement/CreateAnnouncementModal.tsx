import { useState } from "react";
import localIcon from "../../assets/index";
import PhotoUpload from "../uploadFile/PhotoUpload";
import { useCreateAnnouncementMutation } from "@/services/endpoints/announcement.api";
import { useForm } from "react-hook-form";
type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};
type AnnouncementFormValues = {
  title: string;
  description: string;
};
type AnnouncementProps = {
  setAnnouncementCreateModal: (value: boolean) => void;
};
const CreateAnnouncementModal = ({
  setAnnouncementCreateModal,
}: AnnouncementProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AnnouncementFormValues>();
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [createAnnouncement] = useCreateAnnouncementMutation();
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (data: AnnouncementFormValues) => {
    try {
      await createAnnouncement(data).unwrap();
      reset();
      setAnnouncementCreateModal(false);
    } catch (err) {
      setSubmitError("Failed to create announcement.");
      console.error(err);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="mb-4 w-1/3 rounded-lg bg-white p-6 shadow-lg">
        <div className="mb-2 flex flex-row items-center justify-between">
          <span className="sub-title-1 font-semibold">Announcement</span>
          <img
            src={localIcon.BlackClose}
            alt="close-address-modal"
            className="cursor-pointer"
            width={30}
            height={30}
            onClick={() => setAnnouncementCreateModal(false)}
          />
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <input
              type="text"
              className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
              placeholder="Title *"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>
          <div className="mb-4">
            <textarea
              className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
              placeholder="Announcement"
              {...register("description")}
            ></textarea>
          </div>
          <div>
            <PhotoUpload
              photo={photos}
              setPhoto={setPhotos}
              onePhoto={false}
              filename="maintenance_req_file"
            />
          </div>
          {submitError && <p className="text-sm text-red-500">{submitError}</p>}
          <div className="flex justify-end gap-2">
            <button
              className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg"
              onClick={() => setAnnouncementCreateModal(false)}
            >
              Cancel
            </button>
            <button className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default CreateAnnouncementModal;
