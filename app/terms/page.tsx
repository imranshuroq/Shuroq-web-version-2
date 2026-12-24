import type { Metadata } from "next";

import { termsCopy } from "@/components/legal/legal-content";

import TermsBody from "./terms-body";

export const metadata: Metadata = {
  title: termsCopy.meta.title,
  description: termsCopy.meta.description,
};

export default function TermsPage() {
  return <TermsBody />;
}
