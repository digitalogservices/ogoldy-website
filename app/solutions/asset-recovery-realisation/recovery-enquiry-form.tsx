"use client";
import Link from "next/link";
import { useRef, useState } from "react";

const formName = "ogoldy-enterprise-enquiry";
const options = {
  institution_type: ["Bank / NBFC", "Equipment finance / leasing", "AIF", "Asset reconstruction company", "Insolvency / resolution professional", "Secured creditor / corporate", "Other"],
  asset_category: ["Industrial machinery / equipment", "Warehouse racking / infrastructure", "Commercial / retail assets", "Other movable business assets", "Unsure"],
  request_type: ["Physical verification", "Technical assessment", "Valuation coordination", "Authorised physical recovery", "Movement / custody", "Realisation", "End-to-end", "Unsure"],
  timeline: ["Urgent", "1–2 weeks", "2–4 weeks", "Later / unknown"],
} as const;

function safeSource(value: string) {
  return /^[a-z0-9][a-z0-9._-]{0,79}$/i.test(value) && !/^\d{8,}$/.test(value) ? value : "";
}
function safePath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "";
  try { const url = new URL(value, window.location.origin); return url.origin === window.location.origin ? url.pathname : ""; }
  catch { return ""; }
}
function readAttribution(key: string) {
  try { return window.sessionStorage.getItem(key) || ""; }
  catch { return ""; }
}
export function RecoveryEnquiryForm() {
  const submitting = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");
  const [contact, setContact] = useState({ email: "", phone: "" });
  const [requestType, setRequestType] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (!contact.email.trim() && !contact.phone.trim()) { setContactError("Enter a business email or phone number."); return; }
    if (contact.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) { setContactError("Enter a valid business email."); return; }
    submitting.current = true; setContactError(""); setStatus("sending");
    try {
      const data = new FormData(event.currentTarget);
      data.set("form-name", formName);
      data.set("form_type", "asset_recovery");
      data.set("submitted_at", new Date().toISOString());
      data.set("marketing_consent", data.get("marketing_consent") === "yes" ? "yes" : "no");
      const pathname = window.location.pathname;
      data.set("source_page", pathname);
      data.set("landing_page", safePath(readAttribution("ogoldy_landing")) || pathname);
      const rawReferrer = readAttribution("ogoldy_referrer");
      let referrer = "";
      for (const candidate of [rawReferrer, document.referrer]) {
        try {
          const url = new URL(candidate);
          if (url.protocol !== "https:" && url.protocol !== "http:") continue;
          referrer = url.origin + url.pathname;
          break;
        } catch { /* Skip missing or invalid attribution. */ }
      }
      data.set("referrer", referrer);
      const query = new URLSearchParams(window.location.search);
      for (const key of ["source", "medium", "campaign", "content", "term"]) {
        const field = "utm_" + key;
        data.set(field, safeSource(query.get(field) || "") || safeSource(readAttribution("ogoldy_" + field)));
      }
      const response = await fetch("/netlify-forms.html", { method: "POST", body: data });
      if (!response.ok) throw new Error("submission-failed");
      document.dispatchEvent(new CustomEvent("ogoldy:lead_submitted", { detail: { formType: "asset_recovery" } }));
      setStatus("success");
    } catch { setStatus("error"); }
    finally { submitting.current = false; }
  }
  if (status === "success") return <div className="form-success" role="status"><h3>Requirement received</h3><p>Thank you. The Ogoldy team will review your enquiry and contact you about an appropriate next step. No assessment or recovery is confirmed until scope and authority are agreed.</p></div>;
  return (
    <form className="estimate-form" name={formName} method="POST" action="/netlify-forms.html" encType="multipart/form-data" data-netlify-honeypot="bot-field" onSubmit={submit}>
      <input type="hidden" name="form-name" value={formName}/>
      <input type="hidden" name="form_type" value="asset_recovery"/>
      <input type="hidden" name="source_page"/><input type="hidden" name="landing_page"/><input type="hidden" name="referrer"/>
      {["source","medium","campaign","content","term"].map(key=><input key={key} type="hidden" name={"utm_"+key}/>)}
      <input type="hidden" name="submitted_at"/>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="bot-field" tabIndex={-1} autoComplete="off"/></label></div>
      <div className="form-grid">
        <label>Institution / company name<input name="company" required maxLength={120} autoComplete="organization"/></label>
        <label>Contact name<input name="contactName" required maxLength={100} autoComplete="name"/></label>
        <label>Business email<input name="email" type="email" maxLength={160} autoComplete="email" value={contact.email} onChange={e=>{setContact(c=>({...c,email:e.target.value}));setContactError("");}}/></label>
        <label>Phone<input name="phone" type="tel" inputMode="tel" maxLength={20} autoComplete="tel" value={contact.phone} onChange={e=>{setContact(c=>({...c,phone:e.target.value}));setContactError("");}}/></label>
        {contactError && <p className="wide form-error" role="alert">{contactError}</p>}
        <label>Institution type<select name="institution_type" required defaultValue=""><option value="" disabled>Select institution type</option>{options.institution_type.map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Asset category<select name="asset_category" required defaultValue=""><option value="" disabled>Select asset category</option>{options.asset_category.map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Site city / state or location<input name="location" required maxLength={160} placeholder="City and state only - no confidential site address"/></label>
        <label>Request type<select name="request_type" required value={requestType} onChange={e=>setRequestType(e.target.value)}><option value="" disabled>Select a service</option>{options.request_type.map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Approximate inventory<input name="quantity" required maxLength={200} placeholder="Estimate or unknown"/></label>
        <label>Timeline<select name="timeline" required defaultValue=""><option value="" disabled>Select a timeline</option>{options.timeline.map(x=><option key={x}>{x}</option>)}</select></label>
        <label className="wide">Short requirement description (optional)<textarea name="notes" rows={3} maxLength={1200} placeholder="Non-sensitive summary of asset category and assistance required"/></label>
      </div>
      <p className="microcopy">Do not submit borrower personal information, confidential invoices, financing documents or photographs through this form. We can agree a secure sharing channel separately.</p>
      <label className="consent"><input required type="checkbox" name="consent" value="yes"/><span>I am authorised to submit these business contact details and agree that Ogoldy may use them to respond to this enquiry under the <Link href="/privacy">Privacy notice</Link>.</span></label>
      <label className="consent"><input type="checkbox" name="marketing_consent" value="yes"/><span><small>Optional</small><br/>Email me occasional Ogoldy updates. I can unsubscribe at any time.</span></label>
      {status === "error" && <p className="form-error" role="alert">Submission unavailable. Please retry or email growth@ogoldy.com. No enquiry was confirmed.</p>}
      <button className="button button-primary submit-button" type="submit" disabled={status==="sending"}>{status==="sending"?"Submitting…":"Submit institutional enquiry"}</button>
    </form>
  );
}
