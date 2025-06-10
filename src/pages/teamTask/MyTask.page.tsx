import { Breadcrumb } from "../index";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";
// import { useGetTownshipsQuery } from "../../services/endpoints/township.api";
// import { useState } from "react";
// import { useDebounce } from "../../hooks/useDebounce";
import Task from "../../components/Tasks/Task";
import { useTownshipStore } from "../../store/useTownshipStore";
import WorkItemMenuWrapper from "../../components/workItem/WorkItemMenuWrapper";

export default function MyTask() {
  // const [searchKeyword, setSearchKeyword] = useState("");
  // const debouncedSearchText = useDebounce(searchKeyword, 300);
  // const {
  //   id: selectedTownshipId,
  //   address: selectedAddress,
  //   state: selectedState,
  // } = townshipStore();
  const { checkInOuttownshipId } = useTownshipStore();

  // const { data: regions } = useGetTownshipsQuery({
  //   keyword: debouncedSearchText,
  // });

  // const townshipSelect = (selectedOption: {
  //   id: number;
  //   township: string;
  //   state: { id: number; state: string };
  // }) => {
  //   setTownship({
  //     id: selectedOption.id,
  //     address: selectedOption.township,
  //     state: selectedOption.state.state,
  //   });
  // };

  const taskParams = {
    page_no: 1,
    per_page: 99999,
    my_task: true,
  };
  const { data: taskList } = useGetTaskListsQuery({
    params: taskParams,
    id: checkInOuttownshipId ? checkInOuttownshipId : "all",
  });
  console.log(taskList, "taskList");
  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do"
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress"
  );
  console.log(inProgressTasks?.has_task_update, "inProgressTasks");
  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done"
  );
  console.log(todoTasks, "todoTasks");
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Team Tasks", path: "/team-task" },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="p-4">
        {/* <div className="mb-4 flex flex-row items-center gap-4">
          <SearchableDropdown
            options={regions?.data}
            onSelect={townshipSelect}
            placeholder="Regions"
            searchKeyword={searchKeyword}
            setSearchKeyword={setSearchKeyword}
          />
        </div> */}
        <WorkItemMenuWrapper>
          <div className="mt-2 flex flex-row gap-4">
            <Task
              title="To Do"
              tasks={todoTasks}
              townshipId={checkInOuttownshipId}
              // address={selectedAddress}
              // state={selectedState}
            />
            <Task
              title="In Progress"
              tasks={inProgressTasks}
              townshipId={checkInOuttownshipId}
              // address={selectedAddress}
              // state={selectedState}
            />
            <Task
              title="Done"
              tasks={doneTasks}
              townshipId={checkInOuttownshipId}
              // address={selectedAddress}
              // state={selectedState}
            />
          </div>
        </WorkItemMenuWrapper>
      </div>
    </>
  );
}
