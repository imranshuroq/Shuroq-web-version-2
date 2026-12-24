import { withBasePath } from "@/lib/base-path";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/nav/site-nav";
import { ShuroqAssistant } from "@/components/home/shuroq-assistant";
import { ScrollStack, ScrollStackItem } from "@/components/home/scroll-stack";
import { FeaturedSpotlight } from "@/components/home/featured-spotlight";
import { BrandWordmark } from "@/components/brand/brand";
import {
  SiteFooter,
  type SiteFooterColumn,
  type SiteFooterLink,
} from "@/components/arc/blocks/site-footer/site-footer";
import { Translated } from "@/components/i18n/translated";
import styles from "./home-page.module.css";

export const metadata: Metadata = {
  title: "Shuroq — Engineering for what’s next",
  description:
    "Shuroq helps teams build cloud-native products, modern platforms and resilient software with product engineering, DevSecOps, SRE and automation.",
};

type Card = {
  image: string;
  href: string;
  alt: string;
  tagKey: string;
  titleKey: string;
  descriptionKey: string;
};

/* The featured block mirrors the OpenAI home: one large story on the left and a
   rail of two smaller stories on the right. */
const featuredCards: Card[] = [
  {
    image: withBasePath("/images/home/product-engineering.webp"),
    href: "/product-engineering/",
    alt: "Product engineering: one senior team takes an idea all the way to a shipped product.",
    tagKey: "card.featured1.tag",
    titleKey: "card.featured1.title",
    descriptionKey: "card.featured1.description",
  },
  {
    image: withBasePath("/images/home/cicd-pipelines.webp"),
    href: "/ci-cd-dev/",
    alt: "CI/CD and developer experience: build, test and release stages running continuously.",
    tagKey: "card.featured2.tag",
    titleKey: "card.featured2.title",
    descriptionKey: "card.featured2.description",
  },
  {
    image: withBasePath("/images/home/devsecops.webp"),
    href: "/devsec-ops/",
    alt: "DevSecOps: application security monitored and enforced inside the delivery pipeline.",
    tagKey: "card.featured3.tag",
    titleKey: "card.featured3.title",
    descriptionKey: "card.featured3.description",
  },
];

const serviceCards: Card[] = [
  {
    image: withBasePath("/images/home/site-reliability-engineering.webp"),
    href: "/sre-consultancy/",
    alt: "Site reliability engineering: a control room running live service health and scaling dashboards.",
    tagKey: "card.service1.tag",
    titleKey: "card.service1.title",
    descriptionKey: "card.service1.description",
  },
  {
    image: withBasePath("/images/home/data-and-analytics.webp"),
    href: "/data-analytics/",
    alt: "Data and analytics: live dashboards turning operational data into decisions.",
    tagKey: "card.service2.tag",
    titleKey: "card.service2.title",
    descriptionKey: "card.service2.description",
  },
  {
    image: withBasePath("/images/home/intelligent-automation.webp"),
    href: "/automate/",
    alt: "Intelligent automation: a robotic production line working through a repeatable workflow.",
    tagKey: "card.service3.tag",
    titleKey: "card.service3.title",
    descriptionKey: "card.service3.description",
  },
];

const practiceCards: Card[] = [
  {
    image: withBasePath("/images/home/platform-engineering.webp"),
    href: "/platformengineering/",
    alt: "Platform engineering: a team diagramming the internal platform their engineers will build on.",
    tagKey: "card.practice1.tag",
    titleKey: "card.practice1.title",
    descriptionKey: "card.practice1.description",
  },
  {
    image: withBasePath("/images/home/observability.webp"),
    href: "/observability-consult/",
    alt: "Observability: request traces and service health read from a wall of live monitors.",
    tagKey: "card.practice2.tag",
    titleKey: "card.practice2.title",
    descriptionKey: "card.practice2.description",
  },
  {
    image: withBasePath("/images/home/secure-software-delivery.webp"),
    href: "/devsec-ops/",
    alt: "Secure software delivery: build, scan and deploy stages verified before a release ships.",
    tagKey: "card.practice3.tag",
    titleKey: "card.practice3.title",
    descriptionKey: "card.practice3.description",
  },
];

const engagementCards: Card[] = [
  {
    image: withBasePath("/images/home/project-based-delivery.webp"),
    href: "/about/",
    alt: "Project-based delivery: a scoped team planning a defined piece of work with the client.",
    tagKey: "card.engagement1.tag",
    titleKey: "card.engagement1.title",
    descriptionKey: "card.engagement1.description",
  },
  {
    image: withBasePath("/images/home/managed-services.webp"),
    href: "/about/",
    alt: "Managed services: an operations team monitoring and tuning cloud infrastructure around the clock.",
    tagKey: "card.engagement2.tag",
    titleKey: "card.engagement2.title",
    descriptionKey: "card.engagement2.description",
  },
  {
    image: withBasePath("/images/home/dedicated-engineering-teams.webp"),
    href: "/about/",
    alt: "Dedicated engineering teams: engineers working together around a shared laptop.",
    tagKey: "card.engagement3.tag",
    titleKey: "card.engagement3.title",
    descriptionKey: "card.engagement3.description",
  },
];

function CardTile({
  card,
  sizes,
  className,
  layout,
}: {
  card: Card;
  sizes: string;
  className?: string;
  layout?: "row";
}) {
  return (
    <Link
      className={`${styles.card} ${layout === "row" ? styles.cardRow : ""} ${className ?? ""}`}
      href={card.href}
    >
      <div className={styles.cardMedia}>
        <Image src={card.image} alt={card.alt} fill sizes={sizes} />
      </div>
      <div className={styles.cardBody}>
        <span className={styles.cardTag}>
          <Translated k={card.tagKey} />
        </span>
        <Translated as="h3" className={styles.cardTitle} k={card.titleKey} />
        <Translated as="p" className={styles.cardDescription} k={card.descriptionKey} />
      </div>
    </Link>
  );
}

function SectionHeading({ titleKey, titleId, href, actionKey }: { titleKey: string; titleId: string; href: string; actionKey: string }) {
  return (
    <div className={styles.sectionHeading}>
      <Translated as="h2" id={titleId} k={titleKey} />
      <Link href={href}>
        <Translated k={actionKey} /> <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

/* The closing footer is the shared one, so the home page carries the same
   columns, legal links and socials as every other page on the site. */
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

export default function Home() {
  return (
    <main className={styles.page}>
      <SiteNav />

      <section className={styles.hero} aria-labelledby="home-title">
        <Translated as="h1" id="home-title" k="home.hero.title" />
        <Translated as="p" className={styles.heroLead} k="home.hero.lead" />
        <div className={styles.assistantWrap}>
          <ShuroqAssistant />
        </div>
      </section>

      <section className={styles.featureSection} aria-labelledby="featured-title">
        <div className={styles.container}>
          {/* The featured panel carries one continuous spotlight across the
              tiles, so the three stories read as a single lit surface rather
              than as three separate boxes. */}
          <FeaturedSpotlight
            className={`${styles.panel} ${styles.featurePanel}`}
            lightClassName={styles.featureSpotlight}
          >
            <SectionHeading
              titleKey="home.featured.title"
              titleId="featured-title"
              href="/services/"
              actionKey="home.featured.action"
            />
            <div className={styles.featureGrid}>
              <div className={styles.featureTile} data-spotlight-tile="">
                <CardTile
                  card={featuredCards[0]}
                  sizes="(max-width: 900px) 100vw, 67vw"
                  className={styles.featureLarge}
                />
              </div>
              <div className={styles.featureRail}>
                {featuredCards.slice(1).map((card) => (
                  <div key={card.image} className={styles.featureTile} data-spotlight-tile="">
                    <CardTile card={card} sizes="(max-width: 900px) 100vw, 31vw" />
                  </div>
                ))}
              </div>
            </div>
          </FeaturedSpotlight>
        </div>
      </section>

      <section className={styles.gridSection} aria-labelledby="service-title">
        <div className={styles.container}>
          <div className={styles.panel}>
            <SectionHeading titleKey="home.services.title" titleId="service-title" href="/services/" actionKey="home.services.action" />
            {/* The services pin and stack as the page scrolls, so the row becomes
                one long editorial column instead of three cards side by side. */}
            <ScrollStack
              className={styles.stack}
              useWindowScroll
              stackPosition={112}
              itemDistance={72}
              itemStackDistance={26}
              baseScale={0.94}
              dimAmount={0.2}
              holdDistance={220}
            >
              {serviceCards.map((card) => (
                <ScrollStackItem key={card.image}>
                  <CardTile card={card} layout="row" sizes="(max-width: 900px) 100vw, 48vw" />
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </div>
      </section>

      <section className={styles.gridSection} aria-labelledby="practice-title">
        <div className={styles.container}>
          <div className={styles.panel}>
            <SectionHeading titleKey="home.practice.title" titleId="practice-title" href="/shuroq-way/" actionKey="home.practice.action" />
            <div className={styles.cardGrid}>
              {practiceCards.map((card) => (
                <CardTile key={card.image} card={card} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gridSection} aria-labelledby="engagement-title">
        <div className={styles.container}>
          <div className={styles.panel}>
            <SectionHeading titleKey="home.engagement.title" titleId="engagement-title" href="/about/" actionKey="home.engagement.action" />
            <div className={styles.cardGrid}>
              {engagementCards.map((card) => (
                <CardTile key={card.image} card={card} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <Translated as="h2" k="home.cta.title" />
            <Translated as="p" k="home.cta.body" />
            <Link href="/contact/">
              <Translated k="home.cta.action" /> <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter
        className="site-footer-inverted"
        brand={{ name: "Shuroq", href: "/", wordmark: <BrandWordmark className={styles.footerLogo} /> }}
        tagline="Technology services and digital engineering for what’s next."
        columns={footerColumns}
        legal={footerLegal}
        socials={footerSocials}
        newsletter={null}
        status={null}
        year={2026}
      />
    </main>
  );
}
