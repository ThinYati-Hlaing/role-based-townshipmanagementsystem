import CasherCollection from "@/components/CasherCollection/CasherCollection";
import Breadcrumb from "@/layout/Breadcrumb";

const CasherCollectionPage = () => {
  const breadcrumbItems = [
    { label: "Cash Collection", path: "/cashercollection" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <CasherCollection />
    </>
  );
};

export default CasherCollectionPage;
