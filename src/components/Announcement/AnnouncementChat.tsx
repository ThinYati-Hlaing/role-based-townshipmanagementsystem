import { useState } from "react";
import localIcon from "../../assets/index";
import { AnnouncementInChat } from "../index";
import {
  useGetAnnouncementDetailQuery,
  useGetAnnouncementListQuery,
} from "@/services/endpoints/announcement.api";
import { useNavigate, useParams } from "react-router-dom";
import Chat from "../Chat/Chat";

type Announcement = {
  id: number;
  title: string;
  create_by: { name: string };
  approved_at: string;
};
export default function AnnouncementChat() {
  const navigate = useNavigate();
  const announcementId = Number(useParams()?.id);

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);

  const announcementParams = {
    per_page: 9999,
  };
  const { data: announcementList } =
    useGetAnnouncementListQuery(announcementParams);
  console.log(announcementList, "bbb");

  const { data: announcementDetail } = useGetAnnouncementDetailQuery({
    id: announcementId,
  });
  const discussionId = announcementDetail?.discussion?.id;
  console.log(discussionId, "ddd");

  return (
    <>
      <div className="flex flex-row items-center space-x-4 p-2 pb-0">
        <img
          src={localIcon.back}
          alt="back"
          className="cursor-pointer"
          onClick={() => navigate("/announcement")}
        />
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
        <div className="over-flow-y-auto custom-scrollbar relative max-h-[calc(100vh-120px)] overflow-hidden rounded-md bg-[color:var(--color-blue-50)] shadow-md">
          <div className="absolute bottom-1 w-full">
            {announcementDetail?.discussion?.id ? (
              <Chat id={discussionId} data={announcementDetail.discussion} />
            ) : (
              <span>No discussion available</span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
