"use client";

import { useText } from "@/components/i18n/language-provider";
import { serviceDetailCopy } from "@/components/i18n/pages/service-detail";
import { serviceDetails } from "@/components/services/service-detail-content";
import ServiceDetailPage from "@/components/services/service-detail-page";

export default function DataAnalyticsBody() {
  const tr = useText(serviceDetailCopy);
  return <ServiceDetailPage service={serviceDetails["data-analytics"]} tr={tr} />;
}
