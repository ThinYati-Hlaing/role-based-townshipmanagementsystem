import { useState } from "react";
import search from "../../assets/images/icon/SearchIcon.svg";
import discussionIcon from "../../assets/images/icon/discussion.svg";
import editIcon from "../../assets/images/icon/edit.svg";
import {
  useCreateKnowledgeMutation,
  useGetKnowledgeListDetailQuery,
  useGetKnowledgeListQuery,
  useUpdateKnowledgeMutation,
} from "@/services/endpoints/knowledge.api";
import { data } from "react-router-dom";
import KnowledgeSharingModal from "../modal/KnowledgeSharingModal";
import { KnowledgeListsType } from "@/types/knowledgeSharing";
import { set } from "react-hook-form";

const KnowledgeSharing = () => {
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"edit" | "create" | "view">(
    "create"
  );
  const [editItem, setEditItem] = useState<KnowledgeListsType | null>(null);
  const [knowledgeListId, setKnowledgeListId] = useState<number | null>(null);

  const { data: knowledgeLists } = useGetKnowledgeListQuery({
    keyword: searchText,
  });

  const { data: knowledgeListsDetails } = useGetKnowledgeListDetailQuery(
    {
      id: knowledgeListId,
    },
    { skip: !knowledgeListId }
  );

  const handleCreateKnowledge = () => {
    setEditItem(null);
    setModalOpen(true);
    setModalMode("create");
  };

  const handleEditKnowledge = (knowledgeListId: number) => {
    // setEditItem(item);
    setKnowledgeListId(knowledgeListId);
    setModalMode("edit");
    setModalOpen(true);
  };

  // const handleModalSubmit = async (
  //   formData: KnowledgeListsType,
  //   id?: number
  // ) => {
  //   const token = localStorage.getItem("token");
  //   try {
  //     if (id) {
  //       await updateKnowledge({ id, data: formData, token: token }).unwrap();
  //     } else {
  //       await createKnowledge({
  //         data: {
  //           title: formData.title,
  //           description: formData.description,
  //           attachment_ids: photos.map((photo) => photo.id),
  //         },
  //         token: token,
  //       }).unwrap();
  //     }
  //     setModalOpen(false);
  //   } catch (error) {
  //     console.error("Failed to save knowledge list", error);
  //   }
  // };

  return (
    <div className=" bg-[#FFFFFF] px-4 py-2 space-y-4">
      <div className="flex justify-between">
        <div className="flex  items-center bg-white border-2 border-[#DDA718] rounded-md mr-2 ">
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
          className="bg-green text-white px-4 py-2 rounded-md cursor-pointer"
        >
          Create
        </button>
        {/* </div> */}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="border border-gray-300 p-3">Title</th>
              <th className="border border-gray-300 p-3">Date</th>
              <th className="border border-gray-300 p-3 text-center w-1/8">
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
                  className="border border-gray-300 p-3 cursor-pointer"
                >
                  {knowledgeList?.title}
                </td>
                <td className="border border-gray-300 p-3">
                  {knowledgeList?.date}
                </td>
                <td className="border border-gray-300 text-center">
                  <div className="flex justify-center items-center space-x-2">
                    <img src={discussionIcon} alt="message" />
                    <img
                      src={editIcon}
                      alt="edit"
                      className="cursor-pointer"
                      onClick={() => {
                        handleEditKnowledge(knowledgeList.id);
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <KnowledgeSharingModal
          mode={modalMode}
          initialData={knowledgeListsDetails || null}
          // editItem={editItem}
          onClose={() => {
            setModalOpen(false);
            setKnowledgeListId(null);
          }}
        />
      )}
    </div>
  );
};

export default KnowledgeSharing;
