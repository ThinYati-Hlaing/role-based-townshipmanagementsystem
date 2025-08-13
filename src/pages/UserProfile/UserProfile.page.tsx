import UserProfile from "@/components/UserProfile/UserProfile";
import Breadcrumb from "@/layout/Breadcrumb";
import useTranslation from "@/hooks/useTranslation";

const UserProfilePage = () => {
  const { t } = useTranslation();
  const breadcrumbItems = [
    { label: t("Employee"), path: "" },
    { label: t("Profile"), path: "" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <UserProfile />
    </>
  );
};

export default UserProfilePage;
