"use client";

import { useText } from "@/components/i18n/language-provider";
import { cloudNativeCopy } from "@/components/i18n/pages/cloud-native";
import { CloudNativePage } from "@/components/services/cloud-native-page";

export default function CloudNativeBody() {
  const tr = useText(cloudNativeCopy);
  return <CloudNativePage tr={tr} />;
}
