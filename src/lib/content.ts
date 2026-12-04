export const brand = {
  name: "MUSE SOCIAL",
  tagline: "Every moment deserves the spotlight.",
  location: "Toronto, Ontario",
  email: "hello@musesocial.ca",
  phonePlaceholder: "(416) 000-0000",
  instagram: "https://instagram.com/musesocial",
  tiktok: "https://www.tiktok.com/@muse.social",
  analyticsIdEnv: "NEXT_PUBLIC_GA_MEASUREMENT_ID",
};

export const packages = [
  {
    id: "essential",
    name: "The Essential",
    eyebrow: "Foundation",
    summary: "A refined interactive photo booth experience for intimate celebrations.",
    details: [
      "Interactive mirror photo booth",
      "Standard photo templates",
      "Instant digital sharing",
      "Rental duration options available",
    ],
    addOnsHint: "Add-ons and pricing confirmed after availability review.",
  },
  {
    id: "signature",
    name: "The Signature",
    eyebrow: "Most requested",
    summary:
      "A personalized experience with custom templates and elevated keepsakes.",
    details: [
      "Custom photo templates",
      "Personalized welcome screens",
      "Enhanced digital sharing",
      "Optional printed keepsakes",
    ],
    addOnsHint: "Package inclusions and pricing tailored to your event.",
  },
  {
    id: "premiere",
    name: "The Premiere",
    eyebrow: "Flagship",
    summary:
      "A premium event installation with upgraded styling and full customization.",
    details: [
      "Premium styling installation",
      "Full custom branding",
      "Upgraded lighting & presentation",
      "Extended experience features",
    ],
    addOnsHint: "Quote provided once your date and venue are confirmed.",
  },
] as const;

export const addOns = [
  { id: "prints", label: "Printed photo keepsakes" },
  { id: "attendant", label: "On-site attendant" },
  { id: "backdrop", label: "Custom backdrop styling" },
  { id: "props", label: "Curated prop collection" },
  { id: "branding", label: "Custom event branding" },
  { id: "extended", label: "Extended rental hours" },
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
  { id: "2h", label: "2 hours" },
  { id: "3h", label: "3 hours" },
  { id: "4h", label: "4 hours" },
  { id: "5h", label: "5+ hours" },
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

export const galleryItems = [
  {
    src: "/images/wedding-gold-mirror.jpg",
    alt: "Luxury wedding mirror photo booth with floral installation",
    category: "Weddings",
    label: "Event photography",
  },
  {
    src: "/images/sweet16-mirror.jpg",
    alt: "Sweet 16 mirror booth with custom welcome graphic and lighting",
    category: "Celebrations",
    label: "Event photography",
  },
  {
    src: "/images/outdoor-mirror-night.jpg",
    alt: "Nighttime outdoor mirror booth with custom branded welcome screen",
    category: "Celebrations",
    label: "Event photography",
  },
  {
    src: "/images/mirror-velvet-rope.jpg",
    alt: "Couple approaching a mirror photo booth behind a velvet rope",
    category: "Photo Booth Experiences",
    label: "Event photography",
  },
  {
    src: "/images/guestbook-station.jpg",
    alt: "Guestbook and photobooth station with printed photo strips",
    category: "Photo Booth Experiences",
    label: "Event photography",
  },
  {
    src: "/images/mirror-redcarpet.jpg",
    alt: "VIP red carpet mirror booth installation",
    category: "Photo Booth Experiences",
    label: "Demo imagery",
  },
  {
    src: "/images/mirror-couple.jpg",
    alt: "Couple photo customization on mirror booth",
    category: "Weddings",
    label: "Demo imagery",
  },
  {
    src: "/images/sequin-friends.jpg",
    alt: "Celebration guests with sequin backdrop",
    category: "Celebrations",
    label: "Demo imagery",
  },
  {
    src: "/images/mirror-hedge.jpg",
    alt: "Mirror booth at an upscale outdoor-styled event",
    category: "Photo Booth Experiences",
    label: "Demo imagery",
  },
  {
    src: "/images/mirror-props.jpg",
    alt: "Interactive digital sticker experience",
    category: "Corporate",
    label: "Demo imagery",
  },
] as const;

export const faqs = [
  {
    q: "How does the mirror photo booth work?",
    a: "Guests step up to a full-length interactive mirror with LED lighting. They capture photos or videos, customize with digital overlays, and share instantly — all from a touchscreen experience designed for celebrations.",
  },
  {
    q: "What events do you service?",
    a: "We create experiences for weddings, birthdays, engagements, baby showers, corporate events, graduations, private parties, and brand activations across the Greater Toronto Area.",
  },
  {
    q: "How long can I rent the booth?",
    a: "Rental duration is flexible based on your celebration. Select your preferred window when booking and we’ll confirm availability and the right package for your timeline.",
  },
  {
    q: "Do you provide an attendant?",
    a: "An on-site attendant can be included as an add-on to keep the experience flowing smoothly so your guests stay in the spotlight.",
  },
  {
    q: "Can the photo templates be customized?",
    a: "Yes. We customize templates, welcome screens, and branding to match your event name, aesthetic, and keepsake style.",
  },
  {
    q: "Do guests receive digital photos?",
    a: "Yes. Guests can receive digital copies instantly for sharing — perfect for Instagram and TikTok moments.",
  },
  {
    q: "Are printed photos available?",
    a: "Printed keepsakes are available as an optional add-on. Share your vision and we’ll recommend the right print setup for your event.",
  },
  {
    q: "How far do you travel?",
    a: "We are based in Toronto, Ontario and travel throughout the GTA and surrounding regions. Share your venue details when you enquire and we’ll confirm travel for your date.",
  },
  {
    q: "How do I reserve my date?",
    a: "Submit a booking enquiry with your preferred package and date. We’ll verify availability, send a quote, and collect a deposit once your experience is approved — bookings are never auto-confirmed.",
  },
] as const;

export type PackageId = (typeof packages)[number]["id"];
export type BookingStatus =
  | "pending"
  | "quoted"
  | "approved"
  | "deposit_requested"
  | "deposit_received"
  | "declined"
  | "cancelled";
