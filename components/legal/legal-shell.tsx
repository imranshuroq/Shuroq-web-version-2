"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";

import { BrandIcon } from "@/components/brand/brand";
import SiteNav from "@/components/nav/site-nav";
import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import {
  SiteFooter,
  type SiteFooterColumn,
  type SiteFooterLink,
} from "@/components/arc/blocks/site-footer/site-footer";
import { withBasePath } from "@/lib/base-path";

import type { LegalMetaItem, LegalNavItem, LegalNavKey, LegalTocItem } from "./legal-content";
import styles from "./legal-page.module.css";

const footerColumns: SiteFooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Automation", href: "/automate" },
      { label: "Data & Analytics", href: "/data-analytics/" },
      { label: "Product Engineering", href: "/product-engineering/" },
      { label: "DevSecOps", href: "/devsec-ops/" },
      { label: "CI/CD & Dev Experience", href: "/ci-cd-dev/" },
      { label: "SRE Consultancy", href: "/sre-consultancy/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Cloud Native", href: "/cloud-native/" },
      { label: "Platform Engineering", href: "/platformengineering/" },
      { label: "Kubernetes Services", href: "/kubernetes-services" },
      { label: "Observability", href: "/observability-consult/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Careers", href: "/careers/" },
      { label: "The Shuroq Way", href: "/shuroq-way/" },
      { label: "Blogs", href: "/blogs" },
      { label: "Events", href: "/events" },
      { label: "Skill Rubrics", href: "/skill-rubrics" },
      { label: "Contact Us", href: "/contact/" },
    ],
  },
];

const footerLegal: SiteFooterLink[] = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Account Deletion", href: "/delete-account/" },
];

const footerSocials: SiteFooterLink[] = [
  { label: "Instagram", href: "https://instagram.com/shuroq_tech", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/shuroq/posts/?feedView=all",
    external: true,
  },
];

export interface LegalCta {
  title: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface LegalShellProps {
  current: LegalNavKey;
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: LegalMetaItem[];
  toc: LegalTocItem[];
  tocTitle: string;
  legalLabel: string;
  backToTopLabel: string;
  navItems: LegalNavItem[];
  cta: LegalCta;
  footerTagline: string;
  children: ReactNode;
}

/**
 * The public legal page frame: the site nav, black/paper hero, sticky contents
 * rail, article column, inverted closing CTA, site footer and the animated
 * closing hands.
 */
export default function LegalShell({
  current,
  eyebrow,
  title,
  subtitle,
  meta,
  toc,
  tocTitle,
  legalLabel,
  backToTopLabel,
  navItems,
  cta,
  footerTagline,
  children,
}: LegalShellProps) {
  const [activeId, setActiveId] = useState(toc[0]?.id ?? "");
  const [showTop, setShowTop] = useState(false);
  const tocKey = toc.map((item) => item.id).join("|");

  useEffect(() => {
    if (!toc.length) return;
    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tocKey]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* TOC links, clause jumps and summary cards all announce a target id via
     this event. Wait two frames so any explorer filter/collapse state has
     settled before scrolling the destination into view. */
  useEffect(() => {
    const onJump = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (!id) return;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const target = document.getElementById(id);
          if (!target) return;
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          target.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        });
      });
    };
    window.addEventListener("legal:jump", onJump);
    return () => window.removeEventListener("legal:jump", onJump);
  }, []);

  const scrollToTop = () => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const renderTocLink = (item: LegalTocItem, mobile: boolean) => {
    const isActive = activeId === item.id;
    return (
      <a
        key={item.id}
        href={`#${item.id}`}
        className={mobile ? styles.tocPill : styles.tocLink}
        aria-current={isActive ? "location" : undefined}
        onClick={(event) => {
          event.preventDefault();
          setActiveId(item.id);
          window.dispatchEvent(
            new CustomEvent("legal:jump", { detail: item.id }),
          );
        }}
      >
        <span className={styles.tocCode}>{item.code}</span>
        <span>{item.label}</span>
      </a>
    );
  };

  return (
    <main>
      <SiteNav />

      {/* Content band: page header, legal cross-nav, contents rail and article. */}
      <section className={`section ${styles.contentBand}`}>
        <div className={`container ${styles.layoutWrap}`}>
          <header className={styles.pageHead}>
            <div className={styles.pageHeadMain}>
              <p className={styles.pageEyebrow}>{eyebrow}</p>
              <h1 className={styles.pageTitle}>{title}</h1>
              <p className={styles.pageLead}>{subtitle}</p>
            </div>
            <div className={styles.metaCard}>
              <dl className={styles.pageMeta}>
                {meta.map((item) => {
                  const value = item.href ? (
                    <a href={withBasePath(item.href)}>{item.value}</a>
                  ) : (
                    item.value
                  );
                  return (
                    <div key={item.label} className={styles.pageMetaItem}>
                      <dt>{item.label}</dt>
                      <dd>{value}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </header>

          <nav className={styles.legalNav} aria-label={legalLabel}>
            <span className={styles.legalNavLabel}>{legalLabel}</span>
            {navItems.map((item) => (
              <a
                key={item.key}
                href={withBasePath(item.href)}
                className={styles.legalNavLink}
                aria-current={item.key === current ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.layout}>
            <aside className={styles.tocDesktop} aria-label={tocTitle}>
              <p className={styles.tocTitle}>{tocTitle}</p>
              <ul className={styles.tocList}>
                {toc.map((item) => (
                  <li key={item.id}>{renderTocLink(item, false)}</li>
                ))}
              </ul>
            </aside>

            <div className={styles.articleCol}>
              <nav className={styles.tocMobile} aria-label={tocTitle}>
                <p className={styles.tocTitle}>{tocTitle}</p>
                <div className={styles.tocScroller}>
                  {toc.map((item) => renderTocLink(item, true))}
                </div>
              </nav>
              <article className={styles.article}>{children}</article>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA — same inverted band as every other route. */}
      <section
        className="section section-inverted"
        style={{ background: "var(--fg)", color: "var(--bg)", textAlign: "center" }}
      >
        <div className="container">
          <h2 className="section-title" style={{ color: "var(--bg)" }}>
            {cta.title}
          </h2>
          <p
            className="body-lg"
            style={{
              marginTop: 16,
              color: "color-mix(in srgb, var(--bg) 70%, transparent)",
            }}
          >
            {cta.body}
          </p>
          <div className={`action-row ${styles.ctaActions}`}>
            <a
              href={withBasePath(cta.primaryHref)}
              className="btn btn-pill btn-white"
            >
              {cta.primaryLabel}
            </a>
            <a
              href={withBasePath(cta.secondaryHref)}
              className="btn btn-pill btn-glass-light"
            >
              {cta.secondaryLabel}
            </a>
          </div>
        </div>
      </section>

      <SiteFooter
        className="site-footer-inverted"
        brand={{ name: "Shuroq", href: "/", mark: <BrandIcon /> }}
        tagline={footerTagline}
        columns={footerColumns}
        legal={footerLegal}
        socials={footerSocials}
        newsletter={null}
        status={null}
        year={2026}
      />

      <section
        className="relative h-[68vh] min-h-[520px] w-full overflow-hidden"
        aria-label="Shuroq closing footer"
      >
        <AnimatedFooter
          headingLines={["Shuroq"]}
          leftImage={withBasePath("/animated-footer/hand-left.jpg")}
          rightImage={withBasePath("/animated-footer/hand-right.jpg")}
          columns={80}
          cellSize={20}
          fontSize={18}
          parallaxStrength={18}
          hoverRadius={8}
        />
      </section>

      {showTop && (
        <button
          type="button"
          className={styles.backToTop}
          aria-label={backToTopLabel}
          onClick={scrollToTop}
        >
          <ArrowUp size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
