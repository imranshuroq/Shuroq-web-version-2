"use client";

import { useText } from "@/components/i18n/language-provider";
import { kubernetesServicesCopy } from "@/components/i18n/pages/kubernetes-services";
import ManagedKubernetesPage from "@/components/marketplace/managed-kubernetes-page";

export default function KubernetesServicesBody() {
  const tr = useText(kubernetesServicesCopy);
  return <ManagedKubernetesPage  tr={tr} />;
}
