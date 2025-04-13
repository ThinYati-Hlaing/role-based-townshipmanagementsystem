import CheckInOutApprovalDetail from "@/components/CheckInOutApproval/CheckInOutApprovalDetail";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Check in-out Approval Details", path: "" },
];

const CheckApprovalDetail = () => {
  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <CheckInOutApprovalDetail />
    </DefaultLayout>
  );
};

export default CheckApprovalDetail;
