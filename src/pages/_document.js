import { Html, Head, Main, NextScript } from "next/document";

import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from "@/lib/site";

// Who Alpha Migrations is, for Google's knowledge panel and search results.
const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EmploymentAgency",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo2.png`,
      image: `${SITE_URL}/images/office-images/office-1.jpg`,
      email: CONTACT_EMAIL,
      description:
        "UK-based international recruitment agency connecting employers across Europe and the CIS with skilled and semi-skilled workers from South Asia and the Gulf.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Surrey Quays Road",
        addressLocality: "London",
        postalCode: "SE16 2XU",
        addressCountry: "GB",
      },
      areaServed: ["Europe", "CIS", "Gulf", "South Asia"],
      subOrganization: [
        {
          "@type": "EmploymentAgency",
          name: "Abu Muaadh (Private) Limited",
          address: { "@type": "PostalAddress", addressCountry: "LK" },
        },
        {
          "@type": "EmploymentAgency",
          name: "M/S Israt Air International",
          address: { "@type": "PostalAddress", addressCountry: "BD" },
        },
      ],
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Document() {
  return (
    <Html lang="en-GB">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/images/fevicon.png" />
        <meta name="theme-color" content="#31261d" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
