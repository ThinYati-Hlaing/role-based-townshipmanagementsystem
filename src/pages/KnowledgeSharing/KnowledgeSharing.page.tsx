import KnowledgeSharing from "@/components/KnowledgeSharing/KnowledgeSharing";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Createtask", path: "" },
];

const KnowledgeSharingPage = () => {
  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <KnowledgeSharing />
    </DefaultLayout>
  );
};

export default KnowledgeSharingPage;
