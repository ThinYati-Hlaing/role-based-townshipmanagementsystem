// import AccordionWrapper from "@/components/Accordion/AccordionWrapper";
// import EmployeeInServiceTable from "./EmployeeInServiceTable";

// interface Props {
//   region: any;
//   activeTab: "InService";
//   accordionId: number;
//   activeAccordionId: number | null;
//   setActiveAccordionId: (id: number | null) => void;
// }
// const EmployeeTable = ({
//   region,
//   activeTab,
//   accordionId,
//   activeAccordionId,
//   setActiveAccordionId,
// }: Props) => {

//   return (
//     <AccordionWrapper
//       title={region?.state + ", " + region.name}
//       total={region?.employee?.length || 0}
//       accordionId={accordionId}
//       activeAccordionId={activeAccordionId}
//       setActiveAccordionId={setActiveAccordionId}
//     >
//       <EmployeeInServiceTable
//         EmployeeLists={region?.employee || []}
//         activeTab={activeTab}
//       />
//     </AccordionWrapper>
//   );
// };

// export default EmployeeTable;
