import type { Metadata } from "next";

import ShuroqWayBody from "./shuroq-way-body";

export const metadata: Metadata = {
  title: "The Shuroq Way — Shuroq",
  description:
    "How Shuroq consults, architects, implements and delivers scalable digital systems: structured engineering, automation-first execution and project-based precision.",
};

export default function ShuroqWayPage() {
  return <ShuroqWayBody />;
}
