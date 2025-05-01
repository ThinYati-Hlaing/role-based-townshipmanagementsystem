import Employee from "@/components/Employee/Employee";
import Breadcrumb from "@/layout/Breadcrumb";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Employee", path: "" },
];

const EmployeePage = () => {
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <Employee />
    </>
  );
};

export default EmployeePage;
