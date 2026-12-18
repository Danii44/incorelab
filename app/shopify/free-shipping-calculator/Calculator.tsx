"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { estimate, markets, sample, type Market, type Inputs } from "@/lib/shipping";

const fields = [
  ["margin", "Margin before delivery", "After product cost and percentage fees. Use margin, not markup."],
  ["shipping", "Shipping cost", "What you pay the carrier for one order."],
  ["packing", "Other costs per order", "Include packing, handling and flat fees."],
  ["target", "Amount to keep", "What you want left per order before overhead."],
] as const;

export function Calculator({ initial }: { initial: Market }) {
  const [market, setMarket] = useState(initial);
  const [values, setValues] = useState<Inputs>(sample(initial));
  const [edited, setEdited] = useState(false);
  const result = estimate(values);
  const { symbol, currency } = markets[market];
  const money = (amount: number) => symbol + (amount / 100).toLocaleString("en-US", {
    minimumFractionDigits: amount % 100 ? 2 : 0, maximumFractionDigits: 2,
  });
  function reset(next: Market) {
    setMarket(next);
    setValues(sample(next));
    setEdited(false);
  }
  return (
    <section className="freight-grid" aria-label="Calculate your shipping threshold">
      <div>
        <div className="freight-head">
          <div role="group" aria-label="Load a market example" className="freight-toggle">
            {(Object.keys(markets) as Market[]).map(code => (
              <button key={code} aria-pressed={market === code}
                onClick={() => { if (market !== code) reset(code); }}>{markets[code].currency}</button>
            ))}
          </div>
          <button className="freight-reset" onClick={() => reset(market)}><RotateCcw size={15} /> Reset</button>
        </div>
        <p className="freight-note">Switching currency loads a new example and replaces your inputs.</p>
        {fields.map(([id, title, hint]) => (
          <label className="freight-field" key={id}>
            <span>{title}<small id={id + "-hint"}>{hint}</small></span>
            <span className="freight-input">
              <span aria-hidden="true">{id === "margin" ? "%" : symbol}</span>
              <input type="text" inputMode="decimal" autoComplete="off"
                aria-label={title + (id === "margin" ? " (%)" : " (" + currency + ")")}
                aria-describedby={id + "-hint"} value={values[id]}
                aria-invalid={!estimate({ ...sample(market), [id]: values[id] })}
                onChange={event => {
                  setValues({ ...values, [id]: event.target.value });
                  setEdited(true);
                }} />
            </span>
          </label>
        ))}
      </div>
      <div className="freight-result" aria-live="polite" aria-atomic="true">
        <div className="freight-kicker">{edited ? "Your estimate" : markets[market].name + " example"} / {currency}</div>
        <h2>Minimum order value</h2>
        {result ? <>
          <strong>{money(result.floor)}</strong>
          <p>At this subtotal, you keep {money(result.target)} after the costs below.</p>
          <div className="freight-bar" aria-hidden="true">
            {[result.variable, result.shipping + result.packing, result.target].map((amount, i) =>
              <span key={i} style={{ flexGrow: amount }} />)}
          </div>
          <dl>
            <div><dt>Products and percentage fees</dt><dd>{money(result.variable)}</dd></div>
            <div><dt>Shipping and other costs</dt><dd>{money(result.shipping + result.packing)}</dd></div>
            <div><dt>Amount left</dt><dd>{money(result.target)}</dd></div>
          </dl>
          <p className="freight-floor">Break-even subtotal <b>{money(result.breakEven)}</b></p>
        </> : <p role="alert">Use a margin above 0% and up to 100%. Enter non-negative amounts below 1,000,000 with up to two decimal places. Leave out currency symbols and thousands separators.</p>}
      </div>
    </section>
  );
}
