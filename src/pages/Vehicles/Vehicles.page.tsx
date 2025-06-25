import {
  useGetVehiclesListQuery,
  useGetVehicleTypeListQuery,
} from "../../services/endpoints/vehicles.api";

import localIcon from "../../assets/index";
import { useState } from "react";
import WorkItemMenuWrapper from "../../components/workItem/WorkItemMenuWrapper";
import { useTownshipStore } from "../../store/useTownshipStore";
import OneSelect from "../../components/Dropdowns/OneSelect";
import { useGetEmployeeListsQuery } from "@/services/endpoints/employee.api";
import { useDebounce } from "@/hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "@/layout/Breadcrumb";
import useTranslation from "@/hooks/useTranslation";
// import MaintenanceRequest from "@/components/Vehicles/MaintenaceRequest";

export default function VehiclesPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { checkInOuttownshipId } = useTownshipStore();
  const [showVehiclesList, setShowVehiclesList] = useState(true);
  const [searchCustomerKeyword, setSearchCustomerKeyword] = useState("");
  const [
    showMaintenanceRequestedVehicles,
    setShowMaintenanceRequestedVehicles,
  ] = useState(false);
  const [typeSelected, setTypeSelected] = useState<{
    label: string;
    value: number;
  } | null>(null);
  const [employeeSelected, setEmployeeSelected] = useState<{
    label: string;
    value: number;
    user_role?: {
      id: number;
      name: string;
    };
  } | null>(null);
  const debouncedSearchText = useDebounce(searchCustomerKeyword, 500);
  const vehicleParams = {
    per_page: 99999,
    keyword: debouncedSearchText,
    type_id: typeSelected?.value,
    employee_id: employeeSelected?.value,
    status: "",
    township_id: checkInOuttownshipId || "all",
  };
  const { data: vehiclesList } = useGetVehiclesListQuery({
    params: vehicleParams,
    id: checkInOuttownshipId ? checkInOuttownshipId : 1,
  });

  // const { data: maintenanceRequestList } = useGetMaintenanceRequestListQuery({
  //   params: {
  //     per_page: 99999,
  //     keyword: debouncedSearchText,
  //     status: "",
  //   },
  // });

  // const pending = maintenanceRequestList?.data?.filter(
  //   (task: { status: string }) => task.status === "pending",
  // );
  // const approve = maintenanceRequestList?.data?.filter(
  //   (task: { status: string }) => task.status === "approve",
  // );
  // const reject = maintenanceRequestList?.data?.filter(
  //   (task: { status: string }) => task.status === "reject",
  // );

  const { data: vehicleTypeList } = useGetVehicleTypeListQuery({});
  const typeOptions = vehicleTypeList?.map(
    (type: { id: number; name: string }) => ({
      value: type.id,
      label: type.name,
    }),
  );
  const handleTypeSelect = (option: { label: string; value: number }) => {
    setTypeSelected(option);
  };

  const { data: employeeList } = useGetEmployeeListsQuery({
    keyword: searchCustomerKeyword,
    per_page: 9999,
    township_id: checkInOuttownshipId ? checkInOuttownshipId : "all",
  });
  const employeeOptions = employeeList?.data?.map(
    (employee: {
      id: number;
      name: string;
      user_role: { id: number; name: string };
    }) => ({
      value: employee.id,
      label: employee.name,
      user_role: {
        id: employee.user_role.id,
        name: employee.user_role.name,
      },
    }),
  );
  const handleEmployeeSelect = (option: {
    label: string;
    value: number;
    user_role?: { id: number; name: string };
  }) => {
    setEmployeeSelected(option);
  };

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Vehicles", path: "/vehicles" },
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <WorkItemMenuWrapper>
        <div className="p-4">
          <div className="mb-4 flex flex-row items-center space-x-4">
            <div className="relative">
              <img
                src={localIcon?.yellowSearch}
                alt=""
                className="absolute top-[6px] left-2"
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
                className="w-70 rounded-md border border-[color:var(--color-yellow-500)] px-8 py-2 focus:outline-none"
              />
            </div>
            <div className="w-70">
              <OneSelect
                placeholder="Type"
                options={typeOptions}
                selected={typeSelected}
                onSelect={handleTypeSelect}
                onRemove={() => setTypeSelected(null)}
              />
            </div>
            <div className="w-70">
              <OneSelect
                placeholder="Employee"
                options={employeeOptions}
                selected={employeeSelected}
                onSelect={handleEmployeeSelect}
                onRemove={() => setEmployeeSelected(null)}
              />
            </div>
          </div>
          <div className="mb-4 flex flex-row items-center space-x-2">
            <button
              className={`cursor-pointer rounded-lg px-2 py-2 text-[color:var(--color-green-500)] shadow-md ${
                showVehiclesList
                  ? "bg-[color:var(--color-green-300)] text-[color:var(--color-green-800)]"
                  : "bg-[color:var(--color-green-100)] text-[color:var(--color-green-500)] hover:bg-[color:var(--color-green-200)]"
              }`}
              onClick={() => {
                setShowVehiclesList(true);
                setShowMaintenanceRequestedVehicles(false);
              }}
            >
              {t("Vehicle List")}
            </button>
            <button
              className={`cursor-pointer rounded-lg px-2 py-2 text-[color:var(--color-green-500)] shadow-md ${
                showMaintenanceRequestedVehicles
                  ? "bg-[color:var(--color-green-300)] text-[color:var(--color-green-800)]"
                  : "bg-[color:var(--color-green-100)] text-[color:var(--color-green-500)] hover:bg-[color:var(--color-green-200)]"
              }`}
              onClick={() => {
                setShowMaintenanceRequestedVehicles(true);
                setShowVehiclesList(false);
              }}
            >
              {t("Maintenance Requested Vehicles")}
            </button>
          </div>
          {showVehiclesList &&
            (vehiclesList?.data?.length > 0 ? (
              <div className="grid grid-cols-5 space-x-2">
                {vehiclesList?.data?.map(
                  (vehicle: {
                    id: number;
                    name: string;
                    image: string;
                    type: {
                      id: number;
                      type_name: string;
                    };
                    last_user: {
                      id: number;
                      name: string;
                    };
                    has_maintenance_request: boolean;
                  }) => (
                    <div
                      key={vehicle.id}
                      onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                      className="cursor-pointer"
                    >
                      {vehicle.image ? (
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="h-32 w-full object-cover"
                        />
                      ) : (
                        <img
                          src={localIcon.car}
                          alt="no-image"
                          width={200}
                          height={100}
                        />
                      )}
                      <div className="space-y-2">
                        <p>{vehicle.name}</p>
                        <p className="body-3">
                          Type - {vehicle.type.type_name}
                        </p>
                        <p className="text-sm">
                          Last user: {vehicle.last_user.name}
                        </p>
                        {vehicle?.has_maintenance_request === true && (
                          <p className="rounded-md bg-[color:var(--color-blue-50)] text-center text-[color:var(--color-blue-600)]">
                            Maintenance Reqested
                          </p>
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            ) : (
              <p className="text-gray-500">No data available.</p>
            ))}
          {showMaintenanceRequestedVehicles &&
            (vehiclesList?.data?.length > 0 ? (
              <div className="grid grid-cols-5 space-x-2">
                {vehiclesList?.data
                  ?.filter((vehicle: { has_maintenance_request: boolean }) =>
                    showMaintenanceRequestedVehicles
                      ? vehicle.has_maintenance_request
                      : true,
                  )
                  .map(
                    (vehicle: {
                      id: number;
                      name: string;
                      image: string;
                      type: {
                        id: number;
                        type_name: string;
                      };
                      last_user: {
                        id: number;
                        name: string;
                      };
                      has_maintenance_request: boolean;
                    }) => (
                      <div
                        key={vehicle.id}
                        onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                        className="cursor-pointer"
                      >
                        {vehicle.image ? (
                          <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="h-32 w-full object-cover"
                          />
                        ) : (
                          <img
                            src={localIcon.car}
                            alt="no-image"
                            width={200}
                            height={100}
                          />
                        )}
                        <div className="space-y-2">
                          <p>{vehicle.name}</p>
                          <p className="body-3">
                            Type - {vehicle.type.type_name}
                          </p>
                          <p className="text-sm">
                            Last user: {vehicle.last_user.name}
                          </p>
                          {vehicle?.has_maintenance_request === true && (
                            <p className="rounded-md bg-[color:var(--color-blue-50)] text-center text-[color:var(--color-blue-600)]">
                              Maintenance Reqested
                            </p>
                          )}
                        </div>
                      </div>
                    ),
                  )}
              </div>
            ) : (
              <p className="text-gray-500">No data available.</p>
            ))}
        </div>
      </WorkItemMenuWrapper>
    </>
  );
}
