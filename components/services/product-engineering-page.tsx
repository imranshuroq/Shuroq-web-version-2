import type { CSSProperties } from "react";

import { ArcAccordion } from "@/components/arc/accordion/accordion";
import { ExpandableText } from "@/components/arc/expandable-text/expandable-text";
import { LogoMarquee } from "@/components/arc/blocks/logo-marquee/logo-marquee";
import { SectionDivider } from "@/components/industry/industry-page";

import { ServiceHero, ServiceClosing } from "./service-shell";
import styles from "./product-engineering-page.module.css";
import {
  productCommitments,
  productCta,
  productCrossLink,
  productHero,
  productOverview,
  productProcess,
  productServices,
  productStack,
} from "./product-data";

const serviceTints = [
  "var(--tint-lilac)",
  "var(--tint-sky)",
  "var(--tint-sand)",
  "var(--tint-sage)",
  "var(--tint-teal)",
  "var(--tint-rose)",
];

/**
 * Product Engineering is laid out as an editorial service index: a bento grid
 * of service cards, a closed-by-default process accordion, then a ruled list
 * of commitments. It deliberately shares no section layout with /cloud-native
 * beyond the site-wide hero, dividers, marquee and closing band.
 */
export function ProductEngineeringPage({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  return (
    <main>
      <ServiceHero {...productHero} tr={translate} />

      {/* Overview — sticky heading, expandable copy. */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="sticky-col">
            <h2 className="section-title">{translate(productOverview.title)}</h2>
            <p className="body-lg" style={{ marginTop: 16, color: "var(--muted)" }}>
              {translate(productOverview.lead)}
            </p>
          </div>
          <div className="arc-industry-tokens">
            <ExpandableText lines={4} moreLabel={translate("Read more")} lessLabel={translate("Show less")}>
              {productOverview.paragraphs.map((paragraph) => (
                <p key={paragraph} style={{ marginTop: 16 }}>
                  {translate(paragraph)}
                </p>
              ))}
            </ExpandableText>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Service index — tactile, colour-coded cards rather than a disclosure list. */}
      <section
        className={`section ${styles.serviceSection}`}
        id="services"
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: "end" }}>
            <h2 className="section-title">{translate("What we build")}</h2>
            <p className="body-lg" style={{ color: "var(--muted)" }}>
              {translate("Six practices, one engineering standard. Each one has a clear boundary and a measurable result.")}
            </p>
          </div>

          <div className={styles.serviceGrid}>
            {productServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className={`${styles.serviceCard}${i === 0 ? " sm:col-span-2" : ""}`}
                  style={{
                    "--card-tint": serviceTints[i % serviceTints.length],
                  } as CSSProperties}
                >
                  <div className={styles.serviceCardTop}>
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    <span className={styles.serviceNumber}>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className={`subheading ${styles.serviceTitle}`}>
                    {translate(service.title)}
                  </h3>
                  <p className={styles.serviceText}>
                    {translate(service.text)}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Process — the vendored Arc accordion, one step open at a time. */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="sticky-col">
            <h2 className="section-title">{translate("How an engagement runs")}</h2>
            <p className="body-lg" style={{ marginTop: 16, color: "var(--muted)" }}>
              {translate("Four steps, in order. Open the one you want to read.")}
            </p>
          </div>
          <div
            className="arc-industry-tokens"
            style={{
              "--surface": "color-mix(in srgb, var(--tint-sky) 52%, var(--bg))",
              "--surface-muted": "color-mix(in srgb, var(--tint-sky) 64%, var(--bg))",
            } as CSSProperties}
          >
            <ArcAccordion
              defaultOpen={-1}
              size="lg"
              items={productProcess.map((step) => ({
                title: translate(step.title),
                content: translate(step.content),
              }))}
            />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Commitments — a ruled two-column list. */}
      <section
        className="section"
        style={{
          background: "color-mix(in srgb, var(--tint-sand) 28%, var(--bg))",
        }}
      >
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2 className="section-title">{translate("Why teams work with us")}</h2>
            <p className="body-lg" style={{ marginTop: 16, color: "var(--muted)" }}>
              {translate("A delivery model built around clarity and long-term ownership.")}
            </p>
          </div>
          <div style={{ borderTop: "1px solid var(--border)" }}>
            {productCommitments.map((item, i) => (
              <div
                key={item.title}
                style={{
                  display: "grid",
                  gridTemplateColumns: "32px minmax(0, 1fr)",
                  gap: 16,
                  padding: "20px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ fontSize: 12, color: "var(--muted)", fontVariantNumeric: "tabular-nums" }}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="subheading">{translate(item.title)}</h3>
                  <p style={{ marginTop: 8, color: "var(--muted)", lineHeight: 1.5 }}>
                    {translate(item.text)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      <section
        className="section"
        style={{
          background: "color-mix(in srgb, var(--tint-sky) 24%, var(--bg))",
        }}
      >
        <div
          className="container arc-industry-tokens"
          style={{
            "--surface": "color-mix(in srgb, var(--tint-sky) 24%, var(--bg))",
          } as CSSProperties}
        >
          <LogoMarquee
            title={translate(productStack.title)}
            description={translate(productStack.description)}
            brands={productStack.brands}
            tone="mono"
          />
        </div>
      </section>

      <SectionDivider />

      <ServiceClosing cta={productCta} crossLink={productCrossLink} tr={translate} />
    </main>
  );
}

export default ProductEngineeringPage;
