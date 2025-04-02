import { FC, useState } from "react";
import SearchableDropdown from "../../components/Dropdowns/SearchableDropdown";
import Button from "../../components/Buttons/Button";
import Task from "../../components/Tasks/Task";
import { useNavigate } from "react-router-dom";
import { useGetEmployeeListsQuery } from "../../services/endpoints/employee.api";

const TeamTask: FC = () => {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [positionId, setPositionId] = useState();
  const [townshipId, setTownshipId] = useState();
  const [phone, setPhone] = useState("");

  const options = [
    { value: "developer", label: "Developer" },
    { value: "designer", label: "Designer" },
    { value: "manager", label: "Manager" },
  ];

  const {
    data: employeeList,
    error,
    isLoading,
  } = useGetEmployeeListsQuery({
    position_id: positionId,
    township_id: townshipId,
    phone: phone,
    keyword: searchKeyword,
  });
  console.log(employeeList, "employeeList");

  const handleSelect = (selectedOption: { value: string; label: string }) => {
    console.log("Selected:", selectedOption);
  };

  return (
    <div>
      <div className="mb-4 flex flex-row items-center justify-between">
        <SearchableDropdown
          options={options}
          onSelect={handleSelect}
          placeholder="Employee"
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
        <Task title="To Do" />
        <Task title="In Progress" />
        <Task title="Done" />
      </div>
    </div>
  );
};

export default TeamTask;
