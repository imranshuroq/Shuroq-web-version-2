/**
 * The content for the public legal routes: Privacy Policy, Terms of Service
 * and Account & Data Deletion.
 *
 * The keys are the English copy the pages render, so every string can be
 * translated through the site's per-page dictionaries
 * (`components/i18n/pages/legal-shared.ts`, `privacy.ts`, `terms.ts`,
 * `account-deletion.ts`). Keeping the copy in plain data also lets the pages
 * build their tables, filters and contents rails from one source.
 */

export type LegalNavKey = "privacy" | "terms" | "delete";

export interface LegalNavItem {
  key: LegalNavKey;
  label: string;
  href: string;
}

export interface LegalMetaItem {
  label: string;
  value: string;
  href?: string;
}

export interface LegalTocItem {
  id: string;
  code: string;
  label: string;
}

export const legalNavItems: LegalNavItem[] = [
  { key: "privacy", label: "Privacy Policy", href: "/privacy/" },
  { key: "terms", label: "Terms of Service", href: "/terms/" },
  { key: "delete", label: "Account Deletion", href: "/delete-account/" },
];

export const legalShared = {
  legalLabel: "Legal",
  tocTitle: "Contents",
  copyLabel: "Copy",
  copiedLabel: "Copied",
  backToTopLabel: "Back to top",
  contactLabel: "Contact Us",
  emailUsLabel: "Email Us",
  emailAddress: "support@shuroqx.com",
  footerTagline:
    "Technology Services & Digital Engineering Company. Empowering businesses with cutting-edge technology solutions.",
};

/* ── Privacy Policy ─────────────────────────────────────────────── */

export type PrivacyGroup = "all" | "identity" | "locationMedia" | "payments";

export const privacyMatrix = {
  title: "Data Collection & Third-Party Processing Summary",
  tocLabel: "Data Processing Summary",
  subtitle:
    "Overview of the categories of data processed by ShuroqX, why each is required, and the infrastructure partners involved.",
  headers: {
    category: "Data Category",
    purpose: "Purpose in ShuroqX",
    processor: "Service / Partner",
    retention: "Retention",
  },
  filters: [
    { key: "all", label: "All" },
    { key: "identity", label: "Identity & Auth" },
    { key: "locationMedia", label: "Location & AI Voice" },
    { key: "payments", label: "Payments" },
  ] as { key: PrivacyGroup; label: string }[],
  rows: [
    {
      id: "account-identity",
      icon: "identity",
      group: "identity" as const,
      category: "Account Identity",
      detail:
        "Full name, email address, phone number (+91), and profile role (client or specialist).",
      purpose:
        "Account creation, authentication (email, phone OTP, Google OAuth), and booking coordination.",
      processor:
        "ShuroqX Backend · Google OAuth · Message Central VerifyNow",
      retention: "Active lifetime + 10-day post-deletion grace period",
    },
    {
      id: "location",
      icon: "location",
      group: "locationMedia" as const,
      category: "Precise & Approximate Location",
      detail:
        "Device GPS coordinates (latitude/longitude) and saved service addresses.",
      purpose:
        "Matching nearby verified specialists, calculating real driving ETAs, and live arrival tracking during active jobs.",
      processor: "Ola Maps API · CARTO Basemaps",
      retention: "Active session & booking fulfillment records",
    },
    {
      id: "voice",
      icon: "voice",
      group: "locationMedia" as const,
      category: "Voice Audio (Optional)",
      detail:
        "Temporary microphone recordings captured only when you tap the AI voice button.",
      purpose:
        "Converting spoken English, Hindi, or Telugu requests into text for the AI service assistant.",
      processor: "Sarvam AI · Local Faster-Whisper Fallback",
      retention:
        "Processed transiently for transcription; text prompts stored in chat history",
    },
    {
      id: "files",
      icon: "files",
      group: "identity" as const,
      category: "Files & Documents (Optional)",
      detail:
        "Images or documents uploaded via device file picker during onboarding or profile setup.",
      purpose: "Specialist identity/skill verification and profile media.",
      processor: "ShuroqX Backend Storage",
      retention: "Until updated or account deletion",
    },
    {
      id: "payments",
      icon: "payments",
      group: "payments" as const,
      category: "Bookings & Payments",
      detail:
        "Service bookings, completion OTPs, transaction IDs, and payment status.",
      purpose:
        "Facilitating service fulfillment, Razorpay checkout/UPI verification, and refund handling.",
      processor: "Razorpay",
      retention:
        "Retained as required by applicable tax and financial regulations",
    },
  ],
};

export const privacySections = [
  {
    id: "scope",
    code: "01",
    title: "1. Scope and Data Controller",
    body: "This Privacy Policy explains how Shuroq Technologies (\"ShuroqX\", \"we\", \"our\", or \"us\") handles personal information across the ShuroqX web platform and the ShuroqX Android application (package com.shuroqtech.shuroqx). By accessing or creating an account on ShuroqX, you acknowledge the practices described in this policy.",
  },
  {
    id: "information-collected",
    code: "02",
    title: "2. Information We Collect",
    body: "We collect only the information needed to operate an AI-assisted local service marketplace: (a) Account and contact details such as your name, email address, and phone number; (b) Location data including device GPS coordinates (when permission is granted) and saved service addresses so we can match nearby specialists and display live arrival ETAs; (c) Voice audio recordings solely when you actively trigger the microphone in the AI assistant; (d) Photos or verification files you explicitly select via your device file picker; and (e) Booking history, chat messages with our AI assistant, ratings, and payment verification references.",
  },
  {
    id: "permissions",
    code: "03",
    title: "3. Device Permissions (Android & Web)",
    body: "On Android and modern browsers, ShuroqX requests device permissions only for clear product features: Location (ACCESS_FINE_LOCATION / ACCESS_COARSE_LOCATION) for specialist discovery and live tracking; Microphone (RECORD_AUDIO) for multilingual voice queries; and Camera / System File Picker for optional document or profile uploads. We do not access your contacts, SMS inbox, or background photo gallery without your explicit action, and you can revoke any permission at any time from your device settings.",
  },
  {
    id: "how-we-use",
    code: "04",
    title: "4. How We Use Your Information",
    body: "We process your information to: (a) authenticate your account securely via email/password, phone OTP, or Google Sign-In; (b) match you with available local specialists using AI intent routing and distance/ETA calculations; (c) manage booking lifecycles, job-completion OTP verification, and notifications; (d) process online payments and refunds through Razorpay; (e) prevent fraud, enforce rate limits, and maintain platform reliability; and (f) respond to customer support requests.",
  },
  {
    id: "third-parties",
    code: "05",
    title: "5. Third-Party Service Providers",
    body: "ShuroqX relies on specialized infrastructure providers strictly to deliver core app functionality: Google OAuth for optional Google sign-in; Message Central VerifyNow for SMS one-time passwords; Ola Maps and CARTO for geocoding, basemaps, and driving ETAs; Sarvam AI, Cloudflare/Google AI endpoints, and our self-hosted Whisper model for multilingual speech-to-text and assistant responses; and Razorpay for secure payment processing (ShuroqX does not store raw card numbers or UPI PINs). We do not sell your personal data to third-party advertisers or data brokers.",
  },
  {
    id: "cookies-sessions",
    code: "06",
    title: "6. Cookies, Local Storage & Mobile Sessions",
    body: "ShuroqX uses essential session cookies (such as shuroqx_session and NextAuth tokens) and local browser preferences (such as theme and language selection) to keep you signed in and preserve your English, Hindi, or Telugu preference across sessions. We do not run third-party advertising trackers.",
  },
  {
    id: "security",
    code: "07",
    title: "7. Data Security",
    body: "All traffic between the ShuroqX mobile app, web browser, and backend services is encrypted in transit using HTTPS/TLS. Passwords are hashed using bcrypt, API access uses short-lived signed JWT tokens, and sensitive credentials are never embedded in the Android application package.",
  },
  {
    id: "retention-deletion",
    code: "08",
    title: "8. Data Retention & Account Deletion",
    body: "You may delete your account at any time inside the app under Settings → Privacy → Delete Account, or follow the public instructions at /delete-account. When deletion is confirmed, your account is immediately deactivated for active login and enters a 10-day grace period during which you may restore it by signing in. After the 10-day grace window expires, archived credentials and personal profile data are permanently purged, except for transaction records required by law.",
  },
  {
    id: "children",
    code: "09",
    title: "9. Children's Privacy",
    body: "ShuroqX is intended for users aged 18 and older. We do not knowingly collect personal information from children under 18. If you believe a minor has provided personal data to ShuroqX, please contact support@shuroqx.com so we can promptly remove the account.",
  },
  {
    id: "contact",
    code: "10",
    title: "10. Contact & Policy Updates",
    body: "If you have questions about this Privacy Policy, data access requests, or deletion inquiries, contact Shuroq Technologies at support@shuroqx.com. We may update this Privacy Policy as our platform evolves, and the updated date at the top of this page will reflect the latest revision.",
  },
];

export const privacyCopy = {
  meta: {
    title: "Privacy Policy — ShuroqX",
    description:
      "How Shuroq Technologies collects, uses, protects, and deletes personal data across the ShuroqX web platform and Android app.",
  },
  eyebrow: "Legal & Data Protection",
  title: "Privacy Policy",
  subtitle:
    "How Shuroq Technologies collects, processes, and safeguards your data when you use ShuroqX.",
  clausesLabel: "Privacy Policy Clauses",
  overviewLabel: "Privacy at a Glance",
  overview: [
    {
      icon: "database",
      title: "What we collect",
      body: "Account details, location for nearby specialists, optional voice audio and uploads, and booking records.",
      linkLabel: "See data summary",
      href: "#data-summary",
    },
    {
      icon: "share",
      title: "Who processes it",
      body: "Infrastructure partners such as Google, Message Central, Ola Maps, Sarvam AI, and Razorpay process data only to run ShuroqX.",
      linkLabel: "View providers",
      href: "#third-parties",
    },
    {
      icon: "shield",
      title: "Your controls",
      body: "Revoke device permissions anytime, email us for data requests, or delete your account in-app or without the app.",
      linkLabel: "Account Deletion",
      href: "/delete-account/",
    },
  ],
  entity: "Shuroq Technologies",
  effectiveDate: "December 9, 2026",
  lastUpdated: "December 9, 2026",
  metaLabels: {
    entity: "Data Controller",
    effective: "Effective Date",
    updated: "Last Updated",
    contact: "Privacy Contact",
  },
  actions: {
    searchPlaceholder: "Filter clauses...",
    noMatches: "No matching clauses found.",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
  },
  deletionCallout: {
    title: "Account & Data Deletion",
    body: "Instructions for permanently deleting your ShuroqX customer or specialist account and associated personal data.",
    cta: "Account Deletion",
  },
  cta: {
    title: "Questions about your data?",
    body: "Reach the Shuroq privacy team for access requests, deletion help, or questions about this policy.",
    primaryLabel: "Email Privacy Team",
    secondaryLabel: "Contact Us",
  },
};

/* ── Terms of Service ───────────────────────────────────────────── */

export type TermsGroup = "all" | "core" | "payments" | "safety";

export const termsSections = [
  {
    id: "terms-acceptance",
    code: "01",
    group: "core" as const,
    title: "1. Acceptance of Terms",
    body: "By creating an account or using the ShuroqX platform, you agree to these Terms of Service. If you do not agree, please do not use the platform.",
  },
  {
    id: "terms-services",
    code: "02",
    group: "core" as const,
    title: "2. Services",
    body: "ShuroqX connects customers with verified home-service specialists (plumbing, electrical, AC repair, carpentry, cleaning, painting, massage, gardening, and more). We facilitate bookings and payments but do not guarantee the workmanship of individual specialists; issues with completed work should be raised through the app's review and support channels.",
  },
  {
    id: "terms-accounts",
    code: "03",
    group: "core" as const,
    title: "3. Accounts",
    body: "You are responsible for keeping your login credentials confidential and for all activity under your account. You must provide accurate profile information. One person may hold one customer account.",
  },
  {
    id: "terms-payments",
    code: "04",
    group: "payments" as const,
    title: "4. Bookings & Payments",
    body: "Bookings are confirmed based on specialist availability. Prices and ETAs shown are estimates from real specialist data and may vary. Payments are processed online or in cash as agreed. Completed-work OTPs confirm job completion and release payment.",
  },
  {
    id: "terms-cancellations",
    code: "05",
    group: "payments" as const,
    title: "5. Cancellations & Refunds",
    body: "Upcoming bookings can be cancelled before the specialist reaches you. Refunds, where applicable, are processed to the original payment method within 5-7 business days.",
  },
  {
    id: "terms-conduct",
    code: "06",
    group: "safety" as const,
    title: "6. Specialist Conduct",
    body: "Specialists agree to provide services in a professional manner, honor accepted bookings, and maintain the quality reflected in their profile. Violations may lead to suspension or removal.",
  },
  {
    id: "terms-acceptable-use",
    code: "07",
    group: "safety" as const,
    title: "7. Acceptable Use",
    body: "You agree not to misuse the platform: no fraudulent bookings, harassment, abusive language, or attempts to transact outside the platform's payment flow.",
  },
  {
    id: "terms-ip",
    code: "08",
    group: "core" as const,
    title: "8. Intellectual Property",
    body: "All platform content, branding, and software are the property of ShuroqX. You may not copy, modify, or redistribute them without written permission.",
  },
  {
    id: "terms-liability",
    code: "09",
    group: "payments" as const,
    title: "9. Limitation of Liability",
    body: "ShuroqX is a marketplace facilitator. To the maximum extent permitted by law, ShuroqX is not liable for indirect or consequential damages arising from services booked through the platform.",
  },
  {
    id: "terms-deletion",
    code: "10",
    group: "safety" as const,
    title: "10. Account Deletion",
    body: "You may delete your account at any time from Settings. Deletion requires verification via a one-time code sent to your registered email, after which your data is permanently removed.",
  },
  {
    id: "terms-changes",
    code: "11",
    group: "safety" as const,
    title: "11. Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the revised terms.",
  },
];

export const termsCopy = {
  meta: {
    title: "Terms of Service — ShuroqX",
    description:
      "Terms of Service governing customer bookings, specialist conduct, payments, and account deletion on ShuroqX.",
  },
  eyebrow: "Platform Agreement",
  title: "Terms of Service",
  subtitle:
    "Clear rules, responsibilities, and service standards governing ShuroqX.",
  highlightsLabel: "Key Clauses",
  clausesLabel: "Terms of Service Clauses",
  noticeLabel: "Agreement Summary",
  noticeBody:
    "By creating an account or using the ShuroqX platform, you agree to these Terms of Service. If you do not agree, please do not use the platform.",
  entity: "Shuroq Technologies",
  updatedDate: "August 2026",
  metaLabels: {
    entity: "Data Controller",
    updated: "Last Updated",
    contact: "Privacy Contact",
  },
  filters: [
    { key: "all", label: "All" },
    { key: "core", label: "Core Service" },
    { key: "payments", label: "Payments & Refunds" },
    { key: "safety", label: "Conduct & Deletion" },
  ] as { key: TermsGroup; label: string }[],
  actions: {
    readClause: "Jump to clause",
    searchPlaceholder: "Filter clauses...",
    noMatches: "No matching clauses found.",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
  },
  footerNote: "Questions about these terms? Email",
  cta: {
    title: "Questions about these terms?",
    body: "Contact the Shuroq team for clarification on bookings, payments, or platform conduct.",
    primaryLabel: "Email Us",
    secondaryLabel: "Contact Us",
  },
};

/* ── Account & Data Deletion ────────────────────────────────────── */

export type StageGroup = "all" | "immediate" | "grace" | "permanent";

export const deleteContent = {
  inApp: {
    title: "Option 1: Delete Directly Inside the App or Website (Fastest)",
    tocLabel: "In-App Deletion",
    description:
      "If you still have access to your ShuroqX account, you can initiate deletion immediately with verified confirmation.",
    steps: [
      "Open the ShuroqX Android app or visit the web platform and sign in to your account.",
      "Navigate to Dashboard → Settings → Privacy & Security.",
      "Scroll to the Delete Account section and select Delete.",
      "Choose whether to delete your customer account, specialist profile, or both, and complete confirmation (email OTP or confirmation prompt).",
      "Your account is immediately disabled for public use and bookings.",
    ],
    ctaFallback: "Request deletion by email",
  },
  uninstalled: {
    title: "Option 2: Request Deletion Without the App Installed",
    tocLabel: "Email Request",
    description:
      "If you have already uninstalled the ShuroqX Android app or cannot access your login, you can request deletion via email without signing in.",
    instructionsTitle: "Send a deletion request to our privacy team",
    instructionsBody:
      "Email support@shuroqx.com from your registered email address (or include your registered +91 phone number) with the subject \"Account Deletion Request - ShuroqX\". Specify whether you want to remove your customer account, specialist profile, or both. Our team verifies ownership and processes requests within 48 hours.",
    ctaEmail: "Email Privacy Team (support@shuroqx.com)",
    mailtoSubject: "Account Deletion Request - ShuroqX",
    mailtoBody:
      "Hello ShuroqX Privacy Team,\n\nPlease delete my ShuroqX account and associated personal data.\n\nRegistered Email or Phone: \nAccount Type (Customer / Specialist / Both): Both\n\nThank you.",
  },
  lifecycle: {
    title: "What Happens to Your Data After Deletion",
    tocLabel: "Data Lifecycle",
    subtitle:
      "Full transparency on immediate deactivation, our 10-day restore window, and permanent removal.",
    headers: {
      stage: "Stage / Data Type",
      behavior: "What Happens",
      timeline: "Timeline",
    },
    filters: [
      { key: "all", label: "All" },
      { key: "immediate", label: "Immediate" },
      { key: "grace", label: "Grace Window" },
      { key: "permanent", label: "Purge & Legal" },
    ] as { key: StageGroup; label: string }[],
    rows: [
      {
        id: "active-login",
        group: "immediate" as const,
        stage: "Active Login & Public Profile",
        behavior:
          "Immediately flagged pending deletion. Sign-in tokens are revoked, specialist listings are hidden from search, and new bookings are blocked.",
        timeline: "Immediate",
      },
      {
        id: "grace-window",
        group: "grace" as const,
        stage: "10-Day Restore Window",
        behavior:
          "Account credentials and profile snapshots are temporarily archived so you can restore an accidental deletion by logging in within 10 days.",
        timeline: "Days 1 – 10",
      },
      {
        id: "permanent-purge",
        group: "permanent" as const,
        stage: "Permanent Personal Data Purge",
        behavior:
          "Name, phone number, email credentials, saved addresses, and specialist documents are permanently deleted once the 10-day grace window ends.",
        timeline: "After Day 10",
      },
      {
        id: "statutory-records",
        group: "permanent" as const,
        stage: "Statutory Financial & Booking Records",
        behavior:
          "Completed payment references (Razorpay order/payment IDs) and tax-compliance logs are retained in restricted form only as required by applicable law.",
        timeline: "As required by law",
      },
    ],
  },
};

export const deleteCopy = {
  meta: {
    title: "Account & Data Deletion — ShuroqX",
    description:
      "Step-by-step instructions to delete your ShuroqX account and personal data in-app or after uninstalling.",
  },
  eyebrow: "Data Rights & Control",
  title: "Account & Data Deletion",
  subtitle:
    "Instructions for permanently deleting your ShuroqX customer or specialist account and associated personal data.",
  entity: "Shuroq Technologies",
  lastUpdated: "December 9, 2026",
  graceDays: "10 Days",
  before: {
    label: "Before You Delete",
    title: "What happens when you delete your account",
    intro:
      "Deletion disables public use and bookings right away, then keeps your data recoverable for a 10-day grace window before personal information is permanently purged.",
  },
  metaLabels: {
    entity: "Data Controller",
    updated: "Last Updated",
    contact: "Privacy Contact",
    grace: "Grace Period",
  },
  resetGrace: "Grace Period",
  cta: {
    title: "Need help with your data?",
    body: "Our privacy team can verify ownership and guide you through account or data deletion.",
    primaryLabel: "Email Privacy Team",
    secondaryLabel: "Read Privacy Policy",
  },
};
