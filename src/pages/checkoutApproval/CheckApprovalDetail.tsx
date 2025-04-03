import CheckInOutApprovalDetail from "@/components/CheckInOutApproval/CheckInOutApprovalDetail";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Team Tasks", path: "/team-tasks" },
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
