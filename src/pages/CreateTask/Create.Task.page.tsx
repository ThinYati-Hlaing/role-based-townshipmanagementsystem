import LocalIcon from "../../assets/index";
import React, { useEffect, useState } from "react";
import { Breadcrumb } from "../index";
import {
  CustomDropdown,
  MultipleSelect,
  SingleSelect,
  PhotoUpload,
  MapModal,
} from "../../components/index";
import { Link, useLocation } from "react-router-dom";
import { useGetEmployeeListsQuery } from "../../services/endpoints/employee.api";
import {
  useGetCustomerListsQuery,
  useGetCustomerLocationQuery,
} from "../../services/endpoints/customer.api";
import { useCreateTaskMutation } from "../../services/endpoints/task.api";
import { useNavigate } from "react-router-dom";
import { useGetProfileQuery } from "../../services/endpoints/auth.api";

const breadcrumbItems = [
  { label: "Work Items", path: "/work-item" },
  { label: "My Tasks", path: "/team-task" },
  { label: "Create", path: "/create" },
];

type UploadedPhoto = {
  file: File;
  id: string;
};

export default function Create() {
  const location = useLocation();
  const townshipId = location.state?.townshipId;
  const selectedAddress = location.state?.address;
  const selectedState = location.state?.state;

  const { data: user } = useGetProfileQuery({});
  console.log(user, "user");

  const [title, setTitle] = React.useState<string>("");
  const [description, setDescription] = React.useState<string>("");
  const [date, startDate] = React.useState<string>("");

  const [personName, setPersonName] = React.useState<number[]>([]);
  const [customerName, setCustomerName] = React.useState<any[] | []>([]);
  const [address, setAddress] = React.useState<any>();
  const [customerLocationId, setCustomerLocationId] = useState<number | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isMapModalVisible, setIsMapModalVisible] = useState(false);
  const [mapCoordinates, setMapCoordinates] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  console.log(showSuccessModal, "showSuccessModal");
  const navigate = useNavigate();

  const openMapModal = (lat: number, lng: number) => {
    setMapCoordinates({ lat, lng });
    setIsMapModalVisible(true);
  };

  const { data: employeeList } = useGetEmployeeListsQuery({
    keyword: "",
    township_id: townshipId,
    per_page: 99999,
  });

  const customerParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: townshipId ? townshipId : "all",
  });
  console.log(customerList, "customerList");

  const customerLocationParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerLocation } = useGetCustomerLocationQuery({
    township_id: townshipId ? townshipId : "all",
    params: customerLocationParams,
  });
  console.log(customerLocation, "locationnnnn");

  const filteredCustomerLocations = customerLocation?.filter(
    (loc: any) => loc.customer?.id === customerName,
  );

  useEffect(() => {
    if (filteredCustomerLocations?.length > 0) {
      setAddress(filteredCustomerLocations[0].name);
      setCustomerLocationId(filteredCustomerLocations[0].id);
    } else {
      setAddress(null);
      setCustomerLocationId(null);
    }
  }, [customerName, customerLocation]);

  const handleSelfAssign = () => {
    if (user?.id && !personName.includes(user.id)) {
      setPersonName([...personName, user.id]);
    }
  };

  const [createTask] = useCreateTaskMutation();
  const handleCreateTask = async () => {
    const body = {
      title,
      description,
      township_id: townshipId,
      assignee_ids: personName,
      customer_id: customerName,
      start_date: date,
      customer_location_id: customerLocationId,
      attachment_ids: photos?.map((photo) => photo?.id),
    };

    try {
      const response = await createTask(body).unwrap();
      console.log(response, "response");
      if (response?.success === true) {
        navigate("/team-task", { state: { showSuccess: true } });
      } else {
        setShowSuccessModal(false);
      }

      console.log("Task created:", response);
    } catch (error) {
      console.error("Task creation failed:", error);
    }
  };

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-row items-center gap-4 p-4">
        <Link to="/team-task">
          <img
            src={LocalIcon.back}
            alt=""
            width="10px"
            height="18px"
            className="cursor-pointer"
          />
        </Link>
        <span>Create Task</span>
      </div>
      <div className="flex flex-row gap-4 p-4 pt-0">
        <div className="w-2/3">
          <div className="mb-4 rounded-lg shadow-md">
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.calendar_icon} alt="" />
              <span>Date - {new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.map} alt="" />
              <span>
                Address - {selectedState},{selectedAddress}
              </span>
            </div>
          </div>
          <div className="mb-4">
            <input
              type="date"
              value={date}
              onChange={(e) => startDate(e.target.value)}
              name="date"
              id="date"
              placeholder="Start Date(Optional)"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              name="title"
              id="title"
              placeholder="Title *"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              name="description"
              id="description"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
              placeholder="Tasks *"
            ></textarea>
          </div>
          <div className="mb-4 flex w-full flex-row gap-2">
            <MultipleSelect
              options={employeeList?.data}
              selectedValues={personName}
              setSelectedValues={setPersonName}
              isModalOpen={isModalOpen}
              setIsModalOpen={setIsModalOpen}
              setAddressModalVisible={setAddressModalVisible}
            />
            <input
              type="button"
              value="Self Assign"
              className="cursor-pointer rounded-lg bg-[color:var(--color-green-500)] px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]"
              onClick={handleSelfAssign}
            />
          </div>
          <div className="mb-4 w-full">
            <SingleSelect
              options={customerList?.data}
              selectedCustomer={customerName}
              setSelectedCustomer={setCustomerName}
              isModalOpen={customerModalVisible}
              setIsModalOpen={setCustomerModalVisible}
              setAddressModalVisible={setAddressModalVisible}
            />
          </div>
          <div className="mb-4 w-full">
            <CustomDropdown
              addresses={filteredCustomerLocations}
              title={address}
              // setTitle={setAddress}
              setTitle={(name: string, id: number) => {
                setAddress(name);
                setCustomerLocationId(id);
              }}
              isAddressModalVisible={isAddressModalVisible}
              setAddressModalVisible={setAddressModalVisible}
              isModalOpen={isModalOpen}
              setIsModalOpen={setIsModalOpen}
              onViewMap={openMapModal}
            />
          </div>
          <PhotoUpload
            photo={photos}
            setPhoto={setPhotos}
            onePhoto={false}
            filename="task_file"
          />
          <div className="mb-4 w-full">
            <input
              type="button"
              value="Create Task"
              onClick={handleCreateTask}
              className="w-full cursor-pointer rounded-lg bg-[color:var(--color-green-500)] px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]"
            />
          </div>
        </div>

        <div className="w-1/3"></div>
      </div>
      {isMapModalVisible && mapCoordinates && (
        <MapModal
          lat={mapCoordinates.lat}
          lng={mapCoordinates.lng}
          onClose={() => setIsMapModalVisible(false)}
        />
      )}
    </>
  );
}
