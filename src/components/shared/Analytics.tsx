import Script from "next/script";
import { ADS_ID, GA_ID, META_PIXEL_ID } from "@/lib/site";

/* Google Analytics and ad tags, live site only. The home page shows other pages in iframes; those are not counted a second time. */
export default function Analytics() {
  return (
    <Script id="ga" strategy="afterInteractive">
      {`if (window.self === window.top && location.hostname.endsWith("skillsyncinfinity.com")) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "${GA_ID}");
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
  document.head.appendChild(s);
  if ("${ADS_ID}") window.gtag("config", "${ADS_ID}");
  if ("${META_PIXEL_ID}") {
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    var p = document.createElement("script");
    p.async = true;
    p.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(p);
    f("init", "${META_PIXEL_ID}");
    f("track", "PageView");
  }
}`}
    </Script>
  );
}
