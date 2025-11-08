"use client";
import Script from "next/script";

export default function SeoJsonLd() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EZclass",
    url: origin || "",
    description:
      "Discover your English level with our quick AI-powered adaptive placement test and get instant results.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${origin}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <Script id="ld-json-website" type="application/ld+json">
      {JSON.stringify(data)}
    </Script>
  );
}

