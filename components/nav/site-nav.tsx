"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import {
  MotionNavigationMenu,
  MotionNavigationMenuContent,
  MotionNavigationMenuItem,
  MotionNavigationMenuLink,
  MotionNavigationMenuList,
  MotionNavigationMenuTrigger,
} from "@/components/unlumen-ui/motion-navigation-menu";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { ThemeSwitch, type ThemeSwitchVariant } from "@/components/arc/theme-switch/theme-switch";
import { useBackdropTone } from "@/hooks/use-backdrop-tone";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";

export default function SiteNav() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const navRef = React.useRef<HTMLDivElement>(null);
  // next-themes only knows the stored theme after hydration. Render the
  // default (dark) on the server and on the first client frame so the switch
  // icon never mismatches; the stored value applies on the next frame.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const theme: "light" | "dark" = mounted && resolvedTheme === "light" ? "light" : "dark";
  const { tone, ready: toneReady } = useBackdropTone(navRef, theme);
  const pathname = usePathname();

  /* The mobile menu, and which section of it is open. Only one section is
     open at a time, the way one dropdown is open at a time in the bar.

     The page it was opened on is kept with it, so moving to another page
     closes the menu by itself: the menu is only open on the page it was
     opened from. That keeps the menu from having to be closed by an
     effect, which would paint it one frame after the page has moved on. */
  const [mobileMenu, setMobileMenu] = React.useState<{
    open: boolean;
    section: string | null;
    path: string;
  }>({ open: false, section: null, path: pathname });

  const mobileOnThisPage = mobileMenu.path === pathname;
  const mobileOpen = mobileOnThisPage && mobileMenu.open;
  const mobileSection = mobileOnThisPage ? mobileMenu.section : null;

  const setMobileOpen = React.useCallback(
    (open: boolean) =>
      setMobileMenu((current) => ({
        open,
        section: open ? current.section : null,
        path: pathname,
      })),
    [pathname],
  );

  /* Opens a section of the menu, or closes it when it is already open. */
  const toggleMobileSection = React.useCallback(
    (section: string) =>
      setMobileMenu((current) => ({
        ...current,
        section: current.section === section ? null : section,
      })),
    [],
  );

  /* A tap outside the menu closes it, the way a tap outside the bar closes
     a dropdown on a wide screen. */
  React.useEffect(() => {
    if (!mobileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.parentElement?.contains(event.target as Node)) {
        setMobileMenu((current) => ({ ...current, open: false, section: null }));
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobileOpen]);

  // The switch only reports the change. Stamp the variant on <html> so the
  // matching snapshot animation in globals.css runs, then clear it.
  const themeTransition = React.useRef<ReturnType<typeof document.startViewTransition> | null>(null);
  const changeTheme = (next: "light" | "dark", variant: ThemeSwitchVariant, trigger: HTMLElement) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) {
      setTheme(next);
      return;
    }
    const { left, top, width, height } = trigger.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--x", `${left + width / 2}px`);
    root.style.setProperty("--y", `${top + height / 2}px`);
    root.dataset.themeMotion = variant;
    themeTransition.current?.skipTransition();
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    themeTransition.current = transition;
    // A skipped transition rejects `ready`; handle it so a fast double press
    // never surfaces an unhandled AbortError.
    void transition.ready.catch(() => {});
    void transition.updateCallbackDone.catch(() => {});
    const clear = () => {
      if (themeTransition.current !== transition) return;
      themeTransition.current = null;
      delete root.dataset.themeMotion;
    };
    void transition.finished.then(clear, clear);
  };

  /* The About Us menu. Contact Us lives under Resources instead, since it is
     the way into a conversation rather than a page about the company. */
  const companyLinks = [
    { href: "/about/", label: t("nav.aboutus") },
    { href: "/careers/", label: t("nav.careers") },
    { href: "/shuroq-way/", label: t("nav.shuroqway") },
  ];

  const serviceGroups = [
    {
      title: t("nav.group.services"),
      links: [
        { href: "/services/", label: t("nav.allservices") },
        { href: "/cutting-edge", label: t("nav.cuttingedge") },
        { href: "/assurance/", label: t("nav.assurance") },
        { href: "/automate", label: t("nav.automate") },
        { href: "/data-analytics/", label: t("nav.dataanalytics") },
      ],
    },
    {
      title: t("nav.group.industries"),
      links: [
        { href: "/industries/", label: t("nav.industries") },
        { href: "/industries/telecom/", label: t("nav.telecom") },
        { href: "/industries/automotive/", label: t("nav.automotive") },
        { href: "/industries/bfsi/", label: t("nav.bfsi") },
        { href: "/industries/healthcare/", label: t("nav.healthcare") },
        { href: "/industries/finance/", label: t("nav.finance") },
      ],
    },
    {
      title: t("nav.group.productengineering"),
      links: [
        { href: "/product-engineering/", label: t("nav.productengineering") },
        { href: "/cloud-native/", label: t("nav.cloudnative") },
      ],
    },
    {
      title: t("nav.group.platformengineering"),
      links: [
        { href: "/platformengineering/", label: t("nav.platformengineering") },
        { href: "/ci-cd-dev/", label: t("nav.cicddev") },
      ],
    },
    {
      title: t("nav.group.sre"),
      links: [
        { href: "/sre-consultancy/", label: t("nav.sreconsultancy") },
      ],
    },
    {
      title: t("nav.group.observability"),
      links: [
        { href: "/devsec-ops/", label: t("nav.devsecops") },
        { href: "/observability-consult/", label: t("nav.observability") },
      ],
    },
  ];

  /* The three Shuroq products. Only the products that have a live page get
     one here: Shuroqx and Nizam still carry the pages they were launched
     with, and Rise has its own. */
  const marketplaceLinks = [
    { href: "/botkube", label: t("nav.shuroqx") },
    { href: "/kubernetes-services", label: t("nav.nizam") },
    { href: "/rise", label: t("nav.rise") },
  ];

  /* Blogs, events and rubrics, with Contact Us at the end: it is the way
     into a conversation with the team. */
  const resourcesLinks = [
    { href: "/blogs", label: t("nav.blogs") },
    { href: "/events", label: t("nav.events") },
    { href: "/skill-rubrics", label: t("nav.skillrubrics") },
    { href: "/contact/", label: t("nav.contact") },
  ];

  return (
    <nav className="nav">
      <LiquidGlass
        ref={navRef}
        data-tone={tone ?? undefined}
        data-tone-ready={toneReady ? "true" : "false"}
        blur={6}
        className="nav-container nav-glass flex items-center justify-between h-12 w-[calc(100vw-32px)] max-w-[900px] mx-auto mb-3 rounded-full"
        style={{ padding: "0 16px" }}
      >
        {/* Brand on the left (desktop and mobile); the matching flex on the
            right keeps the desktop menu optically centred in the bar. */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <BrandLockup />
        </div>

        {/* Desktop motion menu. Below 1024px the triggers no longer fit on one
            row, so the panel menu takes over instead of wrapping. */}
        <div className="hidden lg:flex" style={{ justifyContent: "center" }}>
          <MotionNavigationMenu
            viewportClassName="border-none shadow-none"
            springStiffness={350}
            springDamping={54}
            springBounce={0}
          >
            <MotionNavigationMenuList>
              {/* Home — standalone link, kept separate from the About Us menu */}
              <MotionNavigationMenuItem value="home">
                <MotionNavigationMenuLink
                  href="/"
                  className="inline-flex h-9 items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-neutral-900 hover:text-neutral-900 focus:text-neutral-900"
                >
                  {t("nav.home")}
                </MotionNavigationMenuLink>
              </MotionNavigationMenuItem>

              {/* About Us */}
              <MotionNavigationMenuItem value="about">
                <MotionNavigationMenuTrigger>{t("nav.aboutus")}</MotionNavigationMenuTrigger>
                <MotionNavigationMenuContent>
                  <div className="nav-menu-column">
                    {companyLinks.map((l) => (
                      <MotionNavigationMenuLink key={l.href} href={l.href}>
                        <span style={{ fontSize: 15 }}>{l.label}</span>
                      </MotionNavigationMenuLink>
                    ))}
                  </div>
                </MotionNavigationMenuContent>
              </MotionNavigationMenuItem>

              {/* Services */}
              <MotionNavigationMenuItem value="services">
                <MotionNavigationMenuTrigger>{t("nav.services")}</MotionNavigationMenuTrigger>
                <MotionNavigationMenuContent>
                  <div className="nav-services-grid">
                    {serviceGroups.map((g) => (
                      <div key={g.title} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                          {g.title}
                        </span>
                        {g.links.map((l) => (
                          <MotionNavigationMenuLink key={l.href} href={l.href}>
                            <span style={{ fontSize: 13 }}>{l.label}</span>
                          </MotionNavigationMenuLink>
                        ))}
                      </div>
                    ))}
                  </div>
                </MotionNavigationMenuContent>
              </MotionNavigationMenuItem>

              {/* Products (formerly Marketplace) */}
              <MotionNavigationMenuItem value="marketplace">
                <MotionNavigationMenuTrigger>{t("nav.products")}</MotionNavigationMenuTrigger>
                <MotionNavigationMenuContent>
                  <div className="nav-menu-column">
                    {marketplaceLinks.map((l) => (
                      <MotionNavigationMenuLink key={l.href} href={l.href}>
                        <span style={{ fontSize: 15 }}>{l.label}</span>
                      </MotionNavigationMenuLink>
                    ))}
                  </div>
                </MotionNavigationMenuContent>
              </MotionNavigationMenuItem>

              {/* Resources */}
              <MotionNavigationMenuItem value="resources">
                <MotionNavigationMenuTrigger>{t("nav.resources")}</MotionNavigationMenuTrigger>
                <MotionNavigationMenuContent>
                  <div className="nav-menu-column">
                    {resourcesLinks.map((l) => (
                      <MotionNavigationMenuLink key={l.href} href={l.href}>
                        <span style={{ fontSize: 15 }}>{l.label}</span>
                      </MotionNavigationMenuLink>
                    ))}
                  </div>
                </MotionNavigationMenuContent>
              </MotionNavigationMenuItem>

            </MotionNavigationMenuList>
          </MotionNavigationMenu>
        </div>

        {/* Right side: language + theme + mobile */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, justifyContent: "flex-end" }}>
          <span className="nav-language-toggle">
            <LanguageSwitcher variant="bar" />
          </span>

          <span className="nav-theme-toggle">
            <ThemeSwitch
              theme={theme}
              iconOnly
              variant="rise"
              onThemeChange={changeTheme}
            />
          </span>

          <button
            className="mobile-menu-btn lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </LiquidGlass>

      {/* The mobile menu. It is the same menu as the one in the bar: the same
          labels, the same chevrons, the same panels and the same links. It
          is laid out down the page instead of across it, because a bar of
          five menus does not fit on a phone. */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            data-slot="mobile-menu"
            className="mobile-menu lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-menu-inner">
              <Link href="/" className="mobile-menu-link mobile-menu-item">{t("nav.home")}</Link>

              {/* About Us */}
              <MobileMenuSection
                id="about"
                label={t("nav.aboutus")}
                open={mobileSection === "about"}
                onToggle={() => toggleMobileSection("about")}
              >
                <div className="nav-menu-column">
                  {companyLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="mobile-menu-link">
                      <span style={{ fontSize: 15 }}>{l.label}</span>
                    </Link>
                  ))}
                </div>
              </MobileMenuSection>

              {/* Services */}
              <MobileMenuSection
                id="services"
                label={t("nav.services")}
                open={mobileSection === "services"}
                onToggle={() => toggleMobileSection("services")}
              >
                <div className="nav-services-grid">
                  {serviceGroups.map((g) => (
                    <div key={g.title} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      <span className="mobile-menu-group-title">{g.title}</span>
                      {g.links.map((l) => (
                        <Link key={l.href} href={l.href} className="mobile-menu-link">
                          <span style={{ fontSize: 13 }}>{l.label}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </MobileMenuSection>

              {/* Products (formerly Marketplace) */}
              <MobileMenuSection
                id="marketplace"
                label={t("nav.products")}
                open={mobileSection === "marketplace"}
                onToggle={() => toggleMobileSection("marketplace")}
              >
                <div className="nav-menu-column">
                  {marketplaceLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="mobile-menu-link">
                      <span style={{ fontSize: 15 }}>{l.label}</span>
                    </Link>
                  ))}
                </div>
              </MobileMenuSection>

              {/* Resources */}
              <MobileMenuSection
                id="resources"
                label={t("nav.resources")}
                open={mobileSection === "resources"}
                onToggle={() => toggleMobileSection("resources")}
              >
                <div className="nav-menu-column">
                  {resourcesLinks.map((l) => (
                    <Link key={l.href} href={l.href} className="mobile-menu-link">
                      <span style={{ fontSize: 15 }}>{l.label}</span>
                    </Link>
                  ))}
                </div>
              </MobileMenuSection>

              {/* The language picker sits at the foot of the menu, under
                  Contact Us in Resources. */}
              <div className="mobile-menu-language">
                <LanguageSwitcher variant="menu" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/**
 * One section of the mobile menu.
 *
 * The row is the trigger, and it carries the same chevron the trigger in the
 * bar carries. The panel that opens below it holds the same links the
 * dropdown holds.
 */
function MobileMenuSection({
  label,
  open,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="mobile-menu-section">
      <button
        type="button"
        className="mobile-menu-item"
        aria-expanded={open}
        onClick={onToggle}
      >
        {label}
        <span className="mobile-menu-chevron" data-open={open ? "true" : undefined}>
          <ChevronDown size={15} strokeWidth={2.5} aria-hidden="true" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            className="mobile-menu-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-menu-panel-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
