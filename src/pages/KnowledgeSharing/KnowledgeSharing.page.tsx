import KnowledgeSharing from "@/components/KnowledgeSharing/KnowledgeSharing";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [
  { label: "Knowledge Sharing", path: "/knowledge-sharing" },
];

const KnowledgeSharingPage = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <KnowledgeSharing />
    </>
  );
};

export default KnowledgeSharingPage;
