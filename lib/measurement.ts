export const containerId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";
export const hasMeasurement = /^GTM-[A-Z0-9]{5,}$/.test(containerId) && !containerId.endsWith("INCORELAB");
export const preferenceKey = "incorelab_measurement";
export const campaignPattern = /^shopify_(uae|us|uk)_(build|redesign|review)$/;

type EventName = "generate_lead" | "whatsapp_click" | "brief_copied" | "booking_request";

export function campaign() {
  const tag = new URLSearchParams(window.location.search).get("utm_campaign");
  if (tag && campaignPattern.test(tag)) return tag;
  try {
    const saved = sessionStorage.getItem("incorelab_campaign");
    if (saved && campaignPattern.test(saved)) return saved;
  } catch {}
  return undefined;
}

export function track(event: EventName, intent: string, reference?: string) {
  if (!hasMeasurement) return;
  try {
    if (localStorage.getItem(preferenceKey) !== "yes") return;
    const scope = window as Window & { dataLayer?: object[] };
    (scope.dataLayer ??= []).push({
      event, lead_type: intent, campaign_name: campaign() ?? "unattributed",
      lead_reference: reference ?? null,
    });
  } catch {}
}
