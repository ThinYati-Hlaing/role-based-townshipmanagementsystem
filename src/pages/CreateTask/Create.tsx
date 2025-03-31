import LocalIcon from "../../assets/index";
import React from "react";
import { SelectChangeEvent } from "@mui/material";
import MultipleSelectCheckmarks from "../../components/Dropdowns/InputDropdown";
const options1 = [
  "Oliver Hansen",
  "Van Henry",
  "April Tucker",
  "Ralph Hubbard",
  "Omar Alexander",
  "Carlos Abbott",
  "Miriam Wagner",
  "Bradley Wilkerson",
  "Virginia Andrews",
  "Kelly Snyder",
];
const options2 = [
  "Hello",
  "World",
  "Hello",
  "World",
  "Hello",
  "World",
  "Hello",
  "World",
  "Hello",
  "World",
];
export default function Create() {
  const [personName, setPersonName] = React.useState<string[]>([]);
  const [customerName, setCustomerName] = React.useState<string[]>([]);
  const [searchTerm, setSearchTerm] = React.useState<string>("");
  const [open, setOpen] = React.useState<boolean>(false); // Track dropdown open state

  const handlePersonChange = (event: SelectChangeEvent<typeof personName>) => {
    const {
      target: { value },
    } = event;
    setPersonName(typeof value === "string" ? value.split(",") : value);
  };

  const handleCustomerChange = (
    event: SelectChangeEvent<typeof customerName>,
  ) => {
    const {
      target: { value },
    } = event;
    setCustomerName(typeof value === "string" ? value.split(",") : value);
  };

  return (
    <div>
      <div className="mb-4 flex flex-row gap-4">
        <img src={LocalIcon.back} alt="" width="10px" height="18px" />
        <span>Create Task</span>
      </div>
      <div className="flex flex-row gap-4">
        <div className="w-2/3">
          <div className="mb-4 rounded shadow-md">
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.calendar_icon} alt="" />
              <span>Date- </span>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.map} alt="" />
              <span>Address- </span>
            </div>
          </div>
          <div className="mb-4">
            <input
              type="date"
              name="date"
              id="date"
              placeholder="Start Date(Optional)"
              className="focus:shadow-outline w-full rounded border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <input
              type="text"
              name="title"
              id="title"
              placeholder="Title *"
              className="focus:shadow-outline w-full rounded border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <textarea
              name="description"
              id="description"
              className="focus:shadow-outline w-full rounded border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
              placeholder="Tasks *"
            ></textarea>
          </div>
          <div className="mb-4 w-full">
            <MultipleSelectCheckmarks
              label="Employee"
              options={options1}
              peopleName={personName}
              setPeopleName={setPersonName}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              open={open}
              setOpen={setOpen}
              handleChange={handlePersonChange}
            />
          </div>
          <div className="mb-4 w-full">
            <MultipleSelectCheckmarks
              label="Customer"
              options={options2}
              peopleName={customerName}
              setPeopleName={setCustomerName}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              open={open}
              setOpen={setOpen}
              handleChange={handleCustomerChange}
            />
          </div>
        </div>
        <div className="w-1/3">Hello</div>
      </div>
    </div>
  );
}
