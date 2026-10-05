"use client";

import React, { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AffordableMarketingServices from "../../_post/affordable-marketing-services";
import Video from "../../_video/video";
import Email from "../../_email/email";
import Blogs from "../../_blogs/blogs";
import { useGetAllServicesQuery } from "@/src/redux/features/admin/services";

type TabValue = "short-post" | "short-video" | "email-marketing" | "blogs";

const serviceTabs: { id: TabValue; title: string }[] = [
  { id: "short-post", title: "Posts" },
  { id: "short-video", title: "Videos" },
  { id: "email-marketing", title: "Email" },
  { id: "blogs", title: "Blogs" },
];

const matchesCategory = (category: string | undefined, activeTab: TabValue) => {
  const normalizedCategory = (category || "").toLowerCase().trim();

  switch (activeTab) {
    case "short-post":
      return (
        normalizedCategory.includes("short-post") ||
        normalizedCategory.includes("post") ||
        normalizedCategory.includes("marketing")
      );
    case "short-video":
      return normalizedCategory.includes("short-video") || normalizedCategory.includes("video");
    case "email-marketing":
      return normalizedCategory.includes("email");
    case "blogs":
      return normalizedCategory.includes("blog");
    default:
      return false;
  }
};

export default function ContentTabs() {
  const [activeTab, setActiveTab] = useState<TabValue>("short-post");
  const { data: serviceData = [], isLoading, isError } = useGetAllServicesQuery();

  const filteredService = useMemo(() => {
    return serviceData.find((service) => matchesCategory(service?.category, activeTab)) || null;
  }, [activeTab, serviceData]);

  if (isLoading) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-[#4A4C56]">
        Loading services...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-[#4A4C56]">
        We could not load services right now.
      </div>
    );
  }

  return (
    <div>
      <Tabs
        defaultValue="short-post"
        className="w-full"
        onValueChange={(value) => setActiveTab(value as TabValue)}
      >
        <TabsList className="bg-white h-full sm:grid sm:grid-cols-2 md:grid-cols-4 w-full gap-2 sm:gap-4 mb-8">
          {serviceTabs.map((service) => (
            <TabsTrigger
              key={service.id}
              value={service.id}
              className={`py-3 bg-[#F6F8FA80] cursor-pointer px-4 text-base transition-all duration-200 ${
                activeTab === service.id ? "bg-black text-white" : ""
              }`}
            >
              {service.title}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="w-full overflow-x-hidden">
          <TabsContent value="short-post">
            {filteredService ? (
              <AffordableMarketingServices service={filteredService} />
            ) : (
              <EmptyState />
            )}
          </TabsContent>
          <TabsContent value="short-video">
            {filteredService ? <Video service={filteredService} /> : <EmptyState />}
          </TabsContent>
          <TabsContent value="email-marketing">
            {filteredService ? <Email service={filteredService} /> : <EmptyState />}
          </TabsContent>
          <TabsContent value="blogs">
            {filteredService ? <Blogs service={filteredService} /> : <EmptyState />}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-xl bg-white p-8 text-center text-[#4A4C56]">
      No service found for this section yet.
    </div>
  );
}
