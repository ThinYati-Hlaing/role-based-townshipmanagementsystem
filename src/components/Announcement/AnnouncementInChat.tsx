import { useEffect } from "react";
import { useParams } from "react-router-dom";

type Props = {
  announcementList: any;
  selectedAnnouncement: any;
  setSelectedAnnouncement: (announcement: any) => void;
};

export default function AnnouncementInChat({
  announcementList,
  selectedAnnouncement,
  setSelectedAnnouncement,
}: Props) {
  const { id } = useParams();
  const announcementId = Number(id);
  console.log(announcementId, "hhhh");

  useEffect(() => {
    if (announcementList?.data?.length > 0 && announcementId) {
      const match = announcementList.data.find(
        (a: any) => a.id === Number(announcementId),
      );
      if (match) {
        setSelectedAnnouncement(match);
      }
    }
  }, [announcementList, announcementId, setSelectedAnnouncement]);

  return (
    <div>
      {announcementList?.data?.length > 0 ? (
        <div className="custom-scrollbar max-h-[calc(100vh-120px)] overflow-hidden overflow-y-auto">
          {announcementList.data.map(
            (announcement: {
              id: number;
              title: string;
              created_by: { name: string };
              approved_at: string;
              date: string;
            }) => (
              <div
                key={announcement.id}
                className={`mb-4 cursor-pointer space-y-2 rounded-md p-2 shadow-md ${
                  selectedAnnouncement?.id === announcement.id
                    ? "bg-[color:var(--color-blue-100)]"
                    : "bg-[color:var(--color-blue-50)] hover:bg-[color:var(--color-blue-100)]"
                }`}
                onClick={() => setSelectedAnnouncement(announcement)}
              >
                <p className="body-3 max-w-[200px] truncate">
                  {announcement.title}
                </p>
                <p className="text-sm">
                  Created By - {announcement?.created_by?.name}
                </p>
                <p className="text-sm">
                  Date -
                  {announcement.date &&
                    (() => {
                      const [datePart] = announcement.date?.split(",");
                      const date = new Date(datePart);
                      const day = String(date.getDate()).padStart(2, "0");
                      const month = String(date.getMonth() + 1).padStart(
                        2,
                        "0",
                      );
                      const year = String(date.getFullYear());
                      return ` ${day}/${month}/${year}`;
                    })()}
                </p>
              </div>
            ),
          )}
        </div>
      ) : (
        <div>No Data Available</div>
      )}
    </div>
  );
}
