import type { Metadata } from "next";

import CloudNativeBody from "./cloud-native-body";

export const metadata: Metadata = {
  title: "Cloud Native Product Development — Shuroq",
  description:
    "Resilient, scalable products built for the cloud era: container orchestration, cloud-native architecture, CI/CD, service mesh, API gateways and observability.",
};

export default function Page() {
  return <CloudNativeBody />;
}
