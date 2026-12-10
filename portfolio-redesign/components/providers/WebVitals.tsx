"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";

type Metric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0];
type Gtag = (cmd: "event", name: string, params: Record<string, unknown>) => void;

// Typ strony zamiast pełnego adresu: p75 liczymy per szablon (kurs Web Dev Insider, RUM).
function pageType(path: string) {
  if (path === "/") return "glowna";
  const first = path.split("/")[1];
  if (["uslugi", "blog", "projekty", "branze", "kontakt", "o-mnie"].includes(first)) return first;
  return "landing";
}

// FCP i TTFB przychodzą zwykle przed wczytaniem GA4 (ładuje się dopiero po zgodzie na cookies),
// więc metryki czekają w pamięci i idą do GA4, gdy pojawi się window.gtag. Bez zgody nic nie wychodzi.
const pending: Array<[string, Record<string, unknown>]> = [];

function getGtag() {
  return (window as unknown as { gtag?: Gtag }).gtag;
}

function flush() {
  const gtag = getGtag();
  if (typeof gtag !== "function") return false;
  while (pending.length) {
    const [name, params] = pending.shift()!;
    gtag("event", name, params);
  }
  return true;
}

function report(metric: Metric) {
  pending.push([
    metric.name,
    {
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_rating: metric.rating,
      navigation_type: metric.navigationType,
      page_type: pageType(location.pathname),
      release: (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ?? "lokalnie").slice(0, 7),
      non_interaction: true,
    },
  ]);
  flush();
}

export function WebVitals() {
  useReportWebVitals(report);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const waitForGtag = () => {
      if (timer) clearInterval(timer);
      let tries = 0;
      timer = setInterval(() => {
        if (flush() || ++tries > 20) clearInterval(timer);
      }, 1000);
    };
    waitForGtag();
    window.addEventListener("consent-granted", waitForGtag);
    return () => {
      if (timer) clearInterval(timer);
      window.removeEventListener("consent-granted", waitForGtag);
    };
  }, []);

  return null;
}
