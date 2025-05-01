import Announcement from "@/components/Announcement/Announcement";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [{ label: "Announcement", path: "/announcement" }];

export default function AnnouncementPage() {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <Announcement />
    </>
  );
}
