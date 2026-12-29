import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";

const route = "/solutions/asset-recovery-realisation";
const origin = "https://www.ogoldy.com";
const heading = "Physical Asset Recovery & Realisation";
const title = "Asset Recovery & Realisation for Lenders in India | Ogoldy";
const description = "Physical asset verification, technical assessment, authorised recovery, custody and realisation support for lenders and financial institutions in India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: {
    title,
    description,
    url: route,
    type: "website",
    locale: "en_IN",
    siteName: "Ogoldy",
    images: [{ url: "/ogoldy-wordmark.png", alt: "Ogoldy" }],
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: heading, path: route },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: heading,
      description,
      url: origin + route,
      provider: { "@id": origin + "/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(({ name, path }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: origin + path,
      })),
    },
  ],
};

const steps = [
  ["Verify", "Inspect accessible assets non-destructively. Reconcile agreed identifiers, inventory records and invoices, and flag discrepancies and limitations."],
  ["Assess", "Document visible configuration and condition. Where agreed, prepare indicative component-level quantity or weight estimates, coordinate qualified valuation, and assess practical recovery routes and costs. Technical estimates are not certified weight, formal valuation, or structural or safety certification."],
  ["Recover", "Following written authority, lawful access, safety approvals and an agreed scope, plan dismantling, packing, transport and secure custody. Record movement and handover. We do not undertake forced entry, decide possession or carry out statutory enforcement."],
  ["Realise", "Subject to the principal’s instructions and approved sale process, identify buyers, obtain competitive offers, coordinate sale and removal, and document outcomes. We distinguish indicative recoverable value from realised proceeds and disclose and manage conflicts if OGOLDY or an affiliate may bid."],
];

const links = [
  ["asset-survey-boq-advisory", "Asset survey and BOQ advisory"],
  ["warehouse-factory-dismantling", "Warehouse and factory dismantling"],
  ["racking-dismantling-buyback", "Racking dismantling and buyback"],
  ["managed-asset-custody", "Managed asset custody"],
  ["asset-buyback-liquidation", "Asset buyback and liquidation"],
];

const faqs = [
  ["Can you verify assets against invoices?", "Yes, within the agreed accessible scope. We record observed configuration and identifiers, corroborate the records provided and flag exceptions. We do not certify legal title."],
  ["Can you determine the weight or value of installed racking?", "We can scope indicative component-based estimates. Actual weight requires weighing, and formal valuation is coordinated with appropriately qualified professionals."],
  ["Do you take possession on behalf of lenders?", "We handle or remove assets only as agreed, after documented lawful authority, confirmed site access and instructions. We do not enforce debt or decide ownership."],
  ["Can you coordinate removal, custody and sale?", "Yes, under a separately agreed scope, safe execution arrangements and authorised sale instructions."],
  ["What is needed to start?", "Share the institution and contact details, asset category and site, approximate inventory, requested scope and timeline. Share confidential records only through an agreed secure channel after the initial enquiry."],
];

export default function AssetRecoveryRealisationPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <section className="sector-hero">
          <div className="section-shell">
            <span className="eyebrow light">Financial institutions · Physical asset execution</span>
            <h1>{heading}</h1>
            <p>OGOLDY supports financial institutions in verifying physical assets, assessing their recovery options and executing authorised movement, custody and realisation. From industrial equipment and warehouse infrastructure to commercial assets, we connect field assessment with practical execution, documentation and buyer discovery.</p>
            <div className="button-row">
              <a className="button button-primary" href="#recovery-enquiry">Discuss an asset recovery requirement</a>
              <a className="button button-dark" href="#recovery-enquiry">Request a physical asset assessment</a>
            </div>
          </div>
        </section>
        <nav className="section-shell sector-links" aria-label="Breadcrumb">
          <div>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <span aria-current="page">{heading}</span>
          </div>
        </nav>
        <section className="section-shell content-section">
          <h2>Who we support</h2>
          <p>Banks and NBFCs; equipment financing and leasing companies; AIFs, asset reconstruction companies, insolvency and resolution professionals; stressed-asset management teams and secured creditors.</p>
          <h2>When to engage us</h2>
          <p>When records or invoices need corroboration, inventory or condition needs review, recovery options and costs need assessment, or assets need authorised removal, transport, custody or sale support.</p>
          <p>We work on institutional or corporate mandates only, not borrower collections or residential or consumer repossessions.</p>
        </section>
        <section className="faq-section">
          <div className="section-shell">
            <h2>How the work is scoped</h2>
            <div className="faq-grid">
              {steps.map(([step, detail]) => (
                <article key={step}><h3>{step}</h3><p>{detail}</p></article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-shell content-section">
          <h2>Asset classes</h2>
          <p>Industrial machinery and equipment, warehouse racking and infrastructure, commercial and retail fixtures, and other agreed movable business assets.</p>
          <h2>What the institution receives</h2>
          <p>Depending on the agreed scope: an inspection record, asset schedule and reconciliation, methodology, assumptions and exceptions, and indicative estimates or coordinated qualified valuation. Execution plans, movement and custody records, and bid, sale or realisation documentation are provided where separately authorised and scoped.</p>
          <h2>Professional boundaries</h2>
          <p>OGOLDY is an independent physical execution partner, not a debt collection agency, statutory enforcement authority, registered valuer or insolvency professional. Formal valuations and statutory functions remain with appropriately qualified or appointed professionals. Work is subject to authority, access, scope and safety. Outcomes are not guaranteed.</p>
        </section>
        <section className="section-shell sector-links">
          <h2>Related services</h2>
          <div>
            {links.map(([slug, label]) => <Link key={slug} href={`/services/${slug}`}>{label}</Link>)}
          </div>
        </section>
        <section className="faq-section">
          <div className="section-shell">
            <h2>Frequently asked questions</h2>
            <div className="faq-grid">
              {faqs.map(([question, answer]) => (
                <article key={question}><h3>{question}</h3><p>{answer}</p></article>
              ))}
            </div>
          </div>
        </section>
        <section id="recovery-enquiry" className="section-shell final-cta" style={{ scrollMarginTop: "5rem" }} tabIndex={-1} aria-labelledby="recovery-enquiry-heading">
          <div>
            <h2 id="recovery-enquiry-heading">Discuss your asset recovery requirement</h2>
            <p>Tell us the asset category, site, approximate inventory and whether you need assessment or recovery. Please do not send confidential records until we agree a secure channel.</p>
          </div>
          <a className="button button-primary" href="mailto:growth@ogoldy.com?subject=Institutional%20asset%20recovery%20enquiry">Email the Ogoldy team</a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
