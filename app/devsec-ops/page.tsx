import type { Metadata } from "next";

import DevsecOpsBody from "./devsec-ops-body";

export const metadata: Metadata = {
  title: "DevSecOps — Shuroq",
  description:
    "Secure SDLC, CI/CD security guardrails, runtime security and security operations that integrate security into the delivery lifecycle without slowing it down.",
};

export default function Page() {
  return <DevsecOpsBody />;
}
