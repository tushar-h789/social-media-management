import { baseApi } from "@/src/redux/api/baseApi";


interface QuestionnaireData {
  business_name: string;
  business_website?: string;
  business_industry_type: string;
  business_person_email: string;
  business_email: string;
  business_phone?: string;
  business_description: string;
  social_media_challenges?: string;
  targeted_audience: string;
  instagram?: string;
  twitter_x?: string;
  facebook?: string;
  tiktok?: string;
  linkedin?: string;
  youtube?: string;
  brand_personality_preferences?: string;
  primary_typography?: string;
  secondary_typography?: string;
  tertiary_typography?: string;
  heading_font?: string;
  sub_heading_font?: string;
  body_font?: string;
  primary_color?: string;
  secondary_color?: string;
  tertiary_color?: string;
  hashtags?: string;
  keywords_phrases?: string;
  preferences_special_request?: string;
  preferences_campaign_upcoming?: string;
  social_media_goals?: string[];
  competitors?: string;
  competitor_content?: string;
  admirable_content?: string;
}

export const questionnaireApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createQuestionnaire: builder.mutation({
      query: (data: QuestionnaireData) => ({
        url: "/user/posts/questionnaire",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["clients"],
    }),
    getQuestionnaire: builder.query({
      query: (userId: string) => ({
        url: `/user/posts/questionnaire/${userId}`,
        method: "GET",
      }),
      providesTags: (result, error, userId) => [{ type: "clients", id: userId }],
    }),
    updateQuestionnaire: builder.mutation({
      query: ({ userId, data }: { userId: string; data: Partial<QuestionnaireData> }) => ({
        url: `/user/posts/questionnaire/${userId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { userId }) => [{ type: "clients", id: userId }],
    }),


    getSocialMediaGoals: builder.query({
      query: () => ({
        url: `/user/posts/social-media-goals`,
        method: "GET",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: (result, error, userId) => [{ type: "clients", id: userId }],
    }),
  }),
});

export const {
  useCreateQuestionnaireMutation,
  useGetQuestionnaireQuery,
  useUpdateQuestionnaireMutation,
  useGetSocialMediaGoalsQuery,
} = questionnaireApi;