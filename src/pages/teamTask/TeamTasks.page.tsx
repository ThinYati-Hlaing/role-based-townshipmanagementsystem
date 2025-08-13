import { Breadcrumb } from "../index";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";
import Task from "../../components/Tasks/Task";
import { useTownshipStore } from "../../store/useTownshipStore";
// import { useLazyGetTownshipsQuery } from "@/services/endpoints/township.api";
import { useLazyGetStateQuery } from "@/services/endpoints/township.api";
// import WorkItemMenuWrapper from "../../components/workItem/WorkItemMenuWrapper";
import useTranslation from "@/hooks/useTranslation";
import OneSelect from "@/components/Dropdowns/OneSelect";
import { useEffect, useState } from "react";

export default function MyTask() {
  const { townshipId } = useTownshipStore();
  const { t } = useTranslation();

  const [stateSelected, setStateSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [townshipSelected, setTownshipSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);

  const taskParams = {
    page_no: 1,
    per_page: 99999,
    // my_task: true,
  };
  const { data: taskList } = useGetTaskListsQuery({
    params: {
      ...taskParams,
      state_id: stateSelected?.value || undefined,
      township_id: townshipSelected?.value || undefined,
    },
    id: townshipSelected?.value || "all",
  });

  // const [getTownships, { data: townshipData }] = useLazyGetTownshipsQuery();
  const [getStates, { data: stateData }] = useLazyGetStateQuery();

  useEffect(() => {
    getStates({});
  }, [getStates]);

  const stateOptions =
    stateData?.map((t: any) => ({
      label: t.name,
      value: t.id,
    })) || [];

  const townshipOptions = stateSelected
    ? stateData
        ?.find((state: any) => state.id === stateSelected.value)
        ?.townships.map((township: any) => ({
          label: township.name,
          value: township.id,
        })) || []
    : [];

  const todoTasks = taskList?.data?.filter(
    (task: any) => task.status === "to_do",
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: any) => task.status === "in_progress",
  );
  console.log(inProgressTasks?.has_task_update, "inProgressTasks");
  const doneTasks = taskList?.data?.filter(
    (task: any) => task.status === "done",
  );
  console.log(todoTasks, "todoTasks");
  const breadcrumbItems = [
    // { label: "Work Items", path: "/work-item" },
    { label: t("Team Task"), path: "/team-tasks" },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="relative mt-4 flex flex-row items-center gap-2 px-4">
        <div className="w-48">
          <OneSelect
            placeholder="Division"
            options={stateOptions}
            selected={stateSelected}
            onSelect={(option) => {
              setStateSelected(option);
            }}
            onRemove={() => {
              setStateSelected(null);
            }}
          />
        </div>
        <div className="w-48">
          <OneSelect
            placeholder="Township"
            options={townshipOptions}
            selected={townshipSelected}
            onSelect={(option) => {
              setTownshipSelected(option);
            }}
            onRemove={() => {
              setTownshipSelected(null);
            }}
          />
        </div>
      </div>
      <div className="p-4">
        {/* <WorkItemMenuWrapper> */}
        <div className="mt-2 flex flex-row gap-4">
          <Task
            title={t("to do")}
            tasks={todoTasks}
            townshipId={townshipId}
            // address={selectedAddress}
            // state={selectedState}
          />
          <Task
            title={t("in progress")}
            tasks={inProgressTasks}
            townshipId={townshipId}
            // address={selectedAddress}
            // state={selectedState}
          />
          <Task
            title={t("done")}
            tasks={doneTasks}
            townshipId={townshipId}
            // address={selectedAddress}
            // state={selectedState}
          />
        </div>
        {/* </WorkItemMenuWrapper> */}
      </div>
    </>
  );
}
