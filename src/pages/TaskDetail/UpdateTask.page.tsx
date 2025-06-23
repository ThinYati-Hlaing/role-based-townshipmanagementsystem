import { Link, useLocation, useNavigate } from "react-router-dom";
import LocalIcon from "../../assets/index";
import { Breadcrumb } from "../index";
import {
  CustomDropdown,
  MultipleSelect,
  PhotoUpload,
  SingleSelect,
} from "../../components/index";
import {
  useGetCustomerListsQuery,
  useGetCustomerLocationQuery,
} from "../../services/endpoints/customer.api";
import { useGetProfileQuery } from "../../services/endpoints/auth.api";
import { useGetEmployeeListsQuery } from "@/services/endpoints/employee.api";
import { useEditTaskMutation } from "../../services/endpoints/task.api";
import { useState } from "react";

import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";

type UploadedPhoto = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

export default function UpdateTask() {
  const location = useLocation();
  const task = location.state?.task;
  const townshipId = location.state?.townshipId;

  const navigate = useNavigate();

  // const [personName, setPersonName] = useState<any[]>(task?.assignee);
  const [personName, setPersonName] = useState<number[]>(
    task?.assignee?.map((a: any) => a.id) || [],
  );
  const [customerName, setCustomerName] = useState<any[]>(task?.customer?.id);
  const [address, setAddress] = useState<any>(
    task?.customer?.location?.address,
  );
  const [_, setCustomerLocationId] = useState<number | null>(
    task?.customer?.location?.id,
  );
  // console.log(customerLocationId, "customerLocationId");

  const [date, setDate] = useState<any>(() => {
    if (!task?.create_date) return "";

    const parts = task.create_date.split("/");
    if (parts.length !== 3) return "";

    const [day, month, year] = parts;
    return `${year}-${month}-${day}`;
  });

  const [title, setTitle] = useState<string>(task?.title);
  const [description, setDescription] = useState<string>(task?.description);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);
  const [dateModalVisible, setDateModalVisible] = useState(true);
  const [photos, setPhotos] = useState<UploadedPhoto[]>(
    (task?.attachment_ids || []).map((file: any) => {
      const isImage =
        (file?.mimetype && file.mimetype.startsWith("image")) ||
        /\.(jpg|jpeg|png|gif|webp)$/i.test(
          file?.image_url || file?.file_url || "",
        );

      return {
        ...file,
        type: isImage ? "image" : "file",
      };
    }),
  );

  const [isMapModalVisible, setIsMapModalVisible] = useState(false);
  console.log(isMapModalVisible, "isMapModalVisible");
  const [mapCoordinates, setMapCoordinates] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  console.log(mapCoordinates, "mapCoordinates");

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  console.log(showSuccessModal, "showSuccessModal");

  const openMapModal = (lat: number, lng: number) => {
    setMapCoordinates({ lat, lng });
    setIsMapModalVisible(true);
  };

  const { data: user } = useGetProfileQuery({});

  const { data: employeeList } = useGetEmployeeListsQuery({
    keyword: "",
    township_id: townshipId,
    per_page: 9999,
  });

  const customerParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: townshipId ? townshipId : "all",
  });

  const customerLocationParams = {
    page_no: 1,
    per_page: 99999,
  };
  const { data: customerLocation } = useGetCustomerLocationQuery({
    township_id: townshipId ? townshipId : "all",
    params: customerLocationParams,
  });
  const filteredCustomerLocations = customerLocation?.filter(
    (loc: any) => loc.customer?.id === customerName,
  );

  const handleSelfAssign = () => {
    if (user?.id && !personName.includes(user.id)) {
      setPersonName([...personName, user.id]);
    }
  };

  const [editTask, { isLoading }] = useEditTaskMutation();

  const handleEditTask = async () => {
    try {
      const response = await editTask({
        id: task?.id,
        data: {
          status: task?.status,
          title,
          description,
          assignee_ids: personName,
          customer_id: customerName,
          start_date: date,
          attachment_ids: photos?.map((photo) => photo?.id),
        },
      }).unwrap();
      if (response?.success === true) {
        navigate("/team-task", { state: { showSuccess: true } });
      } else {
        setShowSuccessModal(false);
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "My Tasks", path: "/mytasks" },
    { label: "Taskdetail", path: "/task-detail" },
    { label: "Taskupdate", path: "/update-task" },
  ];
  console.log(photos, "photos in update");
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <>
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
          <span>Update Task</span>
        </div>
        <div className="flex flex-row gap-4 p-4 pt-0">
          <div className="w-2/3">
            <div className="mb-4 rounded-lg shadow-md">
              <div className="flex flex-row items-center gap-2">
                <img src={LocalIcon.calendar_icon} alt="" />
                <span>Date - {task?.create_date}</span>
              </div>
              <div className="flex flex-row items-center gap-2">
                <img src={LocalIcon.map} alt="" />
                <span>
                  Address - {task?.region?.state?.name},{task?.region?.name}
                </span>
              </div>
            </div>
            {/* <div className="mb-4">
              <input
                type="date"
                name="date"
                id="date"
                placeholder="Start Date(Optional)"
                className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                }}
              />
            </div> */}
            <div
              className="relative mb-4 flex cursor-pointer flex-row items-center rounded-lg border border-green-400 px-3 py-2"
              onClick={() => {
                setDateModalVisible(true);
                setIsModalOpen(false);
                setCustomerModalVisible(false);
                setAddressModalVisible(false);
              }}
            >
              <span className="text-gray-700">{date || "Select  Date"}</span>
            </div>

            <div className="mb-4">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                name="title"
                id="title"
                placeholder="Title *"
                className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <textarea
                name="description"
                id="description"
                className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
                placeholder="Tasks *"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
                setDateModalVisible={setDateModalVisible}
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
                setDateModalVisible={setDateModalVisible}
              />
            </div>
            <div className="mb-4 w-full">
              <CustomDropdown
                addresses={filteredCustomerLocations}
                title={address}
                setTitle={(name: string, id: number) => {
                  setAddress(name);
                  setCustomerLocationId(id);
                }}
                isAddressModalVisible={isAddressModalVisible}
                setAddressModalVisible={setAddressModalVisible}
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                onViewMap={openMapModal}
                setDateModalVisible={setDateModalVisible}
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
                value="Edit Task"
                className="w-full cursor-pointer rounded-lg bg-[color:var(--color-green-500)] px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]"
                onClick={handleEditTask}
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="w-1/3">
            {dateModalVisible && (
              <div>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <StaticDatePicker
                    defaultValue={dayjs(date || new Date())}
                    onChange={(value) => {
                      if (value) {
                        setDate(value.format("YYYY-MM-DD"));
                        setDateModalVisible(false);
                      }
                    }}
                  />
                </LocalizationProvider>
              </div>
            )}
          </div>
        </div>
      </>
    </>
  );
}
