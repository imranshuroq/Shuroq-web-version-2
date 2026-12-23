import type { Metadata } from "next";

import ShuroqxBody from "./shuroqx-body";

export const metadata: Metadata = {
  title: "ShuroqX · AI-Powered Home Services Marketplace · Shuroq",
  description:
    "ShuroqX is Shuroq's AI-powered home-services marketplace: describe the problem in plain language, let AI match the best verified nearby specialist, and book, track, pay and review in one flow.",
};

export default function Page() {
  return <ShuroqxBody />;
}
