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
    updateMaintenanceRequest: builder.mutation({
      query: (data) => ({
        url: `/maintenance_request/${data?.id}`,
        method: "PUT",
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
    approveMaintenanceRequest: builder.mutation({
      query: ({ id, state }) => ({
        url: `/maintenance/${id}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: { state },
      }),
      invalidatesTags: ({ id }) => [
        { type: revalidate.maintenanceRequest, id },
      ],
    }),
    maintenanceReport: builder.mutation({
      query: ({ id, data }) => ({
        url: `/maintenance_report/${id}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ({ id }) => [
        { type: revalidate.maintenanceRequest, id },
      ],
    }),

    updateMaintenanceReport: builder.mutation({
      query: ({ id, data }) => ({
        url: `/maintenance_report/${id}`,
        method: "PUT",
        body: data,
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
  useApproveMaintenanceRequestMutation,
  useUpdateMaintenanceRequestMutation,
  useGetMaintenanceRequestDetailQuery,
  useMaintenanceReportMutation,
  useUpdateMaintenanceReportMutation,
} = vehiclesApi;
