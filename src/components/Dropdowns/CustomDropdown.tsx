import React, { useState } from "react";
import LocalIcon from "../../assets/index";
import AddressMap from "../Map/AddressMap";

interface Address {
  id: number;
  address: string;
}

interface handleAddressSelectProps {
  addresses: { id: number; address: string }[];
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  isAddressModalVisible: boolean;
  setAddressModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const CustomDropdown: React.FC<handleAddressSelectProps> = ({
  addresses,
  title,
  setTitle,
  isAddressModalVisible,
  setAddressModalVisible,
  setIsModalOpen,
}) => {
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingAddressId, setEditingAddressId] = useState<number | null>(null);
  const [formData, setFormData] = useState<{
    title: string;
    address: string;
    map: string;
    township: string;
    province: string;
  }>({
    title: "",
    address: "",
    map: "",
    township: "",
    province: "",
  });

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressSelect = (address: string): void => {
    setTitle(address);
    // setAddressModalVisible(false);
  };
  const openCreateForm = () => {
    setIsEditing(false);
    setEditingAddressId(null);
    setFormData({
      title: "",
      address: "",
      map: "",
      township: "",
      province: "",
    });
    setIsFormVisible(true);
  };

  const openEditForm = (id: number, address: string) => {
    setIsEditing(true);
    setEditingAddressId(id);
    const selectedAddress = addresses.find((addr) => addr.id === id);
    if (selectedAddress) {
      setFormData({
        title: selectedAddress.address, // Assuming title is address name
        address: selectedAddress.address,
        map: "Sample Map", // Replace with actual data
        township: "Sample Township",
        province: "Sample Province",
      });
    }
    setIsFormVisible(true);
  };
  return (
    <>
      <div className="mb-4 w-full">
        {" "}
        <input
          type="text"
          placeholder="Select an address"
          value={title}
          readOnly
          onClick={() => {
            setAddressModalVisible((prev) => !prev);
            setIsModalOpen(false);
          }}
          className="w-full cursor-pointer rounded-lg border border-green-400 p-2 focus:outline-none"
        />
      </div>
      {isAddressModalVisible && (
        <div className="absolute top-16 right-[2%] w-[30%] rounded-lg border border-gray-200 bg-[color:var(--color-yellow-50)] p-4 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <span className="subtitle-3">Address</span>
            <button
              className="body-3 cursor-pointer rounded-lg bg-green-500 px-2 py-2 text-white"
              onClick={openCreateForm}
            >
              Create
            </button>
          </div>
          {isFormVisible && (
            <div className="mb-4 w-full rounded-lg bg-white p-6 shadow-lg">
              {/* Title Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                  placeholder="Title *"
                />
              </div>

              {/* Address Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                  placeholder="Address *"
                />
              </div>

              {/* Map Input */}
              <div className="mb-4 rounded border border-[color:var(--color-green-300)]">
                {/* <input
                  type="text"
                  value={formData.map}
                  onChange={(e) => handleInputChange("map", e.target.value)}
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                /> */}
                <AddressMap
                  setMapLocation={(lat, lng) =>
                    handleInputChange("map", `${lat}, ${lng}`)
                  }
                />
              </div>

              {/* Township Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.township}
                  onChange={(e) =>
                    handleInputChange("township", e.target.value)
                  }
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                  placeholder="Township *"
                />
              </div>

              {/* Province Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.province}
                  onChange={(e) =>
                    handleInputChange("province", e.target.value)
                  }
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                  placeholder="Province *"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-2">
                <button
                  className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg"
                  onClick={() => setIsFormVisible(false)}
                >
                  Cancel
                </button>
                <button className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg">
                  {isEditing ? "Update" : "Save"}
                </button>
              </div>
            </div>
          )}

          <ul className="space-y-2">
            {addresses.map((address, index) => (
              <div className="cursor-pointer rounded-md bg-white p-2 shadow">
                <div className="flex flex-row items-center justify-end gap-4">
                  <img
                    className="h-4 w-4"
                    src={LocalIcon.edit}
                    alt=""
                    onClick={() => openEditForm(address.id, address.address)}
                  />
                  <img className="h-4 w-4" src={LocalIcon.deleteIcon} alt="" />
                </div>
                <li
                  key={index}
                  onClick={() => handleAddressSelect(address.address)}
                  className="cursor-pointer hover:bg-gray-200"
                >
                  {address?.address}
                </li>
              </div>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
export default CustomDropdown;
