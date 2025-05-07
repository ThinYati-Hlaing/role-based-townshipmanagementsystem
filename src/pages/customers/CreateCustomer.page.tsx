import { useLocation, useNavigate } from "react-router-dom";
import localIcon from "../../assets/index";
import {
  useCreateCustomerMutation,
  useGetCustomerTypeListQuery,
  useGetCropListsQuery,
} from "../../services/endpoints/customer.api";
import {
  useGetNrcTypeQuery,
  useGetNrcListsQuery,
} from "../../services/endpoints/nrc.api";
import { useState } from "react";
import OneSelect from "../../components/Dropdowns/OneSelect";
import MultipleDropdown from "../../components/Dropdowns/MultipleDropdown";
import AddressMap from "../../components/Map/AddressMap";
// import { PhotoUpload } from "@/components";

// interface UploadedPhoto {
//   file: File;
//   id: number;
// }

export default function CreateCustomer() {
  const navigate = useNavigate();
  const location = useLocation();
  const townshipId = location.state?.townshipId;

  const [customerName, setCustomerName] = useState<string>("");
  const [nrcNumber, setNrcNumber] = useState<string>("");
  const [phone1, setPhone1] = useState<string>("");
  const [phone2, setPhone2] = useState<string>("");
  const [supplierCompanies, setSupplierCompanies] = useState<string>("");
  const [acre, setAcre] = useState<string>("");
  const [remark, setRemark] = useState<string>("");
  const [addressTitle, setAddressTitle] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [town, setTown] = useState<string>("");
  const [province, setProvince] = useState<string>("");
  const [mapLocation, setMapLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const [customerTypeSelected, setCustomerTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [nrcTypeSelected, setNrcTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [nrcListSelected, setNrcListSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  console.log(nrcListSelected, "nrcListSelected");
  const [nrcTownshipSelected, setNrcTownshipSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [cropSelected, setCropSelected] = useState<
    { label: string; value: number }[]
  >([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  console.log(showSuccessModal, "showSuccessModal");

  const { data: customerTypeList } = useGetCustomerTypeListQuery({});
  const customerTypeOptions =
    customerTypeList?.map((type: any) => ({
      label: type.type_name,
      value: type.id,
    })) || [];
  const handleTypeSelect = (option: any) => {
    setCustomerTypeSelected(option);
  };

  const { data: nrcTypeList } = useGetNrcTypeQuery({});
  console.log(nrcTypeList, "nrcTypeList");
  const nrcTypeOptions =
    nrcTypeList?.map((type: any) => ({
      label: type.code,
      value: type.id,
    })) || [];

  const handleNrcTypeSelect = (option: any) => {
    setNrcTypeSelected(option);
  };

  const { data: nrcLists } = useGetNrcListsQuery({});
  console.log(nrcLists, "nrcLists");
  const nrcStateOptions =
    nrcLists?.map((type: any) => ({
      label: type.state_code,
      value: type.id,
    })) || [];

  const { data: cropList } = useGetCropListsQuery({});
  const cropOptions =
    cropList?.map((crop: any) => ({
      label: crop.category_name,
      value: crop.id,
    })) || [];

  const [createCustomer] = useCreateCustomerMutation();
  const handleCreateCustomer = async () => {
    const payload = {
      name: customerName,
      type_id: customerTypeSelected?.value,
      nrc_type_id: nrcTypeSelected?.value,
      township_code_id: nrcTownshipSelected?.value,
      state_code_id: nrcListSelected?.value,
      nrc_no: parseInt(nrcNumber),
      phone: phone1,
      phone_2: phone2,
      supplier_company: supplierCompanies,
      acre: acre,
      crops: cropSelected.map((item) => item.value),
      remark: remark,
      location_title: addressTitle,
      location_address: address,
      location_latitude: mapLocation?.lat?.toString() || "0.0",
      location_longitude: mapLocation?.lng?.toString() || "0.0",
      village_group: town,
      village: province,
      township_id: townshipId,
    };

    try {
      const response = await createCustomer(payload).unwrap();
      if (response?.success === true) {
        navigate("/customers", { state: { showSuccessModal: true } });
      } else {
        setShowSuccessModal(false);
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };

  return (
    <div className="p-4">
      <div className="mb-2 flex flex-row items-center justify-start gap-4">
        <img
          src={localIcon.back}
          onClick={() => navigate(`/customers`)}
          className="cursor-pointer"
        />
        <span>Customer Create</span>
      </div>
      <div className="mb-4 flex flex-row items-center space-x-24">
        <span>Profile Picture</span>
        <div className="flex flex-row items-center">
          <img src={localIcon.profile} width={60} height={60} />
          <button className="ml-4 cursor-pointer rounded-md border border-[var(--color-neutral-300)] px-4 py-2 shadow-md">
            Upload Profile Picture
          </button>
        </div>
      </div>
      <div className="flex w-full flex-row space-x-24">
        <p>Basic Information</p>
        <div className="mb-2 flex w-full flex-col">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            name="name"
            id="name"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder="Name *"
          />
          <OneSelect
            placeholder="Customer Type"
            options={customerTypeOptions}
            selected={customerTypeSelected}
            onSelect={handleTypeSelect}
            onRemove={() => setCustomerTypeSelected(null)}
          />
          <div className="mt-2 mb-2 flex w-full flex-row items-center space-x-4">
            <div className="w-[15%]">
              <OneSelect
                placeholder="state"
                options={nrcStateOptions}
                selected={nrcListSelected}
                onSelect={(option) => {
                  setNrcListSelected(option);
                  setNrcTownshipSelected(null);
                }}
                onRemove={() => {
                  setNrcListSelected(null);
                  setNrcTownshipSelected(null);
                }}
              />
            </div>
            <div className="w-[30%]">
              <OneSelect
                placeholder="Township code"
                options={
                  nrcListSelected
                    ? nrcLists
                        ?.find((s: any) => s.id === nrcListSelected.value)
                        ?.township?.map((t: any) => ({
                          label: t.township_code.trim(),
                          value: t.id,
                        })) || []
                    : []
                }
                selected={nrcTownshipSelected}
                onSelect={setNrcTownshipSelected}
                onRemove={() => setNrcTownshipSelected(null)}
              />
            </div>
            <div className="w-[20%]">
              <OneSelect
                placeholder="NRC Type"
                options={nrcTypeOptions}
                selected={nrcTypeSelected}
                onSelect={handleNrcTypeSelect}
                onRemove={() => setNrcTypeSelected(null)}
              />
            </div>
            <input
              type="text"
              value={nrcNumber}
              onChange={(e) => setNrcNumber(e.target.value)}
              name="nrc_number"
              id="nrc_number"
              className="w-[35%] rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder="NRC Number"
            />
          </div>
          <div className="m flex flex-row items-center space-x-4">
            <input
              type="text"
              value={phone1}
              onChange={(e) => setPhone1(e.target.value)}
              name="phone_1"
              id="phone_1"
              className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder="Phone Number 1 *"
            />
            <input
              type="text"
              value={phone2}
              onChange={(e) => setPhone2(e.target.value)}
              name="phone2"
              id="phone2"
              className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder="Phone Number 2 (optional)"
            />
          </div>
          <div>
            <input
              type="text"
              value={supplierCompanies}
              onChange={(e) => setSupplierCompanies(e.target.value)}
              name="supplier_companies"
              id="supplier_companies"
              className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder="Supplier companies (optional)"
            />
          </div>
          <div className="flex w-full flex-row items-center gap-4">
            <input
              type="text"
              value={acre}
              onChange={(e) => setAcre(e.target.value)}
              name="acre"
              id="acre"
              className="mb-2 w-[10%] rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder="Acre"
            />
            <div className="mb-2 w-[90%]">
              <MultipleDropdown
                placeholder="Crop Type"
                options={cropOptions}
                selected={cropSelected}
                onSelect={(option) =>
                  setCropSelected((prev) =>
                    prev.find((item) => item.value === option.value)
                      ? prev
                      : [...prev, option],
                  )
                }
                onRemove={(option) =>
                  setCropSelected((prev) =>
                    prev.filter((item) => item.value !== option.value),
                  )
                }
              />
            </div>
          </div>
          <div>
            <textarea
              name="remark"
              id="remark"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder="Remark(optional)"
              className="h-30 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            ></textarea>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-row space-x-34">
        <span>Address</span>
        <div className="flex w-full flex-col">
          <input
            type="text"
            value={addressTitle}
            onChange={(e) => setAddressTitle(e.target.value)}
            name="address_title"
            id="address_title"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder="Title *"
          />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            name="address_name"
            id="address_name"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder="Address *"
          />
          <div className="mb-2 rounded-md border border-[var(--color-green-400)]">
            <AddressMap
              setMapLocation={(lat: number, lng: number) =>
                setMapLocation({ lat, lng })
              }
            />
          </div>
          <input
            type="text"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            name="town"
            id="town"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder="Town (optional)"
          />
          <input
            type="text"
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            name="province"
            id="province"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder="Province (optional)"
          />
          <button
            className="cursor-pointer rounded-md bg-[var(--color-green-400)] px-4 py-2 text-white"
            onClick={handleCreateCustomer}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
