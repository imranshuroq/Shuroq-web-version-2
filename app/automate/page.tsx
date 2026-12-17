import type { Metadata } from "next";

import AutomateBody from "./automate-body";

export const metadata: Metadata = {
  title: "Automation & DevOps Services — Shuroq",
  description:
    "Automate software delivery, infrastructure, and repeatable business workflows with Shuroq.",
};

export default function Page() {
  return <AutomateBody />;
}
