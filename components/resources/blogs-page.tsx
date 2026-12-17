import { withBasePath } from "@/lib/base-path";

import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer";
import { NewsletterSignup } from "@/components/arc/blocks/newsletter-signup/newsletter-signup";
import SiteNav from "@/components/nav/site-nav";

import { BlogsIndex } from "./blogs-index";
import { blogFooterColumns, blogFooterLegal } from "./blogs-content";
import styles from "./blogs-page.module.css";

export default function BlogsPage({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  const translatedFooterColumns = blogFooterColumns.map((column) => ({
    ...column,
    title: translate(column.title),
    links: column.links.map((link) => ({ ...link, label: translate(link.label) })),
  }));
  const translatedFooterLegal = blogFooterLegal.map((link) => ({
    ...link,
    label: translate(link.label),
  }));
  return (
    <main className={`${styles.page} arc-industry-tokens arc-service-tokens`}>
      <SiteNav />

      <section className={styles.hero} aria-labelledby="blogs-title">
        <div className="container">
          <div className={styles.masthead}>
            <div>
              <p className={styles.eyebrow}>{translate("The journal")}</p>
              <h1 id="blogs-title">{translate("Insights &amp; engineering excellence")}</h1>
              <p className={styles.standfirst}>
                {translate("Explore our expertise in Product Engineering, Platform Engineering, SRE, and DevSecOps — written by the people who run it, not by a content team.")}
              </p>
            </div>
            <dl className={styles.heroMeta}>
              <div>
                <dt>{translate("Articles")}</dt>
                <dd>5</dd>
              </div>
              <div>
                <dt>{translate("Practices covered")}</dt>
                <dd>5</dd>
              </div>
              <div>
                <dt>{translate("Latest")}</dt>
                <dd>{translate("Mar 5, 2026")}</dd>
              </div>
              <div>
                <dt>{translate("Written by")}</dt>
                <dd>{translate("The delivery teams")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <hr className={styles.rule} />

      <section className={styles.index} aria-label={translate("Articles")}>
        <BlogsIndex tr={tr} />
      </section>

      <section className={styles.subscribe} aria-labelledby="blogs-subscribe">
        <div className="container">
          <div className={styles.subscribeInner}>
            <div className={styles.subscribeCopy}>
              <h2 id="blogs-subscribe">{translate("One email when something is worth sending")}</h2>
              <p>
                {translate("New articles, event invitations and the occasional note from a platform team. No drip sequence, no growth hacks — just the writing.")}
              </p>
            </div>
            <div className={styles.subscribeCard}>
              <NewsletterSignup
                variant="inline"
                translate={translate}
                title={translate("Get the next article by email")}
                description={translate("A short digest of new posts from the Shuroq engineering teams.")}
                placeholder="name@company.com"
                buttonLabel={translate("Subscribe")}
                privacyNote={translate("Unsubscribe with one click. We never sell the list.")}
                privacyLink={{ label: translate("Privacy policy"), href: "/privacy/" }}
                publication={null}
                readers={null}
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter
        className="site-footer-inverted service-page-footer"
        brand={{ name: "Shuroq", href: "/", mark: null }}
        tagline={translate("Technology Services & Digital Engineering Company. Focused on dependable digital systems.")}
        columns={translatedFooterColumns}
        legal={translatedFooterLegal}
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
