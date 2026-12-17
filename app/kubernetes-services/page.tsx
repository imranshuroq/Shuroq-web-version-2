import type { Metadata } from "next";

import KubernetesServicesBody from "./kubernetes-services-body";

export const metadata: Metadata = {
  title: "Managed Services for Kubernetes · Shuroq",
  description:
    "Shuroq runs your Kubernetes platform: cluster operations, security and compliance, reliability engineering, and performance and cost — with three engagement models.",
};

export default function Page() {
  return <KubernetesServicesBody />;
}
