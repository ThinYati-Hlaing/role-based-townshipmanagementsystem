import { Breadcrumb } from "../../pages/index";
import { Link, useParams, useSearchParams } from "react-router-dom";
import backarrow from "../../assets/images/icon/backarrow.svg";
import phonecall from "../../assets/images/icon/phone.svg";
import email from "../../assets/images/icon/email.svg";
import AccordionWrapper from "../Accordion/AccordionWrapper";
import customer from "../../assets/images/icon/people.svg";
import checkdone from "../../assets/images/icon/checkdone.svg";
import vehicle from "../../assets/images/icon/vehicle.svg";
import Task from "../Tasks/Task";
import { useGetEmployeeListDetailQuery } from "@/services/endpoints/employeeList.api";
import { useState } from "react";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "Employee Profile", path: "" },
];

const EmployeeHistory = [
  {
    id: 1,
    position: "Employee",
    date: "12.2.2023",
    region: "Yangon, Mingalaton",
  },
  {
    id: 2,
    position: "Employee",
    date: "12.2.2023",
    region: "Yangon, Mingalaton",
  },
  {
    id: 3,
    position: "Employee",
    date: "12.2.2023",
    region: "Yangon, Mingalaton",
  },
  {
    id: 4,
    position: "Employee",
    date: "12.2.2023",
    region: "Yangon, Mingalaton",
  },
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
  const { employeeId } = useParams();

  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status");

  const [activeAccordionId, setActiveAccordionId] = useState<number | null>(
    null,
  );
  const { data: employeeProfile } = useGetEmployeeListDetailQuery({
    id: employeeId,
  });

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
                <div className="flex items-center justify-center space-x-4">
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
                <p className="text-sm font-semibold">Status</p>
                {statusParam === "InService" ? (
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
            <button className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5">
              <img src={customer} alt="customer" />
              <span className="text-md text-[#00763A]">Customers</span>
            </button>
            <button className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5">
              <img src={checkdone} alt="checkdone" />
              <span className="text-md text-[#00763A]">Check In/Out</span>
            </button>
            <button className="flex cursor-pointer space-x-1 rounded-xl border-2 border-[#00763A] px-3 py-1.5">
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
            total={EmployeeHistory.length || 0}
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
                  {EmployeeHistory.map((history, index) => (
                    <tr
                      key={index}
                      className="hover:bg-(--sidebar-primary-foreground)"
                    >
                      <td className="items-start border border-gray-300 px-3 py-3">
                        {history.id}
                      </td>
                      <td className="border border-gray-300 px-3">
                        {history.position}
                      </td>
                      <td className="border border-gray-300 px-3">
                        {history.date}
                      </td>
                      <td className="border border-gray-300 px-3">
                        {history.region}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionWrapper>
        </div>

        <div className="flex flex-col gap-4">
          <h6 className="px-2">Tasks</h6>
          <div className="flex flex-row gap-4">
            <Task title="To Do" tasks={Tasks} townshipId={Tasks[0].id} />
            <Task title="In Progress" tasks={Tasks} townshipId={Tasks[1].id} />
            <Task title="Done" tasks={Tasks} townshipId={Tasks[2].id} />
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeProfile;
