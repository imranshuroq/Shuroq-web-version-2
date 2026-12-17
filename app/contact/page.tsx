import type { Metadata } from "next";

import ContactBody from "./contact-body";

export const metadata: Metadata = {
  title: "Contact — Shuroq",
  description:
    "Talk to Shuroq about cloud, DevOps, data and product engineering. We read every message and reply within one business day.",
};

export default function Page() {
  return <ContactBody />;
}
