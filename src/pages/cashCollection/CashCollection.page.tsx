import CashCollection from "@/components/cashcollection/CashCollection";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";

const CashCollectionPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <CashCollection />
      </WorkItemMenuWrapper>
    </>
  );
};

export default CashCollectionPage;
