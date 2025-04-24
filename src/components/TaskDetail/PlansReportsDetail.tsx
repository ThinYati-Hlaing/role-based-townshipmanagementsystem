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
import {
  CreatePlans,
  CreateReports,
  EditPlans,
  EditReports,
} from "../../pages/index";

const PlansReportsDetail: React.FC<PlansReportsDetailProps> = ({
  selectedTask,
  townshipId,
}) => {
  console.log(selectedTask, "selectedTask");
  const [showCreatePlan, setShowCreatePlan] = useState(false);
  const [showCreateReport, setShowCreateReport] = useState(false);
  const [showEditPlan, setShowEditPlan] = useState(false);
  const [showEditReport, setShowEditReport] = useState(false);

  // const {
  //   data: plans,
  //   isLoading,
  //   isError,
  // } = useGetPlansReportsQuery({ id: townshipId });

  const { data: user } = useGetProfileQuery({});
  console.log(user, "user");

  const handlePlanCreate = () => {
    setShowCreatePlan(true);
  };

  const handleReportCreate = () => {
    setShowCreateReport(true);
  };

  const handlePlanEdit = () => {
    setShowEditPlan(true);
  };

  const handleReportEdit = () => {
    setShowEditReport(true);
  };

  return (
    <div>
      {selectedTask?.report_plan_list?.length > 0 ? (
        <>
          {selectedTask?.report_plan_list?.map((plan: any, index: number) => {
            const isCurrentUser = plan?.employee?.id === user?.id;
            const hasEmptyPlan = !plan?.plan?.description;
            const hasEmptyReport = !plan?.report?.description;

            return (
              <Accordion className="p-2 pt-0" key={`other-${index}`}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel-other${index}-content`}
                  id={`panel-other${index}-header`}
                >
                  <Typography component="span">
                    {plan?.employee?.name}
                    {/* {isCurrentUser && " (You)"} */}
                  </Typography>
                </AccordionSummary>

                <div className="mb-4 border-b border-b-gray-50"></div>

                <div className="flex flex-row items-center gap-4">
                  <div className="w-full rounded-lg bg-[color:var(--color-blue-50)] p-4 shadow-md">
                    <div className="flex flex-row justify-between"></div>
                    <AccordionDetails style={{ padding: "0" }}>
                      {isCurrentUser && hasEmptyPlan && !showCreatePlan ? (
                        <div
                          onClick={handlePlanCreate}
                          className="flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-400 p-4 text-center text-gray-500"
                        >
                          <img src={LocalIcon.addButton} alt="add-plan" />
                          <span>Create Plan</span>
                        </div>
                      ) : (
                        <>
                          {/* <p>{plan?.plan?.description}</p>
                          <p className="text-xs">{plan?.plan?.create_date}</p> */}
                          {!showEditPlan && !hasEmptyPlan && (
                            <>
                              <div className="flex flex-row justify-between">
                                <p className="font-bold">Plan</p>

                                {isCurrentUser && !hasEmptyPlan && (
                                  <img
                                    src={LocalIcon.edit}
                                    alt="edit-plan"
                                    className="cursor-pointer"
                                    onClick={handlePlanEdit}
                                  />
                                )}
                              </div>

                              <div className="flex flex-col gap-2">
                                <p>{plan?.plan?.description}</p>
                                <p className="text-xs">
                                  {plan?.plan?.create_date}
                                </p>
                              </div>
                            </>
                          )}
                          {!showEditPlan && !showCreatePlan && hasEmptyPlan && (
                            <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-gray-400 p-4 text-center text-gray-500">
                              <p>There is no plan.</p>
                            </div>
                          )}
                        </>
                      )}

                      {showCreatePlan && (
                        <CreatePlans
                          setShowCreatePlan={setShowCreatePlan}
                          selectedTask={selectedTask}
                        />
                      )}
                      {showEditPlan && (
                        <EditPlans
                          setShowEditPlan={setShowEditPlan}
                          plan={plan?.plan}
                          taskId={selectedTask?.id}
                        />
                      )}
                    </AccordionDetails>
                  </div>

                  {/* --- REPORT SECTION --- */}
                  <div className="w-full rounded-lg bg-[color:var(--color-green-50)] p-4 shadow-md">
                    <AccordionDetails style={{ padding: "0" }}>
                      {isCurrentUser && hasEmptyReport && !showCreateReport ? (
                        <div
                          onClick={handleReportCreate}
                          className="flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-400 p-4 text-center text-gray-500"
                        >
                          <img src={LocalIcon.addButton} alt="add-report" />
                          <span>Create Report</span>
                        </div>
                      ) : (
                        <>
                          {!showEditReport && !hasEmptyReport && (
                            <>
                              <div className="flex flex-row justify-between">
                                <p className="font-bold">Report</p>
                                {isCurrentUser && !hasEmptyReport && (
                                  <img
                                    src={LocalIcon.edit}
                                    alt="edit-report"
                                    className="cursor-pointer"
                                    onClick={handleReportEdit}
                                  />
                                )}
                              </div>

                              <div className="flex flex-col gap-2">
                                <p>{plan?.report?.description}</p>
                                <p className="text-xs">
                                  {plan?.report?.create_date}
                                </p>
                              </div>
                            </>
                          )}
                          {!showEditReport &&
                            !showCreateReport &&
                            hasEmptyReport && (
                              <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-gray-400 p-4 text-center text-gray-500">
                                <p>There is no report.</p>
                              </div>
                            )}
                        </>
                      )}
                      {showCreateReport && (
                        <CreateReports
                          setShowCreateReport={setShowCreateReport}
                          selectedTask={selectedTask}
                        />
                      )}
                      {showEditReport && (
                        <EditReports
                          setShowEditReport={setShowEditReport}
                          plan={plan?.report}
                          taskId={selectedTask?.id}
                        />
                      )}
                    </AccordionDetails>
                  </div>
                </div>
              </Accordion>
            );
          })}
        </>
      ) : (
        <div>No Plans and Reports</div>
      )}
    </div>
  );
};

export default PlansReportsDetail;
