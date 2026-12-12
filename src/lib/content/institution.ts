export type NavItem = {
  label: string;
  href: string;
  sectionNumber: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero", sectionNumber: "01" },
  { label: "About", href: "#institution", sectionNumber: "02" },
  { label: "Research", href: "#research", sectionNumber: "03" },
  { label: "Testing", href: "#testing", sectionNumber: "04" },
  { label: "Heritage", href: "#heritage", sectionNumber: "05" },
  { label: "Leadership", href: "#leadership", sectionNumber: "06" },
  { label: "Education", href: "#education", sectionNumber: "07" },
  { label: "Impact", href: "#impact", sectionNumber: "08" },
  { label: "Contact", href: "#collaboration", sectionNumber: "09" },
];

export type LeaderProfile = {
  id: string;
  name: string;
  designation: string;
  image: string;
  url: string;
  staggerClass: string;
  rotationDeg: number;
};

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "president",
    name: "Shri Mihir R. Mehta",
    designation: "President, SASMIRA",
    image: "/assets/sasmira/enhanced/president.webp",
    url: "/management",
    staggerClass: "lg:translate-y-0",
    rotationDeg: -0.8,
  },
  {
    id: "vice-president",
    name: "Smt. Smita A. Yeole",
    designation: "Vice President, SASMIRA",
    image: "/assets/sasmira/enhanced/vice-president.webp",
    url: "/management",
    staggerClass: "lg:translate-y-9",
    rotationDeg: 0.7,
  },
  {
    id: "director-general",
    name: "Dr. Ashok Kumar Tiwari",
    designation: "Director General, SASMIRA",
    image: "/assets/sasmira/enhanced/director-general.webp",
    url: "/management",
    staggerClass: "lg:-translate-y-7",
    rotationDeg: -0.5,
  },
  {
    id: "deputy-director",
    name: "Shri Ravi Prakash Singh",
    designation: "Deputy Director — Technical, SASMIRA",
    image: "/assets/sasmira/enhanced/deputy-director.webp",
    url: "/management",
    staggerClass: "lg:translate-y-4",
    rotationDeg: 0.8,
  },
];

export type ImpactStat = {
  value: string;
  label: string;
  detail: string;
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: "75+",
    label: "Years of Heritage",
    detail: "Established in 1950",
  },
  {
    value: "600+",
    label: "Publications",
    detail: "Scientific papers & technical monographs",
  },
  {
    value: "20+",
    label: "Unique Patents",
    detail: "Applied fibre & functional textile IP",
  },
  {
    value: "687+",
    label: "Industry Partners",
    detail: "Collaborative research & testing",
  },
];

export type PartnerLogo = {
  name: string;
  src: string;
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Aditya Birla", src: "/assets/sasmira/enhanced/partners/aditya-birla.png" },
  { name: "Colourtex", src: "/assets/sasmira/enhanced/partners/colourtex.png" },
  { name: "Garware", src: "/assets/sasmira/enhanced/partners/garware.png" },
  { name: "Kusumgar", src: "/assets/sasmira/enhanced/partners/kusumgar.png" },
  { name: "Oriental Mills", src: "/assets/sasmira/enhanced/partners/oriental-mills.png" },
  { name: "Reliance", src: "/assets/sasmira/enhanced/partners/reliance.png" },
  { name: "Tata Steel", src: "/assets/sasmira/enhanced/partners/tata-steel.png" },
  { name: "Techfab India", src: "/assets/sasmira/enhanced/partners/techfab-india.png" },
  { name: "Vissco", src: "/assets/sasmira/enhanced/partners/vissco.png" },
];

export const EDUCATION_CAPABILITIES = [
  {
    title: "Academic Programmes in Textiles",
    subtitle: "Diploma, undergraduate & postgraduate textile technology curricula",
    href: "/education",
  },
  {
    title: "Industry Training & Skill Development",
    subtitle: "Hands-on technical workshops on weaving, knitting & characterisation",
    href: "/education",
  },
  {
    title: "Internships & Industry Projects",
    subtitle: "Applied laboratory and pilot-plant exposure with textile leaders",
    href: "/education",
  },
  {
    title: "Continuing Education & Executive Programmes",
    subtitle: "Specialised technical programmes for working professionals",
    href: "/education",
  },
];

export const INSTITUTION_CONTACT = {
  fullName: "The Synthetic & Art Silk Mills' Research Association",
  tagline: "(An Approved body of Ministry of Textiles, Government of India.)",
  shortName: "SASMIRA",
  established: "1950",
  address: "Sasmira Marg, Worli, Mumbai, Maharashtra 400030",
  email: "ed@sasmira.org",
  phone: "+91 22 6977 6000",
  website: "https://sasmira.org/",
};
