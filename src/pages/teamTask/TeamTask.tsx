import { FC, useEffect, useState } from "react";
import SearchableDropdown from "../../components/Dropdowns/SearchableDropdown";
import Button from "../../components/Buttons/Button";
import Task from "../../components/Tasks/Task";
import { useNavigate } from "react-router-dom";
import { useGetEmployeeListsQuery } from "../../services/endpoints/employee.api";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";
import { useGetTownshipsQuery } from "../../services/endpoints/township.api";
import DefaultLayout from "@/layout/DefaultLayout";
import Breadcrumb from "@/layout/Breadcrumb";
import Menubar from "@/layout/sidebar/Menubar";
import { useDebounce } from "@/hooks/useDebounce";

const TeamTask: FC = () => {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [positionId, setPositionId] = useState<number | null>(null);
  const [selectedTownshipId, setSelectedTownshipId] = useState<number | string>(
    "all",
  );
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [employeeId, setEmployeeId] = useState<number | null>(null);
  const [originTaskId, setOriginTaskId] = useState<number | null>(null);
  const debouncedSearchText = useDebounce(searchKeyword, 300);
  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
  });
  console.log(regions, "regions");

  const {
    data: employeeList,
    error,
    isLoading,
  } = useGetEmployeeListsQuery({
    keyword: searchKeyword,
    phone: "",
    township_id: selectedTownshipId,
    position_id: positionId,
    lang: "my",
  });
  console.log(selectedTownshipId, "selectedTownshipId");

  console.log(employeeList, "employeeList");

  const taskParam = {
    employee_id: employeeId,
    status: "",
    page_no: 1,
    per_page: 500,
    my_task: false,
  };
  const { data: taskList } = useGetTaskListsQuery({
    id: selectedTownshipId,
    params: taskParam,
  });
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
    setEmployeeId(selectedOption.id);
  };
  const townshipSelect = (selectedOption: { id: number; township: string }) => {
    setSelectedTownshipId(selectedOption.id);
    setSelectedAddress(selectedOption.township);
  };

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "My Tasks", path: "/team-task" },
  ];

  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-row items-center justify-start gap-2 p-4">
        <label>Region:</label>
        <SearchableDropdown
          options={regions?.data}
          onSelect={townshipSelect}
          placeholder="Regions"
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      </div>
      <Menubar />
      <div className="flex flex-row items-center justify-between p-4">
        <SearchableDropdown
          options={employeeList?.data}
          onSelect={handleSelect}
          placeholder="Employee"
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
        <Button
          onClick={() => {
            navigate("/create");
          }}
          name="Create"
        />
      </div>
      <div className="flex w-full flex-row gap-4 p-4">
        <Task title="To Do" tasks={todoTasks} townshipId={selectedTownshipId} />
        <Task
          title="In Progress"
          tasks={inProgressTasks}
          townshipId={selectedTownshipId}
        />
        <Task title="Done" tasks={doneTasks} townshipId={selectedTownshipId} />
      </div>
    </DefaultLayout>
  );
};

export default TeamTask;
