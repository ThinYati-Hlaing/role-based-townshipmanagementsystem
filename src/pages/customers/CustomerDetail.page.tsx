import { useNavigate, useParams } from "react-router-dom";
import localIcon from "../../assets/index";
import {
  useGetCustomerDetailQuery,
  useDeleteCustomerMutation,
  useDeleteCustomerLocationMutation,
} from "../../services/endpoints/customer.api";
import { useGetTaskListsQuery } from "../../services/endpoints/task.api";

import { useState } from "react";
import {
  CreateAddressModal,
  CustomerDetailBanner,
  CustomerRelatedTasks,
  EditAddressModal,
  DeleteAddressModal,
  MapModal,
} from "../../components/index";
import useTranslation from "@/hooks/useTranslation";
interface CustomerLocation {
  id: number;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
}

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [customerDeleteModal, setCustomerDeleteModal] = useState(false);
  const [showAddressTable, setShowAddressTable] = useState(false);
  const [createAddressModal, setCreateAddressModal] = useState(false);
  const [editAddressModal, setEditAddressModal] = useState(false);
  const [deleteAddressModal, setDeleteAddressModal] = useState(false);
  const [viewAddressModal, setViewAddressModal] = useState(false);

  const [reason, setReason] = useState("");
  const { data: customerDetail } = useGetCustomerDetailQuery({ id });
  const customerLocations: CustomerLocation[] = customerDetail?.location;

  console.log(customerDetail, "customerDetail");
  const [selectedAddress, setSelectedAddress] = useState<
    | {
        id: number;
        title: string;
        address: string;
        latitude: number;
        longitude: number;
      }
    | undefined
  >(
    customerDetail?.location?.length
      ? {
          id: customerDetail.location[0].id,
          title: customerDetail.location[0]?.title,
          address: customerDetail?.location[0]?.address,
          latitude: Number(customerDetail.location[0].latitude),
          longitude: Number(customerDetail.location[0].longitude),
        }
      : undefined,
  );
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const taskParams = {
    per_page: 99999,
    customer_id: id,
  };

  const { data: taskList } = useGetTaskListsQuery({
    id: "all",
    params: taskParams,
  });

  const todoTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "to_do",
  );
  const inProgressTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "in_progress",
  );
  const doneTasks = taskList?.data?.filter(
    (task: { status: string }) => task.status === "done",
  );

  const [deleteCustomer] = useDeleteCustomerMutation();

  const customerDeleteHandler = async () => {
    const body = {
      reason,
      customer_id: customerDetail.id,
    };
    console.log(body, "body");
    try {
      const response = await deleteCustomer({ data: body }).unwrap();

      if (response?.success) {
        setCustomerDeleteModal(false);
        navigate("/customers");
      } else {
        console.error("Delete failed:", response.message);
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };
  const handleCreateAddressModal = () => {
    setShowAddressTable(false);
    setCreateAddressModal(true);
  };
  const [deleteCustomerLocation] = useDeleteCustomerLocationMutation();

  const handleAddressDelete = async () => {
    try {
      const response = await deleteCustomerLocation({
        id: selectedAddress?.id,
      }).unwrap();
      if (response?.success) {
        setDeleteAddressModal(false);
      } else {
        console.error("Delete failed:", response.message);
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };
  return (
    <div className="p-4">
      <div className="mb-2 flex flex-row items-center justify-start gap-4">
        <img
          src={localIcon.back}
          onClick={() => window.history.back()}
          className="cursor-pointer"
        />
        <span>Customer Information</span>
      </div>
      <div className="mb-4">
        <CustomerDetailBanner
          customerDetail={customerDetail}
          customerDeleteModal={customerDeleteModal}
          setCustomerDeleteModal={setCustomerDeleteModal}
          customerDeleteHandler={customerDeleteHandler}
          reason={reason}
          setReason={setReason}
        />
      </div>
      <div
        className="mb-2 flex cursor-pointer flex-row items-center justify-between gap-4 rounded-md border border-gray-100 p-2 shadow"
        onClick={() => setShowAddressTable(!showAddressTable)}
      >
        <span>{t("Address")}</span>
        <div className="flex flex-row items-center justify-end gap-2">
          <button
            className="cursor-pointer rounded bg-[var(--color-green-500)] px-2 py-1 text-white"
            onClick={handleCreateAddressModal}
          >
            Add New
          </button>
          <img src={localIcon.smallDown} />
        </div>
      </div>
      {showAddressTable && (
        <div className="mb-4 overflow-x-auto">
          <table className="w-full min-w-[500px] table-auto shadow-md">
            <thead className="bg-[color:var(--color-yellow-100)] px-4 py-4">
              <tr>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                  No
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                  Name
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                  Address
                </th>
                <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {customerLocations?.length > 0 ? (
                customerLocations.map(
                  (
                    location: {
                      id: number;
                      title: string;
                      address: string;
                      latitude: number;
                      longitude: number;
                    },
                    index: number,
                  ) => (
                    <tr key={location.id}>
                      <td className="border-b border-[#DDDDDD] px-4 py-4 text-[color:var(--color-neutral-1)]">
                        {index + 1}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        {location?.title}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        {location?.address}
                      </td>
                      <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                        <div className="flex flex-row items-center justify-start gap-4">
                          <img
                            src={localIcon.customerLocation}
                            width={20}
                            height={20}
                            className="cursor-pointer"
                            onClick={() => {
                              setSelectedLocation({
                                lat: Number(location.latitude),
                                lng: Number(location.longitude),
                              });
                              setViewAddressModal(true);
                            }}
                          />
                          <img
                            src={localIcon.customerAddressEdit}
                            width={20}
                            height={20}
                            className="cursor-pointer"
                            onClick={() => {
                              setEditAddressModal(true);
                              setSelectedAddress(location);
                            }}
                          />
                          <img
                            src={localIcon.customerAddressDelete}
                            width={20}
                            height={20}
                            className="cursor-pointer"
                            onClick={() => {
                              setDeleteAddressModal(true);
                              setSelectedAddress(location);
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ),
                )
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="border border-[#DDDDDD] px-4 py-2 text-center"
                  >
                    No Address available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      {createAddressModal && (
        <CreateAddressModal
          setCreateAddressModal={setCreateAddressModal}
          customerId={id}
        />
      )}
      {editAddressModal && (
        <EditAddressModal
          setEditAddressModal={setEditAddressModal}
          address={selectedAddress}
          setAddress={setSelectedAddress}
        />
      )}
      <span className="sub-title-3 font-bold">Customer Tasks</span>
      <div className="mt-4 flex flex-row gap-4">
        <div className="w-full">
          <CustomerRelatedTasks tasks={todoTasks} title={t("to do")} />
        </div>
        <div className="w-full">
          <CustomerRelatedTasks
            tasks={inProgressTasks}
            title={t("in progress")}
          />
        </div>
        <div className="w-full">
          <CustomerRelatedTasks tasks={doneTasks} title={t("done")} />
        </div>
      </div>
      {deleteAddressModal && (
        <DeleteAddressModal
          title="Delete address"
          description="Are you sure you want to delete this address?"
          setDeleteModal={setDeleteAddressModal}
          handleAddressDelete={handleAddressDelete}
        />
      )}
      {viewAddressModal && selectedLocation && (
        <MapModal
          location={selectedLocation}
          onClose={() => setViewAddressModal(false)}
        />
      )}
    </div>
  );
}
