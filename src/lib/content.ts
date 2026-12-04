export const brand = {
  name: "MUSE SOCIAL",
  tagline: "Every moment deserves the spotlight.",
  location: "Toronto, Ontario",
  email: "hello@musesocial.ca",
  phone: "(416) 000-0000",
  phoneNote: "Phone number placeholder — update when ready.",
  instagram: "https://instagram.com/musesocial",
  tiktok: "https://www.tiktok.com/@muse.social",
  serviceArea:
    "Greater Toronto Area and surrounding regions. Travel fees may apply outside central Toronto.",
  analyticsIdEnv: "NEXT_PUBLIC_GA_MEASUREMENT_ID",
};

export const packages = [
  {
    id: "essential",
    name: "The Essential",
    eyebrow: "Foundation",
    priceCents: 44900,
    includedHours: 2,
    summary:
      "A refined interactive mirror photo booth experience for intimate celebrations.",
    details: [
      "2-hour mirror photo booth rental",
      "Interactive touchscreen experience",
      "Digital photo sharing",
      "Personalized photo template",
      "Basic setup",
    ],
  },
  {
    id: "signature",
    name: "The Signature",
    eyebrow: "Most requested",
    priceCents: 59900,
    includedHours: 3,
    summary:
      "A personalized experience with prints, styling accents, and an attendant.",
    details: [
      "3-hour rental",
      "Everything in Essential",
      "Instant photo prints",
      "Red carpet and velvet ropes",
      "Personalized welcome screen",
      "Attendant",
    ],
  },
  {
    id: "premiere",
    name: "The Premiere",
    eyebrow: "Flagship",
    priceCents: 79900,
    includedHours: 4,
    summary:
      "A premium event installation with elevated styling and keepsake moments.",
    details: [
      "4-hour rental",
      "Everything in Signature",
      "Premium backdrop styling",
      "Personalized photo guestbook",
      "Additional decorative touches",
      "Premium keepsake experience",
    ],
  },
] as const;

export const addOns = [
  {
    id: "guestbook",
    label: "Personalized photo guestbook",
    description:
      "Guests add printed photos and handwritten messages to a keepsake book.",
    priceCents: 10000,
    priceLabel: "$100",
    availableFor: ["essential", "signature", "premiere"] as const,
    includedIn: ["premiere"] as const,
  },
  {
    id: "redcarpet",
    label: "Red carpet and velvet ropes",
    description: "Chrome stanchions, velvet rope, and red carpet presentation.",
    priceCents: 10000,
    priceLabel: "$100",
    availableFor: ["essential", "signature", "premiere"] as const,
    includedIn: ["signature", "premiere"] as const,
  },
  {
    id: "backdrop",
    label: "Premium backdrop",
    description: "Elevated backdrop styling for a polished photo moment.",
    priceCents: 12500,
    priceLabel: "$125",
    availableFor: ["essential", "signature", "premiere"] as const,
    includedIn: ["premiere"] as const,
  },
  {
    id: "decor",
    label: "Additional decor styling",
    description: "Decorative accents tailored to your celebration.",
    priceCents: 7500,
    priceLabel: "From $75",
    availableFor: ["essential", "signature", "premiere"] as const,
    includedIn: ["premiere"] as const,
  },
  {
    id: "custom_template",
    label: "Custom photo template",
    description: "Extra custom design work for templates and branding.",
    priceCents: 4000,
    priceLabel: "$40",
    availableFor: ["essential", "signature", "premiere"] as const,
    includedIn: [] as const,
  },
] as const;

export const eventTypes = [
  "Wedding",
  "Birthday",
  "Engagement",
  "Baby shower",
  "Corporate event",
  "Graduation",
  "Private party",
  "Brand activation",
  "Other",
] as const;

export const durations = [
  { id: "2h", label: "2 hours", hours: 2 },
  { id: "3h", label: "3 hours", hours: 3 },
  { id: "4h", label: "4 hours", hours: 4 },
  { id: "5h", label: "5 hours", hours: 5 },
] as const;

export const stylingFeatures = [
  {
    title: "Red carpet installations",
    description: "A polished arrival moment that frames the booth as the spotlight.",
    image: "/images/mirror-redcarpet.jpg",
  },
  {
    title: "Velvet ropes & chrome stanchions",
    description: "VIP cues that guide the flow and elevate the presentation.",
    image: "/images/mirror-velvet-rope.jpg",
  },
  {
    title: "Premium backdrops",
    description: "Styled backgrounds that photograph beautifully all night.",
    image: "/images/sequin-friends.jpg",
  },
  {
    title: "Personalized photo guestbook",
    description:
      "Guests print their photos, write a message, and leave a keepsake you can revisit forever.",
    image: "/images/guestbook-station.jpg",
  },
  {
    title: "Custom photo templates",
    description: "Event names, monograms, and branding designed for your celebration.",
    image: "/images/mirror-couple.jpg",
  },
  {
    title: "Instant photo prints",
    description: "Take-home prints guests can share, gift, or place in the guestbook.",
    image: "/images/sweet16-mirror.jpg",
  },
] as const;

export const occasions = [
  {
    id: "weddings",
    title: "Weddings",
    description:
      "Romantic mirror moments and custom templates that celebrate your love story.",
    image: "/images/wedding-gold-mirror.jpg",
  },
  {
    id: "birthdays",
    title: "Birthdays",
    description:
      "High-energy interactive experiences that turn guests into the main event.",
    image: "/images/sweet16-mirror.jpg",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description:
      "Brandable photo experiences for launches, galas, and client celebrations.",
    image: "/images/mirror-redcarpet.jpg",
  },
  {
    id: "engagements",
    title: "Engagements",
    description:
      "Intimate, elevated setups that capture the glow of newly promised forever.",
    image: "/images/mirror-velvet-rope.jpg",
  },
  {
    id: "private",
    title: "Private Celebrations",
    description:
      "From showers to soirées — glamorous installations tailored to your night.",
    image: "/images/outdoor-mirror-night.jpg",
  },
] as const;

export const experienceImages = [
  {
    src: "/images/wedding-gold-mirror.jpg",
    alt: "Bride and groom with a gold-framed mirror photo booth at a wedding",
    caption: "Wedding mirror experiences",
  },
  {
    src: "/images/sweet16-mirror.jpg",
    alt: "Custom Sweet 16 welcome screen on an illuminated mirror photo booth",
    caption: "Personalized welcome screens",
  },
  {
    src: "/images/mirror-velvet-rope.jpg",
    alt: "Guests at a mirror photo booth with gold stanchions and velvet rope",
    caption: "VIP event installations",
  },
  {
    src: "/images/outdoor-mirror-night.jpg",
    alt: "Outdoor night mirror photo booth with custom cultural event branding",
    caption: "Custom event branding",
  },
  {
    src: "/images/guestbook-station.jpg",
    alt: "Photo booth guestbook station with printed strips and guest messages",
    caption: "Printed keepsakes & guestbooks",
  },
  {
    src: "/images/mirror-hedge.jpg",
    alt: "Full-length mirror photo booth with LED frame against a hedge wall",
    caption: "Full-length mirror booth",
  },
  {
    src: "/images/mirror-couple.jpg",
    alt: "Guest customizing a photo on the interactive mirror touchscreen",
    caption: "Interactive touchscreen",
  },
] as const;

export const galleryCategories = [
  "All",
  "Mirror Photo Booth",
  "Weddings",
  "Birthdays & Celebrations",
  "Event Styling",
  "Guestbooks & Keepsakes",
] as const;

export const galleryItems = [
  {
    src: "/images/wedding-gold-mirror.jpg",
    alt: "Luxury wedding mirror photo booth with floral installation",
    category: "Weddings",
    label: "Sample / conceptual imagery",
  },
  {
    src: "/images/sweet16-mirror.jpg",
    alt: "Sweet 16 mirror booth with custom welcome graphic and lighting",
    category: "Birthdays & Celebrations",
    label: "Sample / conceptual imagery",
  },
  {
    src: "/images/outdoor-mirror-night.jpg",
    alt: "Nighttime outdoor mirror booth with custom branded welcome screen",
    category: "Birthdays & Celebrations",
    label: "Sample / conceptual imagery",
  },
  {
    src: "/images/mirror-velvet-rope.jpg",
    alt: "Couple approaching a mirror photo booth behind a velvet rope",
    category: "Event Styling",
    label: "Sample / conceptual imagery",
  },
  {
    src: "/images/guestbook-station.jpg",
    alt: "Guestbook and photobooth station with printed photo strips",
    category: "Guestbooks & Keepsakes",
    label: "Sample / conceptual imagery",
  },
  {
    src: "/images/mirror-redcarpet.jpg",
    alt: "VIP red carpet mirror booth installation",
    category: "Event Styling",
    label: "Supplier demonstration",
  },
  {
    src: "/images/mirror-couple.jpg",
    alt: "Couple photo customization on mirror booth",
    category: "Mirror Photo Booth",
    label: "Supplier demonstration",
  },
  {
    src: "/images/sequin-friends.jpg",
    alt: "Celebration guests with sequin backdrop",
    category: "Event Styling",
    label: "Supplier demonstration",
  },
  {
    src: "/images/mirror-hedge.jpg",
    alt: "Mirror booth at an upscale outdoor-styled event",
    category: "Mirror Photo Booth",
    label: "Supplier demonstration",
  },
  {
    src: "/images/mirror-props.jpg",
    alt: "Interactive digital sticker experience",
    category: "Mirror Photo Booth",
    label: "Supplier demonstration",
  },
] as const;

export const faqs = [
  {
    q: "How does the mirror photo booth work?",
    a: "Guests step up to a full-length interactive mirror with LED lighting. They capture photos or videos, customize with digital overlays, and share instantly from a touchscreen experience designed for celebrations.",
  },
  {
    q: "What events do you service?",
    a: "Weddings, birthdays, engagements, baby showers, corporate events, graduations, private parties, and brand activations across the Greater Toronto Area.",
  },
  {
    q: "What do the package prices include?",
    a: "Listed prices are preliminary CAD launch prices before HST. Each package includes a set rental duration and the features shown. Final inclusions and availability are confirmed after we review your enquiry.",
  },
  {
    q: "Can I add a guestbook or styling?",
    a: "Yes. Personalized photo guestbooks, red carpet setups, premium backdrops, decor styling, and custom templates can be added during booking when available for your package.",
  },
  {
    q: "Do you provide an attendant?",
    a: "An attendant is included with The Signature and The Premiere. For The Essential, attendant coverage can be discussed when we prepare your quote.",
  },
  {
    q: "Do guests receive digital photos?",
    a: "Yes. Guests can receive digital copies instantly for sharing — perfect for Instagram and TikTok.",
  },
  {
    q: "Are printed photos available?",
    a: "Instant prints are included with The Signature and The Premiere, and can be arranged for other packages where available.",
  },
  {
    q: "How far do you travel?",
    a: "We are based in Toronto and travel throughout the GTA and surrounding regions. Share your venue details when you enquire and we will confirm travel and any applicable fees.",
  },
  {
    q: "How do deposits and confirmation work?",
    a: "Submitting the form creates an enquiry only. Once we verify availability, we send a quote. A deposit is requested after approval — bookings are never auto-confirmed.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Deposit and cancellation terms are confirmed in your quote and service agreement. As a launch baseline: deposits are required to reserve an approved date; rescheduling is subject to availability; cancellation terms are provided in writing before payment.",
  },
] as const;

export const policies = {
  rentalTerms: [
    "Packages and add-ons shown online are preliminary launch offerings in CAD before HST.",
    "A submitted enquiry is not a confirmed reservation.",
    "Final inclusions, timing, power access, venue rules, and staffing are confirmed in writing.",
    "Client is responsible for providing suitable indoor/outdoor placement, power access, and venue approvals.",
  ],
  deposit: [
    "After availability is verified and a quote is approved, a deposit is required to reserve the date.",
    "Remaining balance timing is confirmed in your quote.",
    "Deposit payment links are issued only after owner approval.",
  ],
  cancellation: [
    "Rescheduling is subject to availability and must be requested in writing.",
    "Cancellation and refund terms are provided with your quote before any deposit is collected.",
    "Date holds are not guaranteed until the approved deposit is received.",
  ],
  delivery: [
    "Delivery, setup, and teardown time are planned around your event schedule.",
    "Setup requirements (space, flooring, power, weather contingency) are reviewed before confirmation.",
    "Outdoor setups may require weather considerations and venue permissions.",
  ],
  travel: [
    brand.serviceArea,
    "Travel fees, if applicable, are quoted before confirmation.",
  ],
};

export type PackageId = (typeof packages)[number]["id"];
export type AddOnId = (typeof addOns)[number]["id"];
export type BookingStatus =
  | "pending"
  | "quoted"
  | "approved"
  | "deposit_requested"
  | "deposit_received"
  | "declined"
  | "cancelled";
