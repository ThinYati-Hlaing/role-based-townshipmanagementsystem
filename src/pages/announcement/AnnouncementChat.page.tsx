import AnnouncementChat from "@/components/Announcement/AnnouncementChat";
import Breadcrumb from "@/layout/Breadcrumb";
export default function AnnouncementChatPage() {
  const breadcrumbItems = [{ label: "Announcements", path: "/announcement" }];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <AnnouncementChat />
    </>
  );
}
