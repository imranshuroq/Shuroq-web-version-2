"use client";

import { useMemo, useState } from "react";

import { Calendar } from "@/components/arc/calendar/calendar";
import { useLanguage } from "@/components/i18n/language-provider";
import { intlLocale } from "@/components/i18n/locale-intl";

import { shuroqEvents } from "./events-content";

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/**
 * The calendar and the session list share one selection, so picking a day
 * shows what is on it.
 */
export function EventsCalendar({ tr }: { tr?: (text: string) => string }) {
  const translate = tr ?? ((value: string) => value);
  const { locale } = useLanguage();
  const [selected, setSelected] = useState<Date | null>(null);

  const longFormat = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale[locale], {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    [locale],
  );

  const selectedKey = selected ? dateKey(selected) : null;
  const onDay = useMemo(
    () => shuroqEvents.filter((event) => event.date === selectedKey),
    [selectedKey],
  );

  return (
    <div>
      <Calendar
        showToday
        onChange={(date) => setSelected(date)}
        locale={intlLocale[locale]}
        translate={translate}
      />
      <div aria-live="polite">
        {selected ? (
          onDay.length > 0 ? (
            <ul style={{ display: "grid", gap: 10, margin: "20px 0 0", padding: 0, listStyle: "none" }}>
              {onDay.map((event) => (
                <li key={event.id}>
                  <strong style={{ display: "block", fontSize: 16, fontWeight: 500 }}>
                    {translate(event.title)}
                  </strong>
                  <span style={{ display: "block", marginTop: 4, color: "var(--text-secondary)", fontSize: 14 }}>
                    {translate(event.time)} {event.zone} · {translate(event.format)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ margin: "20px 0 0", color: "var(--text-secondary)", fontSize: 15 }}>
              {translate("No session on {date}.").replace(
                "{date}",
                longFormat.format(new Date(`${selectedKey}T00:00:00Z`)),
              )}
            </p>
          )
        ) : (
          <p style={{ margin: "20px 0 0", color: "var(--text-secondary)", fontSize: 15 }}>
            {translate("Pick a day to see what is on.")}
          </p>
        )}
      </div>
    </div>
  );
}
