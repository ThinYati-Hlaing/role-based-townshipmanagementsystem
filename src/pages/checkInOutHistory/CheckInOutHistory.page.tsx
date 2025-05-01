import CheckInOutHistory from "@/components/CheckInOutHistory/CheckInOutHistory";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";

const CheckInOutHistoryPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Team Tasks", path: "/team-tasks" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <CheckInOutHistory />
      </WorkItemMenuWrapper>
    </>
  );
};

export default CheckInOutHistoryPage;
