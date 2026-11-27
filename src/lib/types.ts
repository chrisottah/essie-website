// Shared domain types. These mirror the Prisma entities in the specification so the
// mock data layer (src/lib/store.tsx) can later be replaced by real API calls.

export type FieldType =
  | "text" | "longtext" | "single" | "multi" | "checklist"
  | "scale5" | "scale10" | "date" | "repeater" | "scaleset" | "info";

export interface Field {
  id: string;
  type: FieldType;
  label?: string;
  help?: string;
  options?: string[];                                  // single / multi
  groups?: { title: string; items: string[] }[];       // checklist / scaleset
  columns?: { id: string; label: string; type?: "text" | "longtext" | "date" }[]; // repeater
  scaleLabels?: string[];                              // scaleset
  scoreBands?: { min: number; max: number; label: string; text: string }[];
  addLabel?: string;
}

export interface Activity {
  id: string;
  title: string;
  intro?: string;
  fields: Field[];
  /** true = structure inferred for the prototype; confirm against approved manuscript */
  placeholder?: boolean;
}

export interface Chapter {
  number: number;
  slug: string;
  title: string;
  summary: string;
  activities: Activity[];
  /** Chapter exists in manuscript but has no developed activities yet */
  awaitingManuscript?: boolean;
}

export type ResponseValue = string | string[] | number | Record<string, any>[] | Record<string, number> | undefined;
export type ActivityValues = Record<string, ResponseValue>;

export type DeliveryMode = "online-reader" | "pdf";
export interface Variant {
  id: string;
  kind: "physical" | "digital";
  name: string;
  priceGBP: number;
  description: string;
  deliveryMode?: DeliveryMode;
  inStock?: boolean;
  grantsWorkbook: boolean;
}

export type OrderStatus = "Pending" | "Paid" | "Processing" | "Dispatched" | "Delivered" | "Cancelled" | "Refunded" | "Partially Refunded";
export interface Order {
  id: string;
  createdAt: string;
  customer: string;
  email: string;
  address?: string;
  items: { variantId: string; name: string; qty: number; priceGBP: number }[];
  shippingGBP: number;
  totalGBP: number;
  status: OrderStatus;
  paymentRef: string;
  courier?: string;
  tracking?: string;
  dispatchedAt?: string;
}

export interface AccessCode {
  id: string;
  code: string;
  product: string;
  status: "Unused" | "Redeemed" | "Revoked" | "Expired";
  batch: string;
  createdAt: string;
  redeemedAt?: string;
}

export interface Entitlement {
  id: string;
  source: "order" | "code";
  ref: string;
  grantedAt: string;
  workbook: boolean;
  digitalBook?: boolean;
}

export interface JournalEntry { id: string; createdAt: string; updatedAt: string; title: string; body: string; }
export interface Email { id: string; at: string; to: string; subject: string; body: string; }
export interface Enquiry { id: string; at: string; name: string; email: string; topic: string; message: string; status: "New" | "Replied" | "Archived"; }
export interface Article { id: string; title: string; excerpt: string; body: string; category: string; status: "Draft" | "Published"; date: string; }
export interface AuditEntry { id: string; at: string; actor: string; action: string; }
export interface Subscriber { id: string; email: string; consentAt: string; source: string; status: "Subscribed" | "Unsubscribed"; }
export interface ChildProfile { preferredName: string; ageRange: string; note: string; }
