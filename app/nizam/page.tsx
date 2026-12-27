import type { Metadata } from "next";

import NizamBody from "./nizam-body";

export const metadata: Metadata = {
  title: "Nizam · Business ERP · Shuroq",
  description:
    "Nizam is a complete business management system (ERP) built by Shuroq in Hyderabad: people, payroll, projects, customers, finances and stock in one secure web application.",
};

export default function Page() {
  return <NizamBody />;
}
