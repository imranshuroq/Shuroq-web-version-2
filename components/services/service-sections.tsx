import type { CSSProperties } from "react";

import { Timeline } from "@/components/ui/timeline";
import { ArcAccordion } from "@/components/arc/accordion/accordion";
import { ActivityHeatmap } from "@/components/arc/activity-heatmap/activity-heatmap";
import { Badge } from "@/components/arc/badge/badge";
import { BarChart } from "@/components/arc/bar-chart/bar-chart";
import { Card } from "@/components/arc/card/card";
import { ComparisonTable } from "@/components/arc/blocks/comparison-table/comparison-table";
import { CtaSection } from "@/components/arc/blocks/cta-section/cta-section";
import { FaqSection } from "@/components/arc/blocks/faq-section/faq-section";
import { StatsBand } from "@/components/arc/blocks/stats-band/stats-band";
import { Carousel } from "@/components/arc/carousel/carousel";
import { DonutChart } from "@/components/arc/donut-chart/donut-chart";
import { ExpandableCard } from "@/components/arc/expandable-card/expandable-card";
import { Gauge } from "@/components/arc/gauge/gauge";
import { HoverCard } from "@/components/arc/hover-card/hover-card";
import { LineChart } from "@/components/arc/line-chart/line-chart";
import { MetricCard } from "@/components/arc/metric-card/metric-card";
import { OnboardingChecklist } from "@/components/arc/onboarding-checklist/onboarding-checklist";
import { Progress } from "@/components/arc/progress/progress";
import { RadioCards } from "@/components/arc/radio-cards/radio-cards";
import { Ridgeline } from "@/components/arc/ridgeline/ridgeline";
import { Sparkline } from "@/components/arc/sparkline/sparkline";
import { Stepper } from "@/components/arc/stepper/stepper";
import { Streamgraph } from "@/components/arc/streamgraph/streamgraph";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/arc/tabs/tabs";
import { TreeView, type TreeNode } from "@/components/arc/tree-view/tree-view";
import { WaffleChart } from "@/components/arc/waffle-chart/waffle-chart";

import type {
  PlatformServiceData,
  ServiceSectionKind,
} from "./platform-service-content";
import { ServiceIcon } from "./service-icons";
import { SlopeFigure } from "./slope-figure";
import { ToolsChipFilter } from "./tools-chip-filter";
import { UseCaseDeck } from "./use-case-deck";
import { ServiceWorkflowFigure, type ServiceWorkflowKind } from "./service-workflow-figure";
import styles from "./platform-service-page.module.css";

/**
 * One service page, built from the sections its own recipe names. Each page
 * picks a different set of sections and a different order, so the five service
 * pages never read as five copies of the same page.
 */
export function ServiceSections({
  service,
  tr,
  locale = "en-US",
}: {
  service: PlatformServiceData;
  tr?: (text: string) => string;
  locale?: string;
}) {
  const translate = tr ?? ((value: string) => value);
  return (
    <>
      {service.sections.map((kind) => (
        <ServiceSection key={kind} kind={kind} service={service} tr={translate} locale={locale} />
      ))}
    </>
  );
}

function ServiceSection({
  kind,
  service,
  tr,
  locale,
}: {
  kind: ServiceSectionKind;
  service: PlatformServiceData;
  locale: string;

  tr?: (text: string) => string;
}) {
  const translate = tr ?? ((value: string) => value);
  switch (kind) {
    /* ------------------------------------------------------- intro + grid */
    case "highlights":
      return (
        <section className={styles.intro} aria-labelledby={`${service.slug}-intro`}>
          <div className={`container ${styles.introInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-intro`}>{translate(service.intro.title)}</h2>
              <p>{translate(service.intro.description)}</p>
            </header>
            <ul className={styles.highlightGrid}>
              {service.highlights.map((highlight) => (
                <li className={styles.highlight} key={highlight.title}>
                  <span className={styles.highlightIcon}>
                    <ServiceIcon name={highlight.icon} />
                  </span>
                  <h3>{translate(highlight.title)}</h3>
                  <p>{translate(highlight.description)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* ---------------------------------------------------------- stats band */
    case "stats":
      return (
        <section className={styles.statsWrap} aria-label={translate("Key numbers")}>
          <div className="container">
            <StatsBand
              layout="divided"
              title={translate(service.statsTitle)}
              description={translate(service.statsDescription)}
              stats={service.stats}
              palette={[
                "var(--chart-tint-1)",
                "var(--chart-tint-2)",
                "var(--chart-tint-3)",
                "var(--chart-tint-4)",
              ]}
            />
          </div>
        </section>
      );

    /* ------------------------------------------- capabilities as a card set */
    case "capabilityCards":
      return (
        <section
          className={styles.capabilities}
          aria-labelledby={`${service.slug}-capabilities`}
        >
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-capabilities`}>
                {translate(service.capabilitiesTitle)}
              </h2>
              <p>{translate(service.capabilitiesIntro)}</p>
            </header>
            <div className={styles.capabilityStack}>
              {service.capabilities.map((capability, index) => (
                <article
                  className={styles.capabilityBlock}
                  key={capability.title}
                  id={capability.id}
                >
                  <div className={styles.capabilityCopy}>
                    <span className={styles.capabilityIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{translate(capability.title)}</h3>
                      <p className={styles.capabilityLead}>{translate(capability.lead)}</p>
                      <p>{translate(capability.description)}</p>
                      <p>{translate(capability.detail)}</p>
                    </div>
                  </div>
                  <ul className={styles.capabilityItems}>
                    {capability.items.map((item) => (
                      <li key={item.title}>
                        <Card
                          title={translate(item.title)}
                          description={translate(item.description)}
                          details={
                            <p>
                              {translate("Delivered within the same stage, with the configuration, the runbook and the handover included.")}
                            </p>
                          }
                        />
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------- capabilities as open tabs */
    case "capabilityTabs":
      return (
        <section
          className={styles.capabilities}
          aria-labelledby={`${service.slug}-capabilities`}
        >
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-capabilities`}>
                {translate(service.capabilitiesTitle)}
              </h2>
              <p>{translate(service.capabilitiesIntro)}</p>
            </header>
            <Tabs defaultValue={service.capabilities[0]?.title} className={styles.capabilityTabs}>
              <TabsList className={styles.capabilityTabList}>
                {service.capabilities.map((capability) => (
                  <TabsTrigger key={capability.title} value={capability.title}>
                    {translate(capability.title)}
                  </TabsTrigger>
                ))}
              </TabsList>
              {service.capabilities.map((capability, index) => (
                <TabsContent
                  key={capability.title}
                  value={capability.title}
                  className={styles.capabilityTabPanel}
                >
                  <div className={styles.capabilityTabCopy}>
                    <span className={styles.capabilityIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{translate(capability.title)}</h3>
                    <p className={styles.capabilityLead}>{translate(capability.lead)}</p>
                    <p>{translate(capability.description)}</p>
                    <p>{translate(capability.detail)}</p>
                  </div>
                  {service.slug === "platform-engineering" ? (
                    <div className={styles.capabilityTileGrid}>
                      {capability.items.map((item) => (
                        <article className={styles.capabilityTile} key={item.title}>
                          <h4>{translate(item.title)}</h4>
                          <p>{translate(item.description)}</p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <ul className={styles.capabilityItems}>
                      {capability.items.map((item) => (
                        <li key={item.title}>
                          <Card
                            title={translate(item.title)}
                            description={translate(item.description)}
                            details={
                              <p>
                                {translate("Delivered within the same stage, with the configuration, the runbook and the handover included.")}
                              </p>
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      );

    /* --------------------------------------- capabilities as an accordion */
    case "capabilityAccordion":
      return (
        <section
          className={styles.capabilities}
          aria-labelledby={`${service.slug}-capabilities`}
        >
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-capabilities`}>
                {translate(service.capabilitiesTitle)}
              </h2>
              <p>{translate(service.capabilitiesIntro)}</p>
            </header>
            <div className={styles.capabilityAccordion}>
              <ArcAccordion
                defaultOpen={0}
                size="lg"
                items={service.capabilities.map((capability) => ({
                  title: translate(capability.title),
                  content: (
                    <div className={styles.accordionBody}>
                      <p className={styles.capabilityLead}>{translate(capability.lead)}</p>
                      <p>{translate(capability.description)}</p>
                      <p>{translate(capability.detail)}</p>
                      <ul className={styles.accordionList}>
                        {capability.items.map((item) => (
                          <li key={item.title}>
                            <strong>{translate(item.title)}</strong>
                            <span>{translate(item.description)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        </section>
      );

    /* -------------------------------------- capabilities as a spec sheet */
    case "capabilitySpec":
      return (
        <section
          className={styles.capabilities}
          aria-labelledby={`${service.slug}-capabilities`}
        >
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-capabilities`}>
                {translate(service.capabilitiesTitle)}
              </h2>
              <p>{translate(service.capabilitiesIntro)}</p>
            </header>
            <div className={styles.specSheet}>
              {service.capabilities.map((capability, index) => (
                <article className={styles.specRow} key={capability.title}>
                  <div className={styles.specHead}>
                    <span className={styles.capabilityIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{translate(capability.title)}</h3>
                    <p className={styles.capabilityLead}>{translate(capability.lead)}</p>
                    <p>{translate(capability.detail)}</p>
                  </div>
                  <dl className={styles.specList}>
                    {capability.items.map((item) => (
                      <div className={styles.specItem} key={item.title}>
                        <dt>{translate(item.title)}</dt>
                        <dd>{translate(item.description)}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    /* -------------------------------------- capabilities as open columns */
    case "capabilityColumns":
      return (
        <section
          className={styles.capabilities}
          aria-labelledby={`${service.slug}-capabilities`}
        >
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-capabilities`}>
                {translate(service.capabilitiesTitle)}
              </h2>
              <p>{translate(service.capabilitiesIntro)}</p>
            </header>
            <div className={styles.capabilityColumns}>
              {service.capabilities.map((capability, index) => (
                <article
                  className={styles.capabilityColumn}
                  key={capability.title}
                >
                  <span className={styles.capabilityIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{translate(capability.title)}</h3>
                  <p className={styles.capabilityLead}>{translate(capability.lead)}</p>
                  <p>{translate(capability.description)}</p>
                  <ul className={styles.capabilityColumnList}>
                    {capability.items.map((item) => (
                      <li key={item.title}>{translate(item.title)}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------------------- the catalog */
    case "catalog": {
      const catalog = service.catalog;
      if (!catalog) return null;
      const nodes: TreeNode[] = catalog.roots.map((root) => ({
        id: root.id,
        label: root.label,
        children: root.children?.map((child) => ({
          id: child.id,
          label: child.label,
        })),
      }));
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-catalog`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-catalog`}>{translate(catalog.title)}</h2>
              <p>{translate(catalog.description)}</p>
            </header>
            <div className={styles.catalogPanel}>
              <TreeView
                nodes={nodes}
                defaultExpandedIds={[]}
                aria-label={`${translate(catalog.title)} — ${translate(service.title)}`}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ------------------------------------------------------ before/after */
    case "slope": {
      const slope = service.slope;
      if (!slope) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-slope`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-slope`}>{translate(slope.title)}</h2>
              <p>{translate(slope.description)}</p>
            </header>
            <div className={styles.chartPanel}>
              <SlopeFigure
                data={slope.items.map((item) => ({ ...item, label: translate(item.label) }))}
                label={translate(slope.label)}
                startLabel={translate(slope.startLabel)}
                endLabel={translate(slope.endLabel)}
                unit={translate("min")}
                connector={translate("for")}
                itemLabel={translate("Item")}
                changeLabel={translate("Change")}
                rankLabel={translate("Rank")}
                toLabel={translate("to")}
                emptyLabel={translate("No data")}
                palette={[
                  "var(--series-1)",
                  "var(--series-2)",
                  "var(--series-3)",
                  "var(--series-4)",
                  "var(--series-5)",
                ]}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ------------------------------------------------- distributions */
    case "ridges": {
      const ridges = service.ridges;
      if (!ridges) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-ridges`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-ridges`}>{translate(ridges.title)}</h2>
              <p>{translate(ridges.description)}</p>
            </header>
            <div className={styles.chartPanel}>
              <Ridgeline
                series={ridges.series.map((line) => ({ ...line, label: translate(line.label) }))}
                label={translate(ridges.label)}
                unit={translate(ridges.unit)}
                emptyLabel={translate("No data")}
                tableLabels={{
                  series: translate("Series"),
                  median: translate("Median"),
                  firstQuartile: translate("First quartile"),
                  thirdQuartile: translate("Third quartile"),
                  lowest: translate("Lowest"),
                  highest: translate("Highest"),
                  count: translate("Count"),
                }}
                palette={[
                  "var(--series-1)",
                  "var(--series-2)",
                  "var(--series-3)",
                  "var(--series-4)",
                  "var(--series-5)",
                  "var(--series-6)",
                ]}
                tint
              />
            </div>
          </div>
        </section>
      );
    }

    /* ---------------------------------------------------- counted squares */
    case "waffle": {
      const waffle = service.waffle;
      if (!waffle) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-waffle`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-waffle`}>{translate(waffle.title)}</h2>
              <p>{translate(waffle.description)}</p>
            </header>
            <div className={styles.chartPanel}>
              <WaffleChart
                data={waffle.data.map((item, index) => ({
                  ...item,
                  label: translate(item.label),
                  color: `var(--series-${(index % 4) + 1})`,
                }))}
                label={translate(waffle.label)}
                unit="%"
                accentKey={null}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ----------------------------------------------------- traffic mix */
    case "stream": {
      const stream = service.stream;
      if (!stream) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-stream`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-stream`}>{translate(stream.title)}</h2>
              <p>{translate(stream.description)}</p>
            </header>
            <div className={styles.chartPanel}>
              <Streamgraph
                data={stream.data.map((item) => ({ ...item, label: translate(item.label) }))}
                series={stream.series.map((line, index) => ({
                  ...line,
                  label: translate(line.label),
                  color: `var(--series-${(index % 6) + 1})`,
                }))}
                label={translate(stream.label)}
                unit={translate(stream.unit)}
                offset="wiggle"
                directLabels
                categoryLabel={translate("Week")}
                height={280}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ---------------------------------------------------------- workflow */
    case "workflow": {
      const kind: ServiceWorkflowKind = service.slug === "platform-engineering"
        ? "golden-path"
        : service.slug === "devsec-ops"
          ? "security"
          : "delivery";
      return (
        <section className={styles.workflowSection} aria-labelledby={`${service.slug}-workflow`}>
          <div className={`container ${styles.workflowInner}`}>
            <div className={styles.codeCopy}>
              <h2 id={`${service.slug}-workflow`}>{translate("A dependable path from idea to production")}</h2>
              <p>{translate(service.code.caption)}</p>
            </div>
            <ServiceWorkflowFigure kind={kind} description={translate(service.code.caption)} />
          </div>
        </section>
      );
    }

    /* -------------------------------------------------------- metric cards */
    case "metrics":
      return (
        <section className={styles.metrics} aria-labelledby={`${service.slug}-metrics`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-metrics`}>{translate(service.metricsTitle)}</h2>
            </header>
            <ul className={styles.metricGrid}>
              {service.metrics.map((metric) => (
                <li key={metric.label}>
                  <MetricCard
                    label={translate(metric.label)}
                    value={metric.value}
                    suffix={metric.suffix}
                    context={translate(metric.context)}
                    change={metric.change ? translate(metric.change) : metric.change}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* --------------------------------------------- numbers as sparklines */
    case "sparklines":
      return (
        <section className={styles.metrics} aria-labelledby={`${service.slug}-metrics`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-metrics`}>{translate(service.metricsTitle)}</h2>
              <p>
                {translate("Each line is the measure over the first weeks of the engagement, not a target for later.")}
              </p>
            </header>
            <ul className={styles.sparkGrid}>
              {service.metrics.map((metric, index) => (
                <li
                  className={styles.sparkCell}
                  key={metric.label}
                  style={
                    {
                      "--spark-accent": `var(--series-${(index % 4) + 1})`,
                    } as CSSProperties
                  }
                >
                  <Sparkline
                    data={metric.spark ?? [metric.value]}
                    label={translate(metric.label)}
                    value={`${metric.value}${metric.suffix ?? ""}`}
                    change={metric.change ? translate(metric.change) : metric.change}
                    tone="accent"
                    color={`var(--series-${(index % 4) + 1})`}
                    area
                    width={280}
                    height={76}
                  />
                  <p className={styles.sparkNote}>{translate(metric.context)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* ----------------------------------------------- numbers as progress */
    case "progress":
      return (
        <section className={styles.metrics} aria-labelledby={`${service.slug}-metrics`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-metrics`}>{translate(service.metricsTitle)}</h2>
              <p>
                {translate("Where the practice stands at the end of the engagement, and how far each habit has travelled from where it started.")}
              </p>
            </header>
            <ul className={styles.progressList}>
              {service.metrics.map((metric, index) => (
                <li
                  className={styles.progressRow}
                  key={metric.label}
                  style={{
                    "--row-accent": `var(--series-${(index % 4) + 1})`,
                  } as CSSProperties}
                >
                  <div className={styles.progressCopy}>
                    <h3>{translate(metric.label)}</h3>
                    <p>
                      {translate(metric.context)}
                      {metric.change ? ` · ${translate(metric.change)}` : ""}
                    </p>
                  </div>
                  <Progress
                    value={metric.value}
                    label={translate(metric.label)}
                    showValue
                    color={`var(--series-${(index % 4) + 1})`}
                    className={styles.progressBar}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* ----------------------------------------------------- targets as gauges */
    case "slo":
      return (
        <section className={styles.metrics} aria-labelledby={`${service.slug}-metrics`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-metrics`}>{translate(service.metricsTitle)}</h2>
              <p>
                {translate("Every number below is a target we agree with the business first, then hold ourselves to.")}
              </p>
            </header>
            <ul className={styles.gaugeGrid}>
              {service.metrics.map((metric, index) => (
                <li key={metric.label} className={styles.gaugeCell}>
                  <Gauge
                    value={metric.value}
                    label={translate(metric.label)}
                    detail={`${translate(metric.context)} · ${metric.change ? translate(metric.change) : ""}`}
                    tone="accent"
                    color={`var(--gauge-series-${(index % 4) + 1})`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* ------------------------------------------------------ latency trends */
    case "lineChart": {
      const chart = service.charts?.line;
      if (!chart) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-chart`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-chart`}>{translate("The trend we are asked for")}</h2>
              <p>
                {translate("One week of real traffic, measured the way the service is actually observed rather than the way it is reported.")}
              </p>
            </header>
            <div className={styles.chartPanel}>
              <LineChart
                label={translate(chart.label)}
                unit={translate(chart.unit)}
                series={chart.series.map((line, index) => ({
                  ...line,
                  label: translate(line.label),
                  color: line.color ?? `var(--series-${index + 1})`,
                }))}
                data={chart.data.map((item) => ({ ...item, label: translate(item.label) }))}
                height={280}
                categoryLabel={translate("Week")}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ------------------------------------------------------ pipeline history */
    case "barChart": {
      const chart = service.charts?.bar;
      if (!chart) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-chart`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-chart`}>{translate("What the first fortnight looked like")}</h2>
              <p>
                {translate("The median time from commit to production, day by day, measured on real changes rather than in a rehearsal.")}
              </p>
            </header>
            <div className={styles.chartPanel}>
              <BarChart
                label={translate(chart.label)}
                period={translate(chart.period)}
                unit={translate(chart.unit)}
                data={chart.data.map((item) => ({ ...item, label: translate(item.label) }))}
                categoryLabel={translate("Day")}
                averageLabel={translate("Daily average")}
                averageShortLabel={translate("Avg")}
                highestLabel={translate("Highest")}
                lowestLabel={translate("Lowest")}
                exploreLabel={translate("explore by")}
                valueLabel={translate("Total")}
                height={240}
                color="var(--series-1)"
                accentColor="var(--series-2)"
              />
            </div>
          </div>
        </section>
      );
    }

    /* --------------------------------------------------------- effort split */
    case "donut": {
      const chart = service.charts?.donut;
      if (!chart) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-chart`}>
          <div className={`container ${styles.chartInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-chart`}>{translate("Where the effort actually goes")}</h2>
              <p>
                {translate("A security programme is mostly plumbing. This is the split we plan against, and the order we build it in.")}
              </p>
            </header>
            <div className={styles.chartPanel}>
              <DonutChart
                label={translate(chart.label)}
                data={chart.data.map((item, index) => ({
                  ...item,
                  label: translate(item.label),
                  color: `var(--series-${(index % 6) + 1})`,
                }))}
                unit="%"
                totalLabel={translate("Share of effort")}
                size={240}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ------------------------------------------------------ incident year */
    case "heatmap": {
      const chart = service.charts?.heatmap;
      if (!chart) return null;
      return (
        <section className={styles.chartSection} aria-labelledby={`${service.slug}-chart`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-chart`}>{translate("A year of pressure")}</h2>
              <p>
                {translate("Every square is a day. The darker the square, the more of the team's attention went into unplanned work that day.")}
              </p>
            </header>
            <div className={styles.heatmapPanel}>
              <ActivityHeatmap
                label={translate(chart.label)}
                period={translate(chart.period)}
                days={chart.days}
                locale={locale}
                lessLabel={translate("Less")}
                moreLabel={translate("More")}
                unit={{ one: translate("alert"), other: translate("alerts") }}
                color="var(--heatmap-leaf)"
                className={styles.leafHeatmap}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ---------------------------------------------------- comparison table */
    case "comparison":
      return (
        <section className={styles.comparison} aria-labelledby={`${service.slug}-comparison`}>
          <div className="container">
            <ComparisonTable
              title={translate(service.comparison.title)}
              description={translate(service.comparison.description)}
              columns={service.comparison.columns.map((column) => ({
                ...column,
                name: translate(column.name),
                caption: column.caption ? translate(column.caption) : column.caption,
              }))}
              sections={service.comparison.sections.map((section) => ({
                ...section,
                title: translate(section.title),
                rows: section.rows.map((row) => ({
                  ...row,
                  feature: translate(row.feature),
                  hint: row.hint ? translate(row.hint) : row.hint,
                  values: Object.fromEntries(
                    Object.entries(row.values).map(([key, value]) => [
                      key,
                      typeof value === "string" ? translate(value) : value,
                    ]),
                  ),
                })),
              }))}
              cta={{ label: translate("Talk to our team"), href: "/contact/" }}
              labels={{
                included: translate("Included"),
                partial: translate("Partial"),
                notIncluded: translate("Not included"),
                differencesOnly: translate("Only differences"),
                feature: translate("Feature"),
                showingAll: translate("Showing all rows"),
                showingDifferences: translate("Showing only rows that differ"),
                compareWith: translate("Compare"),
                with: translate("with"),
              }}
              className={styles.comparisonTable}
            />
          </div>
        </section>
      );

    /* --------------------------------------------------- engagement models */
    case "engagement":
      return (
        <section className={styles.engagement} aria-labelledby={`${service.slug}-engagement`}>
          <div className={`container ${styles.engagementInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-engagement`}>{translate(service.engagementTitle)}</h2>
              <p>{translate(service.engagementIntro)}</p>
            </header>
            <RadioCards
              options={service.engagement.map((stage) => ({
                value: stage.value,
                label: translate(stage.label),
                description: translate(stage.description),
                meta: translate(stage.meta),
              }))}
              layout="grid"
              minColumnWidth={220}
              selectOnHover
              className={styles.engagementCards}
            />
          </div>
        </section>
      );

    /* ------------------------------------------------------- the four stages */
    case "stepper":
      return (
        <section className={styles.stepperSection} aria-labelledby={`${service.slug}-stepper`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-stepper`}>{translate(service.engagementTitle)}</h2>
              <p>{translate(service.engagementIntro)}</p>
            </header>
            <div className={styles.stepperPanel}>
              <Stepper
                label={translate("Engagement stages")}
                current={0}
                details="all"
                steps={service.engagement.map((stage) => ({
                  id: stage.value,
                  label: translate(stage.label),
                  description: `${translate(stage.description.replace(/[.\s]+$/, ""))} · ${translate(stage.meta)}`,
                }))}
              />
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------------------------- method */
    case "approach":
      return (
        <section className={styles.approach} aria-labelledby={`${service.slug}-approach`}>
          <div className={`container ${styles.sectionInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-approach`}>{translate(service.approachTitle)}</h2>
              <p>{translate(service.approachIntro)}</p>
            </header>
            <Timeline
              items={service.approach.map((step) => ({
                title: translate(step.title),
                description: translate(step.description),
              }))}
              color="var(--fg)"
              distance={18}
              className={styles.processTimeline}
            />
          </div>
        </section>
      );

    /* ------------------------------------------ the method, as a plain rail */
    case "approachRail":
      return (
        <section className={styles.approach} aria-labelledby={`${service.slug}-approach`}>
          <div className={`container ${styles.sectionInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-approach`}>{translate(service.approachTitle)}</h2>
              <p>{translate(service.approachIntro)}</p>
            </header>
            <ol className={styles.approachRail}>
              {service.approach.map((step, index) => (
                <li className={styles.approachStop} key={step.title}>
                  <span className={styles.approachNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{translate(step.title)}</h3>
                    <p>{translate(step.description)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    /* -------------------------------------------------------------- tools */
    case "tools":
      return (
        <section className={styles.tools} aria-labelledby={`${service.slug}-tools`}>
          <div className={`container ${styles.sectionInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-tools`}>{translate(service.toolsTitle)}</h2>
              <p>{translate(service.toolsIntro)}</p>
            </header>
            <ul className={styles.toolGrid}>
              {service.tools.map((tool) => (
                <li key={translate(tool.name)}>
                  <HoverCard
                    side="top"
                    content={
                      <div className={styles.toolPreview}>
                        <strong>{translate(tool.name)}</strong>
                        <span>{translate(tool.category)}</span>
                        <p>{translate(tool.note)}</p>
                      </div>
                    }
                  >
                    <span className={styles.toolName}>{translate(tool.name)}</span>
                  </HoverCard>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    /* ------------------------------------------------------- tools as chips */
    case "toolChips":
      return (
        <section className={styles.tools} aria-labelledby={`${service.slug}-tools`}>
          <div className={`container ${styles.sectionInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-tools`}>{translate(service.toolsTitle)}</h2>
              <p>{translate(service.toolsIntro)}</p>
            </header>
            <div className={styles.chipPanel}>
              <ToolsChipFilter
                label={translate("Filter the toolchain by category")}
                options={service.tools.map((tool) => ({
                  value: tool.category,
                  label: translate(tool.category),
                }))}
              />
              <ul className={styles.chipLegend}>
                {service.tools.map((tool) => (
                  <li key={translate(tool.name)}>
                    <strong>{translate(tool.name)}</strong>
                    <span>{translate(tool.note)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );

    /* ------------------------------------------------------------- slides */
    case "slides": {
      const slides = service.slides ?? [];
      if (!slides.length) return null;
      return (
        <section className={styles.slideSection} aria-labelledby={`${service.slug}-slides`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-slides`}>{translate("How the work actually runs")}</h2>
              <p>
                {translate("The engagement is not one long meeting. It is a short sequence with a clear shape.")}
              </p>
            </header>
            <div className={styles.slideDeck}>
              <Carousel label={translate("How the engagement runs")}>
                {slides.map((slide) => (
                  <article className={styles.slideCard} key={slide.title}>
                    <Badge tone="neutral" size="sm" pill className={styles.slideTag}>
                      {translate(slide.tag)}
                    </Badge>
                    <h3>{translate(slide.title)}</h3>
                    <p>{translate(slide.body)}</p>
                  </article>
                ))}
              </Carousel>
            </div>
          </div>
        </section>
      );
    }

    /* -------------------------------------- the sequence, one card at a time */
    case "expand": {
      const slides = service.slides ?? [];
      if (!slides.length) return null;
      return (
        <section className={styles.slideSection} aria-labelledby={`${service.slug}-slides`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-slides`}>{translate("How the work actually runs")}</h2>
              <p>
                {translate("Open each step to see what it covers. The order matters more than the length of any one of them.")}
              </p>
            </header>
            <div className={styles.expandStack}>
              {slides.map((slide) => (
                <ExpandableCard
                  key={slide.title}
                  title={translate(slide.title)}
                  description={translate(slide.tag)}
                  className={styles.expandCard}
                >
                  <p>{translate(slide.body)}</p>
                </ExpandableCard>
              ))}
            </div>
          </div>
        </section>
      );
    }

    /* ----------------------------------------------------------- checklist */
    case "checklist": {
      const checklist = service.checklist;
      if (!checklist) return null;
      return (
        <section className={styles.checklistSection} aria-labelledby={`${service.slug}-checklist`}>
          <div className="container">
            <header className={styles.sectionHeadingStandalone}>
              <h2 id={`${service.slug}-checklist`}>{translate(checklist.title)}</h2>
              <p>
                {translate("Tick each item as it lands. Nothing here needs a meeting to agree — it is the shape of the first month.")}
              </p>
            </header>
            <div className={styles.checklistPanel}>
              <OnboardingChecklist
                title={translate("Delivery plan")}
                doneTitle={translate(checklist.doneTitle)}
                steps={checklist.steps.map((step) => ({ ...step, title: translate(step.title) }))}
                className={styles.devsecChecklist}
              />
            </div>
          </div>
        </section>
      );
    }

    /* ---------------------------------------------------------- use cases */
    case "useCases":
      if (!service.useCases?.length) return null;
      return (
        <section className={styles.useCases} aria-labelledby={`${service.slug}-use-cases`}>
          <div className={`container ${styles.useCasesInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-use-cases`}>{translate("Where this applies")}</h2>
              <p>
                {translate("Swipe through the situations this work is usually hired for. Most engagements start from one of these and then find their own shape.")}
              </p>
            </header>
            <UseCaseDeck
              items={service.useCases.map((useCase) => ({ ...useCase, title: translate(useCase.title), description: translate(useCase.description) }))}
              labels={{ left: translate("Not us"), right: translate("This one") }}
              outcomes={{ left: translate("Skipped"), right: translate("Saved") }}
              label={translate("Use cases")}
              className={styles.cardStack}
            />
          </div>
        </section>
      );

    /* ------------------------------------------------ where this applies */
    case "scenarioGrid": {
      const useCases = service.useCases ?? [];
      if (!useCases.length) return null;
      return (
        <section className={styles.useCases} aria-labelledby={`${service.slug}-use-cases`}>
          <div className={`container ${styles.useCasesInner}`}>
            <header className={styles.sectionHeading}>
              <h2 id={`${service.slug}-use-cases`}>{translate("Where this applies")}</h2>
              <p>
                {translate("The situations this work is usually hired for. Most engagements start from one of them and then find their own shape.")}
              </p>
            </header>
            <ul className={styles.scenarioGrid}>
              {useCases.map((useCase, index) => (
                <li className={styles.scenarioCard} key={useCase.title}>
                  <span className={styles.capabilityIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{translate(useCase.title)}</h3>
                  <p>{translate(useCase.description)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    }

    /* --------------------------------------------------------------- faq */
    case "faq":
      return (
        <section className={styles.faq} aria-labelledby={`${service.slug}-faq`}>
          <div className="container">
            <FaqSection
              variant={service.faqVariant ?? "accordion"}
              title={translate(service.faqTitle)}
              description={translate("The questions teams ask us most often, and the short answers we give.")}
              items={service.faq.map((entry) => ({
                question: translate(entry.question),
                answer: translate(entry.answer),
              }))}
              contact={{
                label: translate("Ask us directly"),
                description: translate("If your question is not here, we would rather hear it."),
                href: "/contact/",
              }}
              translate={translate}
              className={styles.faqSection}
            />
          </div>
        </section>
      );

    /* --------------------------------------------------------------- cta */
    case "cta":
      return (
        <section className={styles.cta} aria-labelledby={`${service.slug}-cta`}>
          <div className="container">
            <CtaSection
              variant={service.ctaVariant ?? "split"}
              title={translate(service.cta.title)}
              description={translate(service.cta.description)}
              primaryAction={{ ...service.cta.primary, label: translate(service.cta.primary.label) }}
              secondaryAction={{ ...service.cta.secondary, label: translate(service.cta.secondary.label) }}
              points={service.cta.points.map((point) => translate(point))}
              note={translate("A reply within one working day")}
              translate={translate}
              className={styles.ctaSection}
            />
          </div>
        </section>
      );

    default:
      return null;
  }
}
