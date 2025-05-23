import { Breadcrumb } from "../index";
import {
  useGetCustomerListsQuery,
  useGetCustomerTypeListsQuery,
  useGetCropListsQuery,
  useGetCustomerLocationQuery,
} from "@/services/endpoints/customer.api";
import localIcon from "../../assets/index";
import { useEffect, useState } from "react";
import { townshipStore } from "../../store/townshipStore";
import { useDebounce } from "../../hooks/useDebounce";
// import { useGetTownshipsQuery } from "@/services/endpoints/township.api";
import OneSelect from "../../components/Dropdowns/OneSelect";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import CustomerLocationsInMap from "@/components/Map/CustomerLocationsInMap";
import Button from "../../components/Buttons/Button";
import WorkItemMenuWrapper from "../../components/workItem/WorkItemMenuWrapper";
import { useTownshipStore } from "../../store/useTownshipStore";
import { useLangStore } from "@/hooks/useLangStore";
import useTranslation from "@/hooks/useTranslation";

interface CustomerLocation {
  id: number;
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
  title: string;
  address: string;
  latitude: number;
  longitude: number;
}

export default function Customers() {
  const lang = useLangStore((state) => state.lang);
  const { t } = useTranslation();
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: t("Customers"), path: "/customers" },
  ];
  const navigate = useNavigate();
  const location = useLocation();

  const [searchParams] = useSearchParams();
  const employeeId = searchParams.get("created_by_id");

  const { checkInOuttownshipId } = useTownshipStore();

  const [typeSelected, setTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [cropSelected, setCropSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [createdBySelected, setCreatedBySelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [open, setOpen] = useState(false);
  console.log(open, "open");
  // const [searchKeyword, setSearchKeyword] = useState("");
  const [searchCustomerKeyword, setSearchCustomerKeyword] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerLocation | null>(null);
  const [showSuccess, setShowSuccess] = useState(
    location.state?.showSuccessModal || false,
  );
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(
    location?.state?.showUpdateSuccessModal || false,
  );

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 2000);

      navigate("/customers", { replace: true });

      return () => clearTimeout(timer);
    }
    if (showUpdateSuccess) {
      const timer = setTimeout(() => {
        setShowUpdateSuccess(false);
      }, 2000);

      navigate("/customers", { replace: true });

      return () => clearTimeout(timer);
    }
  }, [showSuccess, showUpdateSuccess, navigate]);

  const { id: selectedTownshipId } = townshipStore();

  // const debouncedSearchText = useDebounce(searchKeyword, 300);
  const debouncedSearchCustomerText = useDebounce(searchCustomerKeyword, 300);

  // const { data: regions } = useGetTownshipsQuery({
  //   keyword: debouncedSearchText,
  // });

  // const townshipSelect = (selectedOption: {
  //   id: number;
  //   township: string;
  //   state: { id: number; state: string };
  // }) => {
  //   setTownship({
  //     id: selectedOption.id,
  //     address: selectedOption.township,
  //     state: selectedOption.state.state,
  //   });
  // };

  const [customerParams, setCustomerParams] = useState({
    page_no: 1,
    per_page: 99999,
    keyword: "",
    type_id: undefined as number | undefined,
    crop_id: undefined as number | undefined,
    created_by_id: employeeId ? employeeId : undefined,
    township_id: checkInOuttownshipId ? checkInOuttownshipId : "all",
    lang,
  });

  useEffect(() => {
    setCustomerParams((prev) => {
      if (prev.keyword === debouncedSearchCustomerText) return prev;
      return {
        ...prev,
        keyword: debouncedSearchCustomerText,
      };
    });
  }, [debouncedSearchCustomerText]);

  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: checkInOuttownshipId ? checkInOuttownshipId : "all",
  });

  const customerData = customerList?.data;
  console.log(customerData, "customerData");

  const { data: customerTypeList } = useGetCustomerTypeListsQuery({});
  const typeOptions =
    customerTypeList?.map((type: { type_name: string; id: number }) => ({
      label: type.type_name,
      value: type.id,
    })) || [];

  const { data: cropList } = useGetCropListsQuery({});
  const cropOptions =
    cropList?.map((crop: { category_name: string; id: number }) => ({
      label: crop.category_name,
      value: crop.id,
    })) || [];

  const customerLocationParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerLocations } = useGetCustomerLocationQuery({
    township_id: checkInOuttownshipId ? checkInOuttownshipId : "all",
    params: customerLocationParams,
  });

  const handleMarkerClick = (customer: any) => {
    setSelectedCustomer(customer);
  };
  const createdByOptions =
    customerData
      ?.map((customer: any) => customer.created_by)
      .filter((createdBy: any) => createdBy !== null)
      .filter(
        (value: any, index: number, self: any[]) =>
          index === self.findIndex((v) => v.id === value.id),
      )
      .map((createdBy: { name: string; id: number }) => ({
        label: createdBy.name,
        value: createdBy.id,
      })) || [];

  const handleTypeSelect = (option: any) => {
    setTypeSelected(option);
    setCustomerParams((prev) => ({
      ...prev,
      type_id: option.value,
    }));
    setOpen(false);
  };

  const handleTypeRemove = () => {
    setTypeSelected(null);
    setCustomerParams((prev) => ({
      ...prev,
      type_id: undefined,
    }));
  };

  const handleCropSelect = (option: any) => {
    setCropSelected(option);
    setCustomerParams((prev) => ({
      ...prev,
      crop_id: option.value,
    }));
    setOpen(false);
  };

  const handleCropRemove = () => {
    setCropSelected(null);
    setCustomerParams((prev) => ({
      ...prev,
      crop_id: undefined,
    }));
  };

  const handleCreatedBySelect = (option: any) => {
    setCreatedBySelected(option);
    setCustomerParams((prev) => ({
      ...prev,
      created_by_id: option.value,
    }));
    setOpen(false);
  };

  const handleCreatedByRemove = () => {
    setCreatedBySelected(null);
    setCustomerParams((prev) => ({
      ...prev,
      created_by_id: employeeId ? employeeId : undefined,
    }));
  };

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      {/* <div className="flex flex-row items-center justify-start gap-2 p-4">
        <label>Region:</label>
        <SearchableDropdown
          options={regions?.data}
          onSelect={townshipSelect}
          placeholder="Regions"
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      </div>
      <Menubar /> */}
      <WorkItemMenuWrapper>
        <div className="relative mt-4 flex flex-row items-center gap-2 px-4">
          <div>
            <img
              src={localIcon?.yellowSearch}
              alt=""
              className="absolute top-2 left-4"
              width={30}
              height={30}
            />
            <input
              value={searchCustomerKeyword}
              onChange={(e) => setSearchCustomerKeyword(e.target.value)}
              type="search"
              name="search"
              id=""
              placeholder="search"
              className="w-64 rounded-md border border-[color:var(--color-yellow-500)] px-8 py-2 focus:outline-none"
            />
          </div>
          <div className="w-48">
            <OneSelect
              placeholder="Farmer Type"
              options={typeOptions}
              selected={typeSelected}
              onSelect={handleTypeSelect}
              onRemove={handleTypeRemove}
            />
          </div>
          <div className="w-48">
            <OneSelect
              placeholder="Crop Type"
              options={cropOptions}
              selected={cropSelected}
              onSelect={handleCropSelect}
              onRemove={handleCropRemove}
            />
          </div>
          <div className="w-48">
            <OneSelect
              placeholder="Task Creator"
              options={createdByOptions}
              selected={createdBySelected}
              onSelect={handleCreatedBySelect}
              onRemove={handleCreatedByRemove}
            />
          </div>
          <div className="w-25">
            <Button
              onClick={() => {
                navigate("/create-customer", {
                  state: { townshipId: selectedTownshipId },
                });
              }}
              name={t("create")}
            />
          </div>
        </div>
        <div className="flex w-full flex-row gap-4 p-4">
          <div className="custom-scrollbar max-h-screen w-1/3 overflow-y-auto bg-[color:var(--color-yellow-50)] p-2">
            <span>Customer List & Details</span>
            {customerData?.length > 0 ? (
              <div>
                {customerData?.map((customer: any, index: number) => (
                  <div
                    className="mb-2 flex cursor-pointer flex-row items-start gap-2 rounded-lg bg-white p-2"
                    key={index}
                    onClick={() => navigate(`/customers/${customer?.id}`)}
                  >
                    <img
                      src={localIcon?.Simplification}
                      alt=""
                      width={40}
                      height={40}
                    />
                    <div key={customer.id}>
                      <div className="flex flex-row items-center space-x-8">
                        <div>
                          <span>{customer?.name}</span>
                          <span>({customer?.type?.name})</span>
                        </div>

                        {customer?.delete_request_status === true && (
                          <div className="flex flex-row items-center gap-2">
                            <div className="h-2 w-3 rounded-full bg-[var(--color-red-500)]"></div>
                            <span className="body-3 text-sm text-[var(--color-neutral-500)]">
                              Delete Requested
                            </span>
                          </div>
                        )}
                      </div>
                      <div>{customer?.phone}</div>
                      <p>
                        Crops:{" "}
                        {customer?.crops?.length > 0
                          ? customer.crops
                              .map((crop: { name: string }) => crop.name)
                              .join(", ")
                          : "-"}
                      </p>
                      <p>Created by: {customer?.created_by?.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>No data</div>
            )}
          </div>
          <div className="min-h-screen w-2/3 bg-gray-100">
            <CustomerLocationsInMap
              customerLocations={customerLocations}
              handleMarkerClick={handleMarkerClick}
              selectedCustomer={selectedCustomer}
              setSelectedCustomer={setSelectedCustomer}
            />
          </div>
        </div>
        {showSuccess && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-end bg-[rgba(0,0,0,0.5)]"
            onClick={() => setShowSuccess(false)}
          >
            <div className="m-4 w-[300px] rounded-lg border-b-[5px] border-[color:var(--color-green-500)] bg-white p-2 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-start space-x-4">
                  <img src={localIcon.successalert} alt="success" />
                  <p className="text-lg text-[color:var(--color-green-500)]">
                    Success
                  </p>
                </div>
                <div>
                  <img
                    src={localIcon.cross}
                    alt="close"
                    className="h-5 w-5 cursor-pointer"
                    onClick={() => setShowSuccess(false)}
                  />
                </div>
              </div>
              <p className="text-[14px]">Profile created successfully!</p>
            </div>
          </div>
        )}
        {showUpdateSuccess && (
          <div className="fixed inset-0 z-50 flex items-start justify-end bg-[rgba(0,0,0,0.5)]">
            <div className="m-4 w-[300px] rounded-lg border-b-[5px] border-[color:var(--color-green-500)] bg-white p-2 shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-start space-x-4">
                  <img src={localIcon.successalert} alt="success" />
                  <p className="text-lg text-[color:var(--color-green-500)]">
                    Success
                  </p>
                </div>
                <div>
                  <img
                    src={localIcon.cross}
                    alt="close"
                    className="h-5 w-5 cursor-pointer"
                    onClick={() => setShowUpdateSuccess(false)}
                  />
                </div>
              </div>
              <p className="text-[14px]">Profile updated successfully!</p>
            </div>
          </div>
        )}
      </WorkItemMenuWrapper>
    </div>
  );
}
