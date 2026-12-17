"use client";

import { useText } from "@/components/i18n/language-provider";
import { riseCopy } from "@/components/i18n/pages/rise";
import RisePage from "@/components/marketplace/rise-page";

export default function RiseBody() {
  const tr = useText(riseCopy);
  return <RisePage  tr={tr} />;
}
