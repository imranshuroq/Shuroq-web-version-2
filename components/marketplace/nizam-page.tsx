import { withBasePath } from "@/lib/base-path";

import type { CSSProperties, ReactNode } from "react";
import {
  BadgeCheck,
  CalendarCheck,
  ChartColumn,
  FileText,
  Handshake,
  Landmark,
  Package,
  Users,
  Wallet,
} from "lucide-react";

import SiteNav from "@/components/nav/site-nav";
import { Card } from "@/components/arc/card/card";
import { AnimatedFooter } from "@/components/unlumen-ui/animated-footer";
import { CtaSection } from "@/components/arc/blocks/cta-section/cta-section";
import { FaqSection, type FaqItem } from "@/components/arc/blocks/faq-section/faq-section";
import { StatsBand } from "@/components/arc/blocks/stats-band/stats-band";
import type { Stat } from "@/components/arc/blocks/stats-band/stats-band-data";

import { NizamStepper } from "./nizam-stepper";
import {
  SiteFooter,
  type SiteFooterColumn,
  type SiteFooterLink,
} from "@/components/arc/blocks/site-footer/site-footer";

import styles from "./product-page.module.css";

const footerColumns = (tr: (text: string) => string): SiteFooterColumn[] => [
  {
    title: tr("Marketplace"),
    links: [
      { label: tr("Shuroqx"), href: "/shuroqx" },
      { label: tr("Nizam"), href: "/nizam" },
      { label: tr("Rise"), href: "/rise" },
    ],
  },
  {
    title: tr("Resources"),
    links: [
      { label: tr("Blogs"), href: "/blogs" },
      { label: tr("Events"), href: "/events" },
      { label: tr("Skill Rubrics"), href: "/skill-rubrics" },
    ],
  },
  {
    title: tr("Company"),
    links: [
      { label: tr("About Us"), href: "/about" },
      { label: tr("The Shuroq Way"), href: "/shuroq-way" },
      { label: tr("Contact Us"), href: "/contact" },
    ],
  },
];

const footerLegal = (tr: (text: string) => string): SiteFooterLink[] => [
  { label: tr("Privacy"), href: "/privacy/" },
  { label: tr("Terms"), href: "/terms/" },
  { label: "Account Deletion", href: "/delete-account/" },
];

/** Why companies choose Nizam: six reasons, one card each. */
const reasons = [
  {
    title: "Everything in one place",
    text: "HR, payroll, projects, sales, finance and inventory live in a single system and are connected to each other, so data is entered once and used everywhere.",
  },
  {
    title: "Hours saved every month",
    text: "Payslips, offer letters, internship certificates and experience letters are generated as polished, branded PDFs in a click, built straight from the employee’s record.",
  },
  {
    title: "The right access for every role",
    text: "HR sees HR, Finance sees finance, and employees see only their own records. Every person gets exactly what their job requires, and nothing more.",
  },
  {
    title: "Decisions backed by real numbers",
    text: "Live dashboards and analytics show headcount, projects, leads, revenue and stock as they are right now, not as they were at the end of last month.",
  },
  {
    title: "Nothing sent without approval",
    text: "Every letter and payslip waits in a review outbox. You preview the exact PDF and email before anything reaches an employee’s inbox.",
  },
  {
    title: "Built for how Indian teams work",
    text: "Full-time staff, part-time staff and interns on stipends, revenue-share pay, Indian rupee amounts and Indian date formats are all handled natively.",
  },
];

/** Nizam at a glance: the four numbers the brochure leads with. */
const glanceStats: Stat[] = [
  { value: 9, label: "Connected business modules" },
  { value: 6, label: "Built-in roles with their own access" },
  { value: 4, label: "Document types generated as branded PDFs" },
  { value: 1, label: "Login for every employee" },
];

/** One glyph per module, drawn from the icon set the rest of the site uses. */
const moduleIcons: Record<string, ReactNode> = {
  hr: <Users size={18} strokeWidth={1.5} aria-hidden />,
  attendance: <CalendarCheck size={18} strokeWidth={1.5} aria-hidden />,
  payroll: <Wallet size={18} strokeWidth={1.5} aria-hidden />,
  projects: <BadgeCheck size={18} strokeWidth={1.5} aria-hidden />,
  crm: <Handshake size={18} strokeWidth={1.5} aria-hidden />,
  finance: <Landmark size={18} strokeWidth={1.5} aria-hidden />,
  inventory: <Package size={18} strokeWidth={1.5} aria-hidden />,
  insight: <ChartColumn size={18} strokeWidth={1.5} aria-hidden />,
  letters: <FileText size={18} strokeWidth={1.5} aria-hidden />,
};

/** The first four modules, under “Everything your company needs”. */
const coreModules = [
  {
    id: "hr",
    name: "People & HR",
    text: "A complete, organised profile for every employee, from the day they join to the day they leave.",
    points: [
      "Employee directory with personal details, documents, bank details and profile photos",
      "A clear timeline of every promotion, transfer, pay change, letter and exit",
      "Bulk onboarding: new joiners fill in a Google Form (or HR uploads CSV/Excel) and Nizam creates their profiles and logins in one step",
      "Departments, designations, reporting lines and teams",
      "Re-hire former employees with their history intact; performance reviews",
    ],
  },
  {
    id: "attendance",
    name: "Attendance & Leave",
    text: "Accurate attendance without chasing people for registers.",
    points: [
      "Daily attendance tracking with monthly calendars for every employee",
      "Leave requests, approvals and leave balances",
      "Attendance flows directly into the monthly payroll",
    ],
  },
  {
    id: "payroll",
    name: "Payroll & Payslips",
    text: "Monthly payroll that is fast, consistent and easy to check.",
    points: [
      "Salary structures for full-time and part-time staff, and stipends for interns",
      "Team revenue-share pay, alongside or instead of a fixed salary",
      "Branded payslip PDFs generated automatically and shared with each employee",
      "Payroll costs recorded in finance automatically",
    ],
  },
  {
    id: "projects",
    name: "Projects & Tasks",
    text: "Keep every project, deadline and contributor visible.",
    points: [
      "Projects with milestones, tasks and assigned team members",
      "Timesheets per project and per employee",
      "Project announcements, shared documents and holiday calendars",
    ],
  },
];

/** The modules that sit on the other side of the shared database. */
const connectModules = [
  {
    id: "crm",
    name: "CRM & Sales",
    text: "One pipeline from first contact to closed deal.",
    points: [
      "Leads, contacts, customers and opportunities",
      "Customer support tickets",
      "Sales orders connected to inventory",
    ],
  },
  {
    id: "finance",
    name: "Finance",
    text: "A clear view of where the money goes.",
    points: [
      "General ledger and expense tracking",
      "Department budgets: planned against actual",
      "Payroll expenses posted automatically",
    ],
  },
  {
    id: "inventory",
    name: "Inventory",
    text: "Know what you have and where it is.",
    points: [
      "Products and raw materials",
      "Warehouse and stock management",
      "Low-stock alerts before you run out",
    ],
  },
  {
    id: "insight",
    name: "Dashboards, Search & AI Assistant",
    text: "Answers in seconds instead of reports at month end.",
    points: [
      "Live dashboards and analytics across every module",
      "One search bar across employees, projects, customers, products and invoices",
      "An AI Assistant that answers plain-English questions, using only data the person asking is allowed to see",
      "Export reports to Excel or PDF",
    ],
  },
];

/** The letter spotlight: the ninth module, called out on its own. */
const letterPoints = [
  "Offer letters that always reflect the latest name, role, dates and pay",
  "Internship completion certificates with signature, seal and MSME mark",
  "Experience letters that list the projects the employee actually worked on",
  "Letter Outbox: preview every PDF and email, correct anything, then send one at a time or in bulk",
];

/** One new joiner, from the onboarding form to the experience letter. */
const journey = [
  { title: "Joins", text: "Fills in the onboarding form; profile and login are created" },
  { title: "Offer letter", text: "Generated from the record and reviewed in the Outbox" },
  { title: "Works", text: "Marks attendance, logs time on projects, applies for leave" },
  { title: "Gets paid", text: "Attendance flows into payroll; payslip PDF is created" },
  { title: "Finance", text: "Salary cost is posted as an expense automatically" },
  { title: "Moves on", text: "Experience letter lists the projects they worked on" },
];

/** Built with security at its core. */
const securityPoints = [
  "Role-based access for Admin, HR, Finance, Sales, Inventory and Employees",
  "Full audit trail: important actions are logged with who did them and when",
  "Protected documents: payslips and letters open only for the employee and authorised HR",
  "Encrypted sensitive data, such as PAN numbers",
  "Secure first login: new staff must set their own password",
  "Clean exits: a former employee’s personal data can be permanently erased when required",
];

/** Getting started is simple. */
const startSteps = [
  { title: "Set up your company", text: "" },
  {
    title: "Bring your people in",
    text: "Add departments, designations and teams, and decide who gets which role. Import employees in bulk from a Google Form, CSV or Excel sheet. Logins are created for them.",
  },
  {
    title: "Run your first month",
    text: "Track attendance, run payroll, review letters in the Outbox and send them with confidence.",
  },
];

/** Who Nizam is for. */
const audiencePoints = [
  "Have a growing team and are outgrowing spreadsheets",
  "Hire a mix of full-time staff, part-time staff and interns",
  "Want HR, projects, sales and finance connected instead of scattered",
  "Need professional, consistent documents without the manual effort",
  "Care about who can see salaries and personal information",
];

const nizamFaq: FaqItem[] = [
  {
    question: "Do we need to install anything?",
    answer: "No. Nizam runs in a web browser, so your team can use it from any computer.",
  },
  {
    question: "Who can see salaries and personal details?",
    answer: "Only the roles allowed to. Access is controlled role by role, and sensitive actions are logged.",
  },
  {
    question: "Can we move our existing employee data in?",
    answer: "Yes. Employee details can be imported in bulk from a Google Form, CSV or Excel file.",
  },
  {
    question: "Are emails sent automatically?",
    answer:
      "Only if you choose. By default every letter and payslip waits in the review outbox before anything is sent.",
  },
];

export default function NizamPage({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);

  return (
    <main className={`${styles.page} ${styles.pageNizam} arc-industry-tokens arc-service-tokens`}>
      <SiteNav />

      <section className={styles.hero} aria-labelledby="nizam-title">
        <div className="container">
          <div className={`${styles.heroInner} ${styles.heroLong}`}>
            <p className={styles.eyebrow}>{translate("Nizam ERP")}</p>
            <h1 id="nizam-title">
              {translate(
                "Nizam is a complete business management system (ERP) built by Shuroq in Hyderabad.",
              )}
            </h1>
            <p className={styles.heroLead}>
              {translate(
                "It brings your people, payroll, projects, customers, finances and stock together in one secure web application, so every team works from the same accurate, up-to-date information instead of a patchwork of spreadsheets, inboxes and disconnected tools.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-labelledby="nizam-outgrown">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-outgrown">{translate("Your business has outgrown spreadsheets")}</h2>
            <p>
              {translate(
                "As a company grows, the way it is run usually does not keep up. Employee records sit in one file and attendance in another. Payslips and offer letters are typed by hand every month, with the risk of a wrong name, date or amount. Sales leads live in someone’s inbox, stock is counted on paper, and the numbers leadership needs are assembled from five places at the end of the month.",
              )}
            </p>
          </header>
          <div className={styles.prose}>
            <p>
              {translate(
                "Every one of these tools works on its own, but none of them talk to each other. Information gets copied from place to place, mistakes creep in, the same work is done twice, and nobody has the full picture of what is actually happening across the business.",
              )}
            </p>
            <p>
              {translate(
                "Nizam replaces all of that with one connected system. One login for every employee, one source of truth for the company, and information that flows automatically between teams: attendance feeds payroll, payroll feeds finance, and projects, customers and stock are always one click away.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.benefits} aria-labelledby="nizam-reasons">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-reasons">{translate("Why companies choose Nizam")}</h2>
          </header>
          <div className={styles.reasonGrid}>
            {reasons.map((reason) => (
              <article className={styles.reason} key={reason.title}>
                <h3>{translate(reason.title)}</h3>
                <p>{translate(reason.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.statsWrap} aria-label={translate("Nizam at a glance")}>
        <div className="container">
          <StatsBand
            layout="divided"
            title={translate("Nizam at a glance")}
            stats={glanceStats.map((stat) => ({
              ...stat,
              label: translate(stat.label),
            }))}
            palette={[
              "var(--chart-tint-1)",
              "var(--chart-tint-2)",
              "var(--chart-tint-3)",
              "var(--chart-tint-4)",
            ]}
          />
          <p className={styles.caption}>
            {translate("Nizam ERP · Built by Shuroq Technologies, Hyderabad, India")}
          </p>
        </div>
      </section>

      <section className={styles.experts} id="nizam-modules" aria-labelledby="nizam-modules-title">
        <div className="container">
          <div className={styles.expertsHead}>
            <header className={styles.lead}>
              <h2 id="nizam-modules-title">
                {translate("Everything your company needs, built in Shuroq Technologies")}
              </h2>
              <p>
                {translate(
                  "Nizam is organised into modules that share one database. Each module is useful on its own; together they give you a complete view of the business.",
                )}
              </p>
            </header>
          </div>
          <div className={styles.agentGrid}>
            {coreModules.map((module) => (
              <Card
                key={module.id}
                className={styles.agentCard}
                title={translate(module.name)}
                description={translate(module.text)}
                media={
                  <span
                    className={styles.agentGlyph}
                    style={
                      {
                        "--glyph-tint": "var(--chart-tint-1)",
                      } as CSSProperties
                    }
                  >
                    {moduleIcons[module.id]}
                  </span>
                }
              >
                <ul>
                  {module.points.map((point) => (
                    <li key={point}>{translate(point)}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-labelledby="nizam-connect">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-connect">{translate("How it all connects")}</h2>
            <p>
              {translate(
                "Because every module shares the same data, work done in one place carries through to the next on its own.",
              )}
            </p>
          </header>

          <article className={styles.spotlight}>
            <span
              className={styles.agentGlyph}
              style={{ "--glyph-tint": "var(--chart-tint-2)" } as CSSProperties}
            >
              {moduleIcons.letters}
            </span>
            <h3>{translate("HR Letters, Done in a Click")}</h3>
            <p>
              {translate(
                "Stop formatting letters in Word. Nizam builds them from the employee’s record, so the details are always right.",
              )}
            </p>
            <ul>
              {letterPoints.map((point) => (
                <li key={point}>{translate(point)}</li>
              ))}
            </ul>
          </article>

          <div className={styles.agentGrid}>
            {connectModules.map((module) => (
              <Card
                key={module.id}
                className={styles.agentCard}
                title={translate(module.name)}
                description={translate(module.text)}
                media={
                  <span
                    className={styles.agentGlyph}
                    style={
                      {
                        "--glyph-tint": "var(--chart-tint-3)",
                      } as CSSProperties
                    }
                  >
                    {moduleIcons[module.id]}
                  </span>
                }
              >
                <ul>
                  {module.points.map((point) => (
                    <li key={point}>{translate(point)}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.experts} aria-labelledby="nizam-journey">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-journey">
              {translate("Here is how a single new joiner moves through Nizam:")}
            </h2>
          </header>
          <div className={styles.stepperPanel}>
            <NizamStepper
              label={translate("Here is how a single new joiner moves through Nizam:")}
              steps={journey.map((step) => ({
                id: step.title,
                label: translate(step.title),
                description: translate(step.text),
              }))}
            />
          </div>
          <div className={styles.prose}>
            <p>
              {translate(
                "No re-typing, no copying between spreadsheets, and one complete record of the employee’s journey from the first day to the last.",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-labelledby="nizam-portal">
        <div className="container">
          <header className={styles.lead}>
            <p className={styles.eyebrow}>{translate("Shuroq Technologies")}</p>
            <h2 id="nizam-portal">{translate("A self-service portal for every employee")}</h2>
            <p>
              {translate(
                "Every employee gets their own secure login. They can view their profile, attendance and leave balance, apply for leave, see their projects and tasks, and download their own payslips and letters at any time. HR stops answering the same questions every week, and employees get instant access to their own information.",
              )}
            </p>
          </header>
        </div>
      </section>

      <section className={styles.benefits} aria-labelledby="nizam-security">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-security">{translate("Built with security at its core")}</h2>
          </header>
          <ul className={styles.bulletList}>
            {securityPoints.map((point) => (
              <li key={point}>{translate(point)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.experts} aria-labelledby="nizam-start">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-start">{translate("Getting started is simple")}</h2>
          </header>
          <div className={styles.stepperPanel}>
            <NizamStepper
              label={translate("Getting started is simple")}
              steps={startSteps.map((step) => ({
                id: step.title,
                label: translate(step.title),
                description: step.text ? translate(step.text) : undefined,
              }))}
            />
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-labelledby="nizam-audience">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-audience">{translate("Who Nizam is for")}</h2>
            <p>
              {translate(
                "Nizam is built for small and medium businesses, startups and service companies that:",
              )}
            </p>
          </header>
          <ul className={styles.bulletList}>
            {audiencePoints.map((point) => (
              <li key={point}>{translate(point)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.experts} aria-labelledby="nizam-name">
        <div className="container">
          <header className={styles.lead}>
            <h2 id="nizam-name">{translate("Why the name “Nizam”?")}</h2>
            <p>
              {translate(
                "Nizam was built in Hyderabad, a city shaped by the Nizams and their legacy of order, organisation and good administration. In Urdu, nizam means “system” or “order”. That is exactly what our ERP brings to a business: one well-run system where everything has its place.",
              )}
            </p>
          </header>
        </div>
      </section>

      <section className={styles.faq} id="nizam-faq" aria-labelledby="nizam-faq-title">
        <div className="container">
          <FaqSection
            variant="accordion"
            title={translate("Frequently asked questions")}
            description=""
            translate={translate}
            items={nizamFaq.map((item) => ({
              ...item,
              question: translate(item.question),
              answer: translate(item.answer),
            }))}
            contact={null}
            className={styles.faqSection}
          />
        </div>
      </section>

      <div className={styles.nizamCta}>
        <div className="container">
          <CtaSection
            variant="centered"
            title={translate("One well-run system where everything has its place.")}
            description={translate(
              "One login for every employee, one source of truth for the company.",
            )}
            primaryAction={{ label: translate("Talk to our team"), href: "/contact" }}
            secondaryAction={{ label: translate("See the modules"), href: "#nizam-modules" }}
            note=""
            faces={[]}
            translate={translate}
            className={styles.nizamCtaSection}
          />
        </div>
      </div>

      <SiteFooter
        className="site-footer-inverted service-page-footer"
        brand={{ name: "Shuroq", href: "/", mark: null }}
        tagline={translate(
          "Technology Services & Digital Engineering Company. Focused on dependable digital systems.",
        )}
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
          hoverRadius={18}
        />
      </section>
    </main>
  );
}
