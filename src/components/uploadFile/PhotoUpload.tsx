import React, { useRef, useState, FC } from "react";
import useAuth from "@/hooks/useAuth";

import {
  usePhotoUploadMutation,
  useDeleteMediaMutation,
} from "@/services/endpoints/media.api";
import LocalIcon from "@/assets/index";
interface FileItem {
  file_url: string;
  id: string | number;
  type: "image" | "file";
  name?: string;
  allowed_types?: string[];
  isProfilePhoto?: boolean;
}

interface PhotoUploadProps {
  photo: FileItem[];
  setPhoto?: (val: FileItem[]) => void;
  onePhoto?: boolean;
  filename?: string;
  customStyle?: React.CSSProperties;
  renderTrigger?: (onClick: () => void) => React.ReactNode;
  customPreview?: boolean;
}

const PhotoUpload: FC<PhotoUploadProps> = ({
  photo,
  setPhoto,
  onePhoto,
  filename,
  renderTrigger,
  customPreview,
}) => {
  const [isOnePhoto] = useState(false);
  const [uploadPhoto] = usePhotoUploadMutation();
  const [deleteMedia] = useDeleteMediaMutation();
  const { access_token } = useAuth();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (!file) return;

  //   const formData = new FormData();
  //   formData.append("file_name", filename || "");
  //   formData.append("media_file", file);

  //   try {
  //     const response: any = await uploadPhoto({
  //       data: formData,
  //       token: access_token,
  //     }).unwrap();
  //     const newPhoto: Photo = {
  //       file_url: response.media_url,
  //       id: response.media_id,
  //       type: "image" | "file",
  //     };
  //     setPhoto(onePhoto ? [newPhoto] : [...(photo || []), newPhoto]);
  //     // toast.success(response.message);
  //   } catch (err) {
  //     console.error("Upload failed", err);
  //   }
  // };
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file_name", filename || file.name);
    formData.append("media_file", file);

    try {
      const response = await uploadPhoto({
        data: formData,
        token: access_token,
      }).unwrap();

      const isImage = file.type.startsWith("image/");
      const newFile: FileItem = {
        file_url: response.media_url,
        id: response.media_id,
        type: isImage ? "image" : "file",
        name: file.name,
        isProfilePhoto: onePhoto,
      };

      if (setPhoto) {
        setPhoto(onePhoto ? [newFile] : [...(photo || []), newFile]);
      }
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  const handleDelete = async (index: number, data: FileItem) => {
    console.log("access_token", access_token);
    try {
      await deleteMedia({
        id: Number(data.id),
        token: access_token,
      }).unwrap();
      const updatedPhotos = photo.filter((_, i) => i !== index);
      if (setPhoto) {
        setPhoto(updatedPhotos);
      }
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  return (
    <div className="mt-4 mb-4 flex flex-col gap-2">
      {onePhoto || isOnePhoto ? (
        photo.length > 0 ? (
          photo.map((data, index) => (
            <div
              key={index}
              className={`relative ${customPreview ? "h-[100px] w-[100px]" : ""}`}
            >
              {/* <button
                type="button"
                onClick={() => handleDelete(index, data)}
                className="absolute -top-2 -right-2 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white"
              >
                X
              </button> */}
              <button
                type="button"
                onClick={() => handleDelete(index, data)}
                className={
                  data.isProfilePhoto
                    ? "absolute top-8 left-28 z-10 w-60 transform cursor-pointer rounded border border-gray-300 px-4 py-2 text-gray-600 shadow-md"
                    : "absolute -top-2 -right-2 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white"
                }
              >
                {data.isProfilePhoto ? "Remove Profile Picture" : "X"}
              </button>

              {data.type === "image" ? (
                <img
                  src={data.file_url}
                  alt="upload"
                  className={`object-cover ${customPreview ? "h-full w-full rounded-full" : "h-[100px] w-full rounded"}`}
                />
              ) : (
                <div
                  className={`flex ${customPreview ? "h-full w-full rounded-full" : "h-[100px] w-full rounded"} flex-col items-center justify-center p-2 text-xs`}
                >
                  <img
                    src={LocalIcon.file}
                    alt="file"
                    className="mb-2"
                    width={customPreview ? 40 : 100}
                  />
                  <p className="truncate px-1 text-center">{data.name}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          isOnePhoto ||
          (photo.length === 0 && (
            // <div
            //   className="mb-2 flex w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 p-4"
            //   onClick={() => fileInputRef.current?.click()}
            // >
            //   <img
            //     src={LocalIcon.uploadFile}
            //     alt=""
            //     className="h-6 w-6 cursor-pointer"
            //   />
            //   <button type="button" className="cursor-pointer">
            //     File Upload
            //   </button>
            // </div>
            <>
              {renderTrigger ? (
                renderTrigger(() => fileInputRef.current?.click())
              ) : (
                <div
                  className="mb-2 flex w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 p-4"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <img
                    src={LocalIcon.uploadFile}
                    alt=""
                    className="h-6 w-6 cursor-pointer"
                  />
                  <button type="button" className="cursor-pointer">
                    File Upload
                  </button>
                </div>
              )}
            </>
          ))
        )
      ) : (
        <div className="flex flex-wrap gap-2">
          {photo.map((data, index) => (
            <div key={index} className="relative w-[120px]">
              <button
                type="button"
                onClick={() => handleDelete(index, data)}
                className="absolute -top-2 -right-2 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-500 text-white"
              >
                X
              </button>
              {data.type === "image" ? (
                <img
                  src={data.file_url}
                  alt="upload"
                  className="h-[100px] w-full rounded object-cover"
                />
              ) : (
                <div className="flex h-[100px] w-full flex-col items-center justify-center rounded p-2 text-xs text-gray-600">
                  <img
                    src={LocalIcon.file}
                    alt="file"
                    className="mb-2"
                    width={100}
                    height={100}
                  />
                  <p className="truncate text-center">{data.name}</p>
                </div>
              )}
            </div>
          ))}

          {renderTrigger ? (
            renderTrigger(() => fileInputRef.current?.click())
          ) : (
            <div
              className="mb-2 flex w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 p-4"
              onClick={() => fileInputRef.current?.click()}
            >
              <img
                src={LocalIcon.uploadFile}
                alt=""
                className="h-6 w-6 cursor-pointer"
              />
              <button type="button" className="cursor-pointer">
                File Upload
              </button>
            </div>
          )}
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        style={{ display: "none" }}
        accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
      />
    </div>
  );
};

export default PhotoUpload;
