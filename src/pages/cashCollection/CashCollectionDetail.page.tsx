import CashReceiveRecord from "@/components/CashCollections/CashReceive/CashReceiveRecord";
import Breadcrumb from "@/layout/Breadcrumb";

const CashCollectionDetailPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "/cashcollection" },
    { label: "Record Cash Received", path: "/work-item/cashcollectiondetails" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <CashReceiveRecord />
    </>
  );
};

export default CashCollectionDetailPage;
