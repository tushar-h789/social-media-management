import { baseApi } from "../../../api/baseApi";

const compose = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createSchedulePost: builder.mutation({
      query: (data) => ({
        url: "/post",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["posts"],
    }),
    postSendDesignfile: builder.mutation({
      query: (data) => ({
        url: "/design-file",
        method: "POST",
        body: data,

        headers: {
          "Content-Type": "multipart/form-data",
        },
        
       
      }),
     
      invalidatesTags: ["posts"],
    }),

    getAllResellerTasks: builder.query({
      query: (id) => ({
        url: `/reseller/dashboard/clients/${id}/tasks`,
      }),
      providesTags: ["reseller-tasks"],
    }),

    getAllPostChannels: builder.query({
      query: () => ({
        url: `/post/channels`,
      }),
      // providesTags: ["post-channels"],
    }),
  }),
});

export const {
  useCreateSchedulePostMutation,
  usePostSendDesignfileMutation,
  useGetAllResellerTasksQuery,
  useGetAllPostChannelsQuery,
} = compose;
