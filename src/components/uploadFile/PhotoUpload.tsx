import React, { useRef, useState, FC } from "react";
import useAuth from "@/hooks/useAuth";
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import "react-toastify/dist/ReactToastify.css";
import {
  usePhotoUploadMutation,
  useDeleteMediaMutation,
} from "@/services/endpoints/media.api";
import LocalIcon from "@/assets/index";
interface Photo {
  image_url: string;
  id: string;
}

interface PhotoUploadProps {
  photo: any[];
  setPhoto: any;
  onePhoto?: boolean;
  filename?: string;
  customStyle?: React.CSSProperties;
}

const PhotoUpload: FC<PhotoUploadProps> = ({
  photo,
  setPhoto,
  onePhoto,
  filename,
}) => {
  console.log(photo, "photo");
  const [isOnePhoto, setIsOnePhoto] = useState(false);
  const [uploadPhoto] = usePhotoUploadMutation();
  const [deleteMedia] = useDeleteMediaMutation();
  // const access_token = localStorage.getItem("access-token") || "";
  const { access_token } = useAuth();

  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file_name", filename || "");
    formData.append("media_file", file);

    try {
      const response: any = await uploadPhoto({
        data: formData,
        token: access_token,
      }).unwrap();
      const newPhoto: Photo = {
        image_url: response.media_url,
        id: response.media_id,
      };
      setPhoto(onePhoto ? [newPhoto] : [...(photo || []), newPhoto]);
      // toast.success(response.message);
    } catch (err) {
      // toast.error("Upload failed");
      console.error("Upload failed", err);
    }
  };

  const handleDelete = async (index: number, data: Photo) => {
    try {
      await deleteMedia({
        id: data.id,
        token: access_token,
      }).unwrap();
      const updatedPhotos = photo.filter((_, i) => i !== index);
      setPhoto(updatedPhotos);
    } catch (err) {
      //   toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {onePhoto || isOnePhoto ? (
        photo.length > 0 ? (
          photo.map((data, index) => (
            <div key={index} className="relative">
              <div className="border-2 border-gray-300 rounded-lg p-2 w-[30%] flex items-center justify-center">
                <div className="absolute -top-2 right-66 z-10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(index, data);
                    }}
                    className="bg-red-2 z-10 w-5 h-5 absolute cursor-pointer text-sm flex items-center justify-center rounded-full p-1 text-white"
                  >
                    X
                  </button>
                </div>
                <img
                  src={data.image_url}
                  alt="upload"
                  className="w-full object-cover"
                />
              </div>
            </div>
          ))
        ) : (
          isOnePhoto ||
          (photo.length === 0 && (
            <div
              className="mb-2 flex w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 p-4"
              onClick={() => fileInputRef.current?.click()}
            >
              <img
                src={LocalIcon.uploadFile}
                alt=""
                className="h-4 w-4 cursor-pointer"
              />
              <button type="button" className="cursor-pointer">
                File Upload
              </button>
            </div>
          ))
        )
      ) : (
        <div className="flex flex-row gap-2">
          {photo.map((data, index) => (
            <div
              key={index}
              style={{
                width: 100,
                height: 100,
                position: "relative",
                borderRadius: 8,
                overflow: "hidden",
                boxShadow: "0 0 4px rgba(0,0,0,0.1)",
              }}
            >
              <button
                onClick={() => handleDelete(index, data)}
                style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  zIndex: 10,
                  backgroundColor: "#e53935",
                  borderRadius: "50%",
                  padding: "4px 8px",
                  color: "white",
                  fontWeight: "bold",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                X
              </button>
              <img
                src={data.image_url}
                alt="upload"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  aspectRatio: "1",
                }}
              />
            </div>
          ))}
          <div
            className="mb-2 flex w-full cursor-pointer items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 p-4"
            onClick={() => fileInputRef.current?.click()}
          >
            <img
              src={LocalIcon.uploadFile}
              alt=""
              className="h-6 w-6 cursor-pointer"
            />
            <button className="cursor-pointer">File Upload</button>
          </div>
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        style={{ display: "none" }}
        accept="image/*"
      />
    </div>
  );
};

export default PhotoUpload;
