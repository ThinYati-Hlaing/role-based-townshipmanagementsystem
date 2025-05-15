import { baseApi } from "../../api/baseApi";
import { revalidate } from "../../services/revalidate";

export const vehiclesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVehiclesList: builder.query({
      query: (data) => ({
        url: `/work/township/${data?.id}/vehicle`,
        method: "GET",
        params: data.params,
      }),
      providesTags: [revalidate.vehicle],
    }),
    getVehicleTypeList: builder.query({
      query: (data) => ({
        url: `/vehicle/vehicle_type`,
        method: "GET",
        params: data.params,
      }),
      providesTags: [revalidate.vehicle],
    }),
    getVehicleDetail: builder.query({
      query: (id) => ({
        url: `/vehicle/${id}`,
        method: "GET",
      }),
      providesTags: [revalidate.vehicle],
    }),
    maintenanceRequest: builder.mutation({
      query: (data) => ({
        url: `/vehicle/${data?.id}/maintenance`,
        method: "POST",
        body: data.data,
      }),
      invalidatesTags: [revalidate.maintenanceRequest],
    }),
    getMaintenanceRequestList: builder.query({
      query: (data) => ({
        url: `/maintenance`,
        method: "GET",
        params: data.params,
      }),
      providesTags: [revalidate.maintenanceRequest],
    }),
    getMaintenanceRequestDetail: builder.query({
      query: (id) => ({
        url: `/maintenance/${id}`,
        method: "GET",
      }),
      providesTags: (id) => [{ type: revalidate.maintenanceRequest, id }],
    }),
    maintenanceReport: builder.mutation({
      query: (data) => ({
        url: `/maintenance_report/${data?.id}`,
        method: "POST",
        body: data.data,
      }),
      invalidatesTags: ({ id }) => [
        { type: revalidate.maintenanceRequest, id },
      ],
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
  useMaintenanceReportMutation,
} = vehiclesApi;
