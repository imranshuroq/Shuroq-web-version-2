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
  const closeTimer = React.useRef<number | null>(null);
  const current = localeList.find((entry) => entry.code === locale) ?? localeList[0];

  const cancelClose = React.useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeNow = React.useCallback(() => {
    cancelClose();
    setOpen(false);
  }, [cancelClose]);

  /* The menu bar opens its panels as soon as the pointer lands on the
     trigger, and closes them when it leaves the bar. The picker mirrors that:
     hover opens it, and leaving schedules the same close with a short grace
     period so the pointer can cross the gap into the panel. */
  const hoverHandlers =
    variant === "bar"
      ? {
          onPointerEnter: () => {
            cancelClose();
            setOpen(true);
          },
          onPointerLeave: () => {
            cancelClose();
            closeTimer.current = window.setTimeout(() => setOpen(false), 140);
          },
        }
      : {};

  React.useEffect(() => cancelClose, [cancelClose]);

  /* A tap outside the picker closes it, the way a tap outside the bar closes
     a dropdown in it. */
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) closeNow();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNow();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeNow]);

  const choose = (next: (typeof localeList)[number]["code"]) => {
    setLocale(next);
    closeNow();
  };

  return (
    <div className={styles.root} data-variant={variant} ref={rootRef} {...hoverHandlers}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          cancelClose();
          setOpen(true);
        }}
        onFocus={
          variant === "bar"
            ? () => {
                cancelClose();
                setOpen(true);
              }
            : undefined
        }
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 54, bounce: 0 }}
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
