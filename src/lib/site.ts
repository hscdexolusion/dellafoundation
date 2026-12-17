// Website content. All copy here is sample text from the approved UI design.
// Replace the sample text and the [bracketed] placeholders with approved content.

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
      name: "Name to be confirmed",
      role: "Executive Director",
      details: ["Organizational leadership", "Community outreach", "Partnership coordination"],
    },
    {
      name: "Name to be confirmed",
      role: "Secretary",
      details: ["Governance support", "Records and reporting", "Program administration"],
    },
    {
      name: "Name to be confirmed",
      role: "Clinical Manager",
      details: ["Clinical oversight", "Quality and safety", "Referral coordination"],
    },
    {
      name: "Name to be confirmed",
      role: "Volunteer Coordinator",
      details: ["Volunteer coordination", "Training and support", "Community mobilization"],
    },
  ],
  interests: [
    { value: "volunteer", label: "Volunteer" },
    { value: "partner", label: "Partner" },
    { value: "support", label: "Support" },
  ] as const,
  legalDraftNote:
    "Draft text for layout and review. Replace it with wording approved by the foundation's legal adviser before launch.",
};

export type InterestValue = (typeof site.interests)[number]["value"];
