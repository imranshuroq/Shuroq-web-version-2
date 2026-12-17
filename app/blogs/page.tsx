import type { Metadata } from "next";

import BlogsBody from "./blogs-body";

export const metadata: Metadata = {
  title: "Blogs · Shuroq",
  description:
    "Insights and engineering notes from the Shuroq teams: product engineering, platform engineering, SRE, DevSecOps and observability.",
};

export default function Page() {
  return <BlogsBody />;
}
