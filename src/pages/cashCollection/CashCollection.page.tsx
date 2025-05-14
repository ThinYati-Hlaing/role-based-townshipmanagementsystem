import CashCollection from "@/components/CashCollections/CashCollection";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";

const CashCollectionPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "" },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <CashCollection />
      </WorkItemMenuWrapper>
    </div>
  );
};

export default CashCollectionPage;
