import CheckInOutApproval from "@/components/CheckInOutApproval/CheckInOutApproval";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Team Tasks", path: "/team-task" },
];

const CheckoutApproval = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <CheckInOutApproval />
      </WorkItemMenuWrapper>
    </>
  );
};

export default CheckoutApproval;
