/** Central brand / domain config for AliExpress Tracking */
export const SITE_ORIGIN = "https://aliexpresstracking.org";

export const BRAND = {
  name: "AliExpress Tracking",
  shortName: "AliExpress Tracking",
  keyword: "aliexpress tracking",
  domain: "aliexpresstracking.org",
  email: "aliexpresstracking.site@gmail.com",
  twitter: "@AliExpress_EN",
  tagline: "Quickly Track Your Orders & Shipments",
  description:
    "Track AliExpress orders worldwide in seconds. Paste your tracking number for live status, carrier history, and clearer delivery updates at aliexpresstracking.org.",
} as const;

export const AFFILIATE_URL =
  "https://best.aliexpress.com/?aff_fcid=3183946d67304c04a460d20b49038ade-1774975663790-08228-_DedT6rr&tt=CPS_NORMAL&aff_fsk=_DedT6rr&aff_platform=portals-tool&sk=_DedT6rr&aff_trace_key=3183946d67304c04a460d20b49038ade-1774975663790-08228-_DedT6rr&terminal_id=a573f1b9539945588e3bb5ffdd498907&afSmartRedirect=y";

export const ROUTES = {
  home: "/",
  about: "/about-us",
  blog: "/category/blog",
  contact: "/contact-us",
  privacy: "/privacy-policy",
  disclaimer: "/disclaimer",
} as const;

export const IMAGES = {
  logo: "/images/aliexpress-tracking-logo.webp",
  favicon: "/favicon.webp",
  brandLogo: "/images/aliexpress-tracking-logo.webp",
  banner: "/images/aliexpress-tracking-banner.webp",
  og: "/images/og-image.webp",
  ogSquare: "/feature/og-image-square.webp",
  twitter: "/feature/twitter-card.webp",
  website: "/images/home-website-mockup.webp",
} as const;

export const ARTICLES = [
  {
    slug: "how-to-find-aliexpress-tracking-number",
    title: "How to Find Your AliExpress Tracking Number and Read LP, Cainiao, and Postal Formats",
    metaTitle: "Find Your AliExpress Tracking Number | LP & Cainiao Formats",
    description:
      "Find the real AliExpress tracking number, tell it apart from the order ID, and read LP, Cainiao, postal, and last-mile formats after a carrier handoff.",
    date: "2026-12-22",
    image: "/images/blog-tracking-number.webp",
  },
  {
    slug: "how-long-does-aliexpress-shipping-take",
    title: "How Long Does AliExpress Shipping Take in 2026?",
    metaTitle: "How Long Does AliExpress Shipping Take in 2026?",
    description:
      "Realistic 2026 AliExpress delivery times for Choice, Standard, Saver, Premium, and express, plus how to read the estimate on your own order.",
    date: "2026-12-21",
    image: "/images/blog-shipping-time.webp",
  },
  {
    slug: "aliexpress-choice-shipping-tracking",
    title: "AliExpress Choice Shipping and Tracking: What Changes for Your Parcel",
    metaTitle: "AliExpress Choice Shipping and Tracking Guide (2026)",
    description:
      "What AliExpress Choice means for delivery speed, Cainiao tracking, combined parcels, and what to do when a Choice order stalls or arrives late.",
    date: "2026-12-20",
    image: "/images/blog-choice-shipping.webp",
  },
  {
    slug: "aliexpress-customs-clearance",
    title: "AliExpress Customs Clearance: What the Status Means and What to Do",
    metaTitle: "AliExpress Customs Clearance Status: Meaning and Next Steps",
    description:
      "Read AliExpress customs statuses correctly, see how long clearance can take in 2026, and know when a hold needs payment, documents, or a dispute.",
    date: "2026-12-19",
    image: "/images/blog-customs-clearance.webp",
  },
  {
    slug: "aliexpress-delivered-but-not-received",
    title: "AliExpress Says Delivered but I Did Not Receive It: What to Do",
    metaTitle: "AliExpress Delivered but Not Received? What to Do Next",
    description:
      "If AliExpress tracking says delivered and the parcel is missing, check the last-mile carrier, collect proof, and open a claim before the order window closes.",
    date: "2026-12-18",
    image: "/images/blog-delivered-not-received.webp",
  },
  {
    slug: "how-to-open-aliexpress-dispute",
    title: "How to Open an AliExpress Dispute for a Late, Missing, or Returned Order",
    metaTitle: "How to Open an AliExpress Dispute for Late or Missing Orders",
    description:
      "When to open an AliExpress delivery dispute, which screenshots to attach, and how to file before Buyer Protection ends on a late, missing, or returned order.",
    date: "2026-12-17",
    image: "/images/blog-open-dispute.webp",
  },
  {
    slug: "aliexpress-tracking-shows-no-updates-yet",
    title: 'AliExpress Tracking Shows “No Updates Yet”? What It Means in 2026',
    metaTitle: 'AliExpress Tracking Shows “No Updates Yet”? What to Do',
    description:
      "See why AliExpress tracking says no updates yet, how long to wait after shipping, and the fastest ways to confirm your parcel was actually handed to a carrier.",
    date: "2026-07-20",
    image: "/images/blog-no-updates-yet.webp",
  },
  {
    slug: "aliexpress-tracking-not-updating",
    title: "AliExpress Tracking Not Updating? Real Causes and Fixes (2026)",
    metaTitle: "AliExpress Tracking Not Updating? Causes & Fixes (2026)",
    description:
      "Stuck on an old AliExpress tracking status? Learn the usual reasons updates freeze, when silence is normal, and what to do before opening a dispute.",
    date: "2026-07-18",
    image: "/images/blog-tracking-not-updating.webp",
  },
  {
    slug: "how-to-track-your-aliexpress-order-in-2026",
    title: "How to Track Your AliExpress Order in 2026 (Complete Guide)",
    metaTitle: "How to Track Your AliExpress Order in 2026 | Complete Guide",
    description:
      "A practical 2026 guide to tracking AliExpress orders: find your number, read scan events, understand carrier handoffs, and fix common delivery delays.",
    date: "2026-07-15",
    image: "/images/blog-track-order-2026.webp",
  },
  {
    slug: "how-to-track-your-aliexpress-order-with-aliexpresstracking-2025-guide",
    title: "How to Track AliExpress Orders on AliExpressTracking.org",
    metaTitle: "Track AliExpress Orders on AliExpressTracking.org | Guide",
    description:
      "Step-by-step: paste your AliExpress tracking number on aliexpresstracking.org, pick a carrier if needed, and read status, route, and timeline clearly.",
    date: "2026-07-12",
    image: "/images/blog-track-on-site.webp",
  },
  {
    slug: "aliexpress-shipping-methods-guide",
    title: "AliExpress Shipping Methods Compared: Standard, Saver, Premium & Express",
    metaTitle: "AliExpress Shipping Methods Guide | Standard, Saver, Premium",
    description:
      "Compare AliExpress Standard, Saver, Premium, Cainiao, postal, and express options by speed, cost, tracking quality, and when each method makes sense.",
    date: "2026-12-22",
    image: "/images/blog-shipping-methods.webp",
  },
] as const;

export const HOME_FAQS = [
  {
    q: "How long does AliExpress delivery take to the United States?",
    a: "Economy or free shipping often takes 30–60 days. AliExpress Standard Shipping is commonly 15–35 days. Paid express couriers (DHL, FedEx, UPS) are usually 3–10 days after export.",
  },
  {
    q: "Why isn’t my AliExpress tracking number working yet?",
    a: "Most numbers stay inactive until the first physical scan. That can be 1–7 days after the seller marks the order as shipped, especially on economy routes.",
  },
  {
    q: "Can I track an AliExpress package without a tracking number?",
    a: "No. You need the logistics tracking number from My Orders, the shipping email, or the seller. An order ID alone is not enough for carrier lookup.",
  },
  {
    q: "What if my package is returned to the sender?",
    a: "Contact the seller right away with the return scan. Ask whether they will reship, refund, or need a corrected address before the buyer-protection window closes.",
  },
  {
    q: "How do I track after the parcel enters my country?",
    a: "Use a multi-carrier tracker (like this site) or your local postal site. After customs, scans often switch to USPS, Royal Mail, Pakistan Post, or another last-mile carrier.",
  },
  {
    q: "Why do some sellers share fake tracking numbers?",
    a: "A small number of sellers generate unused or recycled numbers to start the shipping clock. If there is no real first scan for a week, message the seller and prepare evidence for a dispute.",
  },
  {
    q: "Tracking says delivered, but I got nothing. What now?",
    a: "Check neighbors, building reception, and photo POD if any. Then contact the seller and open an AliExpress dispute with screenshots of the delivered status.",
  },
  {
    q: "Can I upgrade shipping after the order ships?",
    a: "Usually no. Speed is fixed once the parcel is in the logistics network. Choose Premium or express before you pay if timing matters.",
  },
  {
    q: "How accurate are AliExpress estimated delivery dates?",
    a: "They are planning ranges, not guarantees. Peak seasons, customs holds, and weather can push arrival past the on-screen estimate.",
  },
] as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/AliExpress/",
  twitter: "https://x.com/AliExpress_EN?lang=en",
  instagram: "https://www.instagram.com/aliexpress/?hl=en",
  youtube: "https://www.youtube.com/channel/UCVOfHHHA70gyXs9aWcI1EAQ",
} as const;
