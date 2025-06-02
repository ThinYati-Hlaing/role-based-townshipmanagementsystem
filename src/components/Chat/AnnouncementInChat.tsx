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
  return (
    <div>
      {announcementList?.data?.length > 0 ? (
        <div className="custom-scrollbar max-h-screen overflow-hidden overflow-y-auto">
          {announcementList?.data?.map(
            (announcement: {
              id: number;
              title: string;
              create_by: {
                name: string;
              };
              approved_at: string;
            }) => {
              return (
                <div
                  className={`mb-4 cursor-pointer space-y-2 rounded-md p-2 shadow-md ${
                    selectedAnnouncement?.id === announcement.id
                      ? "bg-[color:var(--color-blue-100)]"
                      : "bg-[color:var(--color-blue-50)] hover:bg-[color:var(--color-blue-100)]"
                  }`}
                  key={announcement?.id}
                  onClick={() => setSelectedAnnouncement(announcement)}
                >
                  <p className="body-3">{announcement?.title}</p>
                  <p className="text-sm">
                    Created By - {announcement?.create_by?.name}
                  </p>
                  <p className="text-sm">
                    Date -
                    {announcement?.approved_at &&
                      (() => {
                        const [datePart] = announcement.approved_at.split(",");
                        const date = new Date(datePart);
                        const day = String(date.getDate()).padStart(2, "0");
                        const month = String(date.getMonth() + 1).padStart(
                          2,
                          "0",
                        );
                        const year = String(date.getFullYear());
                        return `${day}/${month}/${year}`;
                      })()}
                  </p>
                </div>
              );
            },
          )}
        </div>
      ) : (
        <div>No Data Available</div>
      )}
    </div>
  );
}
