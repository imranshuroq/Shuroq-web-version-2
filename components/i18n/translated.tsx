"use client";

import * as React from "react";

import { useLanguage } from "./language-provider";

/**
 * Renders one translated string.
 *
 * Server components cannot read the language, which lives in the browser.
 * This is the client boundary that lets a server component show a translated
 * string anyway: it mounts on the server with the English text, so the markup
 * matches, and swaps to the chosen language on the client.
 */
export function Translated({
  k,
  as: Tag = "span",
  ...rest
}: { k: string; as?: React.ElementType } & React.HTMLAttributes<HTMLElement>) {
  const { t } = useLanguage();
  return <Tag {...rest}>{t(k)}</Tag>;
}
