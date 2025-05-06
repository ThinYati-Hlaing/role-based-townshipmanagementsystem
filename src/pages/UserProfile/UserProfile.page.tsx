import UserProfile from "@/components/UserProfile/UserProfile";
import Breadcrumb from "@/layout/Breadcrumb";
const breadcrumbItems = [
  { label: "Employee", path: "" },
  { label: "Profile ", path: "" },
];

const UserProfilePage = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <UserProfile />
    </>
  );
};

export default UserProfilePage;
