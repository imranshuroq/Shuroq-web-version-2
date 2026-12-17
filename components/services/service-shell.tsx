import { withBasePath } from "@/lib/base-path";

import { ArrowUpRight } from "lucide-react";

import SiteNav from "@/components/nav/site-nav";
import { FlareWord } from "@/components/hero/flare/flare-word";
import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer";

import {
  footerBrandMark,
  footerColumns,
  footerLegal,
  footerSocials,
} from "@/components/industry/industry-page";

/** The hero band is site-wide; only the copy changes between routes. */
export function ServiceHero({
  eyebrow,
  headline,
  lead,
  tr,
}: {
  eyebrow: string;
  headline: string;
  lead: string;
  tr?: (text: string) => string;
}) {
  const translate = tr ?? ((value: string) => value);
  return (
    <>
      <SiteNav />
      <section
        className="hero-gradient-bg hero-band"
        style={{ marginTop: -80 }}
      >
        <div className="hero-ascii-word" aria-hidden>
          <FlareWord />
        </div>
        <div className="container">
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {translate(eyebrow)}
          </p>
          <h1 className="hero-headline" style={{ marginTop: 16 }}>
            <span className="hero-headline-text">{translate(headline)}</span>
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.72)",
              maxWidth: 620,
              marginTop: 16,
              fontSize: 16,
              lineHeight: 1.5,
            }}
          >
            {translate(lead)}
          </p>
          <div className="action-row">
            <a href="#services" className="btn btn-pill btn-white">
              {translate("What we do")}
            </a>
            <a href={withBasePath("/contact/")} className="btn btn-pill btn-glass-light">
              {translate("Talk to us")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

/** Closing band, footers and the hairline link to the sister service. */
export function ServiceClosing({
  crossLink,
  cta,
  tr,
}: {
  crossLink: { eyebrow: string; title: string; text: string; href: string };
  cta: { title: string; text: string };
  tr?: (text: string) => string;
}) {
  const translate = tr ?? ((value: string) => value);
  const columns = footerColumns.map((column) => ({
    ...column,
    title: translate(column.title),
    links: column.links.map((link) => ({ ...link, label: translate(link.label) })),
  }));
  const legal = footerLegal.map((link) => ({ ...link, label: translate(link.label) }));
  return (
    <>
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <p
              style={{
                color: "var(--muted)",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {translate(crossLink.eyebrow)}
            </p>
            <h2 className="section-title" style={{ marginTop: 16 }}>
              {translate("Keep exploring")}
            </h2>
          </div>
          <a
            href={withBasePath(crossLink.href)}
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 24,
              padding: "24px 0",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              color: "var(--fg)",
              textDecoration: "none",
            }}
          >
            <span>
              <span className="subheading" style={{ display: "block" }}>
                {translate(crossLink.title)}
              </span>
              <span style={{ display: "block", marginTop: 8, color: "var(--muted)" }}>
                {translate(crossLink.text)}
              </span>
            </span>
            <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        className="section section-inverted"
        style={{ background: "var(--fg)", color: "var(--bg)", textAlign: "center" }}
      >
        <div className="container">
          <h2 className="section-title" style={{ color: "var(--bg)" }}>
            {translate(cta.title)}
          </h2>
          <p className="body-lg" style={{ marginTop: 16, color: "color-mix(in srgb, var(--bg) 70%, transparent)" }}>
            {translate(cta.text)}
          </p>
          <div style={{ marginTop: 32 }}>
            <a href={withBasePath("/contact/")} className="btn btn-pill btn-white">
              {translate("Contact Us")}
            </a>
          </div>
        </div>
      </section>

      <SiteFooter
        className="site-footer-inverted"
        brand={{ name: "Shuroq", href: "/", mark: footerBrandMark }}
        tagline={translate("Technology Services & Digital Engineering Company. Empowering businesses with cutting-edge technology solutions.")}
        columns={columns}
        legal={legal}
        socials={footerSocials}
        newsletter={null}
        status={null}
        year={2026}
      />

      <section
        className="relative h-[68vh] min-h-[520px] w-full overflow-hidden"
        aria-label={translate("Shuroq closing footer")}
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
    </>
  );
}
