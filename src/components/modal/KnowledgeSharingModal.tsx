// import { PhotoUpload } from "@/pages";
import PhotoUpload from "../uploadFile/PhotoUpload";
import {
  useCreateKnowledgeMutation,
  useGetKnowledgeListDetailQuery,
  useUpdateKnowledgeMutation,
} from "@/services/endpoints/knowledge.api";
import {
  // KnowledgeListsCreateType,
  // KnowledgeListsDetailType,
  KnowledgeListsType,
} from "@/types/knowledgeSharing";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const KnowledgeSharingModal = ({
  mode,
  onClose,
  knowledgeListId,
}: {
  onClose: () => void;
  mode: "create" | "edit" | "view";
  knowledgeListId: number | null;
  handleEditKnowledge?: (item: KnowledgeListsType) => void;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    // watch,
    formState: { errors },
  } = useForm<KnowledgeListsType>();

  const { data: knowledgeListsDetails } = useGetKnowledgeListDetailQuery(
    {
      id: knowledgeListId,
    },
    {
      skip: !knowledgeListId || mode === "create", // ✅ only fetch when editing or viewing
      refetchOnMountOrArgChange: false, // ✅ avoid auto refetches
    }
  );

  const modalRef = useRef<HTMLDivElement>(null);

  // const [modalOpen, setModalOpen] = useState(false);
  type UploadedPhoto = {
    id: string | number;
    file_url: string;
    type: "image" | "file";
    name?: string;
  };

  const [createKnowledge] = useCreateKnowledgeMutation();
  const [updateKnowledge] = useUpdateKnowledgeMutation();

  const [photos, setPhotos] = useState<UploadedPhoto[]>(
    mode === "edit" && knowledgeListsDetails?.attachment_ids
      ? knowledgeListsDetails?.attachment_ids.map((photo) => ({
          id: String(photo.id),
          file_url: photo.image_url,
          type: "image",
          name: photo.name, // option
        }))
      : []
  );

  useEffect(() => {
    if (mode === "edit" && knowledgeListsDetails) {
      reset({
        title: knowledgeListsDetails.title,
        description: knowledgeListsDetails.description,
      });
      setPhotos(
        knowledgeListsDetails.attachment_ids?.map((photo) => ({
          id: String(photo.id),
          file_url: photo.image_url,
          type: "image",
        })) || []
      );
    }
  }, [knowledgeListsDetails, mode, reset]);

  const onSubmit = async (formData: KnowledgeListsType) => {
    const token = localStorage.getItem("token");
    try {
      if (mode === "create") {
        await createKnowledge({
          data: {
            title: formData.title,
            description: formData.description,
            attachment_ids: photos.map((photo) => (photo as any).id),
          },
          token: token,
        }).unwrap();
        onClose();
      } else if (mode === "edit") {
        await updateKnowledge({
          id: knowledgeListsDetails?.id,
          data: {
            title: formData.title,
            description: formData.description,
            attachment_ids: photos.map((photo) => (photo as any).id),
          },
          token: token,
        }).unwrap();
        onClose();
      }
    } catch (error) {
      console.error("Failed to save knowledge list", error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <>
      <div className="">
        <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          {mode === "create" || mode === "edit" ? (
            <div
              ref={modalRef}
              className="w-[400px] rounded-lg bg-white px-5 py-3 shadow-lg"
            >
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Knowledge Sharing
                  {/* {mode === "view"
                            ? " ${initialData.title}"
                            : " Knowledge Sharing"} */}
                </h2>
                <button type="button" onClick={onClose}>
                  <X className="h-6 w-6 cursor-pointer text-gray-500 hover:text-black" />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Current Password */}
                <div className="relative">
                  <input
                    {...register("title", { required: "Title is required" })}
                    placeholder="Title*"
                    className=" border-green w-full max-w-full  rounded border-2 px-3 py-2 break-words"
                    defaultValue={
                      mode === "edit" ? knowledgeListsDetails?.title : ""
                    }
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    {...register("description")}
                    placeholder="Text"
                    rows={4}
                    className="border-green w-full max-w-full rounded border-2 px-3 py-2 break-words"
                    defaultValue={
                      mode === "edit" ? knowledgeListsDetails?.description : ""
                    }
                  />
                </div>

                <PhotoUpload
                  photo={photos}
                  setPhoto={setPhotos}
                  onePhoto={false}
                  filename="task_file"
                />
                {/* Buttons */}
                <div className="mb-2 flex justify-between gap-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-1/2 cursor-pointer rounded-lg border px-2 py-2 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`w-1/2 px-2 py-2 ${mode === "create" ? "bg-green text-white" : "bg-yellow-500"} cursor-pointer rounded-lg hover:bg-yellow-600`}
                  >
                    {mode === "create" ? "Save" : "Update"}
                  </button>
                </div>
              </form>
            </div>
          ) : null}
          {mode === "view" && knowledgeListsDetails && (
            <div
              ref={modalRef}
              className="min-h-[300px] h-auto w-[550px] space-y-2 rounded-lg bg-white px-4 py-0 shadow-lg"
            >
              <div className="mt-3 mb-2 flex items-center justify-between">
                <p className="w-full max-w-[500px]   break-words whitespace-pre-line text-lg font-semibold">
                  {knowledgeListsDetails?.title}
                </p>
                <button type="button" onClick={onClose} className="self-start">
                  <X className="h-6 w-6 cursor-pointer text-gray-500 hover:text-black" />
                </button>
              </div>
              <div className="max-h-36 max-w-[490px] overflow-y-auto break-words whitespace-pre-line text-md">
                {knowledgeListsDetails?.description}
              </div>
              <div className="flex space-x-10">
                <p className="">Created By</p>
                <p className="text-gray-700">
                  {"- " + knowledgeListsDetails?.created_by?.name}
                </p>
              </div>
              <div className="flex space-x-21">
                <p className="">Date</p>
                <p className="text-gray-700">
                  {"- " + knowledgeListsDetails?.create_date}
                </p>
              </div>
              {knowledgeListsDetails?.attachment_ids?.map(
                (attachmentId) =>
                  attachmentId?.image_url && (
                    <div className="mt-2 mb-4 flex w-[150px] flex-col gap-2 rounded border border-gray-300">
                      <img
                        className="h-auto w-full"
                        src={`${knowledgeListsDetails?.attachment_ids?.map((attachmentId) => attachmentId?.image_url)}`}
                        alt="image"
                      />
                    </div>
                  )
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default KnowledgeSharingModal;
