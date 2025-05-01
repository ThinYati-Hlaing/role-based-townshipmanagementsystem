import { baseApi } from "../../api/baseApi";

export const photoApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    photoUpload: builder.mutation({
      query: (data) => ({
        url: "/upload/media",
        method: "POST",
        body: data?.data,
        headers: {
          "access-token": data?.token,
        },
      }),
    }),
    deleteMedia: builder.mutation({
      query: ({id,token}) => ({
        url: `/delete/media/${id}`,
        method: "DELETE",
        // body: data?.data,
        headers: {
          "access-token":token,
        },
      }),
    }),
  }),
});

export const { usePhotoUploadMutation, useDeleteMediaMutation } = photoApi;
