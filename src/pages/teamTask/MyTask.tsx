import { Breadcrumb, DefaultLayout, SearchableDropdown } from "../index";
import { useGetTaskListsQuery } from "@/services/endpoints/task.api";
import { useGetTownshipsQuery } from "@/services/endpoints/township.api";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import Task from "@/components/Tasks/Task";

export default function MyTask() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedTownshipId, setSelectedTownshipId] = useState<
    number | string
  >();
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const debouncedSearchText = useDebounce(searchKeyword, 300);

  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
  });
  console.log(regions, "regions");

  const townshipSelect = (selectedOption: {
    id: number;
    township: string;
    state: { id: number; state: string };
  }) => {
    setSelectedTownshipId(selectedOption.id);
    setSelectedAddress(selectedOption.township);
    setSelectedState(selectedOption.state.state);
  };
  const taskParams = {
    page_no: 1,
    per_page: 99999,
    my_task: true,
  };
  const { data: taskList } = useGetTaskListsQuery({
    params: taskParams,
    id: 1,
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

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Team Tasks", path: "/team-task" },
  ];
  return (
    <DefaultLayout>
      <Breadcrumb items={breadcrumbItems} />
      <div className="p-4">
        <div className="mb-4 flex flex-row items-center gap-4">
          <SearchableDropdown
            options={regions?.data}
            onSelect={townshipSelect}
            placeholder="Regions"
            searchKeyword={searchKeyword}
            setSearchKeyword={setSearchKeyword}
          />
        </div>
        <div className="flex flex-row gap-4">
          <Task
            title="To Do"
            tasks={todoTasks}
            townshipId={selectedTownshipId}
          />
          <Task
            title="In Progress"
            tasks={inProgressTasks}
            townshipId={selectedTownshipId}
          />
          <Task
            title="Done"
            tasks={doneTasks}
            townshipId={selectedTownshipId}
          />
        </div>
      </div>
    </DefaultLayout>
  );
}
