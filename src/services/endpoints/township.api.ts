import { baseApi } from "../../api/baseApi";

const townshipApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getTownship: builder.query({
            query: () => ({
              url: "/work/township",
              method: "GET",
            }),
          }),
      
    })
});

export const {useGetTownshipQuery,useLazyGetTownshipQuery} = townshipApi;