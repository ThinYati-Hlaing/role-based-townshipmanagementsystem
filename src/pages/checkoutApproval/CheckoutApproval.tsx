import CheckInOutApproval from "@/components/CheckInOutApproval/CheckInOutApproval";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Check in-out Approval", path: "" },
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
