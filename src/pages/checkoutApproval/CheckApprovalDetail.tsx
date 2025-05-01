import CheckInOutApprovalDetail from "@/components/CheckInOutApproval/CheckInOutApprovalDetail";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Check in-out Approval Details", path: "" },
];

const CheckApprovalDetail = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <CheckInOutApprovalDetail />
    </>
  );
};

export default CheckApprovalDetail;
