import type { Metadata } from "next";

import PlatformengineeringBody from "./platformengineering-body";

export const metadata: Metadata = {
  title: "Platform Engineering — Shuroq",
  description:
    "Internal developer platforms, Backstage portals, CI/CD and progressive delivery that accelerate engineering velocity. Platform engineering with Shuroq.",
};

export default function Page() {
  return <PlatformengineeringBody />;
}
