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
  }),
});

export const { useGetVehiclesListQuery, useGetVehicleTypeListQuery } =
  vehiclesApi;
