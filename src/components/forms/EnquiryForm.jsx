import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { callApi } from "../../lib/api";
import { site } from "../../data/site";
import { softwareProducts } from "../../data/software";
import { itCategories } from "../../data/itProducts";

const enquiryTypes = [
  { value: "demo", label: "Software demo", long: "Request a software demo" },
  { value: "quote", label: "IT products", long: "Enquire about IT products" },
  { value: "support", label: "IT support", long: "Request IT support" },
  { value: "general", label: "General", long: "General enquiry" },
  { value: "partnership", label: "Partnership", long: "Partnership enquiry" },
];

// Keeps compatibility with the collections used by the previous site.
const collectionFor = { support: "support_requests", partnership: "partner_requests" };

const productOptions = [...softwareProducts.map((p) => ({ value: p.slug, label: p.name })), { value: "multiple", label: "More than one / not sure yet" }];
const categoryOptions = [...itCategories.map((c) => ({ value: c.slug, label: c.name })), { value: "multiple", label: "Several categories / not sure yet" }];
const issueOptions = ["Computer or laptop", "Network or internet", "CCTV / surveillance", "Server or storage", "Software", "Something else"];
const urgencyOptions = ["Normal", "High — affecting work", "Urgent — systems down"];

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const phoneOk = (v) => v.replace(/[^\d]/g, "").length >= 8;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!emailOk(v.email)) e.email = "Please enter a valid email address.";
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!phoneOk(v.phone)) e.phone = "Please enter a valid phone number.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

const inputCls = (err) =>
  `block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-slate-400 focus:ring-4 ${
    err ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-200 hover:border-slate-300 focus:border-brand-500 focus:ring-brand-100"
  }`;

function Field({ id, label, required, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13.5px] font-semibold text-slate-700">
        {label} {required ? <span className="text-rose-500" aria-hidden="true">*</span> : <span className="font-normal text-slate-400">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-rose-600"><AlertCircle size={14} />{error}</p>
      ) : hint ? <p className="mt-1.5 text-[12.5px] text-slate-500">{hint}</p> : null}
    </div>
  );
}

/**
 * Shared enquiry form for demos, quotes, support and general contact.
 * `lockType` hides the type selector (used on product pages).
 */
export default function EnquiryForm({ defaultType = "general", defaultProduct = "", defaultCategory = "", lockType = false }) {
  const uid = useId();
  const formRef = useRef(null);
  const empty = { name: "", email: "", phone: "", company: "", message: "", product: defaultProduct, category: defaultCategory, issue: issueOptions[0], urgency: urgencyOptions[0] };
  const [type, setType] = useState(enquiryTypes.some((t) => t.value === defaultType) ? defaultType : "general");
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | busy | sent | error

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const id = (k) => `${uid}-${k}`;
  const aria = (k) => ({ "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": errors[k] ? `${id(k)}-err` : undefined });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "busy") return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector(`#${CSS.escape(id(first))}`)?.focus();
      return;
    }
    setStatus("busy");
    const payload = { enquiry: type, ...values, page: window.location.pathname, created_at: new Date().toISOString() };
    if (type !== "demo") delete payload.product;
    if (type !== "quote") delete payload.category;
    if (type !== "support") { delete payload.issue; delete payload.urgency; }
    try {
      await callApi("records.create", {
        collection: collectionFor[type] || "quote_requests",
        value: payload,
        idempotency_key: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      });
      setStatus("sent");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const mailto = `${site.email.href}?subject=${encodeURIComponent(`${enquiryTypes.find((t) => t.value === type)?.long} — ${values.name || "Website enquiry"}`)}&body=${encodeURIComponent(
    `${values.message}\n\nName: ${values.name}\nCompany: ${values.company}\nPhone: ${values.phone}\nEmail: ${values.email}`,
  )}`;

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
        <h3 className="mt-4 text-xl font-semibold text-ink">Thank you — we've received your enquiry.</h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-600">A member of our team will contact you shortly. If it's urgent, call us on <a className="font-semibold text-brand-700" href={site.phone.href}>{site.phone.display}</a>.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-[14px] font-semibold text-brand-600 hover:text-brand-700">Send another enquiry</button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {!lockType && (
        <fieldset>
          <legend className="mb-2.5 text-[13.5px] font-semibold text-slate-700">What can we help with?</legend>
          <div className="flex flex-wrap gap-2">
            {enquiryTypes.map((t) => (
              <label key={t.value} className={`cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-100 ${
                type === t.value ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}>
                <input type="radio" name={`${uid}-type`} value={t.value} checked={type === t.value} onChange={() => setType(t.value)} className="sr-only" />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <AnimatePresence initial={false} mode="popLayout">
        {type === "demo" && (
          <motion.div key="demo" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <Field id={id("product")} label="Which product would you like to see?">
              <select id={id("product")} value={values.product} onChange={set("product")} className={inputCls()}>
                <option value="">Choose a product</option>
                {productOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
          </motion.div>
        )}
        {type === "quote" && (
          <motion.div key="quote" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <Field id={id("category")} label="Product category">
              <select id={id("category")} value={values.category} onChange={set("category")} className={inputCls()}>
                <option value="">Choose a category</option>
                {categoryOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
          </motion.div>
        )}
        {type === "support" && (
          <motion.div key="support" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="grid gap-5 sm:grid-cols-2">
            <Field id={id("issue")} label="What needs attention?">
              <select id={id("issue")} value={values.issue} onChange={set("issue")} className={inputCls()}>
                {issueOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field id={id("urgency")} label="How urgent is it?">
              <select id={id("urgency")} value={values.urgency} onChange={set("urgency")} className={inputCls()}>
                {urgencyOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Full name" required error={errors.name}>
          <input id={id("name")} autoComplete="name" value={values.name} onChange={set("name")} className={inputCls(errors.name)} {...aria("name")} />
        </Field>
        <Field id={id("company")} label="Company">
          <input id={id("company")} autoComplete="organization" value={values.company} onChange={set("company")} className={inputCls()} />
        </Field>
        <Field id={id("email")} label="Work email" required error={errors.email}>
          <input id={id("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} className={inputCls(errors.email)} {...aria("email")} />
        </Field>
        <Field id={id("phone")} label="Phone" required error={errors.phone}>
          <input id={id("phone")} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={inputCls(errors.phone)} {...aria("phone")} />
        </Field>
      </div>

      <Field id={id("message")} label={type === "support" ? "Describe the problem" : "How can we help?"} required error={errors.message}
        hint={type === "quote" ? "Include quantities, locations or specifications if you have them." : type === "support" ? "What's happening, when did it start, and which devices or locations are affected?" : undefined}>
        <textarea id={id("message")} rows={5} value={values.message} onChange={set("message")} className={`${inputCls(errors.message)} resize-y`} {...aria("message")} />
      </Field>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-[14px] text-rose-800">
          <p className="font-semibold">We couldn't send your enquiry just now.</p>
          <p className="mt-1">Please try again, <a href={mailto} className="font-semibold underline underline-offset-2">send it by email</a>, or call us on <a href={site.phone.href} className="font-semibold underline underline-offset-2">{site.phone.display}</a>.</p>
        </div>
      )}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] text-slate-500">We'll only use your details to respond to this enquiry.</p>
        <button type="submit" disabled={status === "busy"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgb(50_69_240/0.7)] transition hover:bg-brand-500 disabled:opacity-60">
          {status === "busy" ? <><Loader2 size={17} className="animate-spin" /> Sending…</> : <>Send enquiry <Send size={16} /></>}
        </button>
      </div>
    </form>
  );
}
