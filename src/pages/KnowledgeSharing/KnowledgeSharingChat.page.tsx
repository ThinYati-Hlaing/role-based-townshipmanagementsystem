import KnowledgeSharingChat from "@/components/KnowledgeSharing/KnowledgeSharingChat";
import Breadcrumb from "@/layout/Breadcrumb";

const KnowledgeSharingChatPage = () => {
  const breadcrumbItems = [
    { label: "Knowledge Sharing", path: "/knowledge-sharing" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
        <KnowledgeSharingChat />
    </>
  );
};

export default KnowledgeSharingChatPage;
