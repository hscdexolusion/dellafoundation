// Website content. All copy here is sample text from the approved UI design.
// Replace the sample text and the [bracketed] placeholders with approved content.

export const site = {
  name: "Della Foundation",
  description:
    "Sample text: a one or two sentence description of Della Foundation for search results.",
  contact: {
    email: "[email address]",
    phone: "[phone number]",
    address: "[street, city, country]",
    hours: "[weekday hours]",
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
  socials: ["Facebook", "X", "Instagram", "LinkedIn"],
  focusAreas: [
    {
      name: "Focus area one",
      text: "Sample text: one or two lines on what this area covers.",
      status: "Active" as const,
    },
    {
      name: "Focus area two",
      text: "Sample text: one or two lines on what this area covers.",
      status: "Active" as const,
    },
    {
      name: "Focus area three",
      text: "Sample text: one or two lines on what this area covers.",
      status: "Coming soon" as const,
    },
    {
      name: "Focus area four",
      text: "Sample text: one or two lines on what this area covers.",
      status: "Coming soon" as const,
    },
  ],
  team: [
    { initials: "NA", name: "Team member name", role: "Role" },
    { initials: "NB", name: "Team member name", role: "Role" },
    { initials: "NC", name: "Team member name", role: "Role" },
    { initials: "ND", name: "Team member name", role: "Role" },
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
