import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
interface PlansReportsDetailProps {
  selectedTask: any;
  townshipId: number;
}
import { useGetPlansReportsQuery } from "@/services/endpoints/task.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import LocalIcon from "../../assets/index";

const PlansReportsDetail: React.FC<PlansReportsDetailProps> = ({
  selectedTask,
  townshipId,
}) => {
  const {
    data: plans,
    isLoading,
    isError,
  } = useGetPlansReportsQuery({ id: townshipId });

  const { data: user } = useGetProfileQuery({});
  console.log(user, "userrr");

  return (
    <div>
      {plans?.data?.length > 0 ? (
        <>
          {/* Logged-in User's Plans */}
          {plans?.data?.some((plan: any) => plan?.employee?.id === user?.id) ? (
            plans?.data?.map(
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
            // If the logged-in user has no plans, show the "Create Plan & Report" accordion
            <Accordion className="p-2 pt-0">
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="create-panel-content"
                id="create-panel-header"
              >
                <Typography component="span" className="font-bold">
                  Create Plan & Report
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <p>
                  You have no existing plans and reports. Create a new one
                  below:
                </p>
                <button className="mt-2 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
                  Create New Plan
                </button>
              </AccordionDetails>
            </Accordion>
          )}

          {plans?.data?.map((plan: any, index: number) => (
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
                    <p>{plan?.plans?.description}</p>
                    <p className="text-xs">{plan?.plans?.create_date}</p>
                  </AccordionDetails>
                </div>

                {/* Report Section */}
                <div className="w-full rounded-lg bg-[color:var(--color-green-50)] p-4 shadow-md">
                  <div className="mb-2 flex flex-row justify-between">
                    <span className="font-bold">Report</span>
                  </div>
                  <AccordionDetails style={{ padding: "0" }}>
                    <p>{plan?.reports?.description}</p>
                    <p className="text-xs">{plan?.reports?.create_date}</p>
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
