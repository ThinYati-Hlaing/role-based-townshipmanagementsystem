import { useParams } from "react-router-dom";
import { useGetCustomerDetailQuery } from "@/services/endpoints/customer.api";
import localIcon from "../../assets/index";
import CustomerDetailBanner from "@/components/Customers/CustomerDetailBanner";
import { useGetTaskListsQuery } from "@/services/endpoints/task.api";
import CustomerRelatedTasks from "@/components/Customers/CustomerRelatedTasks";
import { useState } from "react";

export default function CustomerDetail() {
  const { id } = useParams();
  const [customerDeleteModal, setCustomerDeleteModal] = useState(false);

  const { data: customerDetail } = useGetCustomerDetailQuery({ id: id });
  console.log(customerDetail, "customerrrrrr");

  const taskParams = {
    // page_no: 1,
    per_page: 99999,
    customer_id: id,
  };

  const { data: taskList } = useGetTaskListsQuery({
    id: "all",
    params: taskParams,
  });
  console.log(taskList?.data, "taskList....");

  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do",
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress",
  );
  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done",
  );

  const customerDeleteHandler = () => {
    setCustomerDeleteModal(true);
  };
  return (
    <div className="p-4">
      <div className="mb-2 flex flex-row items-center justify-start gap-4">
        <img
          src={localIcon.back}
          onClick={() => window.history.back()}
          className="cursor-pointer"
        />
        <span>Customer Information</span>
      </div>
      <div className="mb-4">
        <CustomerDetailBanner
          customerDetail={customerDetail}
          customerDeleteModal={customerDeleteModal}
          customerDeleteHandler={customerDeleteHandler}
        />
      </div>
      <span className="sub-title-3 font-bold">Customer Tasks</span>
      <div className="mt-4 flex flex-row gap-4">
        <div className="w-full">
          <CustomerRelatedTasks tasks={todoTasks} title="To Do" />
        </div>
        <div className="w-full">
          <CustomerRelatedTasks tasks={inProgressTasks} title="In Progress" />
        </div>
        <div className="w-full">
          <CustomerRelatedTasks tasks={doneTasks} title="Done" />
        </div>
      </div>
    </div>
  );
}
