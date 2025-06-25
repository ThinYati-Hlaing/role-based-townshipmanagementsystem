import React, { useState } from "react";
import LocalIcon from "../../assets/index";
import CreateAddressModal from "../modal/CreateAddressModal";
import EditAddressModal from "../modal/EditAddressModal";
import DeleteAddressModal from "../modal/DeleteAddressModal";
import { useDeleteCustomerLocationMutation } from "@/services/endpoints/customer.api";
import useTranslation from "@/hooks/useTranslation";

interface CustomerLocation {
  id: number;
  location_name: string;
  address: string;
  latitude: number;
  longitude: number;
  village: string;
  village_group: string;
  geofencing_radius: number;
}

interface handleAddressSelectProps {
  addresses: {
    id: number;
    location_name: string;
    address: string;
    latitude: number;
    longitude: number;
    village: string;
    village_group: string;
    geofencing_radius: number;
    customer: {
      id: number;
      name: string;
      type: { id: number; type_name: string };
      crop: [{ id: number; crop_name: string }];
      create_uid: {
        id: number;
        name: string;
      };
      phone: string;
    };
  }[];
  customerId?: number;
  title: string;
  setTitle: any;
  isAddressModalVisible: boolean;
  setAddressModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onViewMap?: (lat: number, lng: number) => void;
  setDateModalVisible?: React.Dispatch<React.SetStateAction<boolean>>;
}

const CustomDropdown: React.FC<handleAddressSelectProps> = ({
  addresses,
  customerId,
  title,
  setTitle,
  isAddressModalVisible,
  setAddressModalVisible,
  setIsModalOpen,
  onViewMap,
  setDateModalVisible,
}) => {
  const { t } = useTranslation();
  const [showCreateAddressModal, setShowCreateAddressModal] =
    useState<boolean>(false);
  const [showEditAddressModal, setShowEditAddressModal] =
    useState<boolean>(false);
  const [selectedAddress, setSelectedAddress] =
    useState<CustomerLocation | null>(null);
  const [addressDeleteModal, setAddressDeleteModal] = useState(false);

  const handleAddressSelect = (name: string, id: number): void => {
    setTitle(name, id); // now passes both to parent
    setAddressModalVisible(false);
  };

  const [deleteCustomerLocation] = useDeleteCustomerLocationMutation();
  console.log(selectedAddress, "selected address in custom dropdown");
  const handleAddressDelete = async () => {
    try {
      const response = await deleteCustomerLocation({
        id: selectedAddress?.id,
      }).unwrap();
      if (response?.success) {
        setAddressDeleteModal(false);
      } else {
        console.error("Delete failed:", response.message);
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <>
      <div className="w-full">
        {" "}
        <input
          type="text"
          placeholder={t("Select Address")}
          value={title}
          readOnly
          onClick={() => {
            setDateModalVisible?.(false);
            setAddressModalVisible((prev) => !prev);
            setIsModalOpen(false);
          }}
          className="w-full cursor-pointer rounded-lg border border-green-400 p-2 focus:outline-none"
        />
      </div>
      {isAddressModalVisible && (
        <div className="custom-scrollbar absolute top-22 max-h-screen overflow-auto rounded-lg border border-gray-200 bg-[color:var(--color-yellow-50)] p-4 shadow-lg md:right-[2%] md:w-[30%] lg:right-[2%] lg:w-[30%]">
          <div className="mb-4 flex items-center justify-between">
            <span className="subtitle-3">Address</span>
            <button
              className="body-3 cursor-pointer rounded-lg bg-green-500 px-2 py-2 text-white"
              onClick={() => setShowCreateAddressModal(true)}
            >
              Create
            </button>
          </div>
          {showCreateAddressModal && (
            <CreateAddressModal
              setCreateAddressModal={setShowCreateAddressModal}
              customerId={customerId}
            />
          )}
          {showEditAddressModal && (
            <EditAddressModal
              setEditAddressModal={setShowEditAddressModal}
              address={selectedAddress}
              setAddress={setSelectedAddress}
            />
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
                    onClick={() => {
                      setShowEditAddressModal(true);
                      setSelectedAddress(address);
                    }}
                  />
                  <img
                    className="h-4 w-4"
                    src={LocalIcon.deleteIcon}
                    alt=""
                    onClick={() => {
                      setAddressDeleteModal(true);
                      setSelectedAddress(address);
                    }}
                  />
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
      {addressDeleteModal && (
        <DeleteAddressModal
          title="Delete address"
          description="Are you sure you want to delete this address?"
          setDeleteModal={setAddressDeleteModal}
          handleAddressDelete={handleAddressDelete}
        />
      )}
    </>
  );
};
export default CustomDropdown;
