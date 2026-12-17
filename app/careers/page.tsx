import type { Metadata } from "next";

import CareersBody from "./careers-body";

export const metadata: Metadata = {
  title: "Careers — Shuroq",
  description:
    "Join Shuroq's team and build your career in technology. Explore internship opportunities in ML and DevOps.",
};

export default function Page() {
  return <CareersBody />;
}
