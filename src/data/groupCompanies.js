// Group companies: each has its own page at /our-group/<id>/, a card on
// /our-group/ and a link in the "Our Group" menu.
export const GROUP_COMPANIES = [
  {
    id: "bangladesh",
    country: "Bangladesh",
    name: "M/S Israt Air International",
    tagline:
      "A licensed recruitment agency in Bangladesh, connecting skilled and semi-skilled candidates with trusted employers across the Gulf, Europe and beyond.",
    seoDescription:
      "M/S Israt Air International (RL-1471) is a licensed recruitment agency in Bangladesh and part of the Alpha Migrations group, recruiting for employers in the Gulf and Europe.",
    paragraphs: [
      "M/S Israt Air International is engaged in international manpower recruitment, helping individuals access suitable overseas employment opportunities while assisting businesses in meeting their workforce requirements. The company sources skilled and semi-skilled candidates for a diverse range of industries, serving employers across the Gulf, Europe, and other international markets.",
      "With a strong emphasis on understanding employer expectations and candidate capabilities, Israt Air International aims to make the recruitment process efficient, transparent, and reliable. From identifying suitable applicants to coordinating recruitment arrangements, the company is committed to responsible recruitment practices, regulatory compliance, and professional candidate support at every stage.",
      "As a subsidiary of Alpha Migrations, M/S Israt Air International operates with the support of its parent company’s established international employer network, recruitment expertise, and industry experience. This relationship strengthens its ability to access wider employment markets, develop new employer relationships, and connect qualified candidates with reputable organisations seeking dependable manpower solutions across Europe and the Gulf.",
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
  {
    id: "sri-lanka",
    country: "Sri Lanka",
    name: "Abu Muaadh (Private) Limited",
    tagline:
      "A licensed recruitment agency in Sri Lanka, bringing skilled and semi-skilled professionals together with reputable employers across Arab countries and Europe.",
    seoDescription:
      "Abu Muaadh (Private) Limited (License No. 2629) is a licensed recruitment agency in Sri Lanka and part of the Alpha Migrations group, recruiting for the Gulf and Europe.",
    paragraphs: [
      "Abu Muaadh (Private) Limited is dedicated to facilitating international employment by bringing skilled and semi-skilled professionals together with reputable employers across Arab countries, Europe, and other overseas markets. The company focuses on responsible manpower sourcing, ethical recruitment practices, and providing candidates with the guidance and support they need throughout the overseas employment process.",
      "As part of the Alpha Migrations group, Abu Muaadh benefits from the group’s international recruitment experience, established employer relationships, and extensive industry network. This foundation enables the company to explore diverse employment sectors, respond to evolving workforce demands, and create meaningful opportunities for candidates seeking to build their careers abroad.",
    ],
    facts: [
      { label: "Company Name", value: "Abu Muaadh (Private) Limited" },
      { label: "License No.", value: "2629" },
      { label: "Country", value: "Sri Lanka" },
      { label: "Recruits For", value: "Gulf · Europe · Worldwide" },
    ],
    scene: {},
  },
];

export function groupCompanyHref(id) {
  return `/our-group/${id}/`;
}

export function findGroupCompany(id) {
  return GROUP_COMPANIES.find((company) => company.id === id);
}
