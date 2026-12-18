export const markets = {
  us: { name: "US", currency: "USD", symbol: "$", shipping: "8", packing: "2", target: "20" },
  uk: { name: "UK", currency: "GBP", symbol: "£", shipping: "4", packing: "1", target: "15" },
  uae: { name: "UAE", currency: "AED", symbol: "AED ", shipping: "18", packing: "2", target: "60" },
};

export type Market = keyof typeof markets;
export type Inputs = Record<"margin" | "shipping" | "packing" | "target", string>;

export function sample(market: Market): Inputs {
  const { shipping, packing, target } = markets[market];
  return { margin: "40", shipping, packing, target };
}

// Keep money in minor units and rates in basis points until display.
function units(value: string) {
  if (!/^\d{1,6}([.,]\d{0,2})?$/.test(value)) return NaN;
  return Math.round(Number(value.replace(",", ".")) * 100);
}

export function estimate(values: Inputs) {
  const margin = units(values.margin);
  const shipping = units(values.shipping);
  const packing = units(values.packing);
  const target = units(values.target);
  if (!(margin > 0 && margin <= 10000) || !Number.isFinite(shipping + packing + target)) return null;
  const cost = shipping + packing;
  const floor = Math.ceil((cost + target) * 10000 / margin);
  const breakEven = Math.ceil(cost * 10000 / margin);
  return { floor, breakEven, shipping, packing, target, variable: floor - cost - target };
}
