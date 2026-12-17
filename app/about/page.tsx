import type { Metadata } from "next";

import AboutBody from "./about-body";

export const metadata: Metadata = {
  title: "About Us — Shuroq",
  description:
    "Shuroq is a technology solutions company helping businesses modernize operations through intelligent digital solutions.",
};

export default function AboutPage() {
  return <AboutBody />;
}
