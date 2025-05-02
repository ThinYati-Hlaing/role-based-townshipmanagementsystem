import { Breadcrumb, Menubar } from "../index";
import { SearchableDropdown } from "../../components/index";
import {
  useGetCustomerListsQuery,
  useGetCustomerTypeListsQuery,
  useGetCropListsQuery,
  useGetCustomerLocationQuery,
} from "@/services/endpoints/customer.api";
import localIcon from "../../assets/index";
import { useEffect, useState } from "react";
import { townshipStore } from "@/store/townshipStore";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetTownshipsQuery } from "@/services/endpoints/township.api";
import OneSelect from "@/components/Dropdowns/OneSelect";
import { useNavigate } from "react-router-dom";
import CustomerLocationsInMap from "@/components/Map/CustomerLocationsInMap";
import Button from "@/components/Buttons/Button";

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
  location_name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export default function Customers() {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Customers", path: "/customers" },
  ];
  const navigate = useNavigate();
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
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchCustomerKeyword, setSearchCustomerKeyword] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerLocation | null>(null);
  const {
    id: selectedTownshipId,
    address: selectedAddress,
    state: selectedState,
    setTownship,
  } = townshipStore();

  const debouncedSearchText = useDebounce(searchKeyword, 300);
  const debouncedSearchCustomerText = useDebounce(searchCustomerKeyword, 300);

  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
  });

  const townshipSelect = (selectedOption: {
    id: number;
    township: string;
    state: { id: number; state: string };
  }) => {
    setTownship({
      id: selectedOption.id,
      address: selectedOption.township,
      state: selectedOption.state.state,
    });
  };

  const [customerParams, setCustomerParams] = useState({
    page_no: 1,
    per_page: 99999,
    keyword: "",
    type_id: undefined as number | undefined,
    crop_id: undefined as number | undefined,
    created_by_id: undefined as number | undefined,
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
    township_id: selectedTownshipId ? selectedTownshipId : "all",
  });

  const customerData = customerList?.data;

  const { data: customerTypeList } = useGetCustomerTypeListsQuery({});
  const typeOptions =
    customerTypeList?.map((type: any) => ({
      label: type.type_name,
      value: type.id,
    })) || [];

  const { data: cropList } = useGetCropListsQuery({});
  const cropOptions =
    cropList?.map((crop: any) => ({
      label: crop.category_name,
      value: crop.id,
    })) || [];

  const customerLocationParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerLocations } = useGetCustomerLocationQuery({
    township_id: selectedTownshipId ? selectedTownshipId : "all",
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
      .map((createdBy: any) => ({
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
      created_by_id: undefined,
    }));
  };

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-row items-center justify-start gap-2 p-4">
        <label>Region:</label>
        <SearchableDropdown
          options={regions?.data}
          onSelect={townshipSelect}
          placeholder="Regions"
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
        />
      </div>
      <Menubar />
      <div className="relative flex flex-row items-center gap-4">
        <div>
          <img
            src={localIcon?.yellowSearch}
            alt=""
            className="absolute top-[6px] left-4"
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
            className="ml-4 w-64 rounded-md border border-[color:var(--color-yellow-500)] px-8 py-2 focus:outline-none"
          />
        </div>
        <div>
          <OneSelect
            placeholder="Farmer Type"
            options={typeOptions}
            selected={typeSelected}
            onSelect={handleTypeSelect}
            onRemove={handleTypeRemove}
          />
        </div>
        <div>
          <OneSelect
            placeholder="Crop Type"
            options={cropOptions}
            selected={cropSelected}
            onSelect={handleCropSelect}
            onRemove={handleCropRemove}
          />
        </div>
        <div>
          <OneSelect
            placeholder="Task Creator"
            options={createdByOptions}
            selected={createdBySelected}
            onSelect={handleCreatedBySelect}
            onRemove={handleCreatedByRemove}
          />
        </div>
        <div>
          <Button
            onClick={() => {
              navigate("/create-customer");
            }}
            name="Create"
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
                    <div>
                      {customer?.name} ({customer?.type?.name})
                    </div>
                    <div>{customer?.phone}</div>
                    <p>
                      Crops:{" "}
                      {customer?.crops?.length > 0
                        ? customer.crops
                            .map((crop: any) => crop.name)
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
    </div>
  );
}
