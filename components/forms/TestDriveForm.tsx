"use client";
import { useState } from "react";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";

export function TestDriveForm({ stock }: { stock: string }) {
  const t = useT();
  const track = useAnalytics();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");

  const start = () => { setOpen(true); track("test_drive_start", { stock }); };

  const submit = async () => {
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) { setErr(t("form.required")); return; }
    setErr("");
    try {
      await fetch("/api/leads/test-drive", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, stock }),
      });
    } catch {}
    track("test_drive_submit", { stock });
    setDone(true);
  };

  if (done) {
    return <div className="form-inline-success">{t("form.success.h")} {t("form.success.p")}</div>;
  }
  if (!open) {
    return <button className="btn btn-ghost" onClick={start}>{t("cta.scheduleTestDrive")}</button>;
  }
  return (
    <div className="td-form">
      <div className="field"><label htmlFor="td-name">{t("form.name")}</label><input id="td-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>
      <div className="field"><label htmlFor="td-phone">{t("form.phone")}</label><input id="td-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></div>
      {err && <p className="field-error">{err}</p>}
      <button className="btn btn-primary" onClick={submit}>{t("cta.scheduleTestDrive")}</button>
    </div>
  );
}
