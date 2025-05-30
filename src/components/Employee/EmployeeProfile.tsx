import { Breadcrumb } from "@/pages";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import backarrow from "../../assets/images/icon/backarrow.svg";
import phonecall from "../../assets/images/icon/phone.svg";
import email from "../../assets/images/icon/email.svg";
import AccordionWrapper from "../Accordion/AccordionWrapper";
import customer from "../../assets/images/icon/people.svg";
import checkdone from "../../assets/images/icon/checkdone.svg";
import vehicle from "../../assets/images/icon/vehicle.svg";
import { useGetEmployeeListDetailQuery } from "@/services/endpoints/employeeList.api";
import { useState } from "react";
import Task from "@/components/Tasks/Task";
import { useGetTaskListsQuery } from "@/services/endpoints/task.api";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Employee Profile", path: "" },
];

const Tasks = [
  {
    id: 1,
    title: "Fix the car",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
    assignor: { name: "U Thet San(Manager)" },
  },
  {
    id: 2,
    title: "Fix the car",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
    assignor: { name: "U Thet San(Manager)" },
  },
  {
    id: 3,
    title: "Fix the car",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
    assignor: { name: "U Thet San(Manager)" },
  },
];

const EmployeeProfile = () => {
  const { employeeId, regionId } = useParams();

  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status");
  const regionParam = searchParams.get("region");

  const navigate = useNavigate();

  const [activeAccordionId, setActiveAccordionId] = useState<number | null>(
    null
  );
  const { data: employeeProfile } = useGetEmployeeListDetailQuery({
    id: employeeId,
  });

  console.log("employeeProfile", employeeProfile);

  const { data: taskList } = useGetTaskListsQuery({
    id: regionParam,
    params: { employee_id: employeeId },
  });

  console.log("id", regionId);
  console.log("employeeId", employeeId);

  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do"
  );

  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress"
  );

  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done"
  );

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex w-full flex-col">
        <div className="m-4 flex">
          <Link to={"/employee"} className="flex space-x-3">
            <img src={backarrow} className="w-2.5" alt="arrow" />
            <span className="font-semibold">{`${employeeProfile?.name}'s Profile`}</span>
          </Link>
        </div>

        <div className="align-center mx-4 flex justify-between rounded-lg border border-[#888888] bg-white px-3 py-2">
          <div className="flex flex-col">
            <div className="mb-2 flex gap-3">
              <img
                src={employeeProfile?.image}
                className="h-[80px] w-[80px] rounded-full"
                alt="profile"
              />
              <div className="flex flex-col">
                <p className="mb-2">
                  {`${employeeProfile?.name} (${employeeProfile?.user_role?.name})`}
                </p>
                <div className="flex space-x-4">
                  {employeeProfile?.phone && (
                    <div className="flex space-x-2">
                      <img
                        src={phonecall}
                        className="size-5"
                        alt="phonenumber"
                      />
                      <a
                        href={`tel:${employeeProfile?.phone}`}
                        className=" hover:underline"
                      >
                        {employeeProfile?.phone}
                      </a>
                    </div>
                  )}
                  {employeeProfile?.email && (
                    <div className="flex space-x-2">
                      <img src={email} className="size-5" alt="email" />
                      <a
                        href={`mailto:${employeeProfile?.email}`}
                        className=" hover:underline"
                      >
                        {employeeProfile?.email}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex space-x-12">
                <p className="text-sm font-semibold">Status</p>
                {statusParam === "In Service" ? (
                  <p className="text-sm text-gray-700">{"- " + statusParam}</p>
                ) : (
                  <p className="text-sm text-red-500">{"- " + statusParam}</p>
                )}
              </div>

              <div className="flex space-x-14">
                <p className="text-sm font-semibold">Viber</p>
                <p className="text-sm text-gray-700">{`- ${employeeProfile?.viber}`}</p>
              </div>
              <div className="flex space-x-8">
                <p className="text-sm font-semibold">Address</p>
                <p className="text-sm text-gray-700">
                  {`-  
                  ${employeeProfile?.address}`}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 px-4 py-2">
            <button
              onClick={() =>
                navigate(
                  `/customers?created_by_id=${employeeId}&region=${regionParam}`
                )
              }
              className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5"
            >
              <img src={customer} alt="customer" />
              <span className="text-md text-[#00763A]">Customers</span>
            </button>
            <button
              onClick={() =>
                navigate(
                  `/checkinout?employeeId=${employeeId}&region=${regionParam}`
                )
              }
              className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5"
            >
              <img src={checkdone} alt="checkdone" />
              <span className="text-md text-[#00763A]">Check In/Out</span>
            </button>
            <button
              onClick={() => navigate(`/vehicles?region=${regionParam}`)}
              className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5"
            >
              <img src={vehicle} alt="vehicle" />
              <span className="text-md text-[#00763A]">Vehicles</span>
            </button>
          </div>
        </div>

        <div className="px-3 py-2">
          <AccordionWrapper
            isOpen={activeAccordionId === 1}
            onToggle={() =>
              setActiveAccordionId((prev) => (prev === 1 ? null : 1))
            }
            title="Employee History"
            total={employeeProfile?.history?.length || 0}
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="w-32 border border-gray-300 p-3">No</th>
                    <th className="w-2/4 border border-gray-300 p-3">
                      Position
                    </th>
                    <th className="w-1/3 border border-gray-300 p-3">Date</th>
                    <th className="w-4/4 border border-gray-300 p-3">Region</th>
                  </tr>
                </thead>
                <tbody>
                  {(employeeProfile?.history?.length ?? 0) > 0 &&
                    employeeProfile?.history?.map(
                      (
                        history: {
                          id: string;
                          user_role: { name: string };
                          effective_date: string;
                          state: string;
                          township: { name: string };
                        },
                        index
                      ) => (
                        <tr
                          key={index}
                          className="hover:bg-(--sidebar-primary-foreground)"
                        >
                          <td className="items-start border border-gray-300 px-3 py-3">
                            {index + 1}
                          </td>
                          <td className="border border-gray-300 px-3">
                            {history?.user_role.name}
                          </td>
                          <td className="border border-gray-300 px-3">
                            {history?.effective_date}
                          </td>
                          <td className="border border-gray-300 px-3">
                            {`${history?.state},${history?.township?.name}`}
                          </td>
                        </tr>
                      )
                    )}
                </tbody>
              </table>
            </div>
          </AccordionWrapper>
        </div>

        <div className="flex flex-col gap-4">
          <h6 className="px-2">Tasks</h6>
          <div className="flex flex-row gap-4">
            <Task title="To Do" tasks={todoTasks} townshipId={Tasks[0].id} />
            <Task
              title="In Progress"
              tasks={inProgressTasks}
              townshipId={Tasks[1].id}
            />
            <Task title="Done" tasks={doneTasks} townshipId={Tasks[2].id} />
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeProfile;
