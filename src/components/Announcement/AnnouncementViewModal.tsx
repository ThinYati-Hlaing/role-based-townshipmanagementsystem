import localIcon from "../../assets/index";
type Attachment = {
  id: number;
  image_url: string;
  mimetype: "image" | "file";
  created_by: {
    id: number;
    name: string;
  };
};
type AnnouncementProps = {
  setAnnouncementViewModal: (value: boolean) => void;
  announcement: {
    id: number;
    description?: string;
    title: string;
    status: string;
    create_at: string;
    create_by?: {
      id: number;
      name: string;
    };
    attachment_ids?: Attachment[];
  } | null;
};
const AnnouncementViewModal: React.FC<AnnouncementProps> = ({
  setAnnouncementViewModal,
  announcement,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="mb-4 w-1/3 rounded-lg bg-white p-6 shadow-lg">
        <div className="mb-2 flex flex-row items-center justify-between">
          <span className="sub-title-3 font-semibold">
            {announcement?.title}
          </span>
          <img
            src={localIcon.BlackClose}
            alt="close-address-modal"
            className="cursor-pointer"
            width={20}
            height={20}
            onClick={() => setAnnouncementViewModal(false)}
          />
        </div>
        <div>
          <p>{announcement?.description}</p>
        </div>

        {announcement?.attachment_ids &&
          announcement.attachment_ids.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              {announcement.attachment_ids.map((file) => (
                <div key={file.id}>
                  {file.mimetype !== "image" ? (
                    <img
                      src={file.image_url}
                      alt={`attachment-${file.id}`}
                      className="w-40 rounded"
                    />
                  ) : (
                    <a
                      href={file.image_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {file.image_url.split("/").pop()}
                    </a>
                  )}
                  {/* <img
                    src={file.image_url}
                    alt={`attachment-${file.id}`}
                    className="w-full rounded"
                  /> */}
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
};
export default AnnouncementViewModal;
