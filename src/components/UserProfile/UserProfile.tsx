import { useNavigate, useParams } from "react-router-dom";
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

// const Tasks = [
//   {
//     id: 1,
//     title: "Fix the car",
//     description:
//       "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
//     assignor: { name: "U Thet San(Manager)" },
//   },
//   {
//     id: 2,
//     title: "Fix the car",
//     description:
//       "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
//     assignor: { name: "U Thet San(Manager)" },
//   },
//   {
//     id: 3,
//     title: "Fix the car",
//     description:
//       "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet ab praesentium magnam harum! Voluptate, maiores architecto autem animi eveniet nesciunt cum at delectus aut obcaecati natus sequi non omnis quasi. ",
//     assignor: { name: "U Thet San(Manager)" },
//   },
// ];

const UserProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  // console.log("userId", userId);

  const [activeAccordionId, setActiveAccordionId] = useState<number | null>(
    null
  );
  const { data: userProfile } = useGetEmployeeListDetailQuery({
    id: userId,
  });
  const { data: profileData } = useGetProfileQuery({});

  console.log(userProfile, "userProfile");

  const { data: taskList } = useGetTaskListsQuery({
    id: profileData?.township?.id,
    employee_id: userId,
  });
  console.log(taskList, "taskList");

  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do"
  );

  console.log(todoTasks, "todoTasks");
  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress"
  );

  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done"
  );

  return (
    <>
      <div className="flex flex-col w-full">
        <div className="flex m-4">
          <div className="flex space-x-3">
            <span className=" font-semibold">{`${userProfile?.name}'s Profile`}</span>
          </div>
        </div>

        <div className=" flex justify-between align-center border border-[#888888] rounded-lg bg-white px-3 py-2 mx-4">
          <div className="flex flex-col">
            <div className="flex gap-3 mb-2">
              <img
                src={userProfile?.image}
                className="w-[80px] h-[80px] rounded-full"
                alt="profile"
              />
              <div className="flex flex-col">
                <p className="mb-2">
                  {`${userProfile?.name} (${userProfile?.user_role?.name})`}
                </p>
                <div className="flex justify-center items-center space-x-4">
                  <div className="flex space-x-2">
                    <img src={phonecall} className="" alt="phonenumber" />
                    <span>{userProfile?.phone}</span>
                  </div>
                  <div className="flex space-x-2">
                    <img src={email} className="" alt="email" />
                    <span>{userProfile?.email}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex space-x-12">
                <p className="font-semibold text-sm">Status</p>
                {}
              </div>

              <div className="flex space-x-14">
                <p className="font-semibold text-sm">Viber</p>
                <p className="text-gray-700 text-sm">{`- ${userProfile?.viber}`}</p>
              </div>
              <div className="flex space-x-8">
                <p className="font-semibold text-sm">Address</p>
                <p className="text-gray-700 text-sm">
                  {`-  
                   ${userProfile?.address}`}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col px-4 py-2 gap-2">
            <button
              onClick={() => navigate("/customers")}
              className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer"
            >
              <img src={customer} alt="customer" />
              <span className="text-md text-[#00763A]">Customers</span>
            </button>
            <button
              onClick={() => navigate("/checkInOut")}
              className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer"
            >
              <img src={checkdone} alt="checkdone" />
              <span className="text-md text-[#00763A]">Check In/Out</span>
            </button>
            <button
              onClick={() => navigate("/vehicle")}
              className="flex border-2 border-[#00763A] px-3 py-1.5 space-x-1 rounded-xl cursor-pointer"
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
            total={userProfile?.history?.length || 0}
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
                  {(userProfile?.history?.length ?? 0) > 0 &&
                    userProfile?.history?.map(
                      (
                        profile: {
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
                            {profile?.user_role?.name}
                          </td>
                          <td className="border border-gray-300 px-3">
                            {profile?.effective_date}
                          </td>
                          <td className="border border-gray-300 px-3">
                            {`${profile?.state},${profile?.township?.name}`}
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
            <Task title="To Do" tasks={todoTasks} />
            <Task title="In Progress" tasks={inProgressTasks} />
            <Task title="Done" tasks={doneTasks} />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;
