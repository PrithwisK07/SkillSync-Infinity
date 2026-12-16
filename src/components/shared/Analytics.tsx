import Script from "next/script";
import { GA_ID } from "@/lib/site";

/* Google Analytics, live site only. The home page shows other pages in iframes; those are not counted a second time. */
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
}`}
    </Script>
  );
}
