"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandWordmark } from "@/components/brand/brand";
import { scrollToTop } from "@/components/smooth-scroll";

/**
 * Nav-bar brand: wordmark only, linked home. Sized by CSS for each breakpoint.
 *
 * A `Link` to the route you are already on does nothing — Next.js will not
 * scroll for a same-route navigation — so on the home page the lockup would be
 * a dead click. Here the click is intercepted: when the visitor is already on
 * the home page it eases the page back to the top through Lenis, and anywhere
 * else it navigates home as normal.
 */
export function BrandLockup({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <Link
      href="/"
      className={`brand-lockup ${className}`.trim()}
      aria-label="Shuroq — home"
      onClick={(event) => {
        if (!onHome) return;
        event.preventDefault();
        scrollToTop();
      }}
    >
      <BrandWordmark />
    </Link>
  );
}