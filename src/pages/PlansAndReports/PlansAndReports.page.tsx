import WorkItemMenuWrapper from "@/components/workItem/WorkItemMenuWrapper";
import { useGetPlansReportsQuery } from "@/services/endpoints/task.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import localIcon from "../../assets/index";

export default function PlansAndReportsPage() {
  const { checkInOuttownshipId } = useTownshipStore();
  const plansandReportsParams = {
    per_page: 9999,
  };
  const { data: plansandreports } = useGetPlansReportsQuery({
    id: checkInOuttownshipId,
    params: plansandReportsParams,
  });
  console.log(plansandreports, "plansssss");
  return (
    <WorkItemMenuWrapper>
      <div className="custom-scrollbar max-h-screen overflow-y-auto">
        {plansandreports?.data?.length > 0 ? (
          <div>
            {plansandreports?.data?.map(
              (
                plan: {
                  task: {
                    id: number;
                    title: string;
                  };
                  employee: {
                    id: number;
                    name: string;
                  };
                  reports: {
                    id: number;
                    description: string;
                    create_date: string;
                  };
                  plans: {
                    id: number;
                    description: string;
                    create_date: string;
                  };
                },
                index: number,
              ) => {
                return (
                  <div className="p-2">
                    <Accordion className="p-2 pt-0" key={`other-${index}`}>
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                      >
                        <Typography
                          component="span"
                          className="flex items-center space-x-1"
                        >
                          <span className="block max-w-[200px] truncate">
                            {plan?.task?.title}
                          </span>
                          <span>-</span>
                          <span>{plan?.employee?.name}</span>
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <div className="flex flex-row items-center justify-between space-x-4">
                          <div className="w-full">
                            {Object.keys(plan?.plans || {}).length === 0 ? (
                              <div className="flex h-20 w-full items-center rounded-lg border-2 border-dashed border-gray-100 p-4 text-[color:var(--color-neutral-1)] shadow-md">
                                <img src={localIcon?.noplan} alt="" />
                              </div>
                            ) : (
                              <div className="w-full rounded-lg bg-[color:var(--color-blue-50)] p-4 shadow-md">
                                <span className="font-semibold text-[color:var(--color-neutral-1)]">
                                  Plan
                                </span>{" "}
                                <p>{plan?.plans?.description}</p>
                                <p className="text-sm">
                                  {plan?.plans?.create_date?.toLocaleLowerCase()}
                                </p>
                              </div>
                            )}
                          </div>
                          <div className="w-full">
                            {Object.keys(plan?.reports || {}).length === 0 ? (
                              <div className="flex h-20 w-full items-center rounded-lg border-2 border-dashed border-gray-100 p-4 text-[color:var(--color-neutral-1)] shadow-md">
                                <img src={localIcon?.noreport} alt="" />
                              </div>
                            ) : (
                              <div className="w-full space-y-2 rounded-lg bg-[color:var(--color-blue-50)] p-4 shadow-md">
                                <span className="font-semibold text-[color:var(--color-neutral-1)]">
                                  Report
                                </span>{" "}
                                <p>{plan?.reports?.description}</p>
                                <p className="text-sm">
                                  {plan?.reports?.create_date?.toLocaleLowerCase()}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </AccordionDetails>
                    </Accordion>
                  </div>
                );
              },
            )}
          </div>
        ) : (
          <div>There is no plans and reports</div>
        )}
      </div>
    </WorkItemMenuWrapper>
  );
}
