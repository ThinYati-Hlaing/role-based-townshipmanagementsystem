import {
  useDeleteAnnouncementMutation,
  useGetAnnouncementDetailQuery,
  useGetAnnouncementListQuery,
} from "@/services/endpoints/announcement.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import localIcon from "../../assets/index";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import EditAnnouncementModal from "./EditAnnouncementModal";
import CreateAnnouncementModal from "./CreateAnnouncementModal";
import ConfirmAnnouncementModal from "./ConfirmAnnouncementModal";
import { skipToken } from "@reduxjs/toolkit/query";
import DeleteAddressModal from "../modal/DeleteAddressModal";
import Pagination from "../Pagination/Pagination";
import AnnouncementViewModal from "./AnnouncementViewModal";
import { useNavigate } from "react-router-dom";
import useTranslation from "@/hooks/useTranslation";

// type UploadedPhoto = {
//   id: string;
//   file_url: string;
//   type: "image" | "file";
//   name?: string;
// };

const Announcement = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [searchAnnouncementKeyword, setSearchAnnouncementKeyword] =
    useState("");
  const [announcementConfirmModal, setAnnouncementConfirmModal] =
    useState(false);
  const [announcementEditModal, setAnnouncementEditModal] = useState(false);
  const [announcementCreateModal, setAnnouncementCreateModal] = useState(false);
  const [announcementDeleteModal, setAnnouncementDeleteModal] = useState(false);
  const [announcementViewModal, setAnnouncementViewModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const debouncedSearchAnnouncementText = useDebounce(
    searchAnnouncementKeyword,
    300,
  );
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<
    number | typeof skipToken
  >(skipToken);

  const { data: userProfile } = useGetProfileQuery({});
  console.log(userProfile, "userprofile in announcement");

  const announcementParams = {
    page_no: currentPage,
    per_page: perPage,
    keyword: debouncedSearchAnnouncementText,
  };
  const { data: announcementList } =
    useGetAnnouncementListQuery(announcementParams);

  console.log(announcementList, "announcementList");

  const { data: announcementDetail } = useGetAnnouncementDetailQuery(
    selectedAnnouncementId !== skipToken
      ? { id: selectedAnnouncementId }
      : skipToken,
  );

  const [deleteAnnouncement] = useDeleteAnnouncementMutation();

  const handleAnnoucementDelete = async () => {
    try {
      const response = await deleteAnnouncement(
        selectedAnnouncementId,
      ).unwrap();
      if (response?.success) {
        setAnnouncementDeleteModal(false);
      } else {
        console.error("Delete failed:", response.message);
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div>
      <div className="relative flex flex-row items-center justify-between px-4 py-2">
        <img
          src={localIcon?.yellowSearch}
          alt=""
          className="absolute top-[14px] left-4"
          width={30}
          height={30}
        />
        <input
          value={searchAnnouncementKeyword}
          onChange={(e) => setSearchAnnouncementKeyword(e.target.value)}
          type="search"
          name="search"
          id=""
          placeholder="search"
          className="w-64 rounded-md border border-[color:var(--color-yellow-500)] px-8 py-2 focus:outline-none"
        />
        {userProfile?.functional_access?.announcement_create_permission ===
          true && (
          <button
            className="cursor-pointer rounded-md bg-[color:var(--color-green-500)] px-4 py-2 text-white"
            onClick={() => setAnnouncementCreateModal(true)}
          >
            {t("Create")}
          </button>
        )}
      </div>
      <div className="custom-scrollbar max-h-screen overflow-x-auto overflow-y-auto px-4 pb-4">
        <table className="w-full min-w-[500px] table-auto rounded-lg shadow-sm">
          <thead className="bg-[color:var(--color-yellow-100)] px-4 py-4">
            <tr>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                No
              </th>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                Title
              </th>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                Status
              </th>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                Date
              </th>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {announcementList?.data?.length > 0 ? (
              announcementList?.data?.map(
                (
                  announcement: {
                    id: number;
                    title: string;
                    status: string;
                    create_at: string;
                    create_by: {
                      id: number;
                      name: string;
                    };
                    has_announcement_update: boolean;
                    attachment_id?: {
                      id: number;
                      image_url: string;
                      mimetype: "image" | "file";
                      created_by: {
                        id: number;
                        name: string;
                      };
                    }[];
                  },
                  index: number,
                ) => (
                  <tr key={announcement.id}>
                    <td className="border-b border-[#DDDDDD] px-4 py-4 text-[color:var(--color-neutral-1)]">
                      {(currentPage - 1) * perPage + index + 1}
                    </td>
                    <td
                      className="relative cursor-pointer border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-blue-700)]"
                      onClick={() => {
                        setSelectedAnnouncementId(announcement?.id);
                        setAnnouncementViewModal(true);
                      }}
                    >
                      {announcement?.has_announcement_update === true && (
                        <span className="absolute -ml-1.5 inline-block h-1.75 w-1.75 rounded-full bg-green-500"></span>
                      )}
                      {announcement?.title}
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                      <div className="flex flex-row items-center space-x-2">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            announcement?.status === "pending"
                              ? "bg-amber-500"
                              : announcement?.status === "approve"
                                ? "bg-green-500"
                                : announcement?.status === "reject"
                                  ? "bg-red-500"
                                  : "bg-gray-400"
                          }`}
                        ></div>
                        <div> {announcement?.status}</div>
                      </div>
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                      {announcement?.create_at &&
                        (() => {
                          const [datePart] = announcement.create_at.split(",");
                          const date = new Date(datePart);
                          const day = String(date.getDate()).padStart(2, "0");
                          const month = String(date.getMonth() + 1).padStart(
                            2,
                            "0",
                          );
                          const year = String(date.getFullYear());
                          return `${day}-${month}-${year}`;
                        })()}
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                      {announcement?.status === "pending" &&
                      userProfile?.functional_access
                        ?.announcement_approve_permission === true ? (
                        <button
                          className="cursor-pointer text-blue-500 underline"
                          onClick={() => {
                            setSelectedAnnouncementId(announcement?.id);
                            setAnnouncementConfirmModal(true);
                          }}
                        >
                          confirmation
                        </button>
                      ) : (
                        <div className="flex flex-row items-center space-x-2">
                          {announcement?.status !== "reject" && (
                            <img
                              src={localIcon?.discussion}
                              alt="discussion"
                              width={20}
                              height={20}
                              className="cursor-pointer"
                              onClick={() => {
                                // setSelecte
                                // dAnnouncementId(announcement?.id);
                                navigate(`/discussion/${announcement?.id}`);
                              }}
                            />
                          )}
                          {userProfile?.id === announcement?.create_by?.id &&
                            userProfile?.update?.has_announcement_update ===
                              true && (
                              <img
                                src={localIcon?.customerAddressEdit}
                                alt="delete"
                                width={20}
                                height={20}
                                className="cursor-pointer"
                                onClick={() => {
                                  setSelectedAnnouncementId(announcement?.id);
                                  setAnnouncementEditModal(true);
                                }}
                              />
                            )}
                          {announcement?.status !== "approve" && (
                            <img
                              src={localIcon?.customerAddressDelete}
                              alt="delete"
                              width={20}
                              height={20}
                              className="cursor-pointer"
                              onClick={() => {
                                setSelectedAnnouncementId(announcement?.id);
                                setAnnouncementDeleteModal(true);
                              }}
                            />
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ),
              )
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-2 text-center">
                  No announcements available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {announcementList?.total_page > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={announcementList.total_page}
            perPage={perPage}
            totalItems={announcementList.total_items}
            onPageChange={(page) => setCurrentPage(page)}
            onPerPageChange={(perPage) => {
              setPerPage(perPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>
      {announcementEditModal && (
        <EditAnnouncementModal
          setAnnouncementEditModal={setAnnouncementEditModal}
          announcement={announcementDetail}
        />
      )}
      {announcementConfirmModal && (
        <ConfirmAnnouncementModal
          setAnnouncementConfirmModal={setAnnouncementConfirmModal}
          announcement={announcementDetail}
        />
      )}
      {announcementCreateModal && (
        <CreateAnnouncementModal
          setAnnouncementCreateModal={setAnnouncementCreateModal}
        />
      )}
      {announcementDeleteModal && (
        <DeleteAddressModal
          title={t("Delete announcement")}
          description={t("Are you sure you want to delete this announcement?")}
          setDeleteModal={setAnnouncementDeleteModal}
          handleAddressDelete={handleAnnoucementDelete}
        />
      )}
      {announcementViewModal && (
        <AnnouncementViewModal
          setAnnouncementViewModal={setAnnouncementViewModal}
          announcement={announcementDetail}
        />
      )}
    </div>
  );
};

export default Announcement;
