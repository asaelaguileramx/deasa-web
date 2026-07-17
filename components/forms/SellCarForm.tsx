"use client";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";

export function SellCarForm() {
  const t = useT();
  const track = useAnalytics();
  const started = useRef(false);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", phone: "", email: "", year: "", make: "", model: "", mileage: "", vin: "", condition: "Good", loanStatus: "No loan", contact: "Text" });

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!started.current) { started.current = true; track("sell_car_start"); }
    setF({ ...f, [k]: e.target.value });
  };

  const submit = async () => {
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 10 || !f.year || !f.make || !f.model) { setErr(t("form.required")); return; }
    setErr(""); setSubmitting(true);
    try {
      await fetch("/api/leads/sell-car", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    } catch {}
    track("sell_car_submit", { make: f.make, model: f.model, year: f.year });
    setSubmitting(false); setDone(true);
  };

  if (done) return <div className="form-success"><h3>{t("form.success.h")}</h3><p>{t("form.success.p")}</p></div>;

  return (
    <div className="lead-form">
      <div className="form-grid">
        <Field id="s-name" label={t("form.name")} value={f.name} onChange={set("name")} />
        <Field id="s-phone" label={t("form.phone")} type="tel" value={f.phone} onChange={set("phone")} />
        <Field id="s-email" label={t("form.email")} type="email" value={f.email} onChange={set("email")} />
        <Field id="s-year" label={t("form.year")} value={f.year} onChange={set("year")} inputMode="numeric" />
        <Field id="s-make" label={t("form.make")} value={f.make} onChange={set("make")} />
        <Field id="s-model" label={t("form.model")} value={f.model} onChange={set("model")} />
        <Field id="s-miles" label={t("form.mileage")} value={f.mileage} onChange={set("mileage")} inputMode="numeric" />
        <Field id="s-vin" label={t("form.vin")} value={f.vin} onChange={set("vin")} />
        <Select id="s-cond" label={t("form.condition")} value={f.condition} onChange={set("condition")} options={["Excellent", "Good", "Fair", "Rough"]} />
        <Select id="s-loan" label={t("form.loanStatus")} value={f.loanStatus} onChange={set("loanStatus")} options={["No loan", "Still paying", "Not sure"]} />
        <Select id="s-contact" label={t("form.preferredContact")} value={f.contact} onChange={set("contact")} options={["Text", "Call", "WhatsApp", "Email"]} />
      </div>
      {err && <p className="field-error">{err}</p>}
      <button className="btn btn-primary" onClick={submit} disabled={submitting}>{submitting ? t("form.submitting") : t("form.submit")}</button>
    </div>
  );
}

function Field(props: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; inputMode?: "numeric" | "text" }) {
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <input id={props.id} type={props.type ?? "text"} inputMode={props.inputMode} value={props.value} onChange={props.onChange} />
    </div>
  );
}
function Select(props: { id: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: string[] }) {
  return (
    <div className="field">
      <label htmlFor={props.id}>{props.label}</label>
      <select id={props.id} value={props.value} onChange={props.onChange}>
        {props.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
