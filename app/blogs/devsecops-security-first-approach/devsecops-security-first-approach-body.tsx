"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogDevsecopsCopy } from "@/components/i18n/pages/blog-devsecops-security-first-approach";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogArticlePage from "@/components/resources/blog-article-page";
import { blogArticles } from "@/components/resources/blogs-content";

const post = blogArticles.find((article) => article.slug === "devsecops-security-first-approach")!;

export default function DevsecopsSecurityFirstApproachBody() {
  const related = blogArticles.filter((article) => article.slug !== post.slug);
  const tr = useText(blogDevsecopsCopy, blogsSharedCopy);
  return <BlogArticlePage post={post} related={related} tr={tr} />;
}
