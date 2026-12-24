import { useEffect, useRef, useState } from "react";

import { withBasePath } from "@/lib/base-path";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarCheck,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";

import SiteNav from "@/components/nav/site-nav";
import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import {
  SiteFooter,
  type SiteFooterColumn,
  type SiteFooterLink,
} from "@/components/arc/blocks/site-footer/site-footer";
import { Timeline, type TimelineEvent } from "@/components/arc/timeline/timeline";
import { StatusTracker } from "@/components/motion-lexicon/status-tracker";
import {
  Step,
  StepDescription,
  Steps,
  StepTitle,
} from "@/components/design-master/steps";

import styles from "./shuroqx-page.module.css";

const footerColumns = (tr: (text: string) => string): SiteFooterColumn[] => [
  {
    title: tr("Marketplace"),
    links: [
      { label: tr("Shuroqx"), href: "/shuroqx" },
      { label: tr("Nizam"), href: "/kubernetes-services" },
      { label: tr("Rise"), href: "/rise" },
    ],
  },
  {
    title: tr("Company"),
    links: [
      { label: tr("About Us"), href: "/about" },
      { label: tr("The Shuroq Way"), href: "/shuroq-way" },
      { label: tr("Careers"), href: "/careers" },
      { label: tr("Contact Us"), href: "/contact" },
    ],
  },
];

const footerLegal = (tr: (text: string) => string): SiteFooterLink[] => [
  { label: tr("Privacy"), href: "/privacy/" },
  { label: tr("Terms"), href: "/terms/" },
  { label: "Account Deletion", href: "/delete-account/" },
];

const capabilities = [
  {
    icon: Sparkles,
    title: "Natural-language matching",
    text: "Describe the problem in plain language; ShuroqX understands the service intent and returns the best nearby specialists.",
  },
  {
    icon: Bot,
    title: "Conversational AI assistant",
    text: "A multi-agent assistant searches specialists, checks bookings, estimates costs and can even cancel an appointment in chat.",
  },
  {
    icon: BadgeCheck,
    title: "Verified specialists",
    text: "Every specialist is admin-approved, lists approved skills and services, and carries ratings from completed jobs.",
  },
  {
    icon: CalendarCheck,
    title: "End-to-end booking",
    text: "Lifecycle status, live location and ETA, in-app chat, Razorpay payments and reviews live in one flow.",
  },
];

const useCases = [
  {
    title: "Customers",
    points: [
      "Describe the problem in plain language instead of browsing categories",
      "See why a specialist matches, what the visit costs and when they will arrive",
      "Track arrival live, pay securely and review the completed job",
    ],
  },
  {
    title: "Specialists",
    points: [
      "Register, list skills and services, and get approved by the platform team",
      "Switch between customer and specialist roles on one account",
      "Manage availability, bookings, earnings and service area from one dashboard",
    ],
  },
  {
    title: "Operations",
    points: [
      "Approve specialists and new service categories from the admin console",
      "Monitor live telemetry, API health and platform stats in the analytics panel",
      "Use load tests and audit views to keep the marketplace dependable",
    ],
  },
];

const pipeline = [
  {
    title: "Intent classification",
    text: "Free text is classified into a service intent by a trained ML classifier, with keyword and synonym rules ahead of it.",
  },
  {
    title: "Specialist ranking",
    text: "Verified specialists are ranked by skill match, service fit, rating and predicted ETA for the job.",
  },
  {
    title: "Booking assistance",
    text: "The AI assistant checks availability, explains charges and creates or cancels bookings through natural conversation.",
  },
];

/** The clock the record is rendered against, so the feed reads the same on the
    server and in the browser. */
const recordNow = Date.parse("2026-11-24T21:32:00Z");

const record: TimelineEvent[] = [
  {
    id: "r1",
    at: "2026-11-24T21:04:00Z",
    actor: "You",
    title: "asked for a plumber near Koramangala",
    meta: "intent Plumbing · ETA 7 min",
  },
  {
    id: "r2",
    at: "2026-11-24T21:04:20Z",
    actor: "ShuroqX AI",
    title: "matched Ramesh, 4.8 stars, 1.2 km away",
    meta: "status Upcoming → Accepted",
  },
  {
    id: "r3",
    at: "2026-11-24T21:09:00Z",
    actor: "Ramesh",
    title: "accepted the booking for 21:15",
    meta: "status Accepted → Started",
  },
  {
    id: "r4",
    at: "2026-11-24T21:15:00Z",
    actor: "Ramesh",
    title: "started and shared live location",
    meta: "status Started → Reached → Ongoing",
  },
  {
    id: "r5",
    at: "2026-11-24T21:30:00Z",
    actor: "You",
    title: "paid ₹70 through Razorpay and rated the job 5 stars",
    meta: "status Completed · payment captured",
  },
];

type ShuroqxPageProps = {
  tr?: (text: string) => string;
  locale?: string;
};

export default function ShuroqxPage({ tr, locale = "en-US" }: ShuroqxPageProps) {
  const translate = tr ?? ((value: string) => value);

  const [workflowStep, setWorkflowStep] = useState(2);

  const workflowSteps = [
    {
      id: "describe",
      title: translate("Describe your problem"),
      description: translate(
        "Type anything — the AI understands the service you need even if you do not know the category.",
      ),
    },
    {
      id: "match",
      title: translate("AI finds the best match"),
      description: translate(
        "It scans verified specialists nearby, scores skill fit, rating and predicted ETA, and surfaces the strongest match with the reasons why.",
      ),
    },
    {
      id: "book",
      title: translate("AI assists with booking"),
      description: translate(
        "The assistant confirms availability, explains the visit charge, offers a slot and creates the booking without leaving the chat.",
      ),
    },
    {
      id: "complete",
      title: translate("Track, pay and review"),
      description: translate(
        "Live status and location updates arrive over WebSockets, payment runs through Razorpay, and a review closes the job.",
      ),
    },
  ];

  const lifecycleStages = [
    { id: "upcoming", label: translate("Upcoming") },
    { id: "accepted", label: translate("Accepted") },
    { id: "started", label: translate("Started") },
    { id: "reached", label: translate("Reached") },
    { id: "ongoing", label: translate("Ongoing") },
    { id: "completed", label: translate("Completed") },
  ];

  const lifecycleDetails = [
    translate("Booking created and sent to the specialist"),
    translate("Specialist confirmed the visit"),
    translate("Specialist is on the way"),
    translate("Specialist arrived at your address"),
    translate("Work in progress at your home"),
    translate("Paid through Razorpay and reviewed"),
  ];

  const [lifecycleIndex, setLifecycleIndex] = useState(3);
  const lifecyclePaused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (lifecyclePaused.current) return;
      setLifecycleIndex((index) => (index + 1) % lifecycleStages.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [lifecycleStages.length]);

  return (
    <main className={`${styles.page} arc-industry-tokens arc-service-tokens`}>
      <SiteNav />

      <section className={styles.hero} aria-labelledby="shuroqx-title">
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{translate("Marketplace · AI matching")}</p>
              <h1 id="shuroqx-title">{translate("Find trusted specialists near you, instantly")}</h1>
              <p className={styles.heroLead}>
                {translate(
                  "ShuroqX is Shuroq's AI-powered home-services marketplace. Describe the problem in your own words and the assistant understands the intent, ranks verified nearby specialists by skill, rating and predicted arrival, and helps you book — all in one conversation.",
                )}
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact" className="btn btn-pill btn-black">
                  {translate("Talk to our team")}
                </Link>
                <Link href="#ai-match" className={styles.anchorLink}>
                  {translate("See how AI matches a specialist")}{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className={styles.heroPanel} aria-label={translate("ShuroqX at a glance")}>
              <div className={styles.heroPanelHead}>
                <span className={styles.heroPanelDot} aria-hidden="true" />
                <h2>{translate("At a glance")}</h2>
                <span className={styles.heroPanelTag}>ShuroqX</span>
              </div>
              <dl>
                <div>
                  <span className={styles.heroPanelIcon} aria-hidden="true">
                    <MonitorSmartphone size={16} strokeWidth={1.7} />
                  </span>
                  <div>
                    <dt>{translate("Where it runs")}</dt>
                    <dd>{translate("Web app with dual-role accounts for customers and specialists")}</dd>
                  </div>
                </div>
                <div>
                  <span className={styles.heroPanelIcon} aria-hidden="true">
                    <Sparkles size={16} strokeWidth={1.7} />
                  </span>
                  <div>
                    <dt>{translate("What AI does")}</dt>
                    <dd>{translate("Understands intent, ranks specialists and assists with booking")}</dd>
                  </div>
                </div>
                <div>
                  <span className={styles.heroPanelIcon} aria-hidden="true">
                    <CalendarCheck size={16} strokeWidth={1.7} />
                  </span>
                  <div>
                    <dt>{translate("What it handles")}</dt>
                    <dd>{translate("Live booking lifecycle, ETA tracking and Razorpay payments")}</dd>
                  </div>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.match} id="ai-match" aria-labelledby="shuroqx-match">
        <div className="container">
          <div className={styles.matchHead}>
            <header className={styles.lead}>
              <h2 id="shuroqx-match">{translate("The request, understood on the first message")}</h2>
              <p>
                {translate(
                  "No category menus. A customer types what is wrong, and ShuroqX classifies the intent, picks the service category and ranks nearby workers by skill match, rating and predicted ETA.",
                )}
              </p>
            </header>
            <p className={styles.matchNote}>
              {translate("One conversation, from problem to booked specialist.")}
            </p>
          </div>

          <div className={styles.matchBody}>
            <div className={styles.chatCard} aria-label={translate("Example AI conversation")}>
              <div className={styles.chatRow}>
                <span className={styles.avatar} aria-hidden="true">
                  U
                </span>
                <p className={`${styles.bubble} ${styles.bubbleUser}`}>
                  {translate("My kitchen sink is leaking")}
                </p>
              </div>

              <div className={styles.chatRow}>
                <span className={`${styles.avatar} ${styles.avatarAi}`} aria-hidden="true">
                  AI
                </span>
                <div className={styles.aiPanel}>
                  <p className={styles.searching}>
                    <span>{translate("Understanding the request and searching nearby specialists")}</span>
                    <span className={styles.dots} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  </p>

                  <div className={styles.walkerCard}>
                    <div className={styles.walkerHead}>
                      <span className={styles.walkerAvatar} aria-hidden="true">
                        R
                      </span>
                      <div>
                        <p className={styles.walkerTitle}>
                          {translate("Ramesh")}{" "}
                          <span>{translate("(Matched specialist)")}</span>
                        </p>
                        <p className={styles.walkerMeta}>
                          {translate("Plumbing · 4.8 ★ · 1.2 km · 7 min away")}
                        </p>
                      </div>
                    </div>
                    <p className={styles.charge}>
                      {translate("Basic visit charge")}: <strong>₹70</strong>
                    </p>
                    <div className={styles.walkerActions}>
                      <span className={`${styles.walkerAction} ${styles.walkerActionPrimary}`}>
                        {translate("Book with AI help")}
                      </span>
                      <span className={styles.walkerAction}>{translate("Track")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.pipeline}>
              {pipeline.map((item, index) => (
                <article className={styles.pipelineItem} key={item.title}>
                  <span className={styles.pipelineNum} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{translate(item.title)}</h3>
                    <p>{translate(item.text)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.capabilities} aria-labelledby="shuroqx-capabilities">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="shuroqx-capabilities">{translate("What ShuroqX does for both sides")}</h2>
            <p>
              {translate(
                "Four capabilities that take a request from “something is leaking” to a completed, reviewed job.",
              )}
            </p>
          </header>
          <div className={styles.capabilityGrid}>
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <article className={styles.capability} key={capability.title}>
                  <span className={styles.capabilityIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" style={{ display: "inline-flex", marginTop: 14 }}>
                    <Icon size={22} strokeWidth={1.6} />
                  </span>
                  <h3>{translate(capability.title)}</h3>
                  <p>{translate(capability.text)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.useCases} aria-labelledby="shuroqx-usecases">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="shuroqx-usecases">{translate("Built for customers, specialists and operations")}</h2>
            <p>
              {translate(
                "One marketplace, three clear experiences — each backed by the same real-time booking record.",
              )}
            </p>
          </header>
          <div className={styles.useCaseGrid}>
            {useCases.map((useCase) => (
              <article className={styles.useCase} key={useCase.title}>
                <h3>{translate(useCase.title)}</h3>
                <ul>
                  {useCase.points.map((point) => (
                    <li key={point}>{translate(point)}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.workflow} id="shuroqx-workflow" aria-labelledby="shuroqx-workflow-title">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="shuroqx-workflow-title">{translate("How ShuroqX works")}</h2>
            <p>{translate("From a plain-language request to a tracked, paid and reviewed job.")}</p>
          </header>

          <div className={styles.flowPanel}>
            <div className={styles.flowHead}>
              <span className={styles.flowEyebrow}>{translate("Workflow steps")}</span>
              <span className={styles.flowCount} aria-hidden="true">
                04
              </span>
            </div>

            <Steps
              variant="rise"
              value={workflowStep}
              onValueChange={setWorkflowStep}
              goToStepLabel={translate("Go to step")}
              aria-label={translate("Workflow steps")}
              className={styles.flowSteps}
            >
              {workflowSteps.map((step) => (
                <Step key={step.id}>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDescription>{step.description}</StepDescription>
                </Step>
              ))}
            </Steps>
          </div>

          <div className={styles.workflowGrid}>
            <div>
              <h3 className={styles.lifecycleTitle}>
                {translate("The booking lifecycle, as the customer sees it")}
              </h3>
              <p className={styles.lifecycleNote}>
                {translate(
                  "Every booking moves through the same states, with live updates delivered over WebSockets.",
                )}
              </p>
            </div>
            <div
              className={styles.lifecycleFrame}
              onMouseEnter={() => {
                lifecyclePaused.current = true;
              }}
              onMouseLeave={() => {
                lifecyclePaused.current = false;
              }}
              onFocusCapture={() => {
                lifecyclePaused.current = true;
              }}
              onBlurCapture={() => {
                lifecyclePaused.current = false;
              }}
            >
              <div className={styles.lifecycleFrameHead}>
                <span className={styles.lifecycleFrameLabel}>
                  {translate("Booking lifecycle")}
                </span>
                <span className={styles.lifecycleState}>
                  <span className={styles.lifecycleStateDot} aria-hidden="true" />
                  {lifecycleIndex === lifecycleStages.length - 1
                    ? translate("Completed")
                    : translate("In progress")}
                </span>
              </div>
              <StatusTracker
                stages={lifecycleStages}
                activeIndex={lifecycleIndex}
                progress={0.68}
                detail={`${lifecycleStages[lifecycleIndex].label} · ${lifecycleDetails[lifecycleIndex]}`}
                onStageSelect={setLifecycleIndex}
                completedLabel={translate("Done")}
                currentLabel={translate("In progress")}
                upcomingLabel={translate("Queued")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.record} aria-labelledby="shuroqx-record">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="shuroqx-record">{translate("The same booking, as the platform recorded it")}</h2>
            <p>
              {translate(
                "Every query, match, status change and payment leaves a timestamped record — the audit trail behind each completed job.",
              )}
            </p>
          </header>
          <div className={styles.recordInner}>
            <header>
              <h3 className={styles.recordTitle}>{translate("Ramesh · Plumbing · Booking #4471")}</h3>
              <p className={styles.recordSub}>{translate("Koramangala · visit charge ₹70 · booking #4471")}</p>
            </header>
            <div className={styles.recordFrame}>
              <Timeline
                events={record.map((event) => ({
                  ...event,
                  actor: event.actor ? translate(event.actor) : event.actor,
                  title: translate(event.title),
                  meta: event.meta ? translate(event.meta) : event.meta,
                }))}
                now={recordNow}
                label={translate("Booking record for the plumbing job")}
                timeZone="UTC"
                headingLevel={4}
                locale={locale}
                translate={translate}
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter
        className="site-footer-inverted service-page-footer"
        brand={{ name: "Shuroq", href: "/", mark: null }}
        tagline={
          translate(
            "Technology Services & Digital Engineering Company. Focused on dependable digital systems.",
          )
        }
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
