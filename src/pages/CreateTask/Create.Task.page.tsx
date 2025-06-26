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
import { useLangStore } from "@/hooks/useLangStore";
import useTranslation from "@/hooks/useTranslation";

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

export default function Create() {
  const lang = useLangStore((state) => state.lang);
  const { t } = useTranslation();
  const location = useLocation();
  const townshipId = location.state?.townshipId;
  const selectedRegion = location?.state?.selectedRegion;

  const breadcrumbItems = [
    { label: t("Work Items"), path: "/work-item" },
    { label: t("Team Task"), path: "/team-task" },
    { label: t("create"), path: "/create" },
  ];

  const { data: user } = useGetProfileQuery({});

  const [title, setTitle] = React.useState<string>("");
  const [description, setDescription] = React.useState<string>("");
  const [date, setDate] = React.useState<string>("");

  const [personName, setPersonName] = React.useState<number[]>([]);
  const [customerName, setCustomerName] = React.useState<number>();
  const [address, setAddress] = React.useState<string>("");
  const [customerLocationId, setCustomerLocationId] = useState<number | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [isMapModalVisible, setIsMapModalVisible] = useState(false);
  const [dateModalVisible, setDateModalVisible] = useState(true);
  // const [mapCoordinates, setMapCoordinates] = useState<{
  //   lat: number;
  //   lng: number;
  // } | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  console.log(showSuccessModal);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  // console.log(showSuccessModal, "showSuccessModal");

  const navigate = useNavigate();

  const openMapModal = (lat: number, lng: number) => {
    setSelectedLocation({ lat, lng });
    setIsMapModalVisible(true);
  };

  const { data: employeeList } = useGetEmployeeListsQuery({
    keyword: "",
    township_id: townshipId,
    per_page: 99999,
    lang,
  });

  const customerParams = {
    page_no: 1,
    per_page: 99999,
    lang,
  };
  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: townshipId ? townshipId : "all",
    lang,
  });

  const customerLocationParams = {
    page_no: 1,
    per_page: 99999,
    lang,
  };
  const { data: customerLocation } = useGetCustomerLocationQuery({
    township_id: townshipId ? townshipId : "all",
    params: customerLocationParams,
  });

  const filteredCustomerLocations = customerLocation?.filter(
    (loc: {
      id: number;
      address: string;
      location_name: string;
      latitude: number;
      longitude: number;
      geofencing_radius: number;
      village: boolean;
      village_group: boolean;
      customer: {
        id: number;
        name: string;
        type?: {
          id: number;
          type_name: string;
        };
        crop?: {
          id: number;
          type: string;
        };
        create_uid?: {
          id: number;
          name: string;
        };
      };
    }) => loc.customer?.id === customerName,
  );
  console.log(filteredCustomerLocations, "filterrrrr");
  useEffect(() => {
    if (filteredCustomerLocations?.length > 0) {
      setAddress(filteredCustomerLocations[0].location_name);
      setCustomerLocationId(filteredCustomerLocations[0].id);
    } else {
      setAddress("");
      setCustomerLocationId(null);
    }
  }, [customerName, customerLocation, filteredCustomerLocations]);

  const handleSelfAssign = () => {
    if (user?.id && !personName.includes(user.id)) {
      setPersonName([...personName, user.id]);
    }
  };

  const [createTask] = useCreateTaskMutation();
  const handleCreateTask = async () => {
    const newErrors: { [key: string]: string } = {};

    if (!title) {
      newErrors.title = "Title is required";
    }
    if (!description) {
      newErrors.description = "Description is required";
    }
    if (!date) {
      newErrors.date = "Date is required";
    }
    if (!personName.length) {
      newErrors.personName = "Assignee is required";
    }
    if (!customerName) {
      newErrors.customerName = "Customer is required";
    }
    if (!address) {
      newErrors.address = "Address is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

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
  const isFormValid =
    title.trim() !== "" &&
    description.trim() !== "" &&
    date.trim() !== "" &&
    personName.length > 0 &&
    !!customerName &&
    address?.trim() !== "";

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
        <span>{t("Create Task")}</span>
      </div>
      <div className="flex flex-row gap-4 p-4 pt-0">
        <div className="w-2/3">
          <div className="mb-4 rounded-lg shadow-md">
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.calendar_icon} alt="" />
              <span>
                {t("Date")} - {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={LocalIcon.map} alt="" />
              <span>
                {t("Address")} - {selectedRegion}
              </span>
            </div>
          </div>
          {/* <div className="mb-4">
            <input
              type="date"
              value={date}
              onChange={(e) => startDate(e.target.value)}
              name="date"
              id="date"
              placeholder="Start Date(Optional)"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
            />
            {errors.date && <span className="text-red-500">{errors.date}</span>}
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
            <span className="text-gray-700">{date || "Select Date"}</span>
          </div>
          {errors.date && <span className="text-red-500">{errors.date}</span>}

          <div className="mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              name="title"
              id="title"
              placeholder={`${t("Title")} *`}
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
            />
            {errors.title && (
              <span className="text-red-500">{errors.title}</span>
            )}
          </div>
          <div className="mb-4">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              name="description"
              id="description"
              className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
              placeholder={`${t("Task")} *`}
            ></textarea>
            {errors.description && (
              <span className="text-red-500">{errors.description}</span>
            )}
          </div>
          <div className="mb-4">
            <div className="flex w-full flex-row gap-2">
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
                value={t("Self Assign")}
                className="cursor-pointer rounded-lg bg-[color:var(--color-green-500)] px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]"
                onClick={handleSelfAssign}
              />
            </div>
            {errors.personName && (
              <span className="text-red-500">{errors.personName}</span>
            )}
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
            {errors.customerName && (
              <span className="text-red-500">{errors.customerName}</span>
            )}
          </div>
          <div className="w-full">
            <CustomDropdown
              addresses={filteredCustomerLocations}
              customerId={customerName}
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
            {errors.address && (
              <span className="text-red-500">{errors.address}</span>
            )}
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
              value={t("Assign")}
              disabled={!isFormValid}
              onClick={handleCreateTask}
              className={`w-full rounded-lg ${isFormValid ? "cursor-pointer bg-[color:var(--color-green-500)]" : "cursor-not-allowed bg-[color:var(--color-green-300)] opacity-50"} px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]`}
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
      {isMapModalVisible && selectedLocation && (
        <MapModal
          location={selectedLocation}
          onClose={() => setIsMapModalVisible(false)}
        />
      )}
    </>
  );
}
