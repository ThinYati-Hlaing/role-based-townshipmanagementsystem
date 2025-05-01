import CheckInOutApproval from "@/components/CheckInOutApproval/CheckInOutApproval";
import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Check in-out Approval", path: "" },
];

const CheckoutApproval = () => {
  return (
    // <DefaultLayout>
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <CheckInOutApproval />
      </WorkItemMenuWrapper>
    </>
    // </DefaultLayout>
  );
};

export default CheckoutApproval;
