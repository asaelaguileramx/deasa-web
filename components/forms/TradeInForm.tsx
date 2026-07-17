"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";

export function TradeInForm() {
  const t = useT();
  const track = useAnalytics();
  const started = useRef(false);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", phone: "", year: "", make: "", model: "", mileage: "", interested: "", contact: "Text" });

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!started.current) { started.current = true; track("trade_in_start"); }
    setF({ ...f, [k]: e.target.value });
  };

  const submit = async () => {
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 10 || !f.make || !f.model) { setErr(t("form.required")); return; }
    setErr(""); setSubmitting(true);
    try { await fetch("/api/leads/trade-in", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }); } catch {}
    track("trade_in_submit", { make: f.make, model: f.model });
    setSubmitting(false); setDone(true);
  };

  if (done) return (
    <div className="form-success">
      <h3>{t("form.success.h")}</h3>
      <p>{t("form.success.p")}</p>
      <div className="form-success-cta">
        <Link className="btn btn-primary" href="/inventory">{t("cta.browseInventory")} →</Link>
        <Link className="btn btn-ghost" href="/financing">{t("cta.exploreFinancing")}</Link>
      </div>
    </div>
  );

  return (
    <div className="lead-form">
      <p className="trade-note">{t("trade.estimateNote")}</p>
      <div className="form-grid">
        <div className="field"><label htmlFor="ti-name">{t("form.name")}</label><input id="ti-name" value={f.name} onChange={set("name")} autoComplete="name" /></div>
        <div className="field"><label htmlFor="ti-phone">{t("form.phone")}</label><input id="ti-phone" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></div>
        <div className="field"><label htmlFor="ti-year">{t("form.year")}</label><input id="ti-year" inputMode="numeric" value={f.year} onChange={set("year")} /></div>
        <div className="field"><label htmlFor="ti-make">{t("form.make")}</label><input id="ti-make" value={f.make} onChange={set("make")} /></div>
        <div className="field"><label htmlFor="ti-model">{t("form.model")}</label><input id="ti-model" value={f.model} onChange={set("model")} /></div>
        <div className="field"><label htmlFor="ti-miles">{t("form.mileage")}</label><input id="ti-miles" inputMode="numeric" value={f.mileage} onChange={set("mileage")} /></div>
        <div className="field full"><label htmlFor="ti-int">{t("form.interestedVehicle")}</label><input id="ti-int" value={f.interested} onChange={set("interested")} placeholder="e.g. 2021 Toyota RAV4" /></div>
        <div className="field"><label htmlFor="ti-contact">{t("form.preferredContact")}</label><select id="ti-contact" value={f.contact} onChange={set("contact")}>{["Text", "Call", "WhatsApp"].map((o) => <option key={o}>{o}</option>)}</select></div>
      </div>
      {err && <p className="field-error">{err}</p>}
      <button className="btn btn-primary" onClick={submit} disabled={submitting}>{submitting ? t("form.submitting") : t("cta.requestEvaluation")}</button>
    </div>
  );
}
