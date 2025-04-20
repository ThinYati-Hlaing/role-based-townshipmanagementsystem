import AccordionWrapper from "@/components/Accordion/AccordionWrapper";
import EmployeeInServiceTable from "./EmployeeInServiceTable";
import { useGetEmployeeListQuery } from "@/services/endpoints/employeeList.api";

interface Props {
  region: any;
  searchText: string;
}
const EmployeeTable = ({ region, searchText }: Props) => {
  const { data: employeeData, isLoading } = useGetEmployeeListQuery({
    keyword: searchText,
    township_id: region.id,
  });

  return (
    <AccordionWrapper
      title={region?.state?.state + ", " + region.township}
      total={employeeData?.data?.length || 0}
    >
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <EmployeeInServiceTable EmployeeLists={employeeData?.data || []} />
      )}
    </AccordionWrapper>
  );
};

export default EmployeeTable;
