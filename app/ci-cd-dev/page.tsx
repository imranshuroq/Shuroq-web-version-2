import type { Metadata } from "next";

import CiCdDevBody from "./ci-cd-dev-body";

export const metadata: Metadata = {
  title: "CI/CD & Dev Experience — Shuroq",
  description:
    "Fast, reliable CI/CD pipelines, progressive delivery with canaries and feature flags, and developer tooling that shortens the path from idea to running service.",
};

export default function Page() {
  return <CiCdDevBody />;
}
