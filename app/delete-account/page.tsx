import type { Metadata } from "next";

import { deleteCopy } from "@/components/legal/legal-content";

import DeleteAccountBody from "./delete-account-body";

export const metadata: Metadata = {
  title: deleteCopy.meta.title,
  description: deleteCopy.meta.description,
};

export default function DeleteAccountPage() {
  return <DeleteAccountBody />;
}
