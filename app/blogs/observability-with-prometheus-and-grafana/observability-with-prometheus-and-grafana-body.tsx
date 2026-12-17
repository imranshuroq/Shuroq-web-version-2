"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogObservabilityCopy } from "@/components/i18n/pages/blog-observability-with-prometheus-and-grafana";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogArticlePage from "@/components/resources/blog-article-page";
import { blogArticles } from "@/components/resources/blogs-content";

const post = blogArticles.find((article) => article.slug === "observability-with-prometheus-and-grafana")!;

export default function ObservabilityWithPrometheusAndGrafanaBody() {
  const related = blogArticles.filter((article) => article.slug !== post.slug);
  const tr = useText(blogObservabilityCopy, blogsSharedCopy);
  return <BlogArticlePage post={post} related={related} tr={tr} />;
}
