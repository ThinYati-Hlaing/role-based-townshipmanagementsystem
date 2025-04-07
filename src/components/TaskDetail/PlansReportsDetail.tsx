import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
interface PlansReportsDetailProps {
  selectedTask: any;
  townshipId: number;
}
// import { useGetPlansReportsQuery } from "@/services/endpoints/task.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import LocalIcon from "../../assets/index";
import { useState } from "react";
import { CreatePlansReports } from "../../pages/index";

const PlansReportsDetail: React.FC<PlansReportsDetailProps> = ({
  selectedTask,
  townshipId,
}) => {
  console.log(selectedTask?.report_plan_list, "selectedTask");
  const [showCreatePlan, setShowCreatePlan] = useState(false);
  const [showCreateReport, setShowCreateReport] = useState(false);

  // const {
  //   data: plans,
  //   isLoading,
  //   isError,
  // } = useGetPlansReportsQuery({ id: townshipId });

  const { data: user } = useGetProfileQuery({});

  const handlePlanCreate = () => {
    setShowCreatePlan(true);
  };

  const handleReportCreate = () => {
    setShowCreateReport(true);
  };

  return (
    <div>
      {selectedTask?.report_plan_list?.length > 0 ? (
        <>
          {/* Logged-in User's Plans */}
          {selectedTask?.report_plan_list?.some(
            (plan: any) => plan?.employee?.id === user?.id,
          ) ? (
            selectedTask?.report_plan_list?.map(
              (plan: any, index: number) =>
                plan?.employee?.id === user?.id && (
                  <Accordion className="p-2 pt-0" key={`user-${index}`}>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls={`panel${index}-content`}
                      id={`panel${index}-header`}
                    >
                      <Typography component="span" className="font-bold">
                        {plan?.employee?.name} (You)
                      </Typography>
                    </AccordionSummary>
                    <div className="mb-4 border-b border-b-gray-50"></div>

                    <div className="flex flex-row items-center gap-4">
                      {/* Plan Section */}
                      <div className="w-full rounded-lg bg-[color:var(--color-blue-50)] p-4 shadow-md">
                        <div className="mb-2 flex flex-row justify-between">
                          <p className="font-bold">Plan</p>
                          <img
                            src={LocalIcon.edit}
                            alt=""
                            className="h-6 w-6 cursor-pointer"
                          />
                        </div>
                        <AccordionDetails style={{ padding: "0" }}>
                          <p>{plan?.plans?.description}</p>
                          <p className="text-xs">{plan?.plans?.create_date}</p>
                        </AccordionDetails>
                      </div>

                      {/* Report Section */}
                      <div className="w-full rounded-lg bg-[color:var(--color-green-50)] p-4 shadow-md">
                        <div className="mb-2 flex flex-row justify-between">
                          <span className="font-bold">Report</span>
                          <img
                            src={LocalIcon.edit}
                            alt=""
                            className="h-6 w-6 cursor-pointer"
                          />
                        </div>
                        <AccordionDetails style={{ padding: "0" }}>
                          <p>{plan?.reports?.description}</p>
                          <p className="text-xs">
                            {plan?.reports?.create_date}
                          </p>
                        </AccordionDetails>
                      </div>
                    </div>
                  </Accordion>
                ),
            )
          ) : (
            <Accordion className="p-2 pt-0">
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography component="span" className="font-bold">
                  {user?.name}
                </Typography>
              </AccordionSummary>
              <div className="mb-4 border-b border-b-gray-50"></div>

              <div className="flex flex-row items-center gap-4">
                {/* Plan Section */}
                {!showCreatePlan && (
                  <div className="w-full rounded-lg border-2 border-dashed border-gray-100 p-4 shadow-md">
                    <AccordionDetails style={{ padding: "0" }}>
                      <div
                        className="felx-col flex cursor-pointer items-center justify-center"
                        onClick={handlePlanCreate}
                      >
                        <img src={LocalIcon?.addButton} />
                      </div>
                      <p className="text-center text-gray-50">Create Plan</p>
                    </AccordionDetails>
                  </div>
                )}
                {showCreatePlan && (
                  <CreatePlansReports setShowCreatePlan={setShowCreatePlan} />
                )}

                {/* Report Section */}
                {!showCreateReport && (
                  <div className="w-full rounded-lg border-2 border-dashed border-gray-100 p-4 shadow-md">
                    <AccordionDetails style={{ padding: "0" }}>
                      <div
                        className="felx-col flex cursor-pointer items-center justify-center"
                        onClick={handleReportCreate}
                      >
                        <img src={LocalIcon?.addButton} />
                      </div>
                      <p className="text-center text-gray-50">Create Report</p>
                    </AccordionDetails>
                  </div>
                )}
                {showCreateReport && (
                  <CreatePlansReports setShowCreatePlan={setShowCreateReport} />
                )}
              </div>
            </Accordion>
          )}

          {selectedTask?.report_plan_list?.map((plan: any, index: number) => (
            <Accordion className="p-2 pt-0" key={`other-${index}`}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel-other${index}-content`}
                id={`panel-other${index}-header`}
              >
                <Typography component="span">{plan?.employee?.name}</Typography>
              </AccordionSummary>
              <div className="mb-4 border-b border-b-gray-50"></div>

              <div className="flex flex-row items-center gap-4">
                {/* Plan Section */}
                <div className="w-full rounded-lg bg-[color:var(--color-blue-50)] p-4 shadow-md">
                  <div className="mb-2 flex flex-row justify-between">
                    <p className="font-bold">Plan</p>
                  </div>
                  <AccordionDetails style={{ padding: "0" }}>
                    <p>{plan?.plan?.description}</p>
                    <p className="text-xs">{plan?.plan?.create_date}</p>
                  </AccordionDetails>
                </div>

                {/* Report Section */}
                <div className="w-full rounded-lg bg-[color:var(--color-green-50)] p-4 shadow-md">
                  <div className="mb-2 flex flex-row justify-between">
                    <span className="font-bold">Report</span>
                  </div>
                  <AccordionDetails style={{ padding: "0" }}>
                    <p>{plan?.report?.description}</p>
                    <p className="text-xs">{plan?.report?.create_date}</p>
                  </AccordionDetails>
                </div>
              </div>
            </Accordion>
          ))}
        </>
      ) : (
        <div>No Plans and Reports</div>
      )}
    </div>
  );
};

export default PlansReportsDetail;
