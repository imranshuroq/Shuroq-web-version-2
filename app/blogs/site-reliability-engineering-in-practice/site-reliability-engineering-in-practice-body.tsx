"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogSreCopy } from "@/components/i18n/pages/blog-site-reliability-engineering-in-practice";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogArticlePage from "@/components/resources/blog-article-page";
import { blogArticles } from "@/components/resources/blogs-content";

const post = blogArticles.find((article) => article.slug === "site-reliability-engineering-in-practice")!;

export default function SiteReliabilityEngineeringInPracticeBody() {
  const related = blogArticles.filter((article) => article.slug !== post.slug);
  const tr = useText(blogSreCopy, blogsSharedCopy);
  return <BlogArticlePage post={post} related={related} tr={tr} />;
}
