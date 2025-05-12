import CashCollectionDetail from "@/components/cashcollection/CashCollectionDetail";
import Breadcrumb from "@/layout/Breadcrumb";

const CashCollectionDetailPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cash-collection" },
    { label: "Cash Received", path: "" },
    { label: "Record Cash Received", path: "" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <CashCollectionDetail />
    </>
  );
};

export default CashCollectionDetailPage;
