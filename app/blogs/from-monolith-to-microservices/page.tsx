import type { Metadata } from "next";

import FromMonolithToMicroservicesBody from "./from-monolith-to-microservices-body";

export const metadata: Metadata = {
  title: "From Monolith to Microservices · Shuroq",
  description: "A step-by-step guide to modernizing legacy applications for better scalability and maintainability.",
};

export default function ArticleRoute() {
  return <FromMonolithToMicroservicesBody />;
}
