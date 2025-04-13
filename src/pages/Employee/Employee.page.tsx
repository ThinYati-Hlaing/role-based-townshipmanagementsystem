import Employee from "@/components/Employee/Employee";
import Breadcrumb from "@/layout/Breadcrumb";
import DefaultLayout from "@/layout/DefaultLayout";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Employee", path: "" },
];

const EmployeePage = () => {
  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <Employee />
    </DefaultLayout>
  );
};

export default EmployeePage;
