import type { Metadata } from "next";

import { privacyCopy } from "@/components/legal/legal-content";

import PrivacyBody from "./privacy-body";

export const metadata: Metadata = {
  title: privacyCopy.meta.title,
  description: privacyCopy.meta.description,
};

export default function PrivacyPage() {
  return <PrivacyBody />;
}
