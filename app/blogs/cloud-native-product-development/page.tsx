import type { Metadata } from "next";

import CloudNativeProductDevelopmentBody from "./cloud-native-product-development-body";

export const metadata: Metadata = {
  title: "Cloud-Native Product Development · Shuroq",
  description: "Building scalable, resilient applications using modern cloud-native architecture.",
};

export default function ArticleRoute() {
  return <CloudNativeProductDevelopmentBody />;
}
