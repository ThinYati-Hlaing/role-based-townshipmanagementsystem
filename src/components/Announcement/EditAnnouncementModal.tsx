import { useState } from "react";
import localIcon from "../../assets/index";
import PhotoUpload from "../uploadFile/PhotoUpload";
type UploadedPhoto = {
  id: string;
  file_url: string;
  type: "image" | "file";
  name?: string;
};
export default function EditAnnouncementModal() {
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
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
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Title *"
          />
        </div>
        <div className="mb-4">
          <textarea
            name="plan"
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Province *"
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

        <div className="flex justify-end gap-2">
          <button className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg">
            Cancel
          </button>
          <button className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
