import Breadcrumb from "../../layout/Breadcrumb";
import DefaultLayout from "../../layout/DefaultLayout";
import WorkItems from "../../components/workItem/WorkItems";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Team Tasks", path: "/team-task" },
];

const WorkItemPage = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItems />
    </>
  );
};

export default WorkItemPage;
