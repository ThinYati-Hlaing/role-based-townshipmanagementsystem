import { baseApi } from "../../api/baseApi";

export const vehiclesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVehiclesList: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.id}/vehicle`,
        method: "GET",
        params: data.params,
      }),
    }),
    getVehicleTypeList: builder.query({
      query: (data) => ({
        url: `/vehicle/vehicle_type`,
        method: "GET",
        params: data.params,
      }),
    }),
    getVehicleDetail: builder.query({
      query: (id) => ({
        url: `/vehicle/${id}`,
        method: "GET",
      }),
    }),
    maintenanceRequest: builder.mutation({
      query: (data) => ({
        url: `/vehicle/${data?.id}/maintenance`,
        method: "POST",
        body: data.data,
      }),
    }),
    getMaintenanceRequestList: builder.query({
      query: (data) => ({
        url: `/maintenance`,
        method: "GET",
        params: data.params,
      }),
    }),
    getMaintenanceRequestDetail: builder.query({
      query: (id) => ({
        url: `/maintenance/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetVehiclesListQuery,
  useGetVehicleTypeListQuery,
  useGetVehicleDetailQuery,
  useMaintenanceRequestMutation,
  useGetMaintenanceRequestListQuery,
  useGetMaintenanceRequestDetailQuery,
} = vehiclesApi;
