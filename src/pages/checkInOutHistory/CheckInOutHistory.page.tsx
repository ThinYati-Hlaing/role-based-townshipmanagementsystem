import CheckInOutHistory from "@/components/CheckInOutHistory/CheckInOutHistory";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const CheckInOutHistoryPage = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Team Tasks", path: "/team-tasks" },
  ];

  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <CheckInOutHistory />
    </DefaultLayout>
  );
};

export default CheckInOutHistoryPage;
