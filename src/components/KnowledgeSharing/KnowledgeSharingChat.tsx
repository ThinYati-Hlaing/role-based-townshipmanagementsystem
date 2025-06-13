import { useNavigate } from "react-router-dom";
import localIcon from "../../assets/index";
import { useEffect, useState } from "react";
import {
  useGetKnowledgeListQuery,
  useLazyGetKnowledgeListDetailQuery,
} from "@/services/endpoints/knowledge.api";
import AnnouncementInChat from "../Announcement/AnnouncementInChat";
import Chat from "../Chat/Chat";
type TypeofKnowledgeSharing = {
  id: number;
  title: string;
  create_by?: { name: string };
  approved_at: string;
  date: string;
};

const KnowledgeSharingChat = () => {
  const navigate = useNavigate();
  const [selectedKnowledge, setSelectedKnowledge] =
    useState<TypeofKnowledgeSharing | null>(null);
  const { data: knowledgeLists } = useGetKnowledgeListQuery({
    per_page: 10000,
  });
  console.log(knowledgeLists, "knowledgeLists in chat");

  const [
    knowledgeSharingDetailFun,
    { data: knowledgeSharingDetail, isLoading },
  ] = useLazyGetKnowledgeListDetailQuery();

  useEffect(() => {
    if (selectedKnowledge?.id) {
      getKnowledgeSharingDetail();
    }
  }, [selectedKnowledge]);

  const getKnowledgeSharingDetail = async () => {
    if (selectedKnowledge) {
      await knowledgeSharingDetailFun({ id: selectedKnowledge.id });
    }
  };
  return (
    // <div className="flex flex-col px-3 py-3">
    //   <div className="flex py-1">
    //     <Link to={`/knowledge-sharing`} className="flex space-x-3">
    //       <img src={backarrow} className="w-[10px]" alt="arrow" />
    //       <span className="font-semibold">Knowledge Sharing </span>
    //     </Link>
    //   </div>
    // </div>
    <>
      <div className="flex flex-row items-center space-x-4 p-2 pb-0">
        <img
          src={localIcon.back}
          alt="back"
          className="cursor-pointer"
          onClick={() => navigate("/announcement")}
        />
        <span>Knowledge Sharing</span>
      </div>
      <div className="grid grid-cols-[1fr_3fr] gap-4 p-4">
        <div>
          <AnnouncementInChat
            selectedAnnouncement={selectedKnowledge}
            setSelectedAnnouncement={setSelectedKnowledge}
            announcementList={knowledgeLists}
          />
        </div>
        <div className="over-flow-y-auto custom-scrollbar relative max-h-[calc(100vh-120px)] overflow-hidden rounded-md bg-[color:var(--color-blue-50)] shadow-md">
          <div className="absolute bottom-1 w-full">
            {isLoading ? (
              <div className="flex justify-center py-4">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
              </div>
            ) : knowledgeSharingDetail?.discussion?.id ? (
              <Chat
                id={knowledgeSharingDetail.discussion.id}
                data={knowledgeSharingDetail.discussion}
              />
            ) : (
              <div className="absolute bottom-100 w-full px-4">
                No data available.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default KnowledgeSharingChat;
