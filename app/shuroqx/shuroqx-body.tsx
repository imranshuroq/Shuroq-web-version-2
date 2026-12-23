"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { shuroqxCopy } from "@/components/i18n/pages/shuroqx";
import ShuroqxPage from "@/components/marketplace/shuroqx-page";

export default function ShuroqxBody() {
  const tr = useText(shuroqxCopy);
  const { locale } = useLanguage();
  return <ShuroqxPage tr={tr} locale={intlLocale[locale]} />;
}
