interface handleAddressEditProps {
  setEditAddressModal: React.Dispatch<React.SetStateAction<boolean>>;
  address: any;
  setAddress: any;
}
import localIcon from "../../assets/index";
import { useUpdateCustomerLocationMutation } from "../../services/endpoints/customer.api";
import AddressMap from "../Map/AddressMap";

const EditAddressModal: React.FC<handleAddressEditProps> = ({
  setEditAddressModal,
  address,
  setAddress,
}) => {
  console.log(address, "addressss");

  const [updateAddress] = useUpdateCustomerLocationMutation();

  const handleUpdateAddress = async () => {
    try {
      const response = await updateAddress({
        id: address?.id,
        data: address,
      }).unwrap();
      if (response?.success === true) {
        console.log(response, "response");
        setEditAddressModal(false);
      } else {
        setEditAddressModal(false);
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
            onClick={() => setEditAddressModal(false)}
            className="cursor-pointer"
            width={30}
            height={30}
          />
        </div>
        <div className="mb-4">
          <input
            value={address?.location_name || address?.title}
            onChange={(e) => setAddress({ ...address, title: e.target.value })}
            type="text"
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Title *"
          />
        </div>

        <div className="mb-4">
          <input
            type="text"
            value={address?.address}
            onChange={(e) =>
              setAddress({ ...address, address: e.target.value })
            }
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Address *"
          />
        </div>

        <div className="mb-4 rounded border border-[color:var(--color-green-300)]">
          <AddressMap
            initialLocation={
              address?.latitude && address?.longitude
                ? {
                    lat: Number(address.latitude),
                    lng: Number(address.longitude),
                  }
                : undefined
            }
            setMapLocation={(lat: any, lng: any) =>
              setAddress({
                ...address,
                latitude: lat,
                longitude: lng,
              })
            }
          />
        </div>

        <div className="mb-4">
          <input
            type="text"
            value={address?.village_group}
            onChange={(e) =>
              setAddress({ ...address, village_group: e.target.value })
            }
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Township *"
          />
        </div>

        <div className="mb-4">
          <input
            type="text"
            value={address?.village}
            onChange={(e) =>
              setAddress({ ...address, village: e.target.value })
            }
            className="w-full rounded border border-[color:var(--color-green-300)] p-2 focus:outline-none"
            placeholder="Province *"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            className="w-full cursor-pointer rounded-lg border border-[color:var(--color-neutral-3)] bg-white px-4 py-2 shadow-lg"
            onClick={() => setEditAddressModal(false)}
          >
            Cancel
          </button>
          <button
            className="w-full cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg"
            onClick={handleUpdateAddress}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default EditAddressModal;
