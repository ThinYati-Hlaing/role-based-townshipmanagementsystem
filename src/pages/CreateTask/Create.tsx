import LocalIcon from "../../assets/index";
import React, { useState } from "react";
import CustomDropdown from "../../components/Dropdowns/CustomDropdown";
import MultipleSelect from "../../components/Dropdowns/MultipleSelect";
import SingleSelect from "../../components/Dropdowns/SingleSelect";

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
const options2 = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

const addresses = [
  {
    id: 1,
    address: "Address 1",
  },
  {
    id: 2,
    address: "Address 2",
  },
  { id: 3, address: "Address 3" },
];

export default function Create() {
  const [personName, setPersonName] = React.useState<string[]>([]);
  const [customerName, setCustomerName] = React.useState<string | null>(null);
  const [address, setAddress] = React.useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);

  return (
    <div>
      <div className="mb-4 flex flex-row gap-4">
        <img src={LocalIcon.back} alt="" width="10px" height="18px" />
        <span>Create Task</span>
      </div>
      <div className="flex flex-row gap-4">
        <div className="w-2/3">
          <div className="mb-4 rounded-lg shadow-md">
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
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <input
              type="text"
              name="title"
              id="title"
              placeholder="Title *"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <textarea
              name="description"
              id="description"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 shadow focus:outline-none"
              placeholder="Tasks *"
            ></textarea>
          </div>
          <div className="mb-4 w-full">
            <MultipleSelect
              options={options1}
              selectedValues={personName}
              setSelectedValues={setPersonName}
              isModalOpen={isModalOpen}
              setIsModalOpen={setIsModalOpen}
              setAddressModalVisible={setAddressModalVisible}
            />
          </div>
          <div className="mb-4 w-full">
            <SingleSelect
              options={options2}
              selectedCustomer={customerName}
              setSelectedCustomer={setCustomerName}
              isModalOpen={customerModalVisible}
              setIsModalOpen={setCustomerModalVisible}
              setAddressModalVisible={setAddressModalVisible}
            />
          </div>
          <div className="mb-4 w-full">
            <CustomDropdown
              addresses={addresses}
              title={address}
              setTitle={setAddress}
              isAddressModalVisible={isAddressModalVisible}
              setAddressModalVisible={setAddressModalVisible}
              isModalOpen={isModalOpen}
              setIsModalOpen={setIsModalOpen}
            />
          </div>
        </div>
        <div className="w-1/3"></div>
      </div>
    </div>
  );
}
