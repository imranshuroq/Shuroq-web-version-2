"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogsPage from "@/components/resources/blogs-page";

export default function BlogsBody() {
  const tr = useText(blogsSharedCopy);
  return <BlogsPage  tr={tr} />;
}
