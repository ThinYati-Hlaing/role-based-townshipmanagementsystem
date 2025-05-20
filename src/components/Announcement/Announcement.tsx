import {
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

// type UploadedPhoto = {
//   id: string;
//   file_url: string;
//   type: "image" | "file";
//   name?: string;
// };

const Announcement = () => {
  const [searchAnnouncementKeyword, setSearchAnnouncementKeyword] =
    useState("");
  const [announcementConfirmModal, setAnnouncementConfirmModal] =
    useState(false);
  const [announcementEditModal, setAnnouncementEditModal] = useState(false);
  const [announcementCreateModal, setAnnouncementCreateModal] = useState(false);
  // const [selectedAnnouncement, setSelectedAnnouncement] = useState<{
  //   id: number;
  //   title: string;
  //   status: string;
  //   create_at: string;
  //   create_by: {
  //     id: number;
  //     name: string;
  //   };
  // } | null>(null);
  const debouncedSearchAnnouncementText = useDebounce(
    searchAnnouncementKeyword,
    300,
  );
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<
    number | typeof skipToken
  >(skipToken);

  const { data: userProfile } = useGetProfileQuery({});

  const announcementParams = {
    per_page: 9999,
    keyword: debouncedSearchAnnouncementText,
  };
  const { data: announcementList } =
    useGetAnnouncementListQuery(announcementParams);

  const { data: announcementDetail } = useGetAnnouncementDetailQuery({
    id: selectedAnnouncementId,
  });
  console.log(announcementDetail, "annDetail");

  return (
    <>
      <div className="relative flex flex-row items-center justify-between p-4">
        <img
          src={localIcon?.yellowSearch}
          alt=""
          className="absolute top-[20px] left-4"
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
            Create
          </button>
        )}
      </div>
      <div className="mt-4 overflow-x-auto p-4">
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
                Activity
              </th>
              <th className="border-b border-[#DDDDDD] px-4 py-2 text-left text-[color:var(--color-neutral-1)]">
                Date and Time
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
                      {index + 1}
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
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
                      {announcement?.create_at}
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
                          <img
                            src={localIcon?.discussion}
                            alt="discussion"
                            width={20}
                            height={20}
                            className="cursor-pointer"
                          />
                          {userProfile?.id === announcement?.create_by?.id && (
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
                          <img
                            src={localIcon?.customerAddressDelete}
                            alt="delete"
                            width={20}
                            height={20}
                            className="cursor-pointer"
                          />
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
    </>
  );
};

export default Announcement;
