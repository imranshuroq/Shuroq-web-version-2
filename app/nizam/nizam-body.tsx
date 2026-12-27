"use client";

import { useText } from "@/components/i18n/language-provider";
import { nizamCopy } from "@/components/i18n/pages/nizam";
import NizamPage from "@/components/marketplace/nizam-page";

export default function NizamBody() {
  const tr = useText(nizamCopy);
  return <NizamPage tr={tr} />;
}
