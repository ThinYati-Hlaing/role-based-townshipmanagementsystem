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
import { useEffect, useMemo, useState } from "react";
import OneSelect from "../../components/Dropdowns/OneSelect";
import MultipleDropdown from "../../components/Dropdowns/MultipleDropdown";
import AddressMap from "../../components/Map/AddressMap";
import { useLangStore } from "@/hooks/useLangStore";
import { PhotoUpload } from "@/components";
import useTranslation from "@/hooks/useTranslation";

type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

export default function CreateCustomer() {
  const lang = useLangStore((state) => state.lang);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const townshipId = location.state?.townshipId;
  console.log(townshipId, "tonnnnnnn");

  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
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
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  console.log(showSuccessModal, "showSuccessModal");

  const { data: customerTypeList } = useGetCustomerTypeListQuery({});
  const customerTypeOptions =
    customerTypeList?.map((type: { type_name: string; id: number }) => ({
      label: type.type_name,
      value: type.id,
    })) || [];
  const handleTypeSelect = (option: { label: string; value: number }) => {
    setCustomerTypeSelected(option);
  };

  const { data: nrcTypeList } = useGetNrcTypeQuery({});
  const nrcTypeOptions = useMemo(() => {
    return (
      nrcTypeList?.map((type: { code: string; id: number }) => ({
        label: type.code,
        value: type.id,
      })) || []
    );
  }, [nrcTypeList]);

  const handleNrcTypeSelect = (option: { label: string; value: number }) => {
    setNrcTypeSelected(option);
  };

  const { data: nrcLists } = useGetNrcListsQuery({});
  const nrcStateOptions = useMemo(() => {
    return (
      nrcLists?.map((type: { state_code: string; id: number }) => ({
        label: type.state_code,
        value: type.id,
      })) || []
    );
  }, [nrcLists]);

  const { data: cropList } = useGetCropListsQuery({ lang });
  const cropOptions =
    cropList?.map((crop: { category_name: string; id: number }) => ({
      label: crop.category_name,
      value: crop.id,
    })) || [];

  useEffect(() => {
    if (!nrcListSelected && nrcStateOptions?.length > 0) {
      setNrcListSelected(nrcStateOptions[0]);
    }
    if (nrcListSelected) {
      const matchedState = nrcLists.find(
        (s: { id: number }) => s.id === nrcListSelected.value,
      );
      const townships = matchedState?.township ?? [];

      if (townships.length > 0) {
        const defaultTownship = {
          label: townships[0].township_code.trim(),
          value: townships[0].id,
        };
        setNrcTownshipSelected(defaultTownship);
      } else {
        setNrcTownshipSelected(null);
      }
    } else {
      setNrcTownshipSelected(null);
    }
    if (!nrcTypeSelected && nrcTypeOptions?.length > 0) {
      setNrcTypeSelected(nrcTypeOptions[0]);
    }
  }, [
    nrcListSelected,
    nrcStateOptions,
    nrcLists,
    nrcTypeSelected,
    nrcTypeOptions,
  ]);

  const [createCustomer] = useCreateCustomerMutation();

  const handleCreateCustomer = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!customerName.trim())
      newErrors.customerName = "Customer name is required.";
    if (!customerTypeSelected)
      newErrors.customerType = "Customer type is required.";
    if (!nrcListSelected) newErrors.nrcState = "State is required.";
    if (!nrcTownshipSelected)
      newErrors.nrcTownship = "Township code is required.";
    if (!nrcTypeSelected) newErrors.nrcType = "NRC type is required.";
    if (!nrcNumber.trim()) newErrors.nrcNumber = "NRC number is required.";
    if (!phone1.trim()) newErrors.phone1 = "Phone number 1 is required.";
    if (!addressTitle.trim())
      newErrors.addressTitle = "Address title is required.";
    if (!address.trim()) newErrors.address = "Address is required.";
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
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
      attachment_ids: photos?.map((photo) => photo?.id),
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

  const isFormValid =
    customerName.trim() !== "" &&
    customerTypeSelected !== null &&
    nrcListSelected !== null &&
    nrcTownshipSelected !== null &&
    nrcTypeSelected !== null &&
    nrcNumber.trim() !== "" &&
    phone1.trim() !== "" &&
    addressTitle.trim() !== "" &&
    address.trim() !== "";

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
        {/* <div className="flex flex-row items-center">
          {profilePhoto ? (
            <img
              src={URL.createObjectURL(profilePhoto)}
              alt="Profile preview"
              className="h-20 w-20 rounded-full object-cover"
            />
          ) : (
            <img src={localIcon?.profile} className="h-20 w-20" />
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="profile-upload"
          />
          <button
            type="button"
            onClick={handleButtonClick}
            className="ml-4 cursor-pointer rounded-md border border-gray-300 px-4 py-2 shadow-md"
          >
            Upload Profile Picture
          </button>
        </div> */}
        <PhotoUpload
          photo={photos}
          setPhoto={setPhotos}
          onePhoto={true}
          filename="customer_file"
          renderTrigger={(onClick) => (
            <div className="flex flex-row items-center space-x-2">
              <img
                src={localIcon?.profile}
                alt="upload"
                className="h-20 w-20"
              />
              <div
                onClick={onClick}
                className="flex cursor-pointer items-center gap-2 rounded border border-blue-500 px-4 py-2 text-blue-500 hover:bg-blue-50"
              >
                <span>{t("Upload Profile Picture")}</span>
              </div>
            </div>
          )}
        />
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
            placeholder={`${t("Name")} *`}
            required
          />
          {errors.customerName && (
            <p className="text-sm text-red-500">{errors.customerName}</p>
          )}
          <OneSelect
            placeholder={`${t("Customer Type")} *`}
            options={customerTypeOptions}
            selected={customerTypeSelected}
            onSelect={handleTypeSelect}
            onRemove={() => setCustomerTypeSelected(null)}
          />
          {errors.customerType && (
            <p className="text-sm text-red-500">{errors.customerType}</p>
          )}
          <div className="mt-2 mb-2 flex w-full flex-row items-center space-x-4">
            <div className="w-[15%]">
              <OneSelect
                // placeholder="state"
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
              {errors.nrcState && (
                <p className="text-sm text-red-500">{errors.nrcState}</p>
              )}
            </div>
            <div className="w-[30%]">
              <OneSelect
                // placeholder="Township code"
                options={
                  nrcListSelected
                    ? nrcLists
                        ?.find(
                          (s: { id: number }) => s.id === nrcListSelected.value,
                        )
                        ?.township?.map(
                          (t: { township_code: string; id: number }) => ({
                            label: t.township_code.trim(),
                            value: t.id,
                          }),
                        ) || []
                    : []
                }
                selected={nrcTownshipSelected}
                onSelect={setNrcTownshipSelected}
                onRemove={() => setNrcTownshipSelected(null)}
              />
              {errors.nrcTownship && (
                <p className="text-sm text-red-500">{errors.nrcTownship}</p>
              )}
            </div>
            <div className="w-[20%]">
              <OneSelect
                // placeholder="NRC Type"
                options={nrcTypeOptions}
                selected={nrcTypeSelected}
                onSelect={handleNrcTypeSelect}
                onRemove={() => setNrcTypeSelected(null)}
              />
              {errors.nrcType && (
                <p className="text-sm text-red-500">{errors.nrcType}</p>
              )}
            </div>
            <div className="flex w-[35%] flex-col">
              {" "}
              <input
                type="text"
                value={nrcNumber}
                onChange={(e) => setNrcNumber(e.target.value)}
                name="nrc_number"
                id="nrc_number"
                className="rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
                placeholder={t("NRC Number")}
              />
              {errors.nrcNumber && (
                <p className="text-sm text-red-500">{errors.nrcNumber}</p>
              )}
            </div>
          </div>
          <div className="m flex flex-row items-center space-x-4">
            <div>
              <input
                type="text"
                value={phone1}
                onChange={(e) => setPhone1(e.target.value)}
                name="phone_1"
                id="phone_1"
                className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
                placeholder={`${t("Phone Number")} 1 *`}
              />
              {errors.phone1 && (
                <p className="text-sm text-red-500">{errors.phone1}</p>
              )}
            </div>
            <input
              type="text"
              value={phone2}
              onChange={(e) => setPhone2(e.target.value)}
              name="phone2"
              id="phone2"
              className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
              placeholder={`${t("Phone Number")} 2 (optional)`}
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
              placeholder={`${t("Supplier Companies")} (optional)`}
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
              placeholder={`${t("Acre")} *`}
            />
            {errors.acre && (
              <p className="text-sm text-red-500">{errors.acre}</p>
            )}
            <div className="mb-2 w-[90%]">
              <MultipleDropdown
                placeholder={`${t("Crop Type")} *`}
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
              {errors.crops && (
                <p className="text-sm text-red-500">{errors.crops}</p>
              )}
            </div>
          </div>
          <div>
            <textarea
              name="remark"
              id="remark"
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
              placeholder={`${t("Remark")} (optional)`}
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
            placeholder={`${t("Title")} *`}
          />
          {errors.addressTitle && (
            <p className="text-sm text-red-500">{errors.addressTitle}</p>
          )}
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            name="address_name"
            id="address_name"
            className="mb-2 w-full rounded-md border border-[var(--color-green-400)] px-4 py-2 focus:outline-none"
            placeholder={`${t("Address")} *`}
          />
          {errors.address && (
            <p className="text-sm text-red-500">{errors.address}</p>
          )}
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
            className={`rounded-md ${isFormValid ? "cursor-pointer bg-[var(--color-green-400)]" : "cursor-not-allowed bg-[var(--color-green-300)] opacity-50"} px-4 py-2 text-white`}
            onClick={handleCreateCustomer}
            disabled={!isFormValid}
          >
            {t("Save")}
          </button>
        </div>
      </div>
    </div>
  );
}
