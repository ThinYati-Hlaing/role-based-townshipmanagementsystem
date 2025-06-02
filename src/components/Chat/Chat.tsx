import { useEffect, useState } from "react";
import localIcon from "../../assets/index";
import { AnnouncementInChat } from "../index";
import { useGetAnnouncementListQuery } from "@/services/endpoints/announcement.api";

type Announcement = {
  id: number;
  title: string;
  create_by: { name: string };
  approved_at: string;
};
export default function Chat() {
  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);

  const { data: announcementList } = useGetAnnouncementListQuery({});

  useEffect(() => {
    if (!selectedAnnouncement) {
      setSelectedAnnouncement(announcementList?.data?.[0]);
    }
  }, [announcementList, selectedAnnouncement]);
  return (
    <>
      <div className="flex flex-row items-center space-x-4 p-4">
        <img src={localIcon.back} alt="back" />
        <span>Announcement</span>
      </div>
      <div className="grid grid-cols-[1fr_3fr] gap-4 p-4">
        <div>
          <AnnouncementInChat
            selectedAnnouncement={selectedAnnouncement}
            setSelectedAnnouncement={setSelectedAnnouncement}
            announcementList={announcementList}
          />
        </div>
        <div className="rounded-md bg-[color:var(--color-blue-50)] p-4 shadow-md">
          {selectedAnnouncement ? (
            <>
              <h2 className="mb-2 text-xl font-semibold">
                {selectedAnnouncement.title}
              </h2>
              <p className="mb-1 text-sm">
                Created By - {selectedAnnouncement.create_by.name}
              </p>
              <p className="mb-4 text-sm">
                Date -{" "}
                {new Date(
                  selectedAnnouncement.approved_at,
                ).toLocaleDateString()}
              </p>
              <div className="h-64 overflow-auto border-t pt-2">
                {/* Replace this with your actual chat component */}
                <p className="text-gray-500 italic">
                  Chat for announcement #{selectedAnnouncement.id}
                </p>
              </div>
            </>
          ) : (
            <p className="text-gray-500 italic">
              Select an announcement to view its chat
            </p>
          )}
        </div>
      </div>
    </>
  );
}
