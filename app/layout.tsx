import { withBasePath } from "@/lib/base-path";

import type { Metadata } from "next";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { languageScript } from "@/components/i18n/language-script";
import { Agentation } from "agentation";

export const metadata: Metadata = {
  title: "Shuroq — Tech Redefined",
  description: "Empowering businesses with cutting-edge technology solutions, cloud infrastructure, and digital transformation services.",
  icons: {
    icon: withBasePath("/branding/brand-icon.png"),
    apple: withBasePath("/branding/brand-icon.png"),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    /* The language is a browser preference, so the server always sends `en`.
       The inline script below puts the stored choice on <html> before the
       first paint; suppressHydrationWarning covers the difference between
       the two. */
    <html lang="en" dir="ltr" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <LanguageProvider>
            <SmoothScroll />
            {children}
            {process.env.NODE_ENV === "development" && (
              <Agentation endpoint="http://localhost:4747" />
            )}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}