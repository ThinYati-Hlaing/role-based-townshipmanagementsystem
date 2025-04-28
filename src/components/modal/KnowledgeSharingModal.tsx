import { PhotoUpload } from "@/pages";
import {
  useCreateKnowledgeMutation,
  useUpdateKnowledgeMutation,
} from "@/services/endpoints/knowledge.api";
import {
  KnowledgeListsCreateType,
  KnowledgeListsDetailType,
  KnowledgeListsType,
} from "@/types/knowledgeSharing";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const KnowledgeSharingModal = ({
  mode,
  initialData,
  onClose,
  // onSubmit,
  handleEditKnowledge,
}: {
  onClose: () => void;
  mode: "create" | "edit" | "view";
  initialData: KnowledgeListsType | KnowledgeListsDetailType | null;
  handleEditKnowledge?: (item: KnowledgeListsType) => void;
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<KnowledgeListsType>();

  const [createKnowledge] = useCreateKnowledgeMutation();
  const [updateKnowledge] = useUpdateKnowledgeMutation();

  const [photos, setPhotos] = useState<
    {
      id: number;
      image_url: string;
    }[]
  >(
    mode === "edit" && initialData?.attachment_ids
      ? initialData?.attachment_ids.map((photo) => ({
          id: photo.id,
          image_url: photo.image_url,
        }))
      : []
  );

  // const onSubmit = async (data: KnowledgeListsCreateType) => {
  //   try {
  //     await createKnowledge({}).unwrap();
  //     onClose();
  //   } catch (error) {
  //     console.error("failed to create knowledge lists", error);
  //   }
  // };

  useEffect(() => {
    if (mode === "edit" && initialData) {
      reset({
        title: initialData.title,
        description: initialData.description,
      });
      setPhotos(
        initialData.attachment_ids?.map((photo) => ({
          id: photo.id,
          image_url: photo.image_url,
        })) || []
      );
    }
  }, [initialData, mode, reset]);

  const onSubmit = async (formData: KnowledgeListsType) => {
    const token = localStorage.getItem("token");
    // if (photos.length > 0) {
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
          id: initialData?.id,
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
    // }
  };

  // const handleFormSubmit = (formData: KnowledgeListsType) => {
  //   if (photo.length > 0) {
  //     onSubmit(formData, initialData?.id);
  //   }
  // };

  return (
    <>
      <div className="">
        <div className="fixed inset-0 bg-black opacity-50 z-30"></div>
        <div className="fixed inset-0 flex items-center justify-center z-40">
          {mode === "create" || mode === "edit" ? (
            <div className="bg-white px-5 py-3 w-[400px] rounded-lg shadow-lg">
              <div className=" flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">
                  Knowledge Sharing
                  {/* {mode === "view"
                            ? " ${initialData.title}"
                            : " Knowledge Sharing"} */}
                </h2>
                <button onClick={onClose}>
                  <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Current Password */}
                <div className="relative">
                  <input
                    {...register("title", { required: "Title is required" })}
                    placeholder="Title*"
                    className="w-full border-2 border-green rounded px-3 py-2"
                    defaultValue={mode === "edit" ? initialData?.title : ""}
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.title.message}
                    </p>
                  )}
                  {/* <div
                            className={`absolute right-3 items-center transform -translate-y-1/2${errors.title ? " top-1/3" : " top-1/2"}`}
                          ></div> */}
                </div>

                <div>
                  <textarea
                    {...register("description")}
                    placeholder="Text"
                    rows={4}
                    className="w-full border-2 border-green rounded px-3 py-2"
                    defaultValue={
                      mode === "edit" ? initialData?.description : ""
                    }
                  />
                </div>

                <PhotoUpload
                  photo={photos}
                  setPhoto={setPhotos}
                  onePhoto={true}
                  filename="task_file"
                />
                {/* Buttons */}
                <div className="flex justify-between gap-4 mb-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-2 py-2 w-1/2 border rounded-lg hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-2 py-2 w-1/2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 cursor-pointer"
                    // disabled={isLoading}
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          ) : null}
          {mode === "view" && initialData && (
            <div className="bg-white px-4 py-0 space-y-2 w-[400px] rounded-lg shadow-lg">
              <div className=" flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibol">{initialData?.title}</h2>
                <button onClick={onClose}>
                  <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
                </button>
              </div>
              <p>{initialData?.description}</p>
              <div>{`Created By - ${initialData?.created_by?.name}`}</div>
              <div>{`Date - ${initialData?.create_date}`}</div>
              <div className="flex flex-col w-[20%] border border-gray-300  gap-2 mt-2 mb-4 rounded">
                <img
                  className=" w-full object-cover"
                  src={`${initialData?.attachment_ids?.map((attachmentId) => attachmentId?.image_url)}`}
                  alt="image"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default KnowledgeSharingModal;
