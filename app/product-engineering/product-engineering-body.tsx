"use client";

import { useText } from "@/components/i18n/language-provider";
import { productEngineeringCopy } from "@/components/i18n/pages/product-engineering";
import { ProductEngineeringPage } from "@/components/services/product-engineering-page";

export default function ProductEngineeringBody() {
  const tr = useText(productEngineeringCopy);
  return <ProductEngineeringPage tr={tr} />;
}
