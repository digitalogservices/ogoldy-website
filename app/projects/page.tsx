import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { PageHero } from "../components/page-hero";
import { projects } from "../data/projects";

export const metadata: Metadata = {
  title: "Enterprise Asset Transition Projects India | Ogoldy",
  description: "Verified Ogoldy project records across offices, retail networks, warehouses, branches and institutional sites in India.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <><SiteHeader/><main>
    <PageHero eyebrow="Verified project portfolio" title="Enterprise transitions, recorded project by project" intro="Real scopes showing how Ogoldy connects survey, dismantling, movement, custody, redeployment, liquidation and close-out." />
    <section className="section-shell project-index">
      {projects.map((p, i) => <Link className="project-index-card" href={`/projects/${p.slug}`} key={p.slug}>
        <div className="project-index-image"><Image src={p.image} alt={p.imageAlt} width={720} height={560}/></div>
        <div><span>{String(i+1).padStart(2,"0")} · {p.sector}</span><h2>{p.client}</h2><h3>{p.title}</h3><p>{p.summary}</p><div className="fact-row">{p.facts.map(f=><b key={f}>{f}</b>)}</div><em>View project <ArrowRight size={16}/></em></div>
      </Link>)}
    </section>
    <section className="faq-section" aria-labelledby="selected-engagements">
      <div className="section-shell">
        <h2 id="selected-engagements">Selected engagements</h2>
        <div className="faq-grid">
          <article>
            <span className="eyebrow">Technical report issued</span>
            <h3>Warehouse racking physical asset assessment</h3>
            <p>Financial institution · 2026</p>
            <p>OGOLDY carried out an on-site physical asset assessment of warehouse racking, using component measurements and provided asset records. A technical assessment report was issued to the commissioning institution. Estimates were subject to the documented inspection methodology and limitations; physical recovery and sale were not part of this assessment.</p>
            <p><Link className="underline" href="/services/asset-survey-boq-advisory">Asset survey and BOQ advisory</Link> · <Link className="underline" href="/services/racking-dismantling-buyback">Separate service: racking dismantling and buyback</Link></p>
          </article>
          <article>
            <span className="eyebrow">Awarded assignment</span>
            <h3>Retail store de-fitment and asset relocation — The Sleep Company</h3>
            <p>Mumbai · 2026</p>
            <p>The Sleep Company selected OGOLDY for a retail store transition in Mumbai. The agreed scope included controlled dismantling, protective packing, asset segregation, onward movement and bare-shell handover requirements.</p>
            <p><Link className="underline" href="/solutions/retail-store-asset-transition">Retail asset transition</Link> · <Link className="underline" href="/services/bare-shell-reinstatement">Bare-shell reinstatement</Link> · <Link className="underline" href="/services/asset-relocation-redeployment">Asset relocation and redeployment</Link></p>
          </article>
        </div>
      </div>
    </section>
  </main><SiteFooter/></>;
}
