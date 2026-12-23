"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { useLanguage } from "./language-provider";
import { localeList } from "./translations";
import styles from "./language-switcher.module.css";

/**
 * The language picker.
 *
 * It sits in two places, so it takes the shape of wherever it is placed:
 * `bar` is the compact control in the glass pill, `menu` is the full-width
 * row at the foot of the mobile menu.
 */
export function LanguageSwitcher({ variant = "bar" }: { variant?: "bar" | "menu" }) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const current = localeList.find((entry) => entry.code === locale) ?? localeList[0];

  /* A tap outside the picker closes it, the way a tap outside the bar closes
     a dropdown in it. */
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const choose = (next: (typeof localeList)[number]["code"]) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div className={styles.root} data-variant={variant} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("lang.label")}
      >
        <Globe size={16} strokeWidth={2} aria-hidden="true" />
        {variant === "menu" && (
          <span className={styles.menuLabel}>{t("lang.label")}</span>
        )}
        <span className={styles.name}>{current.nativeName}</span>
        <ChevronDown
          size={14}
          strokeWidth={2.5}
          aria-hidden="true"
          className={styles.chevron}
          data-open={open ? "true" : undefined}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            key="language-menu"
            className={styles.menu}
            role="listbox"
            aria-label={t("lang.choose")}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {localeList.map((entry) => (
              <li key={entry.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={entry.code === locale}
                  className={styles.option}
                  data-active={entry.code === locale ? "true" : undefined}
                  onClick={() => choose(entry.code)}
                  lang={entry.code}
                >
                  <span className={styles.nativeName}>{entry.nativeName}</span>
                  {entry.code === locale && (
                    <Check size={14} strokeWidth={2.5} aria-hidden="true" className={styles.check} />
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LanguageSwitcher;
