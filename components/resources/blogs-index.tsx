"use client";

import { BlogGrid } from "@/components/arc/blocks/blog-grid/blog-grid";
import { useLanguage } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";
import { withBasePath } from "@/lib/base-path";

import { blogCategories, blogIndexPosts } from "./blogs-content";

/**
 * The grid links each card to its article route, so the link builder has to
 * live on the client.
 */
export function BlogsIndex({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  const { locale } = useLanguage();
  const posts = blogIndexPosts.map((post) => ({
    ...post,
    title: translate(post.title),
    excerpt: translate(post.excerpt),
    category: translate(post.category),
    author: {
      ...post.author,
      name: translate(post.author.name),
      role: translate(post.author.role ?? ""),
    },
  }));
  const categories = blogCategories.map((category) => translate(category));
  return (
    <BlogGrid
      title={translate("Insights and engineering notes")}
      description={translate("Product engineering, platform engineering, SRE, DevSecOps and observability — written by the teams that run this in production.")}
      posts={posts}
      categories={categories}
      getHref={(post) => withBasePath(`/blogs/${post.id}`)}
      pageSize={6}
      translate={translate}
      locale={intlLocale[locale]}
    />
  );
}
