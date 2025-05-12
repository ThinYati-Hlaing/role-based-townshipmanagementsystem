import CashCollection from "@/components/cashcollection/CashCollection";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";

const CashCollectionPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
<<<<<<< HEAD
    { label: "Cash Collection", path: "/cashcollection" },
=======
    { label: "Team Tasks", path: "/team-tasks" },
>>>>>>> 4bda68e9e8d1d9cca9b1d9d8b8c28c89b32cfaee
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
