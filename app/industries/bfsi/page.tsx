import type { Metadata } from "next";

import BfsiBody from "./bfsi-body";

export const metadata: Metadata = {
  title: "BFSI — Industries — Shuroq",
  description: "Banking, financial services and insurance solutions from Shuroq."
};

export default function Page() {
  return <BfsiBody />;
}
