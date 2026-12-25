// Public website content.

type TeamMember = {
  role: string;
  name?: string;
  nameParts?: string[];
  image?: string;
};

export const site = {
  name: "Della Foundation",
  description:
    "Della Foundation delivers free screening, diagnostic services and maternal care to underserved communities in Ghana.",
  contact: {
    email: "dellafoundationdnk@gmail.com",
    phone: "+233556017309",
    address: "Ghana",
    hours: "Mon - Sat, 8AM - 8PM",
  },
  nav: [
    { href: "/about", label: "About" },
    { href: "/what-we-do", label: "What we do" },
    { href: "/events", label: "Events" },
    { href: "/news", label: "News" },
    { href: "/get-involved", label: "Get involved" },
    { href: "/contact", label: "Contact" },
  ],
  legalLinks: [
    { href: "/privacy-policy", label: "Privacy policy" },
    { href: "/terms-of-use", label: "Terms of use" },
    { href: "/cookie-notice", label: "Cookie notice" },
    { href: "/registration-details", label: "Registration details" },
  ],
  socials: ["Facebook", "X", "Instagram", "LinkedIn", "TikTok"],
  focusAreas: [
    {
      name: "Basic screening",
      text: "Blood pressure and blood sugar checks, BMI assessment and accessible health education.",
      status: "Active" as const,
    },
    {
      name: "Diagnostics and maternal care",
      text: "Laboratory screening for malaria, hemoglobin, urinalysis, HIV and hepatitis, plus free ultrasound scans for pregnant women.",
      status: "Active" as const,
    },
    {
      name: "Follow-up and linkage",
      text: "Antenatal and chronic disease follow-up, NHIS enrollment support, referrals and follow-up calls to prevent loss of care.",
      status: "Active" as const,
    },
  ],
  team: [
    {
      role: "Founder",
      name: "Nyamuame Delight Kodzo",
      nameParts: ["Nyamuame", "Delight", "Kodzo"],
      image: "/founding-members/nyamuame-delight-kodzo.jpg",
    },
    {
      role: "Co-Founder",
      name: "Tay-Worgbale Stevestan Mawudekakomayor",
      nameParts: ["Tay-Worgbale", "Stevestan", "Mawudekakomayor"],
      image: "/founding-members/tay-worgbale-stevestan-mawudekakomayor.jpg",
    },
    {
      role: "Manager",
      nameParts: undefined,
    },
    {
      role: "Co-Founder",
      nameParts: undefined,
    },
    {
      role: "Founding Secretary",
      name: "Nzeh Adelaide Animah",
      nameParts: ["Nzeh", "Adelaide", "Animah"],
      image: "/founding-members/nzeh-adelaide-animah.jpg",
    },
    {
      role: "Founding Treasurer",
      nameParts: undefined,
    },
    {
      role: "Founding Member",
      name: "Doris Akomaa Ntiamoah",
      nameParts: ["Doris", "Akomaa", "Ntiamoah"],
      image: "/founding-members/doris-akomaa-ntiamoah.jpg",
    },
    {
      role: "Founding Member",
      nameParts: undefined,
      image: "/founding-members/founding-member-unnamed.jpg",
    },
  ] as TeamMember[],
  interests: [
    { value: "volunteer", label: "Volunteer" },
    { value: "partner", label: "Partner" },
    { value: "support", label: "Support" },
  ] as const,
};

export type InterestValue = (typeof site.interests)[number]["value"];
