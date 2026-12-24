import { withBasePath } from "@/lib/base-path";

import Link from "next/link";
import { MessagesSquare, Presentation, Users } from "lucide-react";

import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import { SiteFooter } from "@/components/arc/blocks/site-footer/site-footer";
import { Countdown } from "@/components/arc/countdown/countdown";
import SiteNav from "@/components/nav/site-nav";

import { EventsCalendar } from "./events-calendar";
import { eventBenefits, shuroqEvents } from "./events-content";
import styles from "./events-page.module.css";

const footerColumns = [
  {
    title: "Resources",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "Events", href: "/events" },
      { label: "Skill Rubrics", href: "/skill-rubrics" },
    ],
  },
  {
    title: "Marketplace",
    links: [
      { label: "Shuroqx", href: "/shuroqx" },
      { label: "Nizam", href: "/kubernetes-services" },
      { label: "Rise", href: "/rise" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const footerLegal = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Account Deletion", href: "/delete-account/" },
];

const benefitIcons = [Presentation, Users, MessagesSquare];

const nextEvent = shuroqEvents[0];

export default function EventsPage({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  const clockLabel = (title: string) =>
    translate("{title} starts in").replace("{title}", translate(title));
  const translatedFooterColumns = footerColumns.map((column) => ({
    ...column,
    title: translate(column.title),
    links: column.links.map((link) => ({ ...link, label: translate(link.label) })),
  }));
  const translatedFooterLegal = footerLegal.map((link) => ({
    ...link,
    label: translate(link.label),
  }));
  return (
    <main className={`${styles.page} arc-industry-tokens arc-service-tokens`}>
      <SiteNav />

      <section className={styles.hero} aria-labelledby="events-title">
        <div className="container">
          <div className={styles.heroPanel}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{translate("Shuroq events")}</p>
              <h1 id="events-title">{translate("Learn, connect, and build with our community events")}</h1>
              <p className={styles.heroLead}>
                {translate("Sessions on cloud-native engineering, DevOps excellence, platform reliability, and AI-enabled delivery — run by the people who do the work.")}
              </p>
              <div className={styles.heroActions}>
                <Link href="#schedule" className="btn btn-pill btn-black">
                  {translate("See the schedule")}
                </Link>
                <Link href="/contact" className="btn btn-pill btn-glass-light">
                  {translate("Host a session")}
                </Link>
              </div>
            </div>

            <div className={styles.heroClock}>
              <p className={styles.clockLabel}>{translate("Next session starts in")}</p>
              <Countdown
                target={nextEvent.target}
                timeZone={nextEvent.timeZone}
                label={clockLabel(nextEvent.title)}
                completeLabel={translate("Live now")}
                translate={translate}
              />
              <div className={styles.clockEvent}>
                <h2>{translate(nextEvent.title)}</h2>
                <ul className={styles.clockFacts}>
                  <li>{translate(nextEvent.day)}</li>
                  <li>
                    {translate(nextEvent.time)} {nextEvent.zone}
                  </li>
                  <li>{translate(nextEvent.format)}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.schedule} id="schedule" aria-labelledby="events-schedule">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="events-schedule">{translate("Upcoming events")}</h2>
            <p>
              {translate("Every session is open to the community. Bring a question, or bring a problem you are trying to solve.")}
            </p>
          </header>
          <div className={styles.scheduleList}>
            {shuroqEvents.map((event) => (
              <article className={styles.scheduleRow} key={event.id}>
                <div className={styles.scheduleDate}>
                  <span>{translate(event.tag)}</span>
                  <strong>{translate(event.day)}</strong>
                </div>
                <div className={styles.scheduleCopy}>
                  <h3>{translate(event.title)}</h3>
                  <p>{translate(event.description)}</p>
                  <div className={styles.scheduleMeta}>
                    <span>
                      {translate(event.time)} {event.zone}
                    </span>
                    <span>{translate(event.format)}</span>
                  </div>
                </div>
                <div className={styles.scheduleClock}>
                  <Countdown
                    target={event.target}
                    timeZone={event.timeZone}
                    variant="compact"
                    units={["days", "hours"]}
                    label={clockLabel(event.title)}
                    completeLabel={translate("Live now")}
                translate={translate}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.calendar} aria-labelledby="events-calendar">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="events-calendar">{translate("Pick a day")}</h2>
            <p>
              {translate("Some sessions are open to everyone; others are working sessions for the teams already on a Shuroq engagement.")}
            </p>
          </header>
          <div className={styles.calendarInner}>
            <div className={styles.calendarPanel}>
              <EventsCalendar tr={translate} />
            </div>
            <div>
              <p className={styles.calendarNote}>
                {translate("Not every session needs a slide deck. The Build Sprint runs all day, and the reliability playbook leaves time for the questions that only come up when the room is small.")}
              </p>
              <ul className={styles.calendarList}>
                {shuroqEvents.map((event) => (
                  <li key={event.id}>
                    {translate(event.title)}
                    <span>{translate(event.day)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.benefits} aria-labelledby="events-benefits">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="events-benefits">{translate("Why attend Shuroq events?")}</h2>
            <p>{translate("Practitioner talks, in a format that leaves room for questions.")}</p>
          </header>
          <div className={styles.benefitGrid}>
            {eventBenefits.map((benefit, index) => {
              const Icon = benefitIcons[index];
              return (
                <article className={styles.benefit} key={benefit.title}>
                  <span className={styles.benefitIcon}>
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3>{translate(benefit.title)}</h3>
                  <p>{translate(benefit.text)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="events-cta">
        <div className="container">
          <div className={styles.ctaInner}>
            <div>
              <h2 id="events-cta">{translate("Never miss an event")}</h2>
              <p>
                {translate("Get upcoming event announcements and session invites directly from our team.")}
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/contact" className="btn btn-pill btn-black">
                {translate("Get event invites")}
              </Link>
              <Link href="/blogs" className="btn btn-pill btn-glass-light">
                {translate("Read the journal")}
              </Link>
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
