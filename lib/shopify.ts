import { z } from "zod";

export const intents = {
  build: "New Shopify store",
  redesign: "Shopify redesign",
  review: "Free Shopify store review",
};

export type Intent = keyof typeof intents;

const storeUrl = z.string().trim().max(500).transform((value, ctx) => {
  try {
    const url = new URL(value.includes("://") ? value : "https://" + value);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password &&
        /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname) && !url.hostname.endsWith(".local") && !/^\/(admin|password)(\/|$)/i.test(url.pathname)) {
      return url.origin + url.pathname;
    }
  } catch {}
  ctx.addIssue({ code: "custom", message: "Enter a public store URL, like shop.example.com." });
  return z.NEVER;
});

export const shopifySchema = z.object({
  intent: z.enum(["build", "redesign", "review"]),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().max(254).email("Please check your email address."),
  store: z.union([z.literal(""), storeUrl]),
  message: z.string().trim().max(1800),
  timing: z.string().trim().max(150),
  call: z.boolean(),
}).superRefine((data, ctx) => {
  if (data.intent !== "build" && !data.store) {
    ctx.addIssue({ code: "custom", path: ["store"], message: "Please enter your store URL." });
  }
  if (data.intent === "build" && !data.message) {
    ctx.addIssue({ code: "custom", path: ["message"], message: "Tell us what you sell." });
  }
  if (data.call && !data.timing) {
    ctx.addIssue({ code: "custom", path: ["timing"], message: "Include a time and your time zone for the call." });
  }
});

export function shopifyBrief(data: z.infer<typeof shopifySchema>) {
  return [
    intents[data.intent],
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.store && `Store: ${data.store}`,
    data.message && `Project: ${data.message}`,
    data.call && "Call requested. Please confirm by email.",
    data.timing && `Timing: ${data.timing}`,
  ].filter(Boolean).join("\n");
}
