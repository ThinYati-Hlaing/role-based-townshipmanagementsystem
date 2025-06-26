import TaskDiscussion from "@/components/TaskDetail/TaskDiscussion";
import Breadcrumb from "@/layout/Breadcrumb";
export default function TaskDiscussionPage() {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "My Tasks", path: "/mytasks" },
    { label: "Create Task", path: "/create" },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <TaskDiscussion />
    </>
  );
}
