import { useState } from "react";
import localIcon from "../../assets/index";
import search from "../../assets/images/icon/SearchIcon.svg";
import editIcon from "../../assets/images/icon/edit.svg";
import { useGetKnowledgeListQuery } from "@/services/endpoints/knowledge.api";
import KnowledgeSharingModal from "../modal/KnowledgeSharingModal";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import Pagination from "../Pagination/Pagination";
import { useLangStore } from "@/hooks/useLangStore";
import { useNavigate } from "react-router-dom";
// import { Link, useNavigate } from "react-router-dom";

const KnowledgeSharing = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"edit" | "create" | "view">(
    "create",
  );
  const [knowledgeListId, setKnowledgeListId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const lang = useLangStore((state) => state.lang);

  const { data: knowledgeLists } = useGetKnowledgeListQuery({
    page_no: currentPage,
    per_page: perPage,
    keyword: searchText,
    lang: lang,
  });
  const { data: profileData } = useGetProfileQuery({});
  const formatDateTime = (dateTimeString: string | undefined): string => {
    if (!dateTimeString) return "";

    const date = new Date(dateTimeString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  const handleCreateKnowledge = () => {
    setModalOpen(true);
    setModalMode("create");
  };

  const handleEditKnowledge = (knowledgeListId: number) => {
    setKnowledgeListId(knowledgeListId);
    setModalMode("edit");
    setModalOpen(true);
  };
  return (
    <div className="space-y-4 bg-[#FFFFFF] px-4 py-2">
      <div className="flex justify-between">
        <div className="mr-2 flex items-center rounded-md border-2 border-[#DDA718] bg-white">
          <img
            src={search}
            alt="Search"
            className="ml-3 h-4 w-4 align-middle"
          />

          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search"
            className="w-sm border-gray-300 px-2 py-1.5 text-sm focus:outline-none"
          />
        </div>

        {/* <div className="flex px-2 "> */}
        <button
          onClick={handleCreateKnowledge}
          className="bg-green cursor-pointer rounded-md px-4 py-2 text-white"
        >
          Create
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="w-full table-fixed border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="border border-gray-300 lg:w-80  p-3">Title</th>
              <th className="border border-gray-300 w-32 p-3 text-center">
                Date
              </th>
              <th className=" border border-gray-300 w-32 p-3 text-center">
              <th className="border border-gray-300 p-3 lg:w-4xl">Title</th>
              <th className="w-44 border border-gray-300 p-3">Date</th>
              <th className="w-44 border border-gray-300 p-3 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {knowledgeLists?.data?.map((knowledgeList, index) => (
              <tr
                key={index}
                className="hover:bg-(--sidebar-primary-foreground)"
              >
                <td
                  onClick={() => {
                    setKnowledgeListId(knowledgeList.id);
                    setModalOpen(true);
                    setModalMode("view");
                  }}
                  className="relative cursor-pointer border border-gray-300 p-3 break-words whitespace-normal text-blue-700"
                >
                  {knowledgeList?.has_sharing_update === true && (
                    <span className="absolute -ml-1.5 inline-block h-1.75 w-1.75 rounded-full bg-green-500"></span>
                  )}
                  {knowledgeList?.title}
                </td>
                <td className="border border-gray-300 p-3 text-center">
                  {/* {knowledgeList?.date} */}
                  {formatDateTime(knowledgeList?.date)}
                </td>
                <td className="border border-gray-300 text-center">
                  <div className="flex items-center justify-center space-x-2">
                    {/* <Link to={`/knowledge-sharing/discussion`}>
                      <img src={discussionIcon} alt="message" />
                    </Link> */}
                    <img
                      src={localIcon?.discussion}
                      alt="discussion"
                      width={20}
                      height={20}
                      className="cursor-pointer"
                      onClick={() => {
                        // setSelecte
                        // dAnnouncementId(announcement?.id);
                        navigate(`/sharingdiscussion/${knowledgeList?.id}`);
                      }}
                    />

                    {profileData?.id === knowledgeList?.created_by?.id && (
                      <img
                        src={editIcon}
                        alt="edit"
                        className="cursor-pointer"
                        onClick={() => {
                          handleEditKnowledge(knowledgeList.id);
                        }}
                      />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(knowledgeLists?.total_page ?? 0) > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={knowledgeLists?.total_page ?? 0}
            perPage={perPage}
            totalItems={knowledgeLists?.total_items ?? 0}
            onPageChange={(page) => setCurrentPage(page)}
            onPerPageChange={(perPage) => {
              setPerPage(perPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>

      {modalOpen && (
        <KnowledgeSharingModal
          mode={modalMode}
          knowledgeListId={knowledgeListId}
          onClose={() => {
            setModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default KnowledgeSharing;
