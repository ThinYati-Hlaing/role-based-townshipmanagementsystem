import Announcement from "@/components/Announcement/Announcement";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [{ label: "Announcement", path: "/announcement" }];

export default function AnnouncementPage() {
  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <Announcement />
    </DefaultLayout>
  );
}
