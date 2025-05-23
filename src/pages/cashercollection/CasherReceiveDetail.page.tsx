import CasherReceiveDetail from "@/components/CasherCollection/CasherReceiveDetail";
import Breadcrumb from "@/layout/Breadcrumb";

const CasherReceiveDetailPage = () => {
  const breadcrumbItems = [
    { label: "Cash Collection", path: "/cashercollection" },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <CasherReceiveDetail />
    </div>
  );
};

export default CasherReceiveDetailPage;
