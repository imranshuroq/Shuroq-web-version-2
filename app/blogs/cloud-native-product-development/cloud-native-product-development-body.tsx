"use client";

import { useText } from "@/components/i18n/language-provider";
import { blogCloudNativeCopy } from "@/components/i18n/pages/blog-cloud-native-product-development";
import { blogsSharedCopy } from "@/components/i18n/pages/blogs";
import BlogArticlePage from "@/components/resources/blog-article-page";
import { blogArticles } from "@/components/resources/blogs-content";

const post = blogArticles.find((article) => article.slug === "cloud-native-product-development")!;

export default function CloudNativeProductDevelopmentBody() {
  const related = blogArticles.filter((article) => article.slug !== post.slug);
  const tr = useText(blogCloudNativeCopy, blogsSharedCopy);
  return <BlogArticlePage post={post} related={related} tr={tr} />;
}
