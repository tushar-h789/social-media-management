"use client";

import AssetsTable from "@/components/UserDashboard/Components/assets-table";
import React, { useState } from "react";
import ContentQueue from "./_components/content-queue";
import { ScheduledPostCard } from "./_components/scheduled-post-card";
import { SocialMediaDesignCard } from "./_components/social-media-design-card";
import { ScheduledPostModal } from "./_components/ScheduledPostModal";
import { SocialMediaDesignModal } from "./_components/SocialMediaDesignModal";
import {
  useGetContentQueueQuery,
  useUpdateContentStatusMutation,
} from "@/src/redux/features/user/assets/userAssetsApi";
import { ContentQueueCard } from "./_components/content-queue-card";
import { ContentQueueDetailsModal } from "./_components/content-queue-modal";
import { toast } from "sonner";

type ContentQueueFile = {
  design_file_id?: string | number | null;
  file_path?: string;
  file_url?: string;
};

type ContentQueueItem = {
  id?: string | number;
  type?: string;
  post_type?: string;
  title?: string;
  scheduledFor?: string;
  status?: number;
  platforms?: string[];
  postType?: string;
  preview?: string;
  files?: ContentQueueFile[];
};

export default function page() {
  const { data } = useGetContentQueueQuery(undefined);
  const contentQueueData = data?.date;

  // view details

  const [isContentQueueModalOpen, setIsContentQueueModalOpen] = useState(false);
  const [contentQueueDetails, setContentQueueDetails] =
    useState<ContentQueueItem | null>(null);
  const [feedback, setFeedback] = useState("");

  // const comment = "hello";

  const [updateContentStatus, { isLoading, isSuccess, isError }] =
    useUpdateContentStatusMutation();



  // Handlers
  const queueItemType = (item: ContentQueueItem) => {
    const t = item.type ?? item.post_type;
    if (t == null) return null;
    return String(t);
  };

  const reviewTargetId = (item: ContentQueueItem) =>
    String(item.files?.[0]?.design_file_id ?? item.id ?? "");

  const handleApprove = async (id: string, type?: string | null) => {
    const payload = { status: 1, feedback: feedback || "" };
    const res = await updateContentStatus({ id, payload, type }).unwrap();

    if (res.success) {
      toast.success(res?.message);
    } else {
      toast.error(res?.message);
    }
  };

  const handleReject = async (id: string, type?: string | null) => {
    const payload = { status: 2, feedback: feedback || "" };
    const res = await updateContentStatus({ id, payload, type }).unwrap();

    if (res.success) {
      toast.success(res?.message);
    } else {
      toast.error(res?.message);
    }
  };

  const handleViewDetails = (data: ContentQueueItem) => {
    setContentQueueDetails(data);
    setIsContentQueueModalOpen(true);
  };



  return (
    <section className="p-3">
      {/* assets table */}
      <AssetsTable title="Assets" />
      {/* content queue header */}
      <ContentQueue />

      {/* content queue body */}

      <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 lg:gap-10">
        {contentQueueData?.map((data: ContentQueueItem, idx: number) => (
          <ContentQueueCard
            key={idx}
            title={data.title ?? ""}
            scheduledFor={data.scheduledFor ?? ""}
            status={data.status ?? 0}
            platforms={data.platforms ?? []}
            postType={data.postType ?? ""}
            content={data.preview || "No content preview available"}
            imageUrl={data.files?.[0]?.file_url || ""}
            onApprove={() =>
              handleApprove(reviewTargetId(data), queueItemType(data))
            }
            onReject={() =>
              handleReject(reviewTargetId(data), queueItemType(data))
            }
            onViewDetails={() => handleViewDetails(data)}
          />
        ))}
      </div>

      {/* Modals */}

      <ContentQueueDetailsModal
        isOpen={isContentQueueModalOpen}
        onClose={() => setIsContentQueueModalOpen(false)}
        data={contentQueueDetails}
        feedback={feedback}
        setFeedback={setFeedback}
        onApprove={() => {
          if (!contentQueueDetails) {
            setIsContentQueueModalOpen(false);
            return;
          }
          const id = reviewTargetId(contentQueueDetails);
          if (id !== "") {
            handleApprove(id, queueItemType(contentQueueDetails));
          }
          setIsContentQueueModalOpen(false);
        }}
        onReject={() => {
          if (!contentQueueDetails) {
            setIsContentQueueModalOpen(false);
            return;
          }
          const id = reviewTargetId(contentQueueDetails);
          if (id !== "") {
            handleReject(id, queueItemType(contentQueueDetails));
          }
          setIsContentQueueModalOpen(false);
        }}
      />
    </section>
  );
}
