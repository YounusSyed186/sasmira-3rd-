export type SubRoute = {
  label: string;
  href: string;
};

export type PrimaryRoute = {
  label: string;
  href: string;
  sectionNumber: string;
  children?: SubRoute[];
};

export const PRIMARY_NAV: PrimaryRoute[] = [
  { label: "Home", href: "/", sectionNumber: "01" },
  {
    label: "About",
    href: "/about",
    sectionNumber: "02",
    children: [
      { label: "About SASMIRA", href: "/about" },
      { label: "75 Years Anniversary", href: "/about#anniversary" },
      { label: "Awards & Recognition", href: "/about#awards" },
      { label: "Membership", href: "/about#membership" },
    ],
  },
  {
    label: "Management",
    href: "/management",
    sectionNumber: "03",
    children: [
      { label: "Senior Leadership", href: "/management" },
      { label: "Council Members", href: "/management#council" },
      { label: "Editorial Board", href: "/management#editorial-board" },
      { label: "Scientific & Admin Staff", href: "/management#scientific-staff" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    sectionNumber: "04",
    children: [
      { label: "COE — Agrotech", href: "/research#coe" },
      { label: "Textiles & Agrotextiles R&D", href: "/research#textiles-development" },
      { label: "Ongoing & Completed Projects", href: "/research#projects" },
      { label: "Patents & QCO Standards", href: "/research#patents" },
    ],
  },
  {
    label: "Testing",
    href: "/testing",
    sectionNumber: "05",
    children: [
      { label: "NABL Testing Overview", href: "/testing" },
      { label: "Chemical & Mechanical", href: "/testing#chemical" },
      { label: "Analytical & Microbiology", href: "/testing#analytical" },
      { label: "Instruments & Consultancy", href: "/testing#instruments" },
    ],
  },
  { label: "Education", href: "/education", sectionNumber: "06" },
  {
    label: "Publications",
    href: "/publications",
    sectionNumber: "07",
    children: [
      { label: "MMTI Scientific Journal", href: "/publications#mmti" },
      { label: "Annual Reports", href: "/publications#annual-reports" },
      { label: "Agrotextile Booklets", href: "/publications#booklets" },
    ],
  },
  { label: "Events", href: "/events", sectionNumber: "08" },
  {
    label: "Contact",
    href: "/contact",
    sectionNumber: "09",
    children: [
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const SEARCHABLE_INDEX = [
  { label: "Home — The Woven Editorial", href: "/", tag: "01" },
  { label: "About SASMIRA & 75 Years Heritage", href: "/about", tag: "02" },
  { label: "Management, Council & Scientific Staff", href: "/management", tag: "03" },
  { label: "Research, COE Agrotech, Projects & Patents", href: "/research", tag: "04" },
  { label: "NABL Testing, Instruments & Consultancy", href: "/testing", tag: "05" },
  { label: "Education & Affiliated Institutes", href: "/education", tag: "06" },
  { label: "Publications, MMTI Journal & Annual Reports", href: "/publications", tag: "07" },
  { label: "Institutional Events Gallery", href: "/events", tag: "08" },
  { label: "Careers & Open Positions", href: "/careers", tag: "09" },
  { label: "Frequently Asked Questions (FAQ)", href: "/faq", tag: "10" },
  { label: "Contact SASMIRA Worli Mumbai", href: "/contact", tag: "11" },
];
