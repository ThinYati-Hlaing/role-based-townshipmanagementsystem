import { baseApi } from "../../api/baseApi";

const townshipApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getTownships: builder.query<TownshipResType, any>({
            query: ({keyword}) => ({
              url: `/work/township/?keyword=${keyword}`,
              method: "GET",
            }),
          }),
    })
});

export const {useGetTownshipsQuery,useLazyGetTownshipsQuery} = townshipApi;
