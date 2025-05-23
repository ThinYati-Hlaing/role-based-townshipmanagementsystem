import CasherRemittanceDetail from "@/components/CasherCollection/CasherRemittanceDetail";
import Breadcrumb from "@/layout/Breadcrumb";

const CasherRemittanceDetailPage = () => {
  const breadcrumbItems = [
    { label: "Cash Collection", path: "/cashercollection" },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <CasherRemittanceDetail />
    </div>
  );
};

export default CasherRemittanceDetailPage;
