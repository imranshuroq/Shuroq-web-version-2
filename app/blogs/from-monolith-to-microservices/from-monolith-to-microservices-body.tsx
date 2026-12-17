"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogMonolithCopy } from "@/components/i18n/pages/blog-from-monolith-to-microservices";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogArticlePage from "@/components/resources/blog-article-page";
import { blogArticles } from "@/components/resources/blogs-content";

const post = blogArticles.find((article) => article.slug === "from-monolith-to-microservices")!;

export default function FromMonolithToMicroservicesBody() {
  const related = blogArticles.filter((article) => article.slug !== post.slug);
  const tr = useText(blogMonolithCopy, blogsSharedCopy);
  return <BlogArticlePage post={post} related={related} tr={tr} />;
}
