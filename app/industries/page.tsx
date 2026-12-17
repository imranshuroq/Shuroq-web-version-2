import type { Metadata } from "next";

import IndustriesBody from "./industries-body";

export const metadata: Metadata = {
  title: "Industries — Shuroq",
  description:
    "The sectors we work in: telecom, automotive, banking and financial services, healthcare and finance.",
};

export default function Page() {
  return <IndustriesBody />;
}
