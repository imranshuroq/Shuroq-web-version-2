import { withBasePath } from "@/lib/base-path";

import Image from "next/image";
import Link from "next/link";

import SiteNav from "@/components/nav/site-nav";
import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import {
  SiteFooter,
  type SiteFooterColumn,
  type SiteFooterLink,
} from "@/components/arc/blocks/site-footer/site-footer";
import { ServiceWorkflowFigure } from "./service-workflow-figure";

import type { PlatformServiceData } from "./platform-service-content";
import { ServiceSections } from "./service-sections";
import styles from "./platform-service-page.module.css";

const footerColumns = (tr: (text: string) => string): SiteFooterColumn[] => [
  {
    title: tr("Services"),
    links: [
      { label: tr("All services"), href: "/services/" },
      { label: tr("Platform Engineering"), href: "/platformengineering/" },
      { label: tr("CI/CD & Dev Experience"), href: "/ci-cd-dev/" },
      { label: tr("SRE Consultancy"), href: "/sre-consultancy/" },
      { label: tr("DevSecOps"), href: "/devsec-ops/" },
      { label: tr("Observability"), href: "/observability-consult/" },
    ],
  },
  {
    title: tr("Company"),
    links: [
      { label: tr("About Us"), href: "/about/" },
      { label: tr("Careers"), href: "/careers/" },
      { label: tr("The Shuroq Way"), href: "/shuroq-way/" },
      { label: tr("Contact Us"), href: "/contact/" },
    ],
  },
];

const footerLegal = (tr: (text: string) => string): SiteFooterLink[] => [
  { label: tr("Privacy"), href: "/privacy/" },
  { label: tr("Terms"), href: "/terms/" },
  { label: "Account Deletion", href: "/delete-account/" },
];

/**
 * The opening band. Each service page opens differently — some with a framed
 * picture, some with the pipeline itself, one with the type alone — so the
 * pages are told apart before anything is read.
 */
function ServiceHero({ service, tr }: { service: PlatformServiceData; tr: (text: string) => string }) {
  const copy = (
    <div className={styles.heroCopy}>
      <p className={styles.eyebrow}>{tr(service.eyebrow)}</p>
      <h1 id={`${service.slug}-title`}>{tr(service.title)}</h1>
      <p className={styles.heroLead}>{tr(service.subtitle)}</p>
      <div className={styles.heroActions}>
        <Link href="/contact/" className="btn btn-pill btn-black">
          {tr("Talk to our team")}
        </Link>
        <Link href="/services/" className={styles.backLink}>{tr("All services")} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );

  const artwork = (
    <figure className={styles.heroArtwork}>
      <Image
        src={service.image}
        alt={tr(service.imageAlt)}
        width={768}
        height={960}
        priority
        sizes="(max-width: 760px) 82vw, 42vw"
      />
    </figure>
  );

  if (service.heroVariant === "centered") {
    return (
      <section
        className={styles.hero}
        data-hero="centered"
        aria-labelledby={`${service.slug}-title`}
      >
        <div className={`container ${styles.heroCentered}`}>{copy}</div>
      </section>
    );
  }

  if (service.heroVariant === "image") {
    return (
      <section
        className={styles.hero}
        data-hero="image"
        aria-labelledby={`${service.slug}-title`}
      >
        <div className={`container ${styles.heroImageBand}`}>
          {copy}
          {artwork}
        </div>
      </section>
    );
  }

  if (service.heroVariant === "imageLeft") {
    return (
      <section
        className={styles.hero}
        data-hero="image-left"
        aria-labelledby={`${service.slug}-title`}
      >
        <div className={`container ${styles.heroInnerReverse}`}>
          {artwork}
          {copy}
        </div>
      </section>
    );
  }

  if (service.heroVariant === "pipeline") {
    return (
      <section
        className={styles.hero}
        data-hero="pipeline"
        aria-labelledby={`${service.slug}-title`}
      >
        <div className={`container ${styles.heroInner}`}>
          {copy}
          <ServiceWorkflowFigure
            kind="delivery"
            description={service.code.caption}
            appearance="dark"
          />
        </div>
      </section>
    );
  }

  return (
    <section className={styles.hero} aria-labelledby={`${service.slug}-title`}>
      <div className={`container ${styles.heroInner}`}>
        {copy}
        {artwork}
      </div>
    </section>
  );
}

export default function PlatformServicePage({
  service,
  tr,
  locale,
}: {
  service: PlatformServiceData;
  tr?: (text: string) => string;
  locale?: string;
}) {
  const translate = tr ?? ((value: string) => value);
  return (
    <main
      className={`${styles.page} arc-industry-tokens arc-service-tokens`}
      data-service={service.slug}
    >
      <SiteNav />

      <ServiceHero service={service} tr={translate} />

      <ServiceSections service={service} tr={translate} locale={locale} />

      <SiteFooter
        className="site-footer-inverted service-page-footer"
        brand={{ name: "Shuroq", href: "/", mark: null }}
        tagline={translate("Technology Services & Digital Engineering Company. Focused on dependable digital systems.")}
        columns={footerColumns(translate)}
        legal={footerLegal(translate)}
        socials={[]}
        newsletter={null}
        status={null}
        year={2026}
      />

      <section className={styles.animatedFooter} aria-label={translate("Shuroq closing hands animation")}>
        <AnimatedFooter
          headingLines={["Shuroq"]}
          leftImage={withBasePath("/animated-footer/hand-left.jpg")}
          rightImage={withBasePath("/animated-footer/hand-right.jpg")}
          background="#000"
          textColor="#fff"
          handWidth="clamp(200px, 25vw, 360px)"
          headingBottomPadding="clamp(56px, 8vh, 80px)"
          columns={80}
          cellSize={20}
          fontSize={18}
          parallaxStrength={18}
          hoverRadius={8}
        />
      </section>
    </main>
  );
}
