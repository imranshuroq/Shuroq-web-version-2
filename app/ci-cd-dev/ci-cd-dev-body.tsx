"use client";

import { useLanguage, useText } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { ciCdDevCopy } from "@/components/i18n/pages/ci-cd-dev";
import { platformSharedCopy } from "@/components/i18n/pages/platform-shared";
import { platformServiceDetails } from "@/components/services/platform-service-content";
import PlatformServicePage from "@/components/services/platform-service-page";

export default function CiCdDevBody() {
  const tr = useText(ciCdDevCopy, platformSharedCopy);
  const { locale } = useLanguage();
  return <PlatformServicePage service={platformServiceDetails["ci-cd-dev"]} tr={tr} locale={intlLocale[locale]} />;
}
