import type { AccessCode, Article, Order, Variant, Enquiry, AuditEntry, Subscriber } from "../types";

// ALL COPY BELOW IS PLACEHOLDER for the prototype — replace with Essie's approved wording.

export const SITE = { name: "Essie Rewane", domain: "essierewane.com", tagline: "Practical, compassionate guidance for families living with autism." };

export const BOOK = {
  slug: "autism-self-help-guide",
  title: "Autism Self-Help Guide",
  subtitle: "A practical, compassionate companion for parents and carers",
  blurb: "Fifteen chapters of clear explanation and gentle, practical activities — from understanding your child's profile to planning for life beyond childhood.",
};

export const DELIVERY_PRICE = 3.5;

export const initialVariants: Variant[] = [
  { id: "v-physical", kind: "physical", name: "Paperback", priceGBP: 14.99, inStock: true, grantsWorkbook: true,
    description: "Printed edition, posted from the UK by Essie's team. Includes private workbook access." },
  { id: "v-digital", kind: "digital", name: "Digital edition", priceGBP: 9.99, deliveryMode: "online-reader", grantsWorkbook: true,
    description: "Instant access after purchase. Includes private workbook access." },
];

export const initialCodes: AccessCode[] = [
  { id: "ac1", code: "ESSIE-DEMO-7K2M-9QXA", product: "Paperback workbook access", status: "Unused", batch: "Launch batch 1", createdAt: "2026-10-02" },
  { id: "ac2", code: "ESSIE-USED-4HN8-2LPB", product: "Paperback workbook access", status: "Redeemed", batch: "Launch batch 1", createdAt: "2026-10-02", redeemedAt: "2026-10-19" },
  { id: "ac3", code: "ESSIE-OLDX-5TR3-8WCD", product: "Paperback workbook access", status: "Expired", batch: "Pilot", createdAt: "2026-06-01" },
  { id: "ac4", code: "ESSIE-REVK-3GD6-1ZNF", product: "Paperback workbook access", status: "Revoked", batch: "Launch batch 1", createdAt: "2026-10-02" },
];

export const initialOrders: Order[] = [
  { id: "ORD-1042", createdAt: "2026-11-24", customer: "Helen Marsh", email: "helen@example.com", address: "12 Alder Road, Leeds, LS6 1AB",
    items: [{ variantId: "v-physical", name: "Paperback", qty: 1, priceGBP: 14.99 }], shippingGBP: 3.5, totalGBP: 18.49, status: "Paid", paymentRef: "pay_mock_8812" },
  { id: "ORD-1041", createdAt: "2026-11-22", customer: "Tolu Adeyemi", email: "tolu@example.com", address: "4 Weaver Close, Bristol, BS3 4QT",
    items: [{ variantId: "v-physical", name: "Paperback", qty: 2, priceGBP: 14.99 }], shippingGBP: 3.5, totalGBP: 33.48, status: "Dispatched", paymentRef: "pay_mock_8790", courier: "Royal Mail", tracking: "RM123456789GB", dispatchedAt: "2026-11-23" },
  { id: "ORD-1040", createdAt: "2026-11-20", customer: "Sarah Okafor", email: "sarah@example.com",
    items: [{ variantId: "v-digital", name: "Digital edition", qty: 1, priceGBP: 9.99 }], shippingGBP: 0, totalGBP: 9.99, status: "Delivered", paymentRef: "pay_mock_8755" },
  { id: "ORD-1039", createdAt: "2026-11-18", customer: "James Whitfield", email: "james@example.com", address: "88 Station Rd, Glasgow, G1 2AA",
    items: [{ variantId: "v-physical", name: "Paperback", qty: 1, priceGBP: 14.99 }], shippingGBP: 3.5, totalGBP: 18.49, status: "Processing", paymentRef: "pay_mock_8731" },
  { id: "ORD-1038", createdAt: "2026-11-15", customer: "Priya Nair", email: "priya@example.com",
    items: [{ variantId: "v-digital", name: "Digital edition", qty: 1, priceGBP: 9.99 }], shippingGBP: 0, totalGBP: 9.99, status: "Refunded", paymentRef: "pay_mock_8702" },
];

export const initialArticles: Article[] = [
  { id: "a1", title: "Starting the conversation with school", excerpt: "A calm, practical way to open a dialogue with your child's teachers.", category: "Education", status: "Published", date: "2026-10-28",
    body: "Placeholder article body. Essie's real article text will be managed from the admin area." },
  { id: "a2", title: "Looking after yourself is not optional", excerpt: "Why parent wellbeing belongs at the centre of any support plan.", category: "Wellbeing", status: "Published", date: "2026-10-14",
    body: "Placeholder article body." },
  { id: "a3", title: "Understanding sensory needs at home", excerpt: "Small adjustments that make a home feel safer and calmer.", category: "Home", status: "Published", date: "2026-09-30",
    body: "Placeholder article body." },
  { id: "a4", title: "Preparing for adulthood (draft)", excerpt: "Early thoughts on transition planning.", category: "Future", status: "Draft", date: "2026-11-20", body: "Draft." },
];

export const initialEnquiries: Enquiry[] = [
  { id: "e1", at: "2026-11-25", name: "Rachel Moore", email: "rachel@example.org", topic: "Speaking", message: "We would love to invite Essie to speak at our parent carers' forum in spring.", status: "New" },
  { id: "e2", at: "2026-11-21", name: "Daniel Ojo", email: "daniel@example.com", topic: "Book", message: "Is the workbook suitable for grandparents who are carers?", status: "Replied" },
];

export const initialSubscribers: Subscriber[] = [
  { id: "s1", email: "reader1@example.com", consentAt: "2026-10-10", source: "Footer form", status: "Subscribed" },
  { id: "s2", email: "reader2@example.com", consentAt: "2026-10-18", source: "Book page", status: "Subscribed" },
  { id: "s3", email: "reader3@example.com", consentAt: "2026-11-02", source: "Footer form", status: "Unsubscribed" },
];

export const initialAudit: AuditEntry[] = [
  { id: "l1", at: "2026-11-23 10:12", actor: "essie@essierewane.com", action: "Marked ORD-1041 as Dispatched" },
  { id: "l2", at: "2026-11-20 16:40", actor: "essie@essierewane.com", action: "Generated 25 access codes (Launch batch 1)" },
];

// Seeded, anonymised aggregate numbers. Real analytics will be computed server-side
// with minimum-group-size suppression (counts below 10 are never shown).
export const seedAnalytics = {
  registeredReaders: 312, activeEntitlements: 298, redeemedCodes: 64,
  chapterEngagement: [
    { chapter: 1, started: 241, completed: 168 }, { chapter: 2, started: 205, completed: 131 }, { chapter: 3, started: 226, completed: 119 },
    { chapter: 4, started: 142, completed: 77 }, { chapter: 5, started: 131, completed: 72 }, { chapter: 6, started: 98, completed: 41 },
    { chapter: 7, started: 117, completed: 58 }, { chapter: 8, started: 74, completed: 29 }, { chapter: 9, started: 63, completed: 22 },
    { chapter: 10, started: 59, completed: 24 }, { chapter: 11, started: 38, completed: 14 }, { chapter: 12, started: 31, completed: 9 },
    { chapter: 13, started: 0, completed: 0 }, { chapter: 14, started: 18, completed: 6 }, { chapter: 15, started: 22, completed: 8 },
  ],
  weekly: [18, 24, 31, 29, 42, 51, 47, 63],
  popular: [
    { title: "Parental Stress Questionnaire", n: 188 }, { title: "Self-Care Checklists", n: 174 },
    { title: "My Child's Autism Profile", n: 163 }, { title: "Where We Are Right Now", n: 149 }, { title: "Understanding Behaviour Through FBA and ABC", n: 61 },
  ],
};

export const seedReaders = [
  { id: "R-2201", joined: "2026-11-24", source: "Website purchase", entitlement: "Active", lastActive: "Today" },
  { id: "R-2198", joined: "2026-11-22", source: "Access code", entitlement: "Active", lastActive: "2 days ago" },
  { id: "R-2190", joined: "2026-11-19", source: "Website purchase", entitlement: "Active", lastActive: "5 days ago" },
  { id: "R-2174", joined: "2026-11-11", source: "Access code", entitlement: "Revoked", lastActive: "—" },
  { id: "R-2160", joined: "2026-11-02", source: "Website purchase", entitlement: "Active", lastActive: "1 week ago" },
];
