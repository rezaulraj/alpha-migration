// Group companies: each is a tab on /our-group/ and a link in the "Our Group" menu.
export const GROUP_COMPANIES = [
  {
    id: "sri-lanka",
    country: "Sri Lanka",
    name: "Abu Muaadh (Private) Limited",
    paragraphs: [
      "Abu Muaadh recruits skilled and semi-skilled workers for employers across the Gulf, Europe, and other markets worldwide — operating under the same standards of compliance, candidate care, and service quality as Alpha Migrations.",
      "Candidates sourced through Abu Muaadh benefit from Alpha Migrations’ established employer network across Europe and the Gulf.",
    ],
    facts: [
      { label: "Company Name", value: "Abu Muaadh (Private) Limited" },
      { label: "License No.", value: "2629" },
      { label: "Country", value: "Sri Lanka" },
      { label: "Recruits For", value: "Gulf · Europe · Worldwide" },
    ],
    scene: {},
  },
  {
    id: "bangladesh",
    country: "Bangladesh",
    name: "M/S Israt Air International",
    paragraphs: [
      "Israt Air International recruits skilled and semi-skilled workers for employers across the Gulf, Europe, and other markets worldwide — operating under the same standards of compliance, candidate care, and service quality as Alpha Migrations.",
      "Candidates sourced through Israt Air International benefit from Alpha Migrations’ established employer network across Europe and the Gulf.",
    ],
    facts: [
      { label: "Company Name", value: "M/S Israt Air International" },
      { label: "License No.", value: "RL-1471" },
      { label: "Country", value: "Bangladesh" },
      { label: "Recruits For", value: "Gulf · Europe · Worldwide" },
    ],
    scene: {
      signText: "ISRAT AIR INTERNATIONAL",
      vehicleColor: "#3f7d54",
      landmark: "boat",
      label:
        "Illustration of the Israt Air International office, with palm trees, a river boat and an auto-rickshaw",
    },
  },
];

export function groupCompanyHref(id) {
  return `/our-group/#${id}`;
}
