import { pageMetadata } from "@/lib/page-metadata";

/* The documentation's pages, in reading order. Each one is docs/<slug>.mdx; how
   these pages relate to the product is in docs/README.md. */

export type DocPage = {
  slug: string;
  title: string;
  description: string;
  /** Shows the notice that the page is still being written. */
  preliminary?: boolean;
};

export const DOCS: readonly DocPage[] = [
  {
    slug: "where-sektar-runs",
    title: "Where Sektar runs",
    description:
      "The Sektar Desktop App, Sektar Cloud and Self-hosted Sektar compared: who runs each one, and where your documents are.",
    preliminary: true,
  },
  {
    slug: "e-invoices",
    title: "E-invoices",
    description:
      "German e-invoices (ZUGFeRD) from Sektar: when they are offered, how to download one, and what has to be filled in first.",
    preliminary: true,
  },
  {
    slug: "vat",
    title: "VAT",
    description:
      "The VAT country in Sektar: the rates and legal mentions for Germany and Belgium, and how to change the rates.",
    preliminary: true,
  },
  {
    slug: "business",
    title: "Your business",
    description:
      "Your business details in Sektar: where you enter them, and how new invoices, the seller editor and the VAT country use them.",
    preliminary: true,
  },
];

export const docBySlug = (slug: string) => DOCS.find((doc) => doc.slug === slug);

export const docsMetadata = (title: string, description: string, path: string) =>
  pageMetadata(title, description, path, "Sektar docs");
