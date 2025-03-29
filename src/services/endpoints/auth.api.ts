import { baseApi } from "../../api/baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.query({
      query: (data) => ({
        url: "/auth/token",
        method: "GET",
        headers: data,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/auth/token",
        method: "DELETE",
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: "/password/change",
        method: "POST",
        body: data?.data,
      }),
    }),
    getProfile: builder.query({
      query: () => ({
        url: "/user",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useLogoutMutation,
  useChangePasswordMutation,
  useLoginQuery,
  useLazyLoginQuery,
  useGetProfileQuery,
  useLazyGetProfileQuery,
} = authApi;
