import { useGetAnnouncementListQuery } from "@/services/endpoints/announcement.api";
import localIcon from "../../assets/index";
import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import EditAnnouncementModal from "./EditAnnouncementModal";

const Announcement = () => {
  const [searchAnnouncementKeyword, setSearchAnnouncementKeyword] =
    useState("");
  const [announcementConfirmModal, setAnnouncementConfrimModal] =
    useState(false);
  const [announcementEditModal, setAnnouncementEditModal] = useState(false);
  const debouncedSearchAnnouncementText = useDebounce(
    searchAnnouncementKeyword,
    300,
  );

  const announcementParams = {
    per_page: 9999,
    keyword: debouncedSearchAnnouncementText,
  };
  const { data: announcementList } =
    useGetAnnouncementListQuery(announcementParams);
  console.log(announcementList, "announcement");

  return (
    <>
      <div className="relative p-4">
        <img
          src={localIcon?.yellowSearch}
          alt=""
          className="absolute top-[20px] left-8"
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
          className="ml-4 w-64 rounded-md border border-[color:var(--color-yellow-500)] px-8 py-2 focus:outline-none"
        />
      </div>
      <div className="mt-4 overflow-x-auto p-4">
        <table className="w-full min-w-[500px] table-auto shadow-sm">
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
                        {announcement?.status === "pending" ? (
                          <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                        ) : (
                          <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        )}
                        <div> {announcement?.status}</div>
                      </div>
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                      {announcement?.create_at}
                    </td>
                    <td className="border-b border-[#DDDDDD] px-4 py-2 text-[color:var(--color-neutral-1)]">
                      {announcement?.status === "pending" ? (
                        <button className="cursor-pointer text-blue-500 underline">
                          confirmations
                        </button>
                      ) : (
                        <div className="flex flex-row items-center space-x-2">
                          <img
                            src={localIcon?.discussion}
                            alt="discussion"
                            width={20}
                            height={20}
                            className="cursor-pointer"
                            onClick={() => setAnnouncementConfrimModal(true)}
                          />
                          <img
                            src={localIcon?.customerAddressEdit}
                            alt="delete"
                            width={20}
                            height={20}
                            className="cursor-pointer"
                            onClick={() => setAnnouncementEditModal(true)}
                          />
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
                <td colSpan={4} className="border px-4 py-2 text-center">
                  No announcements available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {announcementEditModal && <EditAnnouncementModal />}
      {announcementConfirmModal && <div>Hello</div>}
    </>
  );
};

export default Announcement;
