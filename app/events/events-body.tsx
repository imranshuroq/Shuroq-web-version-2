"use client";

import { useText } from "@/components/i18n/language-provider";
import { eventsCopy } from "@/components/i18n/pages/events";
import EventsPage from "@/components/resources/events-page";

export default function EventsBody() {
  const tr = useText(eventsCopy);
  return <EventsPage  tr={tr} />;
}
