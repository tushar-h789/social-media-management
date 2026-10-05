// userAssetsApi.ts
import { baseApi } from "@/src/redux/api/baseApi";

/** Queue item discriminator from API (camelCase or snake_case). */
export type ContentQueueReviewKind = "design_file" | "post";

function normalizeReviewKind(
  type: string | null | undefined
): ContentQueueReviewKind {
  const t = String(type ?? "")
    .toLowerCase()
    .trim();
  if (t === "design_file" || t === "file" || t === "design") {
    return "design_file";
  }
  return "post";
}

export type UpdateContentStatusArgs = {
  id: string;
  payload: { status: number; feedback: string };
  /** From queue item `type` or `post_type`; defaults to post review when omitted. */
  type?: string | null;
};

export type UpdateContentStatusResponse = {
  success?: boolean;
  message?: string;
};

export const userAssetsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAssets: builder.query({
      query: () => ({
        url: `/user/assets`,
      }),
      providesTags: ["user-assets"],
    }),

    getContentQueue: builder.query({
      query: () => ({
        url: `/user/assets/queue`,
      }),
      providesTags: ["content-queue"],
    }),

    updateContentStatus: builder.mutation<
      UpdateContentStatusResponse,
      UpdateContentStatusArgs
    >({
      query: ({ id, payload, type }) => {
        const kind = normalizeReviewKind(type);
        const url =
          kind === "design_file"
            ? `/user/assets/file/${id}/review`
            : `/user/assets/post/${id}/review`;

        return {
          url,
          method: "PATCH",
          body: payload,
        };
      },
      invalidatesTags: ["content-queue"],
    }),
  }),
});

export const {
  useGetAssetsQuery,
  useGetContentQueueQuery,
  useUpdateContentStatusMutation,
} = userAssetsApi;