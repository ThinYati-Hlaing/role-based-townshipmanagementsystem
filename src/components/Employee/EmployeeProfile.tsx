import { Breadcrumb } from "@/pages";
import { Link, useParams, useSearchParams } from "react-router-dom";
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
import { useGetProfileQuery } from "@/services/endpoints/auth.api";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Employee Profile", path: "" },
];

// const EmployeeHistory = [
//   {
//     id: 1,
//     position: "Employee",
//     date: "12.2.2023",
//     region: "Yangon, Mingalaton",
//   },
//   {
//     id: 2,
//     position: "Employee",
//     date: "12.2.2023",
//     region: "Yangon, Mingalaton",
//   },
//   {
//     id: 3,
//     position: "Employee",
//     date: "12.2.2023",
//     region: "Yangon, Mingalaton",
//   },
//   {
//     id: 4,
//     position: "Employee",
//     date: "12.2.2023",
//     region: "Yangon, Mingalaton",
//   },
// ];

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
  const { employeeId } = useParams();

  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status");

  const [activeAccordionId, setActiveAccordionId] = useState<number | null>(
    null
  );
  const { data: employeeProfile } = useGetEmployeeListDetailQuery({
    id: employeeId,
  });

  const { data: profileData } = useGetProfileQuery({});

  const { data: taskList } = useGetTaskListsQuery({
    id: profileData?.township?.id,
    employee_id: employeeId,
  });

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
      <div className="flex flex-col w-full">
        <div className="flex m-4">
          <Link to={"/employee"} className="flex space-x-3">
            <img src={backarrow} className="w-2.5" alt="arrow" />
            <span className=" font-semibold">{`${employeeProfile?.name}'s Profile`}</span>
          </Link>
        </div>

        <div className=" flex justify-between align-center border border-[#888888] rounded-lg bg-white px-3 py-2 mx-4">
          <div className="flex flex-col">
            <div className="flex gap-3 mb-2">
              <img
                src={employeeProfile?.image}
                className="w-[80px] h-[80px] rounded-full"
                alt="profile"
              />
              <div className="flex flex-col">
                <p className="mb-2">
                  {`${employeeProfile?.name} (${employeeProfile?.user_role?.name})`}
                </p>
                <div className="flex justify-center items-center space-x-4">
                  <div className="flex space-x-2">
                    <img src={phonecall} className="" alt="phonenumber" />
                    <span>{employeeProfile?.phone}</span>
                  </div>
                  <div className="flex space-x-2">
                    <img src={email} className="" alt="email" />
                    <span>{employeeProfile?.email}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex space-x-12">
                <p className="font-semibold text-sm">Status</p>
                {statusParam === "InService" ? (
                  <p className="text-gray-700 text-sm">{"- " + statusParam}</p>
                ) : (
                  <p className=" text-sm text-red-500">{"- " + statusParam}</p>
                )}
              </div>

              <div className="flex space-x-14">
                <p className="font-semibold text-sm">Viber</p>
                <p className="text-gray-700 text-sm">{`- ${employeeProfile?.viber}`}</p>
              </div>
              <div className="flex space-x-8">
                <p className="font-semibold text-sm">Address</p>
                <p className="text-gray-700 text-sm">
                  {`-  
                  ${employeeProfile?.address}`}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col px-4 py-2 gap-2">
            <button className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer">
              <img src={customer} alt="customer" />
              <span className="text-md text-[#00763A]">Customers</span>
            </button>
            <button className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer">
              <img src={checkdone} alt="checkdone" />
              <span className="text-md text-[#00763A]">Check In/Out</span>
            </button>
            <button className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer">
              <img src={vehicle} alt="vehicle" />
              <span className="text-md text-[#00763A]">Vehicles</span>
            </button>
          </div>
        </div>

        <div className="px-3 py-2">
          <AccordionWrapper
            // accordionId={1}
            isOpen={activeAccordionId === 1}
            onToggle={() =>
              setActiveAccordionId((prev) => (prev === 1 ? null : 1))
            }
            title="Employee History"
            total={employeeProfile?.history?.length || 0}
          >
            <div className="overflow-x-auto ">
              <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="border border-gray-300 p-3 w-32">No</th>
                    <th className="border border-gray-300 p-3 w-2/4">
                      Position
                    </th>
                    <th className="border border-gray-300 p-3 w-1/3">Date</th>
                    <th className="border border-gray-300 p-3 w-4/4">Region</th>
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
                          <td className=" border border-gray-300 px-3 py-3 items-start">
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
