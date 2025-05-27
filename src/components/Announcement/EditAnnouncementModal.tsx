import { useEffect, useState } from "react";
import localIcon from "../../assets/index";
import PhotoUpload from "../uploadFile/PhotoUpload";
import { useUpdateAnnouncementMutation } from "@/services/endpoints/announcement.api";

type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};
type AnnouncementProps = {
  setAnnouncementEditModal: (value: boolean) => void;
  announcement: {
    id: number;
    title: string;
    status: string;
    create_at: string;
    description?: string;
    create_by?: {
      id: number;
      name: string;
    };
    attachment_ids?: {
      id: number;
      image_url: string;
      mimetype: "image" | "file";
      created_by: {
        id: number;
        name: string;
      };
    }[];
  } | null;
};

const EditAnnouncementModal: React.FC<AnnouncementProps> = ({
  setAnnouncementEditModal,
  announcement,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<UploadedPhoto[]>();
  console.log(photos, "phoooooo");
  const [updateAnnouncement] = useUpdateAnnouncementMutation();

  useEffect(() => {
    if (announcement) {
      setTitle(announcement?.title);
      setDescription(announcement?.description || "");

      const mappedPhotos =
        announcement.attachment_ids?.map((attachment) => ({
          id: String(attachment.id),
          file_url: attachment.image_url,
          type: attachment.mimetype.split("/")[0] as "image" | "file",
          name: "",
        })) || [];
      setPhotos(mappedPhotos);
    }
  }, [announcement]);

  const handleAnnouncementUpdate = async () => {
    try {
      await updateAnnouncement({
        id: announcement?.id,
        title,
        description,
        attachment_ids: photos?.map((p) => p?.id) || [],
      }).unwrap();

      setAnnouncementEditModal(false);
    } catch (error) {
      console.error("Failed to update announcement:", error);
      alert("Update failed. Please try again.");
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
            onClick={() => setAnnouncementEditModal(false)}
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e?.target?.value)}
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Title"
          />
        </div>
        <div className="mb-4">
          <textarea
            name="plan"
            value={description}
            onChange={(e) => setDescription(e?.target?.value)}
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Description"
          ></textarea>
        </div>
        <div>
          <PhotoUpload
            photo={photos || []}
            setPhoto={setPhotos}
            onePhoto={false}
            filename="announcement_file"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg"
            onClick={() => setAnnouncementEditModal(false)}
          >
            Cancel
          </button>
          <button
            className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg"
            onClick={handleAnnouncementUpdate}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default EditAnnouncementModal;
