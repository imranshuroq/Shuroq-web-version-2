import type { Metadata } from "next";

import EventsBody from "./events-body";

export const metadata: Metadata = {
  title: "Events · Shuroq",
  description:
    "Community events on cloud-native engineering, DevOps, platform reliability and AI-enabled delivery — talks, workshops and the Shuroq Build Sprint.",
};

export default function Page() {
  return <EventsBody />;
}
