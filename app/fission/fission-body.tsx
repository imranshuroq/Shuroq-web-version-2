"use client";

import { useText } from "@/components/i18n/language-provider";
import { fissionCopy } from "@/components/i18n/pages/fission";
import FissionPage from "@/components/marketplace/fission-page";

export default function FissionBody() {
  const tr = useText(fissionCopy);
  return <FissionPage  tr={tr} />;
}
