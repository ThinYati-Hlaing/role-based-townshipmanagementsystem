interface handleAddressCreateProps {
  setCreateAddressModal: React.Dispatch<React.SetStateAction<boolean>>;
  customerId: string | number | undefined;
}
import { useState } from "react";
import localIcon from "../../assets/index";
import AddressMap from "../Map/AddressMap";
import { useCreateCustomerLocationMutation } from "../../services/endpoints/customer.api";

const CreateAddressModal: React.FC<handleAddressCreateProps> = ({
  setCreateAddressModal,
  customerId,
}) => {
  const [createCustomerLocation] = useCreateCustomerLocationMutation();

  const [formData, setFormData] = useState<{
    title: string;
    address: string;
    latitude: number;
    longitude: number;
    village: string;
    village_group: string;
  }>({
    title: "",
    address: "",
    latitude: 0,
    longitude: 0,
    village: "",
    village_group: "",
  });

  const handleInputChange = (
    field: keyof typeof formData,
    value: string | number,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleCreateAddress = async () => {
    try {
      const response = await createCustomerLocation({
        id: customerId,
        data: { ...formData },
      }).unwrap();
      if (response?.success === true) {
        console.log(response, "response");
        setCreateAddressModal(false);
      } else {
        setCreateAddressModal(false);
        console.log(response, "responseeee");
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="mb-4 w-1/3 rounded-lg bg-white p-6 shadow-lg">
        <div className="mb-2 flex flex-row items-center justify-between">
          <span className="sub-title-1 font-semibold"> Address</span>
          <img
            src={localIcon.BlackClose}
            alt="close-address-modal"
            onClick={() => setCreateAddressModal(false)}
            className="cursor-pointer"
            width={30}
            height={30}
          />
        </div>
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
          <AddressMap
            setMapLocation={(lat: number, lng: number) => {
              setFormData((prev) => ({
                ...prev,
                latitude: lat,
                longitude: lng,
              }));
            }}
          />
        </div>

        {/* Township Input */}
        <div className="mb-4">
          <input
            type="text"
            value={formData.village_group}
            onChange={(e) => handleInputChange("village_group", e.target.value)}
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
            onClick={() => setCreateAddressModal(false)}
          >
            Cancel
          </button>
          <button
            className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg"
            onClick={handleCreateAddress}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default CreateAddressModal;
