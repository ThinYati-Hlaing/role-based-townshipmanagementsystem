import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
interface PlanTypes {
  employee: {
    id: number;
    name: string;
  };
  plan: {
    id: number;
    description: string;
    create_date: string;
  };
  report: {
    id: number;
    description: string;
    create_date: string;
  };
}
interface PlansReportsDetailProps {
  selectedTask: any;
  townshipId: number;
}
// import { useGetPlansReportsQuery } from "@/services/endpoints/task.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import LocalIcon from "../../assets/index";
import { useState } from "react";
import { CreatePlans, CreateReports, EditPlans, EditReports } from "../index";

const PlansReportsDetail: React.FC<PlansReportsDetailProps> = ({
  selectedTask,
  townshipId,
}) => {
  const [creatingPlanUserId, setCreatingPlanUserId] = useState<number | null>(
    null,
  );
  const [editingPlanUserId, setEditingPlanUserId] = useState<number | null>(
    null,
  );
  const [creatingReportUserId, setCreatingReportUserId] = useState<
    number | null
  >(null);
  const [editingReportUserId, setEditingReportUserId] = useState<number | null>(
    null,
  );

  console.log(townshipId, "townshipId");

  const { data: user } = useGetProfileQuery({});
  console.log(user, "user");
  const handlePlanCreate = (userId: number) => setCreatingPlanUserId(userId);
  const handleReportCreate = (userId: number) =>
    setCreatingReportUserId(userId);
  const handlePlanEdit = (userId: number) => setEditingPlanUserId(userId);
  const handleReportEdit = (userId: number) => setEditingReportUserId(userId);

  const handleCancelPlanCreate = () => setCreatingPlanUserId(null);
  const handleCancelReportCreate = () => setCreatingReportUserId(null);
  const handleCancelPlanEdit = () => setEditingPlanUserId(null);
  const handleCancelReportEdit = () => setEditingReportUserId(null);

  // const handlePlanCreate = () => {
  //   setShowCreatePlan(true);
  // };

  // const handleReportCreate = () => {
  //   setShowCreateReport(true);
  // };

  // const handlePlanEdit = () => {
  //   setShowEditPlan(true);
  // };

  // const handleReportEdit = () => {
  //   setShowEditReport(true);
  // };

  return (
    <div>
      {selectedTask?.report_plan_list?.length > 0 ? (
        <>
          {selectedTask?.report_plan_list?.map(
            (plan: PlanTypes, index: number) => {
              const isCurrentUser = plan?.employee?.id === user?.id;
              const hasEmptyPlan = !plan?.plan?.description;
              const hasEmptyReport = !plan?.report?.description;

              const isCreatingPlan = creatingPlanUserId === plan.employee.id;
              const isEditingPlan = editingPlanUserId === plan.employee.id;
              const isCreatingReport =
                creatingReportUserId === plan.employee.id;
              const isEditingReport = editingReportUserId === plan.employee.id;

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
                        {isCurrentUser && hasEmptyPlan && !isCreatingPlan ? (
                          <div
                            onClick={() => handlePlanCreate(plan?.employee?.id)}
                            className="flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-400 p-4 text-center text-gray-500"
                          >
                            <img src={LocalIcon.addButton} alt="add-plan" />
                            <span>Create Plan</span>
                          </div>
                        ) : (
                          <>
                            {/* <p>{plan?.plan?.description}</p>
                          <p className="text-xs">{plan?.plan?.create_date}</p> */}
                            {!isEditingPlan && !hasEmptyPlan && (
                              <>
                                <div className="flex flex-row justify-between">
                                  <p className="font-bold">Plan</p>

                                  {isCurrentUser && !hasEmptyPlan && (
                                    <img
                                      src={LocalIcon.edit}
                                      alt="edit-plan"
                                      className="cursor-pointer"
                                      onClick={() =>
                                        handlePlanEdit(plan?.employee?.id)
                                      }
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
                            {!isEditingPlan &&
                              !isCreatingPlan &&
                              hasEmptyPlan && (
                                <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-gray-400 p-4 text-center text-gray-500">
                                  <p>There is no plan.</p>
                                </div>
                              )}
                          </>
                        )}

                        {isCreatingPlan && (
                          <CreatePlans
                            setShowCreatePlan={handleCancelPlanCreate}
                            selectedTask={selectedTask}
                          />
                        )}
                        {isEditingPlan && (
                          <EditPlans
                            setShowEditPlan={handleCancelPlanEdit}
                            plan={plan?.plan}
                            // taskId={selectedTask?.id}
                          />
                        )}
                      </AccordionDetails>
                    </div>

                    {/* --- REPORT SECTION --- */}
                    <div className="w-full rounded-lg bg-[color:var(--color-green-50)] p-4 shadow-md">
                      <AccordionDetails style={{ padding: "0" }}>
                        {isCurrentUser &&
                        hasEmptyReport &&
                        !isCreatingReport ? (
                          <div
                            onClick={() =>
                              handleReportCreate(plan?.employee?.id)
                            }
                            className="flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-400 p-4 text-center text-gray-500"
                          >
                            <img src={LocalIcon.addButton} alt="add-report" />
                            <span>Create Report</span>
                          </div>
                        ) : (
                          <>
                            {!isEditingReport && !hasEmptyReport && (
                              <>
                                <div className="flex flex-row justify-between">
                                  <p className="font-bold">Report</p>
                                  {isCurrentUser && !hasEmptyReport && (
                                    <img
                                      src={LocalIcon.edit}
                                      alt="edit-report"
                                      className="cursor-pointer"
                                      onClick={() =>
                                        handleReportEdit(plan?.employee?.id)
                                      }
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
                            {!isEditingReport &&
                              !isCreatingReport &&
                              hasEmptyReport && (
                                <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-gray-400 p-4 text-center text-gray-500">
                                  <p>There is no report.</p>
                                </div>
                              )}
                          </>
                        )}
                        {isCreatingReport && (
                          <CreateReports
                            setShowCreateReport={handleCancelReportCreate}
                            selectedTask={selectedTask}
                          />
                        )}
                        {isEditingReport && (
                          <EditReports
                            setShowEditReport={handleCancelReportEdit}
                            plan={plan?.report}
                            taskId={selectedTask?.id}
                          />
                        )}
                      </AccordionDetails>
                    </div>
                  </div>
                </Accordion>
              );
            },
          )}
        </>
      ) : (
        <div>No Plans and Reports</div>
      )}
    </div>
  );
};

export default PlansReportsDetail;
