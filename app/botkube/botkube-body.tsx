"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { botkubeCopy } from "@/components/i18n/pages/botkube";
import BotkubePage from "@/components/marketplace/botkube-page";

export default function BotkubeBody() {
  const tr = useText(botkubeCopy);
  const { locale } = useLanguage();
  return <BotkubePage tr={tr} locale={intlLocale[locale]} />;
}
