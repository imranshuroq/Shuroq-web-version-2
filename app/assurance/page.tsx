import type { Metadata } from "next";

import AssuranceBody from "./assurance-body";

export const metadata: Metadata = {
  title: "Quality Assurance Engineering — Shuroq",
  description:
    "Functional, performance, security, API, mobile, and automation testing built into the software lifecycle.",
};

export default function Page() {
  return <AssuranceBody />;
}
