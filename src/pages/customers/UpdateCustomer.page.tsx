import { useLocation, useNavigate } from "react-router-dom";
import localIcon from "../../assets/index";
import {
  useGetCustomerTypeListQuery,
  useGetCropListsQuery,
  useUpdateCustomerMutation,
} from "../../services/endpoints/customer.api";
import {
  useGetNrcTypeQuery,
  useGetNrcListsQuery,
} from "../../services/endpoints/nrc.api";
import { useState } from "react";
import OneSelect from "../../components/Dropdowns/OneSelect";
import MultipleDropdown from "../../components/Dropdowns/MultipleDropdown";
import { PhotoUpload } from "@/components";
import useTranslation from "@/hooks/useTranslation";
type typeProps = {
  id: number;
  type_name?: string;
  code?: string;
  state_code?: string;
  category_name?: string;
};
type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
  image_url?: string;
};

export default function UpdateCustomer() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const location = useLocation();
  const customerDetail = location.state?.customerDetail;
  console.log(customerDetail, "detailll");
  const [photos, setPhotos] = useState<UploadedPhoto[]>(
    customerDetail?.attachment_ids || [],
  );

  const [customerName, setCustomerName] = useState<string>(
    customerDetail?.name,
  );
  const [nrcNumber, setNrcNumber] = useState<string>(customerDetail?.nrc_no);
  console.log(nrcNumber, "nrcnumberrr");
  const [phone1, setPhone1] = useState<string>(customerDetail?.phone);
  const [phone2, setPhone2] = useState<string>(customerDetail?.phone_2);
  const [supplierCompanies, setSupplierCompanies] = useState<string>(
    customerDetail?.suppliers,
  );
  const [acre, setAcre] = useState<string>(customerDetail?.land_acre);
  const [remark, setRemark] = useState<string>(customerDetail?.remark);

  const [customerTypeSelected, setCustomerTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(
    customerDetail?.type?.length
      ? {
          label: customerDetail.type[0].type_name,
          value: customerDetail.type[0].id,
        }
      : null,
  );

  const [nrcTypeSelected, setNrcTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(
    customerDetail?.nrc_type
      ? {
          label: customerDetail?.nrc_type.name,
          value: customerDetail?.nrc_type.id,
        }
      : null,
  );
  const [nrcListSelected, setNrcListSelected] = useState<{
    label: string;
    value: number;
  } | null>(
    customerDetail?.state_code
      ? {
          label: customerDetail?.state_code?.name,
          value: customerDetail?.state_code?.id,
        }
      : null,
  );
  const [nrcTownshipSelected, setNrcTownshipSelected] = useState<{
    label: string;
    value: number;
  } | null>(
    customerDetail?.township_code
      ? {
          label: customerDetail?.township_code.name,
          value: customerDetail?.township_code.id,
        }
      : null,
  );
  const [cropSelected, setCropSelected] = useState<
    { label: string; value: number }[]
  >(
    customerDetail?.crops?.length
      ? customerDetail.crops.map((c: { name: string; id: number }) => ({
          label: c.name,
          value: c.id,
        }))
      : [],
  );
  const [showUpdateSuccessModal, setShowUpdateSuccessModal] = useState(false);
  console.log(showUpdateSuccessModal);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { data: customerTypeList } = useGetCustomerTypeListQuery({});
  const customerTypeOptions =
    customerTypeList?.map((type: typeProps) => ({
      label: type.type_name,
      value: type.id,
    })) || [];
  const handleTypeSelect = (option: { label: string; value: number }) => {
    setCustomerTypeSelected(option);
  };

  const { data: nrcTypeList } = useGetNrcTypeQuery({});
  console.log(nrcTypeList, "nrcTypeList");
  const nrcTypeOptions =
    nrcTypeList?.map((type: typeProps) => ({
      label: type.code,
      value: type.id,
    })) || [];

  const handleNrcTypeSelect = (option: { label: string; value: number }) => {
    setNrcTypeSelected(option);
  };

  const { data: nrcLists } = useGetNrcListsQuery({});
  console.log(nrcLists, "nrcLists");
  const nrcStateOptions =
    nrcLists?.map((type: typeProps) => ({
      label: type.state_code,
      value: type.id,
    })) || [];

  const { data: cropList } = useGetCropListsQuery({});
  const cropOptions =
    cropList?.map((crop: typeProps) => ({
      label: crop.category_name,
      value: crop.id,
    })) || [];

  const [updateCustomer] = useUpdateCustomerMutation();

  const handleUpdateCustomer = async () => {
    const newErrors: { [key: string]: string } = {};
    if (!customerName.trim())
      newErrors.customerName = "Customer name is required.";
    if (!customerTypeSelected)
      newErrors.customerType = "Customer type is required.";
    if (!nrcListSelected) newErrors.nrcState = "NRC state is required.";
    if (!nrcTownshipSelected)
      newErrors.nrcTownship = "Township code is required.";
    if (!nrcTypeSelected) newErrors.nrcType = "NRC type is required.";
    if (!phone1.trim()) newErrors.phone1 = "Phone number 1 is required.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    try {
      const response = await updateCustomer({
        id: customerDetail?.id,
        data: {
          name: customerName,
          type_id: customerTypeSelected?.value,
          nrc_type_id: nrcTypeSelected?.value,
          township_code_id: nrcTownshipSelected?.value,
          state_code_id: nrcListSelected?.value,
          nrc_no: parseInt(nrcNumber),
          phone: phone1,
          phone_2: phone2,
          supplier: supplierCompanies,
          land_area: acre,
          crops: cropSelected.map((item) => item.value),
          remark: remark,
          attachment_ids: photos?.map((photo) => photo?.id),
        },
      }).unwrap();
      if (response?.success === true) {
        navigate("/customers", { state: { showUpdateSuccessModal: true } });
      } else {
        setShowUpdateSuccessModal(false);
        console.log(response, "responseeee");
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };
  const hasChanges = (): boolean => {
    return (
      customerName !== customerDetail?.name ||
      phone1 !== customerDetail?.phone ||
      phone2 !== customerDetail?.phone_2 ||
      supplierCompanies !== customerDetail?.suppliers ||
      acre !== customerDetail?.land_acre ||
      remark !== customerDetail?.remark ||
      customerTypeSelected?.value !== customerDetail?.type?.[0]?.id ||
      nrcTypeSelected?.value !== customerDetail?.nrc_type?.id ||
      nrcListSelected?.value !== customerDetail?.state_code?.id ||
      nrcTownshipSelected?.value !== customerDetail?.township_code?.id ||
      cropSelected
        .map((c) => c.value)
        .sort()
        .toString() !==
        customerDetail?.crops
          .map((c: { id: number }) => c.id)
          .sort()
          .toString()
    );
  };

  const isFormValid =
    customerName.trim() !== "" &&
    customerTypeSelected !== null &&
    nrcListSelected !== null &&
    nrcTownshipSelected !== null &&
    nrcTypeSelected !== null &&
    phone1.trim() !== "";
  hasChanges();

  return (
    <div className="p-4">
      <div className="mb-2 flex flex-row items-center justify-start gap-4">
        <img
          src={localIcon.back}
          onClick={() => navigate(`/customers`)}
          className="cursor-pointer"
        />
        <span>Customer Update</span>
      </div>
      <div className="mb-4 flex flex-row items-center space-x-24">
        <span>Profile Picture</span>
        <div className="flex flex-row items-center">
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
          {errors.customerName && (
            <p className="text-sm text-red-500">{errors.customerName}</p>
          )}
          <OneSelect
            placeholder="Customer Type"
            options={customerTypeOptions}
            selected={customerTypeSelected || null}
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
                        ?.find(
                          (s: { id: number }) => s.id === nrcListSelected.value,
                        )
                        ?.township?.map(
                          (t: { id: number; township_code: string }) => ({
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
          <button
            className={`rounded-md ${
              isFormValid && hasChanges()
                ? "cursor-pointer bg-[var(--color-green-400)]"
                : "cursor-not-allowed bg-[var(--color-green-300)] opacity-50"
            } px-4 py-2 text-white`}
            onClick={handleUpdateCustomer}
            disabled={!isFormValid || !hasChanges()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
