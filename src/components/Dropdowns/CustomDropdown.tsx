import React, { useState } from "react";
import LocalIcon from "../../assets/index";
import AddressMap from "../Map/AddressMap";

interface handleAddressSelectProps {
  addresses: {
    id: number;
    location_name: string;
    address: string;
    latitude: number;
    longitude: number;
    village: string;
    village_group: string;
  }[];
  title: string;
  setTitle: any;
  isAddressModalVisible: boolean;
  setAddressModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onViewMap?: (lat: number, lng: number) => void;
}

const CustomDropdown: React.FC<handleAddressSelectProps> = ({
  addresses,
  title,
  setTitle,
  isAddressModalVisible,
  setAddressModalVisible,
  setIsModalOpen,
  onViewMap,
}) => {
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editingAddressId, setEditingAddressId] = useState<number | null>(null);
  const [formData, setFormData] = useState<{
    location_name: string;
    address: string;
    latitude: number;
    longitude: number;
    village: string;
    village_group: string;
  }>({
    location_name: "",
    address: "",
    latitude: 0,
    longitude: 0,
    village: "",
    village_group: "",
  });

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressSelect = (name: string, id: number): void => {
    setTitle(name, id); // now passes both to parent
    setAddressModalVisible(false);
  };
  const openCreateForm = () => {
    setIsEditing(false);
    setEditingAddressId(null);
    setFormData({
      location_name: "",
      address: "",
      latitude: 0,
      longitude: 0,
      village: "",
      village_group: "",
    });
    setIsFormVisible(true);
  };

  const openEditForm = (id: number, location_name: string) => {
    setIsEditing(true);
    setEditingAddressId(id);
    const selectedAddress = addresses.find((addr) => addr.id === id);
    if (selectedAddress) {
      setFormData({
        location_name: selectedAddress.location_name,
        address: selectedAddress.address,
        latitude: 0,
        longitude: 0,
        village: "",
        village_group: "",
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
        <div className="custom-scrollbar absolute top-32 max-h-screen overflow-auto rounded-lg border border-gray-200 bg-[color:var(--color-yellow-50)] p-4 shadow-lg md:right-0 md:w-[23%] lg:right-[2%] lg:w-[25%]">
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
                  value={formData.location_name}
                  onChange={(e) =>
                    handleInputChange("location_name", e.target.value)
                  }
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
                <AddressMap
                  setMapLocation={(lat, lng) =>
                    handleInputChange("latitude", `${lat}, ${lng}`)
                  }
                />
              </div>

              {/* Township Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.village_group}
                  onChange={(e) =>
                    handleInputChange("village_group", e.target.value)
                  }
                  className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
                  placeholder="Township *"
                />
              </div>

              {/* Province Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={formData.village}
                  onChange={(e) => handleInputChange("village", e.target.value)}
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
              <div
                className="cursor-pointer rounded-md bg-white p-2 shadow"
                key={index}
              >
                <div className="flex flex-row items-center justify-end gap-4">
                  <img
                    className="h-4 w-4"
                    src={LocalIcon.edit}
                    alt=""
                    onClick={() => openEditForm(address.id, address.address)}
                  />
                  <img className="h-4 w-4" src={LocalIcon.deleteIcon} alt="" />
                </div>
                <li key={index} className="flex cursor-pointer flex-col">
                  <span
                    onClick={() =>
                      handleAddressSelect(address.address, address.id)
                    }
                  >
                    {address?.location_name}
                  </span>
                  <span className="text-sm text-[color:var(--color-gray-400)]">
                    {address?.address}
                  </span>
                  <button
                    className="text-start text-xs text-[color:var(--color-blue-400)] hover:underline"
                    onClick={() =>
                      onViewMap?.(address.latitude, address.longitude)
                    }
                  >
                    View in map
                  </button>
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
