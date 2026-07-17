"use client";
import { useState, useRef } from "react";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { estimateMonthly, money } from "@/lib/payment";
import { Disclaimer } from "./ui/primitives";

export function PaymentCalculator({ price, stock, onEstimate }: { price: number; stock: string; onEstimate?: (m: number) => void }) {
  const t = useT();
  const track = useAnalytics();
  const [down, setDown] = useState(3000);
  const [term, setTerm] = useState(60);
  const started = useRef(false);
  const completed = useRef(false);

  const monthly = estimateMonthly(price, down, term);
  onEstimate?.(monthly);

  const onInteract = () => {
    if (!started.current) { started.current = true; track("payment_calculator_start", { stock }); }
  };
  const onCommit = () => {
    if (!completed.current) { completed.current = true; track("payment_calculator_complete", { stock, down, term, monthly: Math.round(monthly) }); }
  };

  return (
    <section className="calc" aria-label={t("vdp.calcTitle")}>
      <div className="calc-controls">
        <div className="field">
          <label htmlFor="calc-down">{t("vdp.down")} <span className="val">{money(down)}</span></label>
          <input id="calc-down" type="range" min={0} max={12000} step={250} value={down}
            onChange={(e) => { setDown(Number(e.target.value)); onInteract(); }} onMouseUp={onCommit} onTouchEnd={onCommit} onBlur={onCommit} />
        </div>
        <div className="field">
          <span className="field-label">{t("vdp.term")}</span>
          <div className="terms" role="group" aria-label={t("vdp.term")}>
            {[48, 60, 72].map((n) => (
              <button key={n} type="button" className={`term ${term === n ? "on" : ""}`} aria-pressed={term === n}
                onClick={() => { setTerm(n); onInteract(); onCommit(); }}>
                {n} {t("vdp.months")}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="calc-out">
        <div className="calc-out-l">{t("vdp.payment")}</div>
        <div className="calc-out-big">{money(monthly)}<small>/mo</small></div>
        <div className="calc-out-brk">{t("vdp.amountFinanced")} {money(Math.max(price - down, 0))} · {term} {t("vdp.months")}</div>
      </div>
      <Disclaimer id="payment" className="calc-disc" />
    </section>
  );
}
