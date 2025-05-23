import { FC, useEffect, useMemo, useState } from "react";
import SearchableDropdown from "../../components/Dropdowns/SearchableDropdown";
import Button from "../../components/Buttons/Button";
import Task from "../../components/Tasks/Task";
import { useNavigate } from "react-router-dom";
import { useGetEmployeeListsQuery } from "../../services/endpoints/employee.api";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";
// import { useGetTownshipsQuery } from "../../services/endpoints/township.api";
import Breadcrumb from "../../layout/Breadcrumb";
// import Menubar from "@/layout/sidebar/Menubar";
import { useDebounce } from "@/hooks/useDebounce";
import { useTownshipStore } from "../../store/useTownshipStore";
import { useLocation } from "react-router-dom";
import localIcon from "../../assets/index";
import WorkItemMenuWrapper from "../../components/workItem/WorkItemMenuWrapper";
import { useLangStore } from "@/hooks/useLangStore";
import useTranslation from "@/hooks/useTranslation";

const TeamTask: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const lang = useLangStore((state) => state.lang);
  const { t } = useTranslation();
  const { checkInOuttownshipId } = useTownshipStore();
  const [showSuccess, setShowSuccess] = useState(
    location.state?.showSuccess || false,
  );

  const [searchKeyword, setSearchKeyword] = useState("");

  // const {
  //   id: selectedTownshipId,
  //   address: selectedAddress,
  //   state: selectedState,
  // } = townshipStore();
  const [employeeId, setEmployeeId] = useState<number | null>(null);

  // const [originTaskId, setOriginTaskId] = useState<number | null>(null);
  const debouncedSearchText = useDebounce(searchKeyword, 300);
  // const { data: regions } = useGetTownshipsQuery({
  //   keyword: debouncedSearchText,
  // });

  const { data: employeeList } = useGetEmployeeListsQuery({
    keyword: searchKeyword,
    township_id: checkInOuttownshipId,
    per_page: 99999,
  });

  const taskParams = useMemo(
    () => ({
      page_no: 1,
      per_page: 99999,
      employee_id: employeeId ? employeeId : "",
      lang,
    }),
    [employeeId, lang],
  );

  const { data: taskList } = useGetTaskListsQuery({
    id: checkInOuttownshipId ? checkInOuttownshipId : "all",
    params: taskParams,
  });
  useEffect(() => {
    if (debouncedSearchText) {
      setSearchKeyword(debouncedSearchText);
    }
  }, [debouncedSearchText]);

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const todoTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "to_do",
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "in_progress",
  );
  const doneTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "done",
  );

  const handleSelect = (selectedOption: { id: number; name: string }) => {
    setEmployeeId(selectedOption.id);
  };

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

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "My Tasks", path: "/mytasks" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      {/* <div className="flex flex-row items-center justify-start gap-2 p-4">
        <label>Region:</label>
        <SearchableDropdown
          options={regions?.data}
          onSelect={townshipSelect}
          placeholder="Regions"
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      </div> */}
      <WorkItemMenuWrapper>
        {checkInOuttownshipId && (
          <>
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
                  navigate("/create", {
                    state: {
                      townshipId: checkInOuttownshipId,
                      // address: selectedAddress,
                      // state: selectedState,
                    },
                  });
                }}
                name={t("create")}
              />
            </div>
            <div className="flex flex-row gap-4 p-4 pt-0">
              <Task
                title="To do"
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
              {showSuccess && (
                <div
                  className="fixed inset-0 z-50 flex items-start justify-end bg-[rgba(0,0,0,0.5)]"
                  onClick={() => setShowSuccess(false)}
                >
                  <div className="m-4 w-[300px] rounded-lg border-b-[10px] border-[color:var(--color-green-500)] bg-white p-2 shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center justify-start space-x-4">
                        <img src={localIcon.successalert} alt="success" />
                        <p className="text-lg text-[color:var(--color-green-500)]">
                          Success
                        </p>
                      </div>
                      <div>
                        <img
                          src={localIcon.cross}
                          alt="close"
                          className="h-5 w-5 cursor-pointer"
                          onClick={() => setShowSuccess(false)}
                        />
                      </div>
                    </div>
                    <p className="text-[14px]">
                      You have been saved successfully!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </WorkItemMenuWrapper>
    </>
  );
};

export default TeamTask;
