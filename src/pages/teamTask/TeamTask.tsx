import { FC, useState } from "react";
import SearchableDropdown from "../../components/Dropdowns/SearchableDropdown";
import Button from "../../components/Buttons/Button";
import Task from "../../components/Tasks/Task";
import { useNavigate } from "react-router-dom";
import { useGetEmployeeListsQuery } from "../../services/endpoints/employee.api";
import { useGetProductListsQuery } from "../../services/endpoints/product.api";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";

const TeamTask: FC = () => {
  const navigate = useNavigate();
  const [searckKeyword, setSearchKeyword] = useState("");
  let productParam = {
    category_id: 1,
    lang: "my",
    page_no: 1,
    per_page: 500,
    keyword: "",
  };

  const { data: productList } = useGetProductListsQuery(productParam);
  console.log(productList, "productList");

  const employeeParam = {
    keyword: searckKeyword,
    phone: "091233323",
    township_id: 31,
    position_id: 1,
    lang: "my",
  };

  const {
    data: employeeList,
    error,
    isLoading,
  } = useGetEmployeeListsQuery(employeeParam);
  console.log(employeeList?.data, "employeeList");

  const taskParam = {
    employee_id: 2165,
    status: "in_progress",
    page_no: 1,
    per_page: 500,
    origin_task_id: 6,
  };
  const { data: taskList } = useGetTaskListsQuery({ id: 1, param: taskParam });
  console.log(taskList, "taskList");

  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do",
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress",
  );
  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done",
  );

  const handleSelect = (selectedOption: { id: number; name: string }) => {
    console.log("Selected:", selectedOption);
  };

  return (
    <div>
      <div className="mb-4 flex flex-row items-center justify-between">
        <SearchableDropdown
          options={employeeList}
          onSelect={handleSelect}
          placeholder="Employee"
          searchKeyword={searckKeyword}
          setSearchKeyword={setSearchKeyword}
        />
        <Button
          onClick={() => {
            navigate("/create");
            console.log("Create");
          }}
          name="Create"
        />
      </div>
      <div className="flex w-full flex-row gap-4">
        <Task title="To Do" tasks={todoTasks} />
        <Task title="In Progress" tasks={inProgressTasks} />
        <Task title="Done" tasks={doneTasks} />
      </div>
    </div>
  );
};

export default TeamTask;
