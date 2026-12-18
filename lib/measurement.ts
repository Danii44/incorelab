import { origin } from "@/lib/site";

const measurementId = "G-8EQBW9LCMJ";
export const preferenceKey = "incorelab_measurement_v2";
export const campaignPattern = /^shopify_(uae|us|uk)_(build|redesign|review|shipping)$/;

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

let lastPage = "";
const gtag: (...args: unknown[]) => void = function () {
  const scope = window as Window & { dataLayer?: IArguments[] };
  // eslint-disable-next-line prefer-rest-params -- Google distinguishes gtag commands from array events by the arguments object.
  (scope.dataLayer ??= []).push(arguments);
};

export function measurePage(path: string) {
  if (location.origin !== origin || path === lastPage) return;
  const page = {
    page_location: origin + path,
    page_referrer: lastPage ? origin + lastPage : document.referrer ? new URL(document.referrer).origin : "",
  };
  if (!lastPage) {
    gtag("js", new Date());
    gtag("config", measurementId, {
      ...page, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
  }
  lastPage = path;
  gtag("set", page);
  gtag("event", "page_view", { ...page, campaign_name: campaign() });
}

export function track(event: EventName, intent: string) {
  if (location.origin !== origin) return;
  try {
    if (localStorage.getItem(preferenceKey) !== "yes") return;
    gtag("event", event, {
      page_location: origin + location.pathname,
      lead_type: intent, campaign_name: campaign() ?? "unattributed",
    });
  } catch {}
}
