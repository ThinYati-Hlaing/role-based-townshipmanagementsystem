import KnowledgeSharing from "@/components/KnowledgeSharing/KnowledgeSharing";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Createtask", path: "" },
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
