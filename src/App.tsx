import { useEffect, useMemo, useState } from "react"

export type Tab = "home" | "explore" | "events" | "gigs" | "profile"
type IconName = Tab | "search" | "bell" | "arrow" | "heart" | "pin" | "clock" | "calendar" | "close" | "plus" | "check"

export type Listing = {
  id: string
  title: string
  type: string
  location: string
  meta: string
  image: string
  badge?: string
}

type ProfileData = {
  id: string
  name: string
  company: string
  location: string
  bio: string
  roles: string[]
  skills: string[]
  genres: string[]
  expertise: string[]
  price: string
  radius: string
  availability: string
}

export type MarketplaceListing = {
  id: string
  title: string
  category: string
  location: string
  city: string
  price: number
  availability: string
  expertise: string
  radius: number
  capacity?: number
  availableDate: string
  description: string
  image: string
  portfolio: string[]
  owned?: boolean
}

type EventRequirement = {
  category: string
  quantity: number
  details: string
  area: string
}

type EventBudgetItem = {
  amount: number
  priority: "Essential" | "Important" | "Optional"
}

type EventProject = {
  id: string
  name: string
  type: string
  date: string
  time: string
  city: string
  location: string
  attendance: number
  totalBudget: number
  requirements: EventRequirement[]
  budgets: Record<string, EventBudgetItem>
  image: string
  status: string
}

export type Opportunity = {
  id: string
  eventId: string
  title: string
  category: string
  organizer: string
  city: string
  radius: number
  date: string
  payMin: number
  payMax: number
  requirements: string
  expertise: string[]
  peopleNeeded: number
  urgency: string
  brief: string
  image: string
  owned?: boolean
}

type GigApplication = {
  id: string
  opportunityId: string
  profileId: string
  providerName: string
  message: string
  status: "Submitted" | "Shortlisted" | "Accepted" | "Declined"
  isMine: boolean
}

type UrgentRequest = {
  id: string
  category: string
  eventName: string
  organizer: string
  location: string
  city: string
  radius: number
  date: string
  startTime: string
  quantity: number
  budget: number
  description: string
  availability: string
  image: string
  owned?: boolean
}

type UrgentResponse = {
  id: string
  requestId: string
  profileId: string
  providerName: string
  message: string
  status: "Submitted" | "Selected" | "Not selected"
  isMine: boolean
}

const photos = {
  crowd:
    "https://images.unsplash.com/photo-1765738042644-a290f0a4a29f?auto=format&fit=crop&w=1000&q=85",
  dj: "https://images.unsplash.com/photo-1766650581146-62c53f15e1c0?auto=format&fit=crop&w=800&q=85",
  club: "https://images.unsplash.com/photo-1766650551411-255302810122?auto=format&fit=crop&w=900&q=85",
  people:
    "https://images.unsplash.com/photo-1764510376577-cd0058031bb3?auto=format&fit=crop&w=800&q=85",
  portrait:
    "https://images.unsplash.com/photo-1590920212394-a92a59d15f7f?auto=format&fit=crop&w=600&q=85",
  studio:
    "https://images.unsplash.com/photo-1686242585106-f6f3547bc4ae?auto=format&fit=crop&w=900&q=85",
  mixer:
    "https://images.unsplash.com/photo-1686242584283-cc2592a20744?auto=format&fit=crop&w=900&q=85",
}

const providers: Listing[] = [
  {
    id: "p1",
    title: "Mara Vex",
    type: "DJ · TECHNO",
    location: "Manchester",
    meta: "From £350",
    image: photos.dj,
    badge: "AVAILABLE",
  },
  {
    id: "p2",
    title: "Unit 08",
    type: "VENUE · 450 CAP",
    location: "London E8",
    meta: "From £1.2k",
    image: photos.people,
  },
  {
    id: "p3",
    title: "Nightshift Crew",
    type: "EVENT STAFF",
    location: "London",
    meta: "From £22/hr",
    image: photos.crowd,
    badge: "VERIFIED",
  },
]

const gigs: Listing[] = [
  {
    id: "g1",
    title: "Opening DJ — Warehouse",
    type: "DJ",
    location: "Bristol",
    meta: "19 JUL · £450",
    image: photos.club,
    badge: "URGENT",
  },
  {
    id: "g2",
    title: "4× SIA Security",
    type: "SECURITY",
    location: "London E2",
    meta: "26 JUL · £180/DAY",
    image: photos.people,
    badge: "2 DAYS LEFT",
  },
  {
    id: "g3",
    title: "Tour Van + Driver",
    type: "TRANSPORT",
    location: "UK TOUR",
    meta: "03–08 AUG · £1.4K",
    image: photos.crowd,
  },
  {
    id: "g4",
    title: "Lighting Technician",
    type: "PRODUCTION",
    location: "Leeds",
    meta: "11 AUG · £320",
    image: photos.dj,
  },
]

const sharedEventCatalog = [
  {
    id: "e1",
    name: "Concrete: All Night",
    type: "CLUB NIGHT",
    location: "Fold, London",
    city: "London",
    date: "2026-07-20",
    time: "23:00",
    image: photos.crowd,
  },
  {
    id: "e2",
    name: "Signal / Open Air",
    type: "FESTIVAL",
    location: "Depot Mayfield",
    city: "Manchester",
    date: "2026-08-02",
    time: "14:00",
    image: photos.club,
  },
  {
    id: "e3",
    name: "Low Frequency",
    type: "LIVE + DJ",
    location: "Strange Brew, Bristol",
    city: "Bristol",
    date: "2026-08-09",
    time: "20:00",
    image: photos.people,
  },
]

const eventListings: Listing[] = sharedEventCatalog.map((event) => ({
  id: event.id,
  title: event.name,
  type: event.type,
  location: event.location,
  meta: `${new Date(`${event.date}T12:00:00`)
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
    .toUpperCase()} · ${event.time}`,
  image: event.image,
}))

const categories = [
  "All",
  "DJs",
  "Musicians",
  "Venues",
  "Security",
  "Equipment",
  "Transport",
  "Staff",
]

const professionalRoles = [
  "DJ/Musician",
  "Venue",
  "Security",
  "Equipment",
  "Transport",
  "Event Staff",
  "Event Manager",
  "Catering",
]

const defaultProfile: ProfileData = {
  id: "profile-mara-vex",
  name: "Mara Vex",
  company: "Vex Sound / Independent",
  location: "Manchester, UK",
  bio: "Club DJ and event producer focused on leftfield techno, warehouse programming and building memorable late-night rooms.",
  roles: ["DJ/Musician", "Event Manager"],
  skills: ["CDJ-3000", "Vinyl", "Programming", "Stage management"],
  genres: ["Techno", "Electro", "Breaks"],
  expertise: ["Club nights", "Warehouses", "Brand events"],
  price: "£350",
  radius: "120 miles",
  availability: "Available this month",
}

const sharedProfileCatalog: Array<Pick<ProfileData, "id" | "name">> = [
  { id: "profile-mara-vex", name: "Mara Vex" },
  { id: "profile-kinetic-state", name: "Kinetic State" },
  { id: "profile-nyra", name: "Nyra" },
  { id: "profile-nightwatch-sia", name: "Nightwatch SIA" },
  { id: "profile-praxis-protection", name: "Praxis Protection" },
]

function readLocalValue<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) as T : fallback
  } catch {
    return fallback
  }
}

function writeLocalValue<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The prototype remains usable when storage is unavailable or full.
  }
}

function readLocalString(key: string, fallback = "") {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

function writeLocalString(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Transient navigation state can safely fall back to its default.
  }
}

function removeLocalValue(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    // Nothing to remove when storage is unavailable.
  }
}

function readStoredProfile(): ProfileData {
  const stored = readLocalValue<Partial<ProfileData>>("gig-profile", {})
  return {
    ...defaultProfile,
    ...stored,
    id: stored.id || defaultProfile.id,
    roles: stored.roles?.length ? stored.roles : defaultProfile.roles,
    skills: stored.skills?.length ? stored.skills : defaultProfile.skills,
    genres: stored.genres?.length ? stored.genres : defaultProfile.genres,
    expertise: stored.expertise?.length
      ? stored.expertise
      : defaultProfile.expertise,
  }
}

function profileIdForName(name: string) {
  return `profile-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`
}

const marketplaceCategories = [
  "All",
  "DJs",
  "Musicians",
  "Venues",
  "Security",
  "Equipment",
  "Transport",
  "Catering",
  "Staff",
]
const marketplaceImages = [
  "https://images.unsplash.com/photo-1787561061671-3dceeba3262b?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1788059264555-831856c0b62e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1549047266-8d18e5f0e064?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1772187727912-ef0c2d43785d?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1763630053132-cdf65187f908?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1764510376748-89b30aa447d9?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1766650581152-b63f1d8c4643?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1774301800569-5c5eceb63366?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1766650585178-b1ecb1763826?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1763651957880-4c25a17dbc28?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1632008649281-0846891f76bd?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1766650585098-9b1e0f7c6819?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1766650552308-2c9ed710a798?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1763630055043-2c193e5308d6?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1763630055173-7c276a2e607e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1772187727857-e214560a4320?auto=format&fit=crop&w=1000&q=85",
]

const listingSeed: Omit<MarketplaceListing, "id" | "image" | "portfolio" | "description">[] =
  [
    {
      title: "Mara Vex",
      category: "DJs",
      location: "Manchester, UK",
      city: "Manchester",
      price: 350,
      availability: "Available now",
      expertise: "Club nights",
      radius: 120,
      availableDate: "2026-06-01",
    },
    {
      title: "Unit 08",
      category: "Venues",
      location: "Hackney, London",
      city: "London",
      price: 1200,
      availability: "This month",
      expertise: "Warehouses",
      radius: 0,
      capacity: 450,
      availableDate: "2026-06-12",
    },
    {
      title: "Nightshift SIA",
      category: "Security",
      location: "London, UK",
      city: "London",
      price: 180,
      availability: "Available now",
      expertise: "Large events",
      radius: 90,
      availableDate: "2026-06-01",
    },
    {
      title: "Blackline Audio",
      category: "Equipment",
      location: "Bristol, UK",
      city: "Bristol",
      price: 480,
      availability: "This month",
      expertise: "Sound systems",
      radius: 160,
      availableDate: "2026-06-05",
    },
    {
      title: "Transit Event Vans",
      category: "Transport",
      location: "Leeds, UK",
      city: "Leeds",
      price: 290,
      availability: "Available now",
      expertise: "Tour logistics",
      radius: 300,
      availableDate: "2026-06-01",
    },
    {
      title: "Salt + Smoke",
      category: "Catering",
      location: "Birmingham, UK",
      city: "Birmingham",
      price: 28,
      availability: "From July",
      expertise: "Festivals",
      radius: 100,
      availableDate: "2026-07-01",
    },
    {
      title: "Field Crew North",
      category: "Staff",
      location: "Manchester, UK",
      city: "Manchester",
      price: 22,
      availability: "Available now",
      expertise: "Festivals",
      radius: 140,
      availableDate: "2026-06-01",
    },
    {
      title: "Kinetic State",
      category: "DJs",
      location: "Bristol, UK",
      city: "Bristol",
      price: 425,
      availability: "This month",
      expertise: "Festivals",
      radius: 180,
      availableDate: "2026-06-18",
    },
    {
      title: "The Foundry",
      category: "Venues",
      location: "Digbeth, Birmingham",
      city: "Birmingham",
      price: 950,
      availability: "From July",
      expertise: "Live music",
      radius: 0,
      capacity: 300,
      availableDate: "2026-07-01",
    },
    {
      title: "Praxis Protection",
      category: "Security",
      location: "Leeds, UK",
      city: "Leeds",
      price: 195,
      availability: "This month",
      expertise: "Club nights",
      radius: 120,
      availableDate: "2026-06-15",
    },
    {
      title: "Lumen Production",
      category: "Equipment",
      location: "London, UK",
      city: "London",
      price: 650,
      availability: "Available now",
      expertise: "Lighting",
      radius: 200,
      availableDate: "2026-06-01",
    },
    {
      title: "Load In Logistics",
      category: "Transport",
      location: "London, UK",
      city: "London",
      price: 340,
      availability: "This month",
      expertise: "Large events",
      radius: 350,
      availableDate: "2026-06-10",
    },
    {
      title: "Common Table",
      category: "Catering",
      location: "Bristol, UK",
      city: "Bristol",
      price: 35,
      availability: "This month",
      expertise: "Brand events",
      radius: 80,
      availableDate: "2026-06-20",
    },
    {
      title: "Assembly People",
      category: "Staff",
      location: "London, UK",
      city: "London",
      price: 24,
      availability: "Available now",
      expertise: "Brand events",
      radius: 100,
      availableDate: "2026-06-01",
    },
    {
      title: "Nyra",
      category: "DJs",
      location: "London, UK",
      city: "London",
      price: 600,
      availability: "From July",
      expertise: "Club nights",
      radius: 220,
      availableDate: "2026-07-01",
    },
    {
      title: "Arch 44",
      category: "Venues",
      location: "Leeds, UK",
      city: "Leeds",
      price: 780,
      availability: "This month",
      expertise: "Warehouses",
      radius: 0,
      capacity: 220,
      availableDate: "2026-06-22",
    },
    {
      title: "Echo Assembly",
      category: "Musicians",
      location: "Leeds, UK",
      city: "Leeds",
      price: 520,
      availability: "This month",
      expertise: "Live music",
      radius: 160,
      availableDate: "2026-06-14",
    },
  ]

const marketplaceStableIds: Record<string, string> = {
  "Mara Vex": "market-1",
  "Unit 08": "market-2",
  "Nightshift SIA": "market-3",
  "Blackline Audio": "market-4",
  "Transit Event Vans": "market-5",
  "Salt + Smoke": "market-6",
  "Field Crew North": "market-7",
  "Kinetic State": "market-8",
  "The Foundry": "market-9",
  "Praxis Protection": "market-10",
  "Lumen Production": "market-11",
  "Load In Logistics": "market-12",
  "Common Table": "market-13",
  "Assembly People": "market-14",
  Nyra: "market-15",
  "Arch 44": "market-16",
  "Echo Assembly": "market-musician-echo",
}

const marketplaceListings: MarketplaceListing[] = listingSeed.map(
  (item, index) => ({
    ...item,
    id: marketplaceStableIds[item.title],
    image: marketplaceImages[index % marketplaceImages.length],
    portfolio: [
      marketplaceImages[index % marketplaceImages.length],
      marketplaceImages[(index + 5) % marketplaceImages.length],
      marketplaceImages[(index + 9) % marketplaceImages.length],
    ],
    description: `${item.title} is a trusted independent ${item.category.toLowerCase()} specialist working across ${item.expertise.toLowerCase()} and contemporary event production. Clear communication, reliable delivery and an audience-first approach come as standard.`,
  }),
)

const requirementCategories = [
  "Venue",
  "DJ",
  "Musicians",
  "Sound",
  "Lighting",
  "Equipment",
  "Security",
  "Catering",
  "Event Staff",
  "Transportation",
]

const opportunitySeed: Omit<Opportunity, "id" | "image" | "brief">[] = [
  {
    eventId: "e1",
    title: "Opening DJ — Warehouse",
    category: "DJs",
    organizer: "Concrete London",
    city: "London",
    radius: 15,
    date: "2026-07-19",
    payMin: 350,
    payMax: 450,
    requirements: "90-minute opening set, club experience and own USBs.",
    expertise: ["Techno", "CDJ-3000", "Club nights"],
    peopleNeeded: 1,
    urgency: "URGENT",
    owned: true,
  },
  {
    eventId: "e2",
    title: "Live Percussionist",
    category: "Musicians",
    organizer: "Signal Open Air",
    city: "Manchester",
    radius: 30,
    date: "2026-08-02",
    payMin: 280,
    payMax: 380,
    requirements: "Live electronic collaboration and festival experience.",
    expertise: ["Live performance", "Electronic", "Festivals"],
    peopleNeeded: 1,
    urgency: "NEW",
  },
  {
    eventId: "e1",
    title: "SIA Door Team",
    category: "Security",
    organizer: "Concrete London",
    city: "London",
    radius: 20,
    date: "2026-07-19",
    payMin: 170,
    payMax: 210,
    requirements: "Current SIA licence and late-night venue experience.",
    expertise: ["SIA", "Crowd management", "Nightlife"],
    peopleNeeded: 6,
    urgency: "3 DAYS LEFT",
    owned: true,
  },
  {
    eventId: "e3",
    title: "Touring PA Package",
    category: "Equipment",
    organizer: "Low Frequency",
    city: "Bristol",
    radius: 80,
    date: "2026-08-09",
    payMin: 750,
    payMax: 1100,
    requirements: "FOH system for 500 capacity room, delivery and collection.",
    expertise: ["PA systems", "FOH", "Logistics"],
    peopleNeeded: 1,
    urgency: "OPEN",
  },
  {
    eventId: "e2",
    title: "Artist Transport Driver",
    category: "Transport",
    organizer: "Signal Open Air",
    city: "Manchester",
    radius: 120,
    date: "2026-08-02",
    payMin: 260,
    payMax: 340,
    requirements: "MPV, clean licence and flexible festival-day schedule.",
    expertise: ["Artist liaison", "Driving", "Tour logistics"],
    peopleNeeded: 2,
    urgency: "NEW",
  },
  {
    eventId: "e2",
    title: "Festival Build Crew",
    category: "Event Staff",
    organizer: "Signal Open Air",
    city: "Manchester",
    radius: 40,
    date: "2026-08-01",
    payMin: 140,
    payMax: 180,
    requirements: "Outdoor build experience and comfortable with early starts.",
    expertise: ["Site build", "Festivals", "Manual handling"],
    peopleNeeded: 12,
    urgency: "URGENT",
  },
  {
    eventId: "e3",
    title: "Closing DJ",
    category: "DJs",
    organizer: "Low Frequency",
    city: "Bristol",
    radius: 30,
    date: "2026-08-09",
    payMin: 500,
    payMax: 650,
    requirements: "Two-hour closing set spanning electro and breaks.",
    expertise: ["Electro", "Breaks", "Closing sets"],
    peopleNeeded: 1,
    urgency: "OPEN",
  },
  {
    eventId: "e3",
    title: "Synth Player",
    category: "Musicians",
    organizer: "Low Frequency",
    city: "Bristol",
    radius: 60,
    date: "2026-08-09",
    payMin: 240,
    payMax: 320,
    requirements: "Rehearsal plus live set with established electronic act.",
    expertise: ["Synthesis", "Live bands", "Improvisation"],
    peopleNeeded: 1,
    urgency: "5 DAYS LEFT",
  },
  {
    eventId: "e2",
    title: "Backstage Security",
    category: "Security",
    organizer: "Signal Open Air",
    city: "Manchester",
    radius: 50,
    date: "2026-08-02",
    payMin: 180,
    payMax: 220,
    requirements: "SIA licence, artist area and accreditation experience.",
    expertise: ["SIA", "Backstage", "Artist security"],
    peopleNeeded: 4,
    urgency: "OPEN",
  },
  {
    eventId: "e1",
    title: "Lighting Console Hire",
    category: "Equipment",
    organizer: "Concrete London",
    city: "London",
    radius: 25,
    date: "2026-07-19",
    payMin: 420,
    payMax: 600,
    requirements: "GrandMA compatible desk, setup and show file support.",
    expertise: ["Lighting", "GrandMA", "Club production"],
    peopleNeeded: 1,
    urgency: "URGENT",
    owned: true,
  },
  {
    eventId: "e3",
    title: "Night Runner + Van",
    category: "Transport",
    organizer: "Low Frequency",
    city: "Bristol",
    radius: 100,
    date: "2026-08-09",
    payMin: 220,
    payMax: 300,
    requirements: "Late-night equipment movements and local knowledge.",
    expertise: ["Van driving", "Equipment", "Night work"],
    peopleNeeded: 1,
    urgency: "NEW",
  },
  {
    eventId: "e1",
    title: "Guestlist & Cloakroom",
    category: "Event Staff",
    organizer: "Concrete London",
    city: "London",
    radius: 20,
    date: "2026-07-19",
    payMin: 110,
    payMax: 140,
    requirements: "Friendly guest-facing team with POS confidence.",
    expertise: ["Guestlist", "POS", "Customer service"],
    peopleNeeded: 5,
    urgency: "OPEN",
    owned: true,
  },
]

const opportunityListings: Opportunity[] = opportunitySeed.map(
  (item, index) => ({
    ...item,
    id:
      ({
        "Opening DJ — Warehouse": "opp-1",
        "Live Percussionist": "opp-2",
        "SIA Door Team": "opp-3",
        "Touring PA Package": "opp-4",
        "Artist Transport Driver": "opp-5",
        "Festival Build Crew": "opp-6",
        "Closing DJ": "opp-7",
        "Synth Player": "opp-8",
        "Backstage Security": "opp-9",
        "Lighting Console Hire": "opp-10",
        "Night Runner + Van": "opp-11",
        "Guestlist & Cloakroom": "opp-12",
      } as Record<string, string>)[item.title] || `opp-${index + 1}`,
    date:
      sharedEventCatalog.find((event) => event.id === item.eventId)?.date ||
      item.date,
    image: marketplaceImages[(index + 3) % marketplaceImages.length],
    brief: `${item.organizer} is looking for reliable ${item.category.toLowerCase()} professionals for an upcoming event in ${item.city}. The role includes a clear production schedule, an onsite point of contact and prompt demo payment after completion. This is a fictional opportunity for prototype use only.`,
  }),
)

const initialApplications: GigApplication[] = [
  {
    id: "application-sample-1",
    opportunityId: "opp-7",
    profileId: "profile-mara-vex",
    providerName: "Mara Vex",
    message: "Available and interested in the closing set.",
    status: "Shortlisted",
    isMine: true,
  },
  {
    id: "application-sample-2",
    opportunityId: "opp-2",
    profileId: "profile-mara-vex",
    providerName: "Mara Vex",
    message: "I can provide a hybrid live performance.",
    status: "Submitted",
    isMine: true,
  },
  {
    id: "application-organizer-1",
    opportunityId: "opp-1",
    profileId: "profile-kinetic-state",
    providerName: "Kinetic State",
    message: "London-based techno DJ with recent warehouse experience.",
    status: "Submitted",
    isMine: false,
  },
  {
    id: "application-organizer-2",
    opportunityId: "opp-1",
    profileId: "profile-nyra",
    providerName: "Nyra",
    message: "Available for the date with a tailored opening selection.",
    status: "Shortlisted",
    isMine: false,
  },
  {
    id: "application-organizer-3",
    opportunityId: "opp-3",
    profileId: "profile-nightwatch-sia",
    providerName: "Nightwatch SIA",
    message: "Six licensed staff available for the complete shift.",
    status: "Submitted",
    isMine: false,
  },
]

const urgentRequestSeed: UrgentRequest[] = [
  {
    id: "urgent-1",
    category: "Security",
    eventName: "Concrete: All Night",
    organizer: "Concrete London",
    location: "FOLD, London E16",
    city: "London",
    radius: 25,
    date: "2026-07-19",
    startTime: "21:00",
    quantity: 4,
    budget: 760,
    description:
      "Four licensed SIA staff needed for door and floor coverage. Full briefing and supervisor onsite.",
    availability: "Next 48 hours",
    image: marketplaceImages[12],
    owned: true,
  },
  {
    id: "urgent-2",
    category: "Event Staff",
    eventName: "Signal Build Day",
    organizer: "Signal Open Air",
    location: "Depot Mayfield",
    city: "Manchester",
    radius: 40,
    date: "2026-08-01",
    startTime: "06:30",
    quantity: 8,
    budget: 1120,
    description:
      "Experienced site crew required for a fast outdoor build, signage and barrier placement.",
    availability: "This week",
    image: marketplaceImages[10],
  },
  {
    id: "urgent-3",
    category: "Equipment",
    eventName: "Low Frequency",
    organizer: "LF Productions",
    location: "Strange Brew",
    city: "Bristol",
    radius: 60,
    date: "2026-08-09",
    startTime: "16:00",
    quantity: 2,
    budget: 900,
    description:
      "Two powered stage monitors with stands, cabling, delivery and collection after curfew.",
    availability: "This week",
    image: marketplaceImages[0],
  },
  {
    id: "urgent-4",
    category: "Transport",
    eventName: "North Shore Guest Night",
    organizer: "Vex Sound",
    location: "Northern Quarter",
    city: "Manchester",
    radius: 100,
    date: "2026-07-22",
    startTime: "18:30",
    quantity: 1,
    budget: 320,
    description:
      "Driver with clean MPV required for station pickup, hotel transfer and late venue return.",
    availability: "Next 48 hours",
    image: marketplaceImages[4],
  },
  {
    id: "urgent-5",
    category: "DJ",
    eventName: "Terrace Sessions",
    organizer: "Unit 08",
    location: "Hackney Wick",
    city: "London",
    radius: 30,
    date: "2026-07-20",
    startTime: "20:00",
    quantity: 1,
    budget: 450,
    description:
      "House and disco DJ needed for a three-hour commercial terrace set. Pioneer setup provided.",
    availability: "Today",
    image: marketplaceImages[6],
  },
  {
    id: "urgent-6",
    category: "Catering",
    eventName: "Studio Launch",
    organizer: "Common Practice",
    location: "Digbeth",
    city: "Birmingham",
    radius: 35,
    date: "2026-07-24",
    startTime: "15:00",
    quantity: 3,
    budget: 680,
    description:
      "Small service team and late-afternoon food for 80 guests at a creative studio opening.",
    availability: "This week",
    image: marketplaceImages[9],
  },
]

const initialUrgentResponses: UrgentResponse[] = [
  {
    id: "urgent-response-1",
    requestId: "urgent-1",
    profileId: "profile-nightwatch-sia",
    providerName: "Nightwatch SIA",
    message: "Four licensed staff are available for the full call time.",
    status: "Submitted",
    isMine: false,
  },
  {
    id: "urgent-response-2",
    requestId: "urgent-1",
    profileId: "profile-praxis-protection",
    providerName: "Praxis Protection",
    message: "Local team available with an experienced door supervisor.",
    status: "Submitted",
    isMine: false,
  },
  {
    id: "urgent-response-3",
    requestId: "urgent-5",
    profileId: "profile-mara-vex",
    providerName: "Mara Vex",
    message:
      "Available and nearby with a commercial house and disco set prepared.",
    status: "Submitted",
    isMine: true,
  },
]

const mapMarketplaceListings: MarketplaceListing[] = [
  {
    id: "map-1",
    title: "Klara Flux",
    category: "DJs",
    location: "Rote Höfe, Berlin",
    city: "Berlin",
    price: 420,
    availability: "Available now",
    expertise: "Club nights",
    radius: 18,
    availableDate: "2026-06-01",
    description:
      "A fictional Berlin-based selector focused on kinetic techno, electro and precise late-night programming.",
    image: marketplaceImages[1],
    portfolio: [
      marketplaceImages[1],
      marketplaceImages[6],
      marketplaceImages[13],
    ],
  },
  {
    id: "map-2",
    title: "Werkhalle 17",
    category: "Venues",
    location: "Kanal Quarter, Berlin",
    city: "Berlin",
    price: 1450,
    availability: "This month",
    expertise: "Warehouses",
    radius: 0,
    capacity: 620,
    availableDate: "2026-06-12",
    description:
      "A fictional converted industrial hall with two rooms, production access and a late commercial event licence.",
    image: marketplaceImages[10],
    portfolio: [
      marketplaceImages[10],
      marketplaceImages[12],
      marketplaceImages[4],
    ],
  },
  {
    id: "map-3",
    title: "Spree Guard",
    category: "Security",
    location: "Nordkreuz, Berlin",
    city: "Berlin",
    price: 210,
    availability: "Available now",
    expertise: "Large events",
    radius: 35,
    availableDate: "2026-06-01",
    description:
      "A fictional multilingual event security team for venues, launches and high-footfall commercial productions.",
    image: marketplaceImages[9],
    portfolio: [
      marketplaceImages[9],
      marketplaceImages[7],
      marketplaceImages[12],
    ],
  },
  {
    id: "map-4",
    title: "Raster Audio",
    category: "Equipment",
    location: "Linden Works, Berlin",
    city: "Berlin",
    price: 560,
    availability: "This month",
    expertise: "Sound systems",
    radius: 45,
    availableDate: "2026-06-08",
    description:
      "Fictional sound-system rental, delivery and technical support for club and live event environments.",
    image: marketplaceImages[0],
    portfolio: [
      marketplaceImages[0],
      marketplaceImages[11],
      marketplaceImages[5],
    ],
  },
  {
    id: "map-5",
    title: "Nacht Transit",
    category: "Transport",
    location: "Ostbogen, Berlin",
    city: "Berlin",
    price: 310,
    availability: "Available now",
    expertise: "Tour logistics",
    radius: 80,
    availableDate: "2026-06-01",
    description:
      "Fictional artist and equipment transport operating across the city and surrounding event sites.",
    image: marketplaceImages[4],
    portfolio: [
      marketplaceImages[4],
      marketplaceImages[8],
      marketplaceImages[15],
    ],
  },
  {
    id: "map-6",
    title: "Studio Kessel",
    category: "Venues",
    location: "Falkenplatz, Berlin",
    city: "Berlin",
    price: 880,
    availability: "From July",
    expertise: "Brand events",
    radius: 0,
    capacity: 240,
    availableDate: "2026-07-01",
    description:
      "A fictional raw studio and courtyard for launches, editorial shoots and intimate music programming.",
    image: marketplaceImages[5],
    portfolio: [
      marketplaceImages[5],
      marketplaceImages[14],
      marketplaceImages[2],
    ],
  },
  {
    id: "map-7",
    title: "Mira Sato",
    category: "DJs",
    location: "Südring, Berlin",
    city: "Berlin",
    price: 500,
    availability: "This month",
    expertise: "Festivals",
    radius: 30,
    availableDate: "2026-06-17",
    description:
      "A fictional open-format electronic artist with festival, fashion and independent club experience.",
    image: marketplaceImages[8],
    portfolio: [
      marketplaceImages[8],
      marketplaceImages[3],
      marketplaceImages[14],
    ],
  },
  {
    id: "map-8",
    title: "Block Crew",
    category: "Staff",
    location: "Westhafen, Berlin",
    city: "Berlin",
    price: 25,
    availability: "Available now",
    expertise: "Brand events",
    radius: 40,
    availableDate: "2026-06-01",
    description:
      "A fictional event staffing collective for guestlist, build, accreditation and customer-facing operations.",
    image: marketplaceImages[7],
    portfolio: [
      marketplaceImages[7],
      marketplaceImages[10],
      marketplaceImages[13],
    ],
  },
]

const mapPoints = [
  { id: "map-1", x: 69, y: 24, distance: 4 },
  { id: "map-2", x: 43, y: 39, distance: 7 },
  { id: "map-3", x: 57, y: 12, distance: 11 },
  { id: "map-4", x: 24, y: 57, distance: 8 },
  { id: "map-5", x: 79, y: 62, distance: 15 },
  { id: "map-6", x: 38, y: 73, distance: 13 },
  { id: "map-7", x: 63, y: 82, distance: 17 },
  { id: "map-8", x: 16, y: 31, distance: 19 },
]

const featuredProviderListings: MarketplaceListing[] = providers.map(
  (provider, index) => ({
    id: provider.id,
    title: provider.title,
    category: provider.type.includes("VENUE")
      ? "Venues"
      : provider.type.includes("STAFF")
        ? "Staff"
        : "DJs",
    location: provider.location,
    city: provider.location.split(" ")[0],
    price: index === 0 ? 350 : index === 1 ? 1200 : 22,
    availability:
      provider.badge === "AVAILABLE" ? "Available now" : "This month",
    expertise: provider.type,
    radius: 80,
    availableDate: "2026-06-01",
    description: `${provider.title} is a fictional GIG marketplace provider with trusted event-industry experience and a clear, professional approach.`,
    image: provider.image,
    portfolio: [provider.image, photos.crowd, photos.club],
  }),
)

export function Icon({
  name,
  size = 22,
  filled = false,
}: {
  name: IconName
  size?: number
  filled?: boolean
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: filled ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </>
    ),
    explore: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16 16 5 5M11 8v6M8 11h6" />
      </>
    ),
    events: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M7 3v4M17 3v4M3 10h18" />
      </>
    ),
    gigs: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="1" />
        <path d="M9 7V4h6v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c.7-4 3.4-6 8-6s7.3 2 8 6" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16 16 5 5" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z" />
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M7 3v4M17 3v4M3 10h18" />
      </>
    ),
    close: <path d="m5 5 14 14M19 5 5 19" />,
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function SectionTitle({
  eyebrow,
  title,
  onViewAll,
}: {
  eyebrow?: string
  title: string
  onViewAll?: () => void
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {onViewAll && (
        <button className="text-button" onClick={onViewAll}>
          VIEW ALL <Icon name="arrow" size={16} />
        </button>
      )}
    </div>
  )
}

export function BookmarkButton({
  id,
  saved,
  onToggle,
}: {
  id: string
  saved: boolean
  onToggle: (id: string) => void
}) {
  return (
    <button
      type="button"
      className={`bookmark ${saved ? "is-saved" : ""}`}
      onClick={(event) => {
        event.stopPropagation()
        onToggle(id)
      }}
      aria-label={saved ? "Remove from saved" : "Save listing"}
      aria-pressed={saved}
    >
      <Icon name="heart" size={19} filled={saved} />
    </button>
  )
}

export function ProviderCard({
  item,
  saved,
  onToggle,
  onOpen,
}: {
  item: Listing
  saved: boolean
  onToggle: (id: string) => void
  onOpen?: () => void
}) {
  return (
    <article
      className="provider-card"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (onOpen && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault()
          onOpen()
        }
      }}
      role={onOpen ? "link" : undefined}
      tabIndex={onOpen ? 0 : undefined}
    >
      <div className="provider-image">
        <img src={item.image} alt="" />
        {item.badge && <span className="photo-badge">{item.badge}</span>}
        <BookmarkButton id={item.id} saved={saved} onToggle={onToggle} />
      </div>
      <span className="card-kicker">{item.type}</span>
      <h3>{item.title}</h3>
      <div className="card-meta">
        <span>{item.location}</span>
        <strong>{item.meta}</strong>
      </div>
    </article>
  )
}

export function ListingRow({
  item,
  saved,
  onToggle,
}: {
  item: Listing
  saved: boolean
  onToggle: (id: string) => void
}) {
  return (
    <article className="listing-row">
      <img src={item.image} alt="" />
      <div className="listing-body">
        <div className="listing-topline">
          <span className="card-kicker">{item.type}</span>
          {item.badge && <span className="red-label">{item.badge}</span>}
        </div>
        <h3>{item.title}</h3>
        <span className="location">
          <Icon name="pin" size={13} />
          {item.location}
        </span>
        <span className="listing-meta">{item.meta}</span>
      </div>
      <BookmarkButton id={item.id} saved={saved} onToggle={onToggle} />
    </article>
  )
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search people, places, services",
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <label className="search-bar">
      <Icon name="search" size={20} />
      <input
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </label>
  )
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <span>NO RESULTS</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

function Home({
  setTab,
  saved,
  toggleSaved,
  openCreate,
  openUrgent,
  openTrending,
  openProvider,
}: {
  setTab: (tab: Tab) => void
  saved: string[]
  toggleSaved: (id: string) => void
  openCreate: () => void
  openUrgent: () => void
  openTrending: () => void
  openProvider: (provider: MarketplaceListing) => void
}) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")

  const goExplore = () => {
    if (search) writeLocalString("gig-search", search)
    removeLocalValue("gig-explore-display")
    setTab("explore")
  }

  return (
    <>
      <section className="hero">
        <img
          src={photos.crowd}
          alt="Crowd gathered at an underground music event"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="issue-label">THE EVENT NETWORK · 01</span>
          <h1>
            CREATE THE EVENT.
            <br />
            FIND THE PEOPLE.
          </h1>
          <p>Artists. Venues. Crews. Opportunities.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={openCreate}>
              <Icon name="plus" size={18} />
              CREATE EVENT
            </button>
            <button className="button secondary" onClick={() => setTab("gigs")}>
              FIND GIGS
            </button>
          </div>
        </div>
      </section>

      <section className="content-section search-section">
        <SearchBar value={search} onChange={setSearch} />
        <div className="chip-row" aria-label="Categories">
          {categories.map((item) => (
            <button
              className={`chip ${category === item ? "active" : ""}`}
              onClick={() => {
                setCategory(item)
                writeLocalString("gig-category", item)
                removeLocalValue("gig-explore-display")
                setTab("explore")
              }}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        {search && (
          <button className="search-submit" onClick={goExplore}>
            SEARCH FOR “{search}” <Icon name="arrow" size={16} />
          </button>
        )}
      </section>

      <section className="content-section">
        <SectionTitle
          eyebrow="HANDPICKED"
          title="FEATURED PROVIDERS"
          onViewAll={() => setTab("explore")}
        />
        <div className="horizontal-list">
          {providers.map((item) => (
            <ProviderCard
              key={item.id}
              item={item}
              saved={saved.includes(item.id)}
              onToggle={toggleSaved}
              onOpen={() => {
                const provider = featuredProviderListings.find(
                  (listing) => listing.id === item.id,
                )
                if (provider) openProvider(provider)
              }}
            />
          ))}
        </div>
      </section>

      <section className="content-section rule-top">
        <SectionTitle
          eyebrow="LIVE NOW"
          title="TRENDING LISTINGS"
          onViewAll={openTrending}
        />
        <button
          className="event-feature"
          onClick={() => setTab("events")}
          aria-label="Open trending event Concrete: All Night"
        >
          <img src={photos.club} alt="DJ playing to a crowd" />
          <div className="date-block">
            <strong>20</strong>
            <span>JUL</span>
          </div>
          <div className="event-feature-copy">
            <span>CLUB NIGHT · LONDON</span>
            <h3>CONCRETE: ALL NIGHT</h3>
            <p>FOLD · 23:00—06:00</p>
          </div>
        </button>
      </section>

      <section className="content-section rule-top">
        <SectionTitle
          eyebrow="MOVE FAST"
          title="URGENT REQUESTS"
          onViewAll={openUrgent}
        />
        <button className="urgent-home-shortcut" onClick={openUrgent}>
          <span>
            <b>URGENT</b>
            <strong>POST OR FIND SHORT-NOTICE HELP</strong>
          </span>
          <Icon name="arrow" size={19} />
        </button>
        <div className="stack">
          {gigs.slice(0, 2).map((item) => (
            <ListingRow
              key={item.id}
              item={item}
              saved={saved.includes(item.id)}
              onToggle={toggleSaved}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export type MarketFilters = {
  category: string
  expertise: string
  city: string
  radius: string
  eventDate: string
  availability: string
  budget: string
  capacity: string
}

export const emptyMarketFilters: MarketFilters = {
  category: "All",
  expertise: "All",
  city: "",
  radius: "",
  eventDate: "",
  availability: "All",
  budget: "",
  capacity: "",
}

export function MarketListingCard({
  listing,
  saved,
  onToggle,
  onOpen,
}: {
  listing: MarketplaceListing
  saved: boolean
  onToggle: (id: string) => void
  onOpen: (listing: MarketplaceListing) => void
}) {
  return (
    <article
      className="market-card"
      onClick={() => onOpen(listing)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onOpen(listing)
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View ${listing.title}, ${listing.category} in ${listing.location}`}
    >
      <div className="market-card-image">
        <img src={listing.image} alt="" />
        <span className="market-availability">
          {listing.availability.toUpperCase()}
        </span>
        <BookmarkButton id={listing.id} saved={saved} onToggle={onToggle} />
      </div>
      <div className="market-card-copy">
        <span className="card-kicker">{listing.category}</span>
        <h2>{listing.title}</h2>
        <div className="market-card-meta">
          <span>
            <Icon name="pin" size={13} />
            {listing.location}
          </span>
          <strong>FROM £{listing.price}</strong>
        </div>
      </div>
    </article>
  )
}

export function FilterSheet({
  filters,
  onApply,
  onClose,
}: {
  filters: MarketFilters
  onApply: (filters: MarketFilters) => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState(filters)
  const update = (key: keyof MarketFilters, value: string) =>
    setDraft((current) => ({ ...current, [key]: value }))
  return (
    <section className="filter-sheet" aria-label="Explore filters">
      <header className="screen-header">
        <button onClick={onClose} aria-label="Close filters">
          <Icon name="close" />
        </button>
        <div>
          <span className="eyebrow">REFINE RESULTS</span>
          <h1>FILTER</h1>
        </div>
        <button
          className="reset-filter"
          onClick={() => setDraft(emptyMarketFilters)}
        >
          RESET
        </button>
      </header>
      <div className="filter-scroll">
        <fieldset className="filter-group">
          <legend>CATEGORY</legend>
          <div className="filter-chip-grid">
            {marketplaceCategories.map((category) => (
              <button
                type="button"
                className={draft.category === category ? "active" : ""}
                onClick={() => update("category", category)}
                key={category}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="filter-fields">
          <label>
            EXPERTISE
            <select
              value={draft.expertise}
              onChange={(e) => update("expertise", e.target.value)}
            >
              {[
                "All",
                "Club nights",
                "Warehouses",
                "Festivals",
                "Large events",
                "Sound systems",
                "Tour logistics",
                "Live music",
                "Lighting",
                "Brand events",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            CITY
            <input
              value={draft.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="e.g. London"
            />
          </label>
          <label>
            TRAVEL RADIUS
            <select
              value={draft.radius}
              onChange={(e) => update("radius", e.target.value)}
            >
              <option value="">Any radius</option>
              <option value="50">Up to 50 km</option>
              <option value="100">Up to 100 km</option>
              <option value="200">Up to 200 km</option>
              <option value="400">Up to 400 km</option>
            </select>
          </label>
          <label>
            EVENT DATE
            <input
              type="date"
              value={draft.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
            />
          </label>
          <label>
            AVAILABILITY
            <select
              value={draft.availability}
              onChange={(e) => update("availability", e.target.value)}
            >
              {["All", "Available now", "This month", "From July"].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label>
            MAXIMUM BUDGET (£)
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={draft.budget}
              onChange={(e) => update("budget", e.target.value)}
              placeholder="Any budget"
            />
          </label>
          <label>
            MINIMUM VENUE CAPACITY
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={draft.capacity}
              onChange={(e) => update("capacity", e.target.value)}
              placeholder="e.g. 250"
            />
          </label>
        </div>
      </div>
      <div className="filter-footer">
        <button className="button primary full" onClick={() => onApply(draft)}>
          SHOW RESULTS <Icon name="arrow" size={18} />
        </button>
      </div>
    </section>
  )
}

export function CityMap({
  saved,
  toggleSaved,
  onOpen,
  onList,
}: {
  saved: string[]
  toggleSaved: (id: string) => void
  onOpen: (listing: MarketplaceListing) => void
  onList: () => void
}) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [radius, setRadius] = useState(20)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const visiblePoints = mapPoints.filter((point) => {
    const listing = mapMarketplaceListings.find((item) => item.id === point.id)
    return (
      listing &&
      point.distance <= radius &&
      (category === "All" || listing.category === category) &&
      `${listing.title} ${listing.location}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  })
  const selected = mapMarketplaceListings.find((item) => item.id === selectedId)
  return (
    <section className="city-map-screen">
      <div className="map-toolbar">
        <div className="map-search">
          <Icon name="search" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search fictional Berlin"
          />
        </div>
        <div className="map-list-toggle">
          <button className="active">MAP</button>
          <button onClick={onList}>LIST</button>
        </div>
        <div className="map-category-row">
          {[
            "All",
            "DJs",
            "Venues",
            "Security",
            "Equipment",
            "Transport",
            "Staff",
          ].map((item) => (
            <button
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="radius-control">
          <span>
            RADIUS <b>{radius} KM</b>
          </span>
          <input
            type="range"
            min="5"
            max="20"
            step="1"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="schematic-map">
        <svg
          viewBox="0 0 390 640"
          preserveAspectRatio="none"
          aria-label="Fictional schematic Berlin city map"
        >
          <rect width="390" height="640" fill="#151515" />
          <path
            className="map-water"
            d="M-20 390 C70 340 115 430 205 382 S340 315 420 350"
          />
          <g className="map-streets">
            <path d="M15 70 L370 540" />
            <path d="M65 10 L90 630" />
            <path d="M180 0 L150 640" />
            <path d="M300 0 L260 640" />
            <path d="M0 115 L390 85" />
            <path d="M0 220 L390 245" />
            <path d="M0 325 L390 300" />
            <path d="M0 500 L390 455" />
            <path d="M0 585 L390 570" />
            <path d="M25 25 L355 615" />
            <path d="M365 20 L20 610" />
          </g>
          <g className="map-blocks">
            <rect x="110" y="120" width="55" height="45" />
            <rect x="205" y="70" width="62" height="54" />
            <rect x="275" y="150" width="70" height="42" />
            <rect x="105" y="260" width="70" height="52" />
            <rect x="220" y="210" width="48" height="65" />
            <rect x="285" y="390" width="58" height="47" />
            <rect x="115" y="455" width="62" height="58" />
            <rect x="200" y="500" width="58" height="48" />
          </g>
          <g className="map-labels">
            <text x="210" y="42">
              NORDKREUZ
            </text>
            <text x="28" y="202">
              WESTHAFEN
            </text>
            <text x="250" y="292">
              KANAL QUARTER
            </text>
            <text x="42" y="472">
              LINDEN WORKS
            </text>
            <text x="238" y="600">
              SÜDRING
            </text>
            <text x="285" y="455">
              OSTBOGEN
            </text>
          </g>
        </svg>
        {visiblePoints.map((point) => {
          const listing = mapMarketplaceListings.find(
            (item) => item.id === point.id,
          )!
          return (
            <button
              className={`map-pin ${selectedId === point.id ? "active" : ""}`}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
              onClick={() => setSelectedId(point.id)}
              aria-label={`${listing.title}, ${listing.category}`}
              key={point.id}
            >
              <Icon name="pin" size={28} filled />
            </button>
          )
        })}
        <div className="map-center">
          <i />
          <span>YOU</span>
        </div>
      </div>
      {selected && (
        <div className="map-preview">
          <button className="map-preview-main" onClick={() => onOpen(selected)}>
            <img src={selected.image} alt="" />
            <span>
              <small>
                {selected.category} · {selected.availability}
              </small>
              <strong>{selected.title}</strong>
              <p>{selected.location}</p>
              <b>FROM £{selected.price}</b>
            </span>
            <Icon name="arrow" size={18} />
          </button>
          <BookmarkButton
            id={selected.id}
            saved={saved.includes(selected.id)}
            onToggle={toggleSaved}
          />
        </div>
      )}
    </section>
  )
}

function Explore({
  listings,
  saved,
  toggleSaved,
  onOpen,
  onCreate,
}: {
  listings: MarketplaceListing[]
  saved: string[]
  toggleSaved: (id: string) => void
  onOpen: (listing: MarketplaceListing) => void
  onCreate: () => void
}) {
  const [display, setDisplay] = useState<"list" | "map">(() =>
    readLocalString("gig-explore-display") === "map" ? "map" : "list",
  )
  const [search, setSearch] = useState(() => readLocalString("gig-search"))
  const [filters, setFilters] = useState<MarketFilters>(() => ({
    ...emptyMarketFilters,
    category: readLocalString("gig-category", "All"),
  }))
  const [showFilters, setShowFilters] = useState(false)
  useEffect(() => {
    removeLocalValue("gig-search")
    removeLocalValue("gig-category")
  }, [])

  const results = useMemo(() => {
    const query = search.trim().toLowerCase()
    return listings.filter((item) => {
      const searchable =
        `${item.title} ${item.category} ${item.location} ${item.expertise}`.toLowerCase()
      return (
        searchable.includes(query) &&
        (filters.category === "All" || item.category === filters.category) &&
        (filters.expertise === "All" || item.expertise === filters.expertise) &&
        (!filters.city ||
          item.city.toLowerCase().includes(filters.city.toLowerCase())) &&
        (!filters.radius || item.radius <= Number(filters.radius)) &&
        (!filters.eventDate || item.availableDate <= filters.eventDate) &&
        (filters.availability === "All" ||
          item.availability === filters.availability) &&
        (!filters.budget || item.price <= Number(filters.budget)) &&
        (!filters.capacity ||
          (item.category === "Venues" &&
            (item.capacity || 0) >= Number(filters.capacity)))
      )
    })
  }, [filters, listings, search])
  const activeFilters = Object.entries(filters).filter(([key, value]) =>
    key === "category" || key === "expertise" || key === "availability"
      ? value !== "All"
      : Boolean(value),
  ).length

  if (display === "map") {
    return (
      <CityMap
        saved={saved}
        toggleSaved={toggleSaved}
        onOpen={(listing) => {
          writeLocalString("gig-explore-display", "map")
          onOpen(listing)
        }}
        onList={() => {
          removeLocalValue("gig-explore-display")
          setDisplay("list")
        }}
      />
    )
  }

  return (
    <section className="page-section explore-page">
      <div className="page-intro with-action">
        <div>
          <span className="eyebrow">PEOPLE · PLACES · SERVICES</span>
          <h1>
            EXPLORE
            <br />
            THE SCENE.
          </h1>
        </div>
        <button
          className="square-button"
          onClick={onCreate}
          aria-label="Create listing"
        >
          <Icon name="plus" />
        </button>
      </div>
      <div className="explore-view-toggle">
        <button className="active">LIST</button>
        <button
          onClick={() => {
            writeLocalString("gig-explore-display", "map")
            setDisplay("map")
          }}
        >
          MAP
        </button>
      </div>
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search the event network"
      />
      <div className="chip-row padded-chips">
        {marketplaceCategories.map((item) => (
          <button
            className={`chip ${filters.category === item ? "active" : ""}`}
            onClick={() =>
              setFilters((current) => ({ ...current, category: item }))
            }
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <button className="filter-button" onClick={() => setShowFilters(true)}>
        <span>FILTER {activeFilters > 0 && <b>{activeFilters}</b>}</span>
        <span>
          REFINE RESULTS <Icon name="arrow" size={15} />
        </span>
      </button>
      <div className="result-count">
        {results.length} LISTINGS <span>· LOCAL FICTIONAL DATA</span>
      </div>
      <div className="market-list">
        {results.map((listing) => (
          <MarketListingCard
            listing={listing}
            saved={saved.includes(listing.id)}
            onToggle={toggleSaved}
            onOpen={onOpen}
            key={listing.id}
          />
        ))}
      </div>
      {!results.length && (
        <EmptyState
          title="Nothing matches"
          text="Reset or adjust your filters to see more of the scene."
        />
      )}
      {showFilters && (
        <FilterSheet
          filters={filters}
          onClose={() => setShowFilters(false)}
          onApply={(next) => {
            setFilters(next)
            setShowFilters(false)
          }}
        />
      )}
    </section>
  )
}

function ListingDetails({
  listing,
  saved,
  onToggle,
  onBack,
  onInquiry,
  onEdit,
  onDelete,
}: {
  listing: MarketplaceListing
  saved: boolean
  onToggle: (id: string) => void
  onBack: () => void
  onInquiry: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  return (
    <section className="listing-detail">
      <div className="detail-image">
        <img src={listing.image} alt={`${listing.title} editorial cover`} />
        <button
          className="back-button"
          onClick={onBack}
          aria-label="Back to Explore"
        >
          <Icon name="arrow" />
        </button>
        <BookmarkButton id={listing.id} saved={saved} onToggle={onToggle} />
      </div>
      <div className="detail-copy">
        <span className="card-kicker">
          {listing.category} · {listing.expertise}
        </span>
        <h1>{listing.title.toUpperCase()}</h1>
        <p className="detail-location">
          <Icon name="pin" size={14} />
          {listing.location}
        </p>
        <p className="detail-description">{listing.description}</p>
        <div className="detail-facts">
          <div>
            <span>STARTING PRICE</span>
            <strong>£{listing.price}</strong>
          </div>
          <div>
            <span>AVAILABILITY</span>
            <strong>{listing.availability}</strong>
          </div>
          <div>
            <span>TRAVEL RADIUS</span>
            <strong>
              {listing.radius ? `${listing.radius} km` : "On site"}
            </strong>
          </div>
          {listing.capacity && (
            <div>
              <span>CAPACITY</span>
              <strong>{listing.capacity} people</strong>
            </div>
          )}
        </div>
        <section className="detail-portfolio">
          <SectionTitle eyebrow="SELECTED WORK" title="PORTFOLIO PREVIEW" />
          <div>
            {listing.portfolio.map((image, index) => (
              <img
                src={image}
                alt={`Portfolio preview ${index + 1}`}
                key={`${image}-${index}`}
              />
            ))}
          </div>
        </section>
        <button
          className="button primary full inquiry-button"
          onClick={onInquiry}
        >
          SEND INQUIRY <Icon name="arrow" size={18} />
        </button>
        {listing.owned &&
          (confirmDelete ? (
            <div className="inline-delete-confirm" role="alert">
              <span>
                <strong>DELETE THIS LISTING?</strong>
                <small>This removes only the local demo listing.</small>
              </span>
              <button onClick={() => setConfirmDelete(false)}>CANCEL</button>
              <button onClick={onDelete}>DELETE</button>
            </div>
          ) : (
            <div className="owner-actions">
              <button onClick={onEdit}>EDIT LISTING</button>
              <button onClick={() => setConfirmDelete(true)}>
                DELETE LISTING
              </button>
            </div>
          ))}
      </div>
    </section>
  )
}

export function InquiryScreen({
  listing,
  onBack,
}: {
  listing: MarketplaceListing
  onBack: () => void
}) {
  const [sent, setSent] = useState(false)
  return (
    <section className="page-section mobile-form-screen">
      <header className="screen-header simple">
        <button onClick={onBack} aria-label="Back to listing">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">INQUIRY FOR</span>
          <h1>{listing.title.toUpperCase()}</h1>
        </div>
      </header>
      {sent ? (
        <div className="demo-success">
          <span>
            <Icon name="check" size={25} />
          </span>
          <h2>INQUIRY READY</h2>
          <p>Demo inquiry only — no message was sent.</p>
          <button className="button secondary full" onClick={onBack}>
            BACK TO LISTING
          </button>
        </div>
      ) : (
        <form
          className="listing-form"
          onSubmit={(event) => {
            event.preventDefault()
            setSent(true)
          }}
        >
          <label>
            YOUR NAME
            <input required minLength={2} placeholder="Full name" />
          </label>
          <label>
            EMAIL
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            EVENT DATE
            <input required type="date" />
          </label>
          <label>
            EVENT TYPE
            <select required defaultValue="">
              <option value="" disabled>
                Select event type
              </option>
              <option>Club night</option>
              <option>Festival</option>
              <option>Private event</option>
              <option>Brand event</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            MESSAGE
            <textarea
              required
              minLength={20}
              rows={6}
              placeholder="Tell them about your event, timings and requirements."
            />
          </label>
          <button className="button primary full" type="submit">
            REVIEW DEMO INQUIRY <Icon name="arrow" size={18} />
          </button>
          <p>Required fields are validated locally. Nothing will be sent.</p>
        </form>
      )}
    </section>
  )
}

function CreateListingScreen({
  listing,
  onBack,
  onSave,
}: {
  listing?: MarketplaceListing
  onBack: () => void
  onSave: (listing: MarketplaceListing) => void
}) {
  const [category, setCategory] = useState(listing?.category || "DJs")
  const [title, setTitle] = useState(listing?.title || "")
  const [description, setDescription] = useState(listing?.description || "")
  const [location, setLocation] = useState(listing?.location || "")
  const [radius, setRadius] = useState(String(listing?.radius || ""))
  const [price, setPrice] = useState(String(listing?.price || ""))
  const [availability, setAvailability] = useState(
    listing?.availability || "Available now",
  )
  const [capacity, setCapacity] = useState(String(listing?.capacity || ""))

  return (
    <section className="page-section mobile-form-screen">
      <header className="screen-header simple">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">LOCAL MARKETPLACE</span>
          <h1>{listing ? "EDIT LISTING" : "CREATE LISTING"}</h1>
        </div>
      </header>
      <form
        className="listing-form"
        onSubmit={(event) => {
          event.preventDefault()
          const image =
            listing?.image ||
            marketplaceImages[
              Math.floor(Math.random() * marketplaceImages.length)
            ]
          onSave({
            id: listing?.id || `local-listing-${Date.now()}`,
            title,
            category,
            description,
            location,
            city: location.split(",")[0].trim(),
            radius: Number(radius) || 0,
            price: Number(price),
            availability,
            capacity:
              category === "Venues" ? Number(capacity) || undefined : undefined,
            expertise: listing?.expertise || "Independent events",
            availableDate: listing?.availableDate || "2026-06-01",
            image,
            portfolio: listing?.portfolio || [image, photos.crowd, photos.club],
            owned: true,
          })
        }}
      >
        <label>
          CATEGORY
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {marketplaceCategories
              .filter((item) => item !== "All")
              .map((item) => (
                <option key={item}>{item}</option>
              ))}
          </select>
        </label>
        <label>
          LISTING TITLE
          <input
            required
            minLength={3}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Name or service title"
          />
        </label>
        <label>
          DESCRIPTION
          <textarea
            required
            minLength={30}
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your service, experience and approach."
          />
        </label>
        <label>
          LOCATION
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, UK"
          />
        </label>
        <label>
          TRAVEL RADIUS (KM)
          <input
            required
            type="number"
            min="0"
            inputMode="numeric"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
          />
        </label>
        <label>
          STARTING PRICE (£)
          <input
            required
            type="number"
            min="1"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        <label>
          AVAILABILITY
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option>Available now</option>
            <option>This month</option>
            <option>From July</option>
          </select>
        </label>
        {category === "Venues" && (
          <label>
            VENUE CAPACITY
            <input
              required
              type="number"
              min="1"
              inputMode="numeric"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </label>
        )}
        <button className="button primary full" type="submit">
          {listing ? "SAVE CHANGES" : "PUBLISH LOCALLY"}{" "}
          <Icon name="check" size={18} />
        </button>
        <p>This fictional listing is stored only on this device.</p>
      </form>
    </section>
  )
}

function EventProjectDetail({
  event,
  opportunities,
  applications,
  marketplace,
  onBack,
  onEdit,
}: {
  event: EventProject
  opportunities: Opportunity[]
  applications: GigApplication[]
  marketplace: MarketplaceListing[]
  onBack: () => void
  onEdit: () => void
}) {
  const allocated = Object.values(event.budgets).reduce(
    (sum, item) => sum + item.amount,
    0,
  )
  const remaining = event.totalBudget - allocated
  const linkedOpportunities = opportunities.filter(
    (opportunity) => opportunity.eventId === event.id,
  )
  const linkedOpportunityIds = new Set(
    linkedOpportunities.map((opportunity) => opportunity.id),
  )
  const linkedApplications = applications.filter((application) =>
    linkedOpportunityIds.has(application.opportunityId),
  )
  const shortlistedIds =
    readLocalValue<Record<string, string[]>>("gig-event-shortlists", {})[
      event.id
    ] || []
  const shortlistedProviders = marketplace.filter((listing) =>
    shortlistedIds.includes(listing.id),
  )
  return (
    <section className="event-project-detail">
      <div className="event-project-cover">
        <img src={event.image} alt="" />
        <button
          className="back-button"
          onClick={onBack}
          aria-label="Back to My Events"
        >
          <Icon name="arrow" />
        </button>
        <span>{event.status.toUpperCase()}</span>
      </div>
      <div className="event-project-content">
        <span className="card-kicker">{event.type}</span>
        <h1>{event.name.toUpperCase()}</h1>
        <div className="event-project-meta">
          <span>
            <Icon name="calendar" size={14} />
            {event.date} · {event.time}
          </span>
          <span>
            <Icon name="pin" size={14} />
            {event.location}, {event.city}
          </span>
          <span>{event.attendance} EXPECTED</span>
        </div>
        <button className="button primary full" onClick={onEdit}>
          EDIT EVENT
        </button>

        <section className="project-section">
          <SectionTitle
            eyebrow={`${event.requirements.length} SELECTED`}
            title="REQUIREMENTS"
          />
          <div className="project-requirements">
            {event.requirements.map((requirement) => {
              const budget = event.budgets[requirement.category]
              return (
                <article key={requirement.category}>
                  <div>
                    <span>{requirement.category.toUpperCase()}</span>
                    <b>{budget?.priority || "Important"}</b>
                  </div>
                  <h3>{requirement.quantity} REQUIRED</h3>
                  <p>{requirement.details || "Details to be confirmed."}</p>
                  <small>
                    {requirement.area || event.city} · £{budget?.amount || 0}{" "}
                    ALLOCATED
                  </small>
                </article>
              )
            })}
          </div>
        </section>

        <section className="project-section">
          <SectionTitle eyebrow="FINANCIAL PLAN" title="BUDGET SUMMARY" />
          <div className="project-budget">
            <div>
              <span>TOTAL BUDGET</span>
              <strong>£{event.totalBudget.toLocaleString()}</strong>
            </div>
            <div>
              <span>ALLOCATED</span>
              <strong>£{allocated.toLocaleString()}</strong>
            </div>
            <div className={remaining < 0 ? "over" : ""}>
              <span>REMAINING</span>
              <strong>£{remaining.toLocaleString()}</strong>
            </div>
          </div>
        </section>

        <section className="project-section">
          <SectionTitle eyebrow="SHORTLIST" title="SAVED PROVIDERS" />
          <div className="compact-project-list">
            {shortlistedProviders.map((provider) => (
              <article key={provider.id}>
                <img src={provider.image} alt="" />
                <div>
                  <strong>{provider.title.toUpperCase()}</strong>
                  <span>
                    {provider.category.toUpperCase()} ·{" "}
                    {provider.location.toUpperCase()}
                  </span>
                </div>
                <b>SHORTLISTED</b>
              </article>
            ))}
            {!shortlistedProviders.length && (
              <p className="project-empty-copy">
                Add saved providers from Favorites to build this shortlist.
              </p>
            )}
          </div>
        </section>

        <section className="project-section">
          <SectionTitle
            eyebrow="LIVE REQUESTS"
            title="PUBLISHED OPPORTUNITIES"
          />
          <div className="status-list">
            {linkedOpportunities.map((opportunity) => (
              <article key={opportunity.id}>
                <div>
                  <strong>{opportunity.title.toUpperCase()}</strong>
                  <span>
                    {
                      applications.filter(
                        (application) =>
                          application.opportunityId === opportunity.id,
                      ).length
                    }{" "}
                    APPLICATIONS
                  </span>
                </div>
                <b>PUBLISHED</b>
              </article>
            ))}
            {!linkedOpportunities.length && (
              <p className="project-empty-copy">
                No opportunities published for this event yet.
              </p>
            )}
          </div>
        </section>

        <section className="project-section">
          <SectionTitle
            eyebrow="RECENT ACTIVITY"
            title="APPLICATION STATUSES"
          />
          <div className="status-list">
            {linkedApplications.map((application) => (
              <article key={application.id}>
                <div>
                  <strong>{application.providerName.toUpperCase()}</strong>
                  <span>
                    {
                      linkedOpportunities.find(
                        (opportunity) =>
                          opportunity.id === application.opportunityId,
                      )?.category
                    }{" "}
                    · VERIFIED PROFILE
                  </span>
                </div>
                <b
                  className={
                    application.status === "Shortlisted" ? "shortlisted" : ""
                  }
                >
                  {application.status.toUpperCase()}
                </b>
              </article>
            ))}
            {!linkedApplications.length && (
              <p className="project-empty-copy">
                No applications received yet.
              </p>
            )}
          </div>
        </section>
      </div>
    </section>
  )
}

function Events({
  saved,
  toggleSaved,
  customEvents,
  eventProjects,
  opportunities,
  applications,
  marketplace,
  openCreate,
  onEdit,
  myEventsSignal,
  openUrgent,
}: {
  saved: string[]
  toggleSaved: (id: string) => void
  customEvents: Listing[]
  eventProjects: EventProject[]
  opportunities: Opportunity[]
  applications: GigApplication[]
  marketplace: MarketplaceListing[]
  openCreate: () => void
  onEdit: (event: EventProject) => void
  myEventsSignal: number
  openUrgent: () => void
}) {
  const [filter, setFilter] = useState("Upcoming")
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  useEffect(() => {
    if (myEventsSignal) {
      setFilter("My events")
      setSelectedProject(null)
    }
  }, [myEventsSignal])
  const project = eventProjects.find((item) => item.id === selectedProject)
  if (project) {
    return (
      <EventProjectDetail
        event={project}
        opportunities={opportunities}
        applications={applications}
        marketplace={marketplace}
        onBack={() => setSelectedProject(null)}
        onEdit={() => onEdit(project)}
      />
    )
  }
  return (
    <section className="page-section">
      <div className="page-intro with-action">
        <div>
          <span className="eyebrow">WHAT'S ON</span>
          <h1>EVENTS</h1>
        </div>
        <button
          className="square-button"
          onClick={openCreate}
          aria-label="Create event"
        >
          <Icon name="plus" />
        </button>
      </div>
      <div className="segmented">
        {["Upcoming", "My events", "Saved"].map((item) => (
          <button
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      {filter === "My events" && (
        <button className="my-events-urgent-shortcut" onClick={openUrgent}>
          <span>
            <b>URGENT REQUEST</b>
            <small>POST OR MANAGE SHORT-NOTICE HELP</small>
          </span>
          <Icon name="arrow" size={18} />
        </button>
      )}
      {filter === "My events" ? (
        eventProjects.length ? (
          <div className="large-list">
            {eventProjects.map((event) => (
              <button
                className="my-event-card"
                onClick={() => setSelectedProject(event.id)}
                key={event.id}
              >
                <img src={event.image} alt="" />
                <div>
                  <span className="card-kicker">
                    {event.type} · {event.status}
                  </span>
                  <h2>{event.name}</h2>
                  <p>
                    <Icon name="calendar" size={13} />
                    {event.date} · {event.time}
                  </p>
                  <p>
                    <Icon name="pin" size={13} />
                    {event.city}
                  </p>
                  <strong>
                    {event.requirements.length} REQUIREMENTS · £
                    {event.totalBudget.toLocaleString()}
                  </strong>
                </div>
                <Icon name="arrow" size={19} />
              </button>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Your first event starts here"
            text="Create an event, set requirements and build your team."
          />
        )
      ) : (
        <div className="large-list">
          {(filter === "Saved"
            ? eventListings.filter((event) => saved.includes(event.id))
            : [...customEvents, ...eventListings]
          ).map((item) => (
            <article className="event-card" key={item.id}>
              <div className="event-card-image">
                <img src={item.image} alt="" />
                <BookmarkButton
                  id={item.id}
                  saved={saved.includes(item.id)}
                  onToggle={toggleSaved}
                />
              </div>
              <span className="card-kicker">{item.type}</span>
              <h2>{item.title}</h2>
              <div className="event-details">
                <span>
                  <Icon name="calendar" size={14} />
                  {item.meta}
                </span>
                <span>
                  <Icon name="pin" size={14} />
                  {item.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
      {filter === "Saved" &&
        !eventListings.some((event) => saved.includes(event.id)) && (
          <EmptyState
            title="No saved events"
            text="Tap the heart on an event to keep it here."
          />
        )}
    </section>
  )
}

function UrgentDisclaimer() {
  return (
    <p className="urgent-disclaimer">
      GIG is not an emergency service. For immediate danger, contact local
      emergency services.
    </p>
  )
}

function UrgentRequestsHub({
  requests,
  responses,
  events,
  onBack,
  onPost,
  onRespond,
  onSelect,
}: {
  requests: UrgentRequest[]
  responses: UrgentResponse[]
  events: EventProject[]
  onBack: () => void
  onPost: (request: UrgentRequest) => void
  onRespond: (response: UrgentResponse) => void
  onSelect: (requestId: string, responseId: string) => void
}) {
  const [section, setSection] = useState<"Browse" | "Post" | "Manage">("Browse")
  const [screen, setScreen] = useState<"list" | "detail" | "respond">("list")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [category, setCategory] = useState("All")
  const [location, setLocation] = useState("")
  const [radius, setRadius] = useState("")
  const [availability, setAvailability] = useState("All")
  const selected = requests.find((request) => request.id === selectedId)
  const visible = requests.filter(
    (request) =>
      (category === "All" || request.category === category) &&
      (!location ||
        request.city.toLowerCase().includes(location.toLowerCase())) &&
      (!radius || request.radius <= Number(radius)) &&
      (availability === "All" || request.availability === availability),
  )

  if (screen === "detail" && selected) {
    const alreadyResponded = responses.some(
      (response) => response.requestId === selected.id && response.isMine,
    )
    return (
      <section className="urgent-detail">
        <div className="urgent-detail-image">
          <img src={selected.image} alt="" />
          <button
            className="back-button"
            onClick={() => setScreen("list")}
            aria-label="Back to urgent requests"
          >
            <Icon name="arrow" />
          </button>
          <span>URGENT REQUEST</span>
        </div>
        <div className="urgent-detail-copy">
          <span className="card-kicker">
            {selected.category} · {selected.city}
          </span>
          <h1>{selected.eventName.toUpperCase()}</h1>
          <strong>{selected.organizer}</strong>
          <div className="urgent-date-block">
            <div>
              <span>DATE</span>
              <b>{selected.date}</b>
            </div>
            <div>
              <span>START TIME</span>
              <b>{selected.startTime}</b>
            </div>
          </div>
          <p>{selected.description}</p>
          <div className="urgent-facts">
            <div>
              <span>QUANTITY</span>
              <strong>{selected.quantity}</strong>
            </div>
            <div>
              <span>BUDGET</span>
              <strong>£{selected.budget}</strong>
            </div>
            <div>
              <span>LOCATION</span>
              <strong>{selected.location}</strong>
            </div>
            <div>
              <span>RADIUS</span>
              <strong>{selected.radius} KM</strong>
            </div>
          </div>
          <button
            className={`button full ${
              alreadyResponded ? "secondary" : "primary"
            }`}
            onClick={() => !alreadyResponded && setScreen("respond")}
          >
            {alreadyResponded ? "RESPONSE SUBMITTED" : "RESPOND NOW"}{" "}
            <Icon name="arrow" size={18} />
          </button>
          <UrgentDisclaimer />
        </div>
      </section>
    )
  }

  if (screen === "respond" && selected) {
    return (
      <UrgentResponseScreen
        request={selected}
        onBack={() => setScreen("detail")}
        onSubmit={(response) => {
          onRespond(response)
          setScreen("detail")
        }}
      />
    )
  }

  return (
    <section className="page-section urgent-hub">
      <header className="urgent-hub-header">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">SHORT-NOTICE COMMERCIAL WORK</span>
          <h1>URGENT REQUESTS</h1>
        </div>
      </header>
      <div className="gig-mode-tabs">
        {(["Browse", "Post", "Manage"] as const).map((item) => (
          <button
            className={section === item ? "active" : ""}
            onClick={() => setSection(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>

      {section === "Browse" && (
        <>
          <div className="urgent-filters">
            <label>
              CATEGORY
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>All</option>
                {[
                  "Security",
                  "Event Staff",
                  "Equipment",
                  "Transport",
                  "DJ",
                  "Catering",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              LOCATION
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Any city"
              />
            </label>
            <label>
              RADIUS
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
              >
                <option value="">Any</option>
                <option value="25">25 km</option>
                <option value="50">50 km</option>
                <option value="100">100 km</option>
              </select>
            </label>
            <label>
              AVAILABILITY
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              >
                <option>All</option>
                <option>Today</option>
                <option>Next 48 hours</option>
                <option>This week</option>
              </select>
            </label>
          </div>
          <div className="result-count">
            {visible.length} ACTIVE REQUESTS <span>· LOCAL DEMO DATA</span>
          </div>
          <div className="urgent-card-list">
            {visible.map((request) => (
              <button
                onClick={() => {
                  setSelectedId(request.id)
                  setScreen("detail")
                }}
                key={request.id}
              >
                <div className="urgent-card-image">
                  <img src={request.image} alt="" />
                  <span>URGENT</span>
                </div>
                <div>
                  <span className="card-kicker">{request.category}</span>
                  <h2>{request.eventName}</h2>
                  <strong>{request.organizer}</strong>
                  <p>
                    <Icon name="pin" size={13} />
                    {request.city} · {request.radius} km
                  </p>
                  <div>
                    <b>
                      {request.date} · {request.startTime}
                    </b>
                    <b>£{request.budget}</b>
                  </div>
                </div>
              </button>
            ))}
          </div>
          {!visible.length && (
            <EmptyState
              title="No urgent requests"
              text="Adjust your category, location or availability filters."
            />
          )}
          <UrgentDisclaimer />
        </>
      )}

      {section === "Post" && (
        <UrgentRequestForm
          events={events}
          onPost={(request) => {
            onPost(request)
            setSection("Manage")
          }}
        />
      )}

      {section === "Manage" && (
        <div className="urgent-manage">
          <button
            className="button primary full"
            onClick={() => setSection("Post")}
          >
            <Icon name="plus" size={17} />
            POST URGENT REQUEST
          </button>
          {requests
            .filter((request) => request.owned)
            .map((request) => {
              const requestResponses = responses.filter(
                (response) =>
                  response.requestId === request.id && !response.isMine,
              )
              return (
                <article key={request.id}>
                  <header>
                    <div>
                      <span className="card-kicker">
                        {request.category} · URGENT
                      </span>
                      <h2>{request.eventName}</h2>
                      <p>
                        {request.date} · {request.startTime}
                      </p>
                    </div>
                    <b>{requestResponses.length} RESPONSES</b>
                  </header>
                  {requestResponses.length ? (
                    requestResponses.map((response) => (
                      <div className="urgent-response-row" key={response.id}>
                        <div>
                          {response.providerName.slice(0, 2).toUpperCase()}
                        </div>
                        <span>
                          <strong>{response.providerName}</strong>
                          <p>{response.message}</p>
                          <b>{response.status.toUpperCase()}</b>
                        </span>
                        <button
                          disabled={response.status === "Selected"}
                          onClick={() => onSelect(request.id, response.id)}
                        >
                          {response.status === "Selected"
                            ? "SELECTED"
                            : "SELECT PROVIDER"}
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="no-applicants">
                      No responses yet. This fictional request is active
                      locally.
                    </p>
                  )}
                </article>
              )
            })}
          <UrgentDisclaimer />
        </div>
      )}
    </section>
  )
}

function UrgentRequestForm({
  events,
  onPost,
}: {
  events: EventProject[]
  onPost: (request: UrgentRequest) => void
}) {
  const [category, setCategory] = useState("Security")
  const [eventName, setEventName] = useState(
    events[0]?.name || "Concrete: All Night",
  )
  const [location, setLocation] = useState("")
  const [radius, setRadius] = useState("25")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [budget, setBudget] = useState("")
  const [description, setDescription] = useState("")
  return (
    <form
      className="listing-form urgent-request-form"
      onSubmit={(event) => {
        event.preventDefault()
        onPost({
          id: `urgent-local-${Date.now()}`,
          category,
          eventName,
          organizer: "Your Event Team",
          location,
          city: location.split(",")[0].trim(),
          radius: Number(radius),
          date,
          startTime: time,
          quantity: Number(quantity),
          budget: Number(budget),
          description,
          availability: "Today",
          image: marketplaceImages[2],
          owned: true,
        })
      }}
    >
      <div className="wizard-intro">
        <span className="eyebrow">ORGANIZER</span>
        <h2>POST AN URGENT REQUEST.</h2>
        <p>For short-notice commercial staffing and event services only.</p>
      </div>
      <label>
        CATEGORY
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {[
            "Security",
            "Event Staff",
            "Equipment",
            "Transport",
            "DJ",
            "Catering",
          ].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        EVENT
        <select
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        >
          {events.map((item) => (
            <option key={item.id}>{item.name}</option>
          ))}
          <option>Concrete: All Night</option>
          <option>Signal / Open Air</option>
        </select>
      </label>
      <label>
        LOCATION
        <input
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="City, venue or address"
        />
      </label>
      <label>
        RADIUS IN KM
        <input
          required
          type="number"
          min="0"
          inputMode="numeric"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
        />
      </label>
      <div className="form-pair">
        <label>
          DATE
          <input
            required
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          START TIME
          <input
            required
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </label>
      </div>
      <label>
        STAFF / EQUIPMENT QUANTITY
        <input
          required
          type="number"
          min="1"
          inputMode="numeric"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </label>
      <label>
        TOTAL BUDGET (£)
        <input
          required
          type="number"
          min="1"
          inputMode="numeric"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
      </label>
      <label>
        DESCRIPTION
        <textarea
          required
          minLength={20}
          rows={6}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the commercial requirement, call time and essential experience."
        />
      </label>
      <button className="button primary full" type="submit">
        POST LOCALLY <Icon name="arrow" size={17} />
      </button>
      <UrgentDisclaimer />
    </form>
  )
}

function UrgentResponseScreen({
  request,
  onBack,
  onSubmit,
}: {
  request: UrgentRequest
  onBack: () => void
  onSubmit: (response: UrgentResponse) => void
}) {
  const [message, setMessage] = useState("")
  const profile = readStoredProfile()
  return (
    <section className="page-section urgent-response-screen">
      <header className="screen-header simple">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">URGENT RESPONSE</span>
          <h1>{request.eventName.toUpperCase()}</h1>
        </div>
      </header>
      <div className="saved-profile-card">
        <img src={photos.portrait} alt="" />
        <div>
          <span>RESPONDING AS</span>
          <strong>{profile.name}</strong>
          <small>{profile.roles.join(" · ")}</small>
        </div>
        <Icon name="check" size={18} />
      </div>
      <div className="urgent-response-summary">
        <span>{request.category}</span>
        <strong>
          {request.date} · {request.startTime}
        </strong>
        <b>£{request.budget}</b>
      </div>
      <form
        className="listing-form"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit({
            id: `urgent-response-${Date.now()}`,
            requestId: request.id,
            profileId: profile.id,
            providerName: profile.name,
            message,
            status: "Submitted",
            isMine: true,
          })
        }}
      >
        <label>
          SHORT APPLICATION
          <textarea
            required
            minLength={20}
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Confirm your availability, relevant experience and ability to reach the location."
          />
        </label>
        <button className="button primary full" type="submit">
          SUBMIT DEMO RESPONSE <Icon name="arrow" size={17} />
        </button>
        <UrgentDisclaimer />
      </form>
    </section>
  )
}

type OpportunityFilters = {
  category: string
  location: string
  radius: string
  date: string
  budget: string
}

const emptyOpportunityFilters: OpportunityFilters = {
  category: "All",
  location: "",
  radius: "",
  date: "",
  budget: "",
}

export function OpportunityCard({
  opportunity,
  saved,
  onToggle,
  onOpen,
}: {
  opportunity: Opportunity
  saved: boolean
  onToggle: (id: string) => void
  onOpen: () => void
}) {
  return (
    <article
      className="opportunity-card"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onOpen()
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View ${opportunity.title} from ${opportunity.organizer}`}
    >
      <div className="opportunity-image">
        <img src={opportunity.image} alt="" />
        <span>{opportunity.urgency}</span>
        <BookmarkButton id={opportunity.id} saved={saved} onToggle={onToggle} />
      </div>
      <div className="opportunity-copy">
        <span className="card-kicker">{opportunity.category}</span>
        <h2>{opportunity.title}</h2>
        <strong>{opportunity.organizer}</strong>
        <div className="opportunity-meta">
          <span>
            <Icon name="pin" size={13} />
            {opportunity.city}
          </span>
          <span>
            <Icon name="calendar" size={13} />
            {opportunity.date}
          </span>
        </div>
        <p>{opportunity.requirements}</p>
        <div className="opportunity-pay">
          <span>PAY RANGE</span>
          <b>
            £{opportunity.payMin}—£{opportunity.payMax}
          </b>
        </div>
      </div>
    </article>
  )
}

function OpportunityFilterSheet({
  filters,
  onClose,
  onApply,
}: {
  filters: OpportunityFilters
  onClose: () => void
  onApply: (filters: OpportunityFilters) => void
}) {
  const [draft, setDraft] = useState(filters)
  const update = (key: keyof OpportunityFilters, value: string) =>
    setDraft((current) => ({ ...current, [key]: value }))
  return (
    <div
      className="opportunity-sheet-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section className="opportunity-filter-sheet">
        <div className="sheet-handle" />
        <header>
          <div>
            <span className="eyebrow">ADVANCED FILTERS</span>
            <h2>FIND THE RIGHT GIG</h2>
          </div>
          <button onClick={onClose} aria-label="Close filters">
            <Icon name="close" />
          </button>
        </header>
        <div className="opportunity-filter-fields">
          <label>
            CATEGORY
            <select
              value={draft.category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option>All</option>
              {[
                "DJs",
                "Musicians",
                "Security",
                "Equipment",
                "Transport",
                "Event Staff",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            LOCATION
            <input
              value={draft.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="City"
            />
          </label>
          <label>
            RADIUS
            <select
              value={draft.radius}
              onChange={(e) => update("radius", e.target.value)}
            >
              <option value="">Any radius</option>
              <option value="20">20 km</option>
              <option value="50">50 km</option>
              <option value="100">100 km</option>
              <option value="200">200 km</option>
            </select>
          </label>
          <label>
            AVAILABLE BY DATE
            <input
              type="date"
              value={draft.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </label>
          <label>
            MINIMUM PAY (£)
            <input
              type="number"
              min="0"
              inputMode="numeric"
              value={draft.budget}
              onChange={(e) => update("budget", e.target.value)}
              placeholder="Any pay"
            />
          </label>
        </div>
        <div className="sheet-actions">
          <button
            className="button secondary"
            onClick={() => setDraft(emptyOpportunityFilters)}
          >
            RESET
          </button>
          <button className="button primary" onClick={() => onApply(draft)}>
            APPLY FILTERS
          </button>
        </div>
      </section>
    </div>
  )
}

function OpportunityDetails({
  opportunity,
  saved,
  applied,
  onToggle,
  onBack,
  onApply,
}: {
  opportunity: Opportunity
  saved: boolean
  applied: boolean
  onToggle: (id: string) => void
  onBack: () => void
  onApply: () => void
}) {
  return (
    <section className="opportunity-detail">
      <div className="opportunity-detail-image">
        <img src={opportunity.image} alt="" />
        <button
          className="back-button"
          onClick={onBack}
          aria-label="Back to Gigs"
        >
          <Icon name="arrow" />
        </button>
        <BookmarkButton id={opportunity.id} saved={saved} onToggle={onToggle} />
        <span>{opportunity.urgency}</span>
      </div>
      <div className="opportunity-detail-copy">
        <span className="card-kicker">
          {opportunity.category} · {opportunity.city}
        </span>
        <h1>{opportunity.title.toUpperCase()}</h1>
        <p className="detail-date">
          <Icon name="calendar" size={14} />
          {opportunity.date}
        </p>
        <section className="organizer-profile">
          <div>{opportunity.organizer.slice(0, 2).toUpperCase()}</div>
          <span>
            <small>ORGANIZED BY</small>
            <strong>{opportunity.organizer}</strong>
            <b>VERIFIED ORGANIZER</b>
          </span>
        </section>
        <section className="brief-section">
          <span className="eyebrow">COMPLETE EVENT BRIEF</span>
          <p>{opportunity.brief}</p>
          <p>{opportunity.requirements}</p>
        </section>
        <div className="opportunity-facts">
          <div>
            <span>PAY RANGE</span>
            <strong>
              £{opportunity.payMin}—£{opportunity.payMax}
            </strong>
          </div>
          <div>
            <span>PEOPLE NEEDED</span>
            <strong>{opportunity.peopleNeeded}</strong>
          </div>
          <div>
            <span>LOCATION</span>
            <strong>{opportunity.city}</strong>
          </div>
          <div>
            <span>WORKING RADIUS</span>
            <strong>{opportunity.radius} KM</strong>
          </div>
        </div>
        <section className="expertise-section">
          <span className="detail-label">REQUIRED EXPERTISE</span>
          <div className="tag-list">
            {opportunity.expertise.map((item) => (
              <span key={item}>{item.toUpperCase()}</span>
            ))}
          </div>
        </section>
        <button
          className={`button full ${applied ? "secondary" : "primary"}`}
          onClick={onApply}
        >
          {applied ? "APPLICATION SUBMITTED" : "APPLY NOW"}{" "}
          <Icon name="arrow" size={18} />
        </button>
        <p className="demo-disclaimer">
          Demo opportunity only. No real hiring or messaging takes place.
        </p>
      </div>
    </section>
  )
}

function ApplicationScreen({
  opportunity,
  onBack,
  onSubmit,
}: {
  opportunity: Opportunity
  onBack: () => void
  onSubmit: (application: GigApplication) => void
}) {
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)
  const profile = readStoredProfile()
  if (sent) {
    return (
      <section className="page-section application-success">
        <span>
          <Icon name="check" size={28} />
        </span>
        <p className="eyebrow">APPLICATION SAVED</p>
        <h1>YOU’RE IN THE RUNNING.</h1>
        <p>Demo application only — nothing was sent to a real organizer.</p>
        <button className="button primary full" onClick={onBack}>
          BACK TO OPPORTUNITY
        </button>
      </section>
    )
  }
  return (
    <section className="page-section application-screen">
      <header className="screen-header simple">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">APPLYING FOR</span>
          <h1>{opportunity.title.toUpperCase()}</h1>
        </div>
      </header>
      <div className="saved-profile-card">
        <img src={photos.portrait} alt="" />
        <div>
          <span>SAVED PROFILE</span>
          <strong>{profile.name}</strong>
          <small>{profile.roles.join(" · ")}</small>
        </div>
        <Icon name="check" size={18} />
      </div>
      <form
        className="listing-form"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit({
            id: `application-${Date.now()}`,
            opportunityId: opportunity.id,
            profileId: profile.id,
            providerName: profile.name,
            message,
            status: "Submitted",
            isMine: true,
          })
          setSent(true)
        }}
      >
        <label>
          SHORT MESSAGE
          <textarea
            required
            minLength={20}
            rows={7}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Introduce yourself and explain why you're a strong fit."
          />
        </label>
        <div className="application-summary">
          <span>PROFILE</span>
          <strong>{profile.name}</strong>
          <span>OPPORTUNITY</span>
          <strong>{opportunity.title}</strong>
          <span>PAY</span>
          <strong>
            £{opportunity.payMin}—£{opportunity.payMax}
          </strong>
        </div>
        <button className="button primary full" type="submit">
          SUBMIT DEMO APPLICATION <Icon name="arrow" size={18} />
        </button>
        <p>No real message, contract, booking or payment will be created.</p>
      </form>
    </section>
  )
}

function PublishOpportunityScreen({
  events,
  onBack,
  onPublish,
}: {
  events: EventProject[]
  onBack: () => void
  onPublish: (opportunity: Opportunity) => void
}) {
  const eventOptions = [
    ...events.map((event) => ({
      id: event.id,
      name: event.name,
      city: event.city,
      date: event.date,
    })),
    ...sharedEventCatalog
      .filter(
        (event) => !events.some((localEvent) => localEvent.id === event.id),
      )
      .map((event) => ({
        id: event.id,
        name: event.name,
        city: event.city,
        date: event.date,
      })),
  ]
  const initialEvent = eventOptions[0]
  const [eventId, setEventId] = useState(initialEvent.id)
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("DJs")
  const [city, setCity] = useState(initialEvent.city)
  const [date, setDate] = useState(initialEvent.date)
  const [payMin, setPayMin] = useState("")
  const [payMax, setPayMax] = useState("")
  const [people, setPeople] = useState("1")
  const [requirements, setRequirements] = useState("")
  return (
    <section className="page-section mobile-form-screen">
      <header className="screen-header simple">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">ORGANIZER TOOL</span>
          <h1>PUBLISH OPPORTUNITY</h1>
        </div>
      </header>
      <form
        className="listing-form"
        onSubmit={(event) => {
          event.preventDefault()
          const image =
            marketplaceImages[
              Math.floor(Math.random() * marketplaceImages.length)
            ]
          onPublish({
            id: `local-opportunity-${Date.now()}`,
            eventId,
            title,
            category,
            organizer: "Your Event Team",
            city,
            radius: 50,
            date,
            payMin: Number(payMin),
            payMax: Number(payMax),
            requirements,
            expertise: [category, "Professional experience"],
            peopleNeeded: Number(people),
            urgency: "NEW",
            brief: `Your Event Team is seeking reliable ${category.toLowerCase()} professionals for this locally saved fictional event opportunity.`,
            image,
            owned: true,
          })
        }}
      >
        <label>
          LINKED EVENT
          <select
            value={eventId}
            onChange={(e) => {
              setEventId(e.target.value)
              const selected = eventOptions.find(
                (item) => item.id === e.target.value,
              )
              if (selected) {
                setCity(selected.city)
                setDate(selected.date)
              }
            }}
          >
            {eventOptions.map((event) => (
              <option value={event.id} key={event.id}>
                {event.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          JOB TITLE
          <input
            required
            minLength={3}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Opening DJ"
          />
        </label>
        <label>
          CATEGORY
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "DJs",
              "Musicians",
              "Security",
              "Equipment",
              "Transport",
              "Event Staff",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          CITY
          <input
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>
        <label>
          DATE
          <input
            required
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <div className="form-pair">
          <label>
            MIN PAY (£)
            <input
              required
              type="number"
              min="1"
              value={payMin}
              onChange={(e) => setPayMin(e.target.value)}
            />
          </label>
          <label>
            MAX PAY (£)
            <input
              required
              type="number"
              min={payMin || "1"}
              value={payMax}
              onChange={(e) => setPayMax(e.target.value)}
            />
          </label>
        </div>
        <label>
          PEOPLE NEEDED
          <input
            required
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
        </label>
        <label>
          REQUIREMENTS
          <textarea
            required
            minLength={20}
            rows={5}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Describe experience, equipment and schedule requirements."
          />
        </label>
        <button className="button primary full" type="submit">
          PUBLISH LOCALLY <Icon name="check" size={18} />
        </button>
        <p>This is a local demo opportunity. No real job will be published.</p>
      </form>
    </section>
  )
}

function Gigs({
  opportunities,
  applications,
  events,
  saved,
  toggleSaved,
  onSaveApplication,
  onPublish,
  onStatus,
}: {
  opportunities: Opportunity[]
  applications: GigApplication[]
  events: EventProject[]
  saved: string[]
  toggleSaved: (id: string) => void
  onSaveApplication: (application: GigApplication) => void
  onPublish: (opportunity: Opportunity) => void
  onStatus: (id: string, status: GigApplication["status"]) => void
}) {
  const [section, setSection] = useState(() =>
    readLocalString("gig-gigs-view", "Find Gigs"),
  )
  const [screen, setScreen] = useState<"list" | "detail" | "apply" | "publish">(
    "list",
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [filters, setFilters] = useState<OpportunityFilters>(
    emptyOpportunityFilters,
  )
  const [showFilters, setShowFilters] = useState(false)
  useEffect(() => removeLocalValue("gig-gigs-view"), [])
  const selected = opportunities.find((item) => item.id === selectedId)
  const mine = applications.filter((item) => item.isMine)
  const visible = opportunities.filter(
    (item) =>
      `${item.title} ${item.organizer} ${item.city} ${item.category}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (filters.category === "All" || item.category === filters.category) &&
      (!filters.location ||
        item.city.toLowerCase().includes(filters.location.toLowerCase())) &&
      (!filters.radius || item.radius <= Number(filters.radius)) &&
      (!filters.date || item.date <= filters.date) &&
      (!filters.budget || item.payMax >= Number(filters.budget)),
  )
  if (screen === "detail" && selected) {
    return (
      <OpportunityDetails
        opportunity={selected}
        saved={saved.includes(selected.id)}
        applied={mine.some((item) => item.opportunityId === selected.id)}
        onToggle={toggleSaved}
        onBack={() => setScreen("list")}
        onApply={() => {
          if (mine.some((item) => item.opportunityId === selected.id)) {
            setSection("My Applications")
            setScreen("list")
          } else {
            setScreen("apply")
          }
        }}
      />
    )
  }
  if (screen === "apply" && selected) {
    return (
      <ApplicationScreen
        opportunity={selected}
        onBack={() => setScreen("detail")}
        onSubmit={onSaveApplication}
      />
    )
  }
  if (screen === "publish") {
    return (
      <PublishOpportunityScreen
        events={events}
        onBack={() => setScreen("list")}
        onPublish={(opportunity) => {
          onPublish(opportunity)
          setSection("Manage")
          setScreen("list")
        }}
      />
    )
  }
  return (
    <section className="page-section gigs-page">
      <div className="page-intro with-action">
        <div>
          <span className="eyebrow">OPEN CALLS · PAID WORK</span>
          <h1>
            FIND YOUR
            <br />
            NEXT GIG.
          </h1>
        </div>
        {section === "Manage" && (
          <button
            className="square-button"
            onClick={() => setScreen("publish")}
            aria-label="Publish opportunity"
          >
            <Icon name="plus" />
          </button>
        )}
      </div>
      <div className="gig-mode-tabs">
        {["Find Gigs", "My Applications", "Manage"].map((item) => (
          <button
            className={section === item ? "active" : ""}
            onClick={() => setSection(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>

      {section === "Find Gigs" && (
        <>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search opportunities"
          />
          <div className="opportunity-filter-chips">
            {[
              ["CATEGORY", filters.category],
              ["LOCATION", filters.location || "Any"],
              ["RADIUS", filters.radius ? `${filters.radius} km` : "Any"],
              ["DATE", filters.date || "Any"],
              ["BUDGET", filters.budget ? `£${filters.budget}+` : "Any"],
            ].map(([label, value]) => (
              <button onClick={() => setShowFilters(true)} key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </button>
            ))}
          </div>
          <button
            className="advanced-filter-button"
            onClick={() => setShowFilters(true)}
          >
            ADVANCED FILTERS <Icon name="arrow" size={15} />
          </button>
          <div className="result-count">
            {visible.length} OPPORTUNITIES <span>· FICTIONAL DEMO DATA</span>
          </div>
          <div className="opportunity-list">
            {visible.map((item) => (
              <OpportunityCard
                opportunity={item}
                saved={saved.includes(item.id)}
                onToggle={toggleSaved}
                onOpen={() => {
                  setSelectedId(item.id)
                  setScreen("detail")
                }}
                key={item.id}
              />
            ))}
          </div>
          {!visible.length && (
            <EmptyState
              title="No matching opportunities"
              text="Try broadening your location, date or budget filters."
            />
          )}
        </>
      )}

      {section === "My Applications" && (
        <div className="application-list">
          {mine.map((application) => {
            const opportunity = opportunities.find(
              (item) => item.id === application.opportunityId,
            )
            if (!opportunity) return null
            return (
              <button
                onClick={() => {
                  setSelectedId(opportunity.id)
                  setScreen("detail")
                }}
                key={application.id}
              >
                <img src={opportunity.image} alt="" />
                <div>
                  <span>
                    {opportunity.category} · {opportunity.city}
                  </span>
                  <h2>{opportunity.title}</h2>
                  <p>
                    {opportunity.organizer} · {opportunity.date}
                  </p>
                  <strong
                    className={`status-${application.status.toLowerCase()}`}
                  >
                    {application.status.toUpperCase()}
                  </strong>
                </div>
                <Icon name="arrow" size={18} />
              </button>
            )
          })}
          {!mine.length && (
            <EmptyState
              title="No applications yet"
              text="Find an opportunity and use Apply Now to start."
            />
          )}
        </div>
      )}

      {section === "Manage" && (
        <div className="manage-opportunities">
          <button
            className="button primary full"
            onClick={() => setScreen("publish")}
          >
            <Icon name="plus" size={17} />
            PUBLISH OPPORTUNITY
          </button>
          {opportunities
            .filter((item) => item.owned)
            .map((opportunity) => {
              const applicants = applications.filter(
                (item) => item.opportunityId === opportunity.id && !item.isMine,
              )
              return (
                <article key={opportunity.id}>
                  <header>
                    <div>
                      <span className="card-kicker">
                        {opportunity.category} · {opportunity.city}
                      </span>
                      <h2>{opportunity.title}</h2>
                    </div>
                    <b>{applicants.length} APPLICANTS</b>
                  </header>
                  {applicants.length ? (
                    applicants.map((application) => (
                      <div className="applicant-row" key={application.id}>
                        <div className="applicant-avatar">
                          {application.providerName.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <strong>{application.providerName}</strong>
                          <p>{application.message}</p>
                        </div>
                        <label>
                          STATUS
                          <select
                            value={application.status}
                            onChange={(e) =>
                              onStatus(
                                application.id,
                                e.target.value as GigApplication["status"],
                              )
                            }
                          >
                            <option>Submitted</option>
                            <option>Shortlisted</option>
                            <option>Accepted</option>
                            <option>Declined</option>
                          </select>
                        </label>
                      </div>
                    ))
                  ) : (
                    <p className="no-applicants">
                      No applications yet. This opportunity is live locally.
                    </p>
                  )}
                </article>
              )
            })}
        </div>
      )}
      {showFilters && (
        <OpportunityFilterSheet
          filters={filters}
          onClose={() => setShowFilters(false)}
          onApply={(next) => {
            setFilters(next)
            setShowFilters(false)
          }}
        />
      )}
    </section>
  )
}

function toggleItem(items: string[], item: string) {
  return items.includes(item)
    ? items.filter((value) => value !== item)
    : [...items, item]
}

export function RoleSelection({
  onContinue,
}: {
  onContinue: (audiences: string[], roles: string[]) => void
}) {
  const [audiences, setAudiences] = useState<string[]>([])
  const [roles, setRoles] = useState<string[]>([])
  const audienceOptions = [
    {
      title: "I organize events",
      text: "Build teams, find venues and publish opportunities.",
    },
    {
      title: "I offer services",
      text: "Show your work, find gigs and grow your network.",
    },
  ]

  return (
    <section className="page-section onboarding-page">
      <div className="onboarding-count">01 / 02</div>
      <div className="page-intro">
        <span className="eyebrow">BUILD YOUR GIG PROFILE</span>
        <h1>WHAT DO YOU DO?</h1>
        <p>
          Select both if you work across the industry. You can change this
          later.
        </p>
      </div>
      <fieldset className="choice-fieldset">
        <legend>CHOOSE HOW YOU USE GIG</legend>
        <div className="audience-grid">
          {audienceOptions.map((option) => {
            const active = audiences.includes(option.title)
            return (
              <button
                type="button"
                aria-pressed={active}
                className={active ? "active" : ""}
                onClick={() =>
                  setAudiences(toggleItem(audiences, option.title))
                }
                key={option.title}
              >
                <span className="choice-check">
                  {active && <Icon name="check" size={16} />}
                </span>
                <strong>{option.title.toUpperCase()}</strong>
                <small>{option.text}</small>
              </button>
            )
          })}
        </div>
      </fieldset>
      <fieldset className="choice-fieldset">
        <legend>SELECT YOUR PROFESSIONAL ROLES</legend>
        <div className="professional-role-grid">
          {professionalRoles.map((role) => {
            const active = roles.includes(role)
            return (
              <button
                type="button"
                aria-pressed={active}
                className={active ? "active" : ""}
                onClick={() => setRoles(toggleItem(roles, role))}
                key={role}
              >
                <span>{role.toUpperCase()}</span>
                <span className="mini-check">
                  {active && <Icon name="check" size={13} />}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>
      <button
        className="button primary full onboarding-continue"
        disabled={!audiences.length || !roles.length}
        onClick={() => onContinue(audiences, roles)}
      >
        CONTINUE <Icon name="arrow" size={18} />
      </button>
      <p className="privacy-note">
        No account is created. Your choices stay on this device.
      </p>
    </section>
  )
}

function EditProfile({
  profile,
  onCancel,
  onSave,
}: {
  profile: ProfileData
  onCancel: () => void
  onSave: (profile: ProfileData) => void
}) {
  const [draft, setDraft] = useState(profile)
  const update = (key: keyof ProfileData, value: string | string[]) =>
    setDraft((current) => ({ ...current, [key]: value }))
  const arrayValue = (key: "skills" | "genres" | "expertise", value: string) =>
    update(
      key,
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    )

  return (
    <section className="page-section edit-profile-page">
      <div className="edit-profile-head">
        <button onClick={onCancel} aria-label="Cancel editing">
          <Icon name="close" />
        </button>
        <div>
          <span className="eyebrow">PROFILE SETTINGS</span>
          <h1>EDIT PROFILE</h1>
        </div>
      </div>
      <form
        className="profile-form"
        onSubmit={(event) => {
          event.preventDefault()
          onSave(draft)
        }}
      >
        <div className="form-pair">
          <label>
            NAME
            <input
              required
              value={draft.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </label>
          <label>
            COMPANY
            <input
              value={draft.company}
              onChange={(e) => update("company", e.target.value)}
            />
          </label>
        </div>
        <label>
          LOCATION
          <input
            required
            value={draft.location}
            onChange={(e) => update("location", e.target.value)}
          />
        </label>
        <label>
          BIOGRAPHY
          <textarea
            rows={5}
            value={draft.bio}
            onChange={(e) => update("bio", e.target.value)}
          />
        </label>
        <fieldset className="choice-fieldset edit-roles">
          <legend>PROFESSIONAL ROLES</legend>
          <div className="professional-role-grid">
            {professionalRoles.map((role) => {
              const active = draft.roles.includes(role)
              return (
                <button
                  type="button"
                  aria-pressed={active}
                  className={active ? "active" : ""}
                  onClick={() => update("roles", toggleItem(draft.roles, role))}
                  key={role}
                >
                  <span>{role.toUpperCase()}</span>
                  <span className="mini-check">
                    {active && <Icon name="check" size={13} />}
                  </span>
                </button>
              )
            })}
          </div>
        </fieldset>
        <label>
          SKILLS <small>COMMA SEPARATED</small>
          <input
            value={draft.skills.join(", ")}
            onChange={(e) => arrayValue("skills", e.target.value)}
          />
        </label>
        <label>
          GENRES <small>COMMA SEPARATED</small>
          <input
            value={draft.genres.join(", ")}
            onChange={(e) => arrayValue("genres", e.target.value)}
          />
        </label>
        <label>
          EXPERTISE <small>COMMA SEPARATED</small>
          <input
            value={draft.expertise.join(", ")}
            onChange={(e) => arrayValue("expertise", e.target.value)}
          />
        </label>
        <div className="form-pair">
          <label>
            STARTING PRICE
            <input
              value={draft.price}
              onChange={(e) => update("price", e.target.value)}
            />
          </label>
          <label>
            TRAVEL RADIUS
            <input
              value={draft.radius}
              onChange={(e) => update("radius", e.target.value)}
            />
          </label>
        </div>
        <label>
          AVAILABILITY
          <select
            value={draft.availability}
            onChange={(e) => update("availability", e.target.value)}
          >
            <option>Available now</option>
            <option>Available this month</option>
            <option>Limited availability</option>
            <option>Not currently available</option>
          </select>
        </label>
        <button className="button primary full save-profile" type="submit">
          SAVE PROFILE <Icon name="check" size={18} />
        </button>
      </form>
    </section>
  )
}

function PortfolioHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="portfolio-heading">
      <span>{index}</span>
      <h2>{title}</h2>
    </div>
  )
}

function Profile({
  savedCount,
  openCreate,
  openGigs,
  openFavorites,
  openDesignSystem,
}: {
  savedCount: number
  openCreate: () => void
  openGigs: () => void
  openFavorites: () => void
  openDesignSystem: () => void
}) {
  const [onboarded, setOnboarded] = useState(
    () => readLocalString("gig-onboarded") === "true",
  )
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState<ProfileData>(readStoredProfile)

  const saveProfile = (next: ProfileData) => {
    setProfile(next)
    writeLocalValue("gig-profile", next)
    setEditing(false)
  }

  if (!onboarded) {
    return (
      <RoleSelection
        onContinue={(audiences, roles) => {
          const next = { ...profile, roles }
          setProfile(next)
          writeLocalValue("gig-profile", next)
          writeLocalValue("gig-audiences", audiences)
          writeLocalString("gig-onboarded", "true")
          setOnboarded(true)
        }}
      />
    )
  }

  if (editing)
    return (
      <EditProfile
        profile={profile}
        onCancel={() => setEditing(false)}
        onSave={saveProfile}
      />
    )

  return (
    <section className="profile-page">
      <div className="profile-cover">
        <img src={photos.studio} alt="DJ performing behind a mixer" />
        <span>AVAILABLE FOR SELECT DATES</span>
      </div>
      <div className="profile-main">
        <div className="profile-identity">
          <img
            className="profile-photo"
            src={photos.portrait}
            alt={`${profile.name} profile`}
          />
          <div className="profile-status">
            <i /> {profile.availability.toUpperCase()}
          </div>
        </div>
        <span className="eyebrow">PROFESSIONAL PROFILE</span>
        <h1>{profile.name.toUpperCase()}</h1>
        <strong className="company-name">{profile.company}</strong>
        <p className="profile-location">
          <Icon name="pin" size={13} />
          {profile.location}
        </p>
        <p className="profile-bio">{profile.bio}</p>

        <div className="profile-actions">
          <button className="button primary" onClick={() => setEditing(true)}>
            EDIT PROFILE
          </button>
          <button className="button secondary" onClick={openCreate}>
            CREATE LISTING
          </button>
          <button className="button tertiary" onClick={openGigs}>
            MY APPLICATIONS
          </button>
          <button className="button tertiary" onClick={openFavorites}>
            FAVORITES
          </button>
          <button className="button tertiary" onClick={openDesignSystem}>
            DESIGN SYSTEM
          </button>
        </div>

        <div className="profile-stats">
          <div>
            <strong>4.9</strong>
            <span>RATING</span>
          </div>
          <div>
            <strong>28</strong>
            <span>GIGS</span>
          </div>
          <div>
            <strong>{savedCount}</strong>
            <span>SAVED</span>
          </div>
        </div>

        <section className="profile-details">
          <div>
            <span>STARTING PRICE</span>
            <strong>{profile.price}</strong>
          </div>
          <div>
            <span>TRAVEL RADIUS</span>
            <strong>{profile.radius}</strong>
          </div>
        </section>
        {[
          ["ROLES", profile.roles],
          ["SKILLS", profile.skills],
          ["GENRES", profile.genres],
          ["EXPERTISE", profile.expertise],
        ].map(([label, values]) => (
          <section className="profile-tag-section" key={label as string}>
            <span className="detail-label">{label as string}</span>
            <div className="tag-list">
              {(values as string[]).map((value) => (
                <span key={value}>{value.toUpperCase()}</span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="portfolio-section">
        <PortfolioHeading index="01" title="PREVIOUS GIGS" />
        <div className="portfolio-carousel">
          {[
            ["NORTH SHORE", "DEPOT MAYFIELD · 2025", photos.crowd],
            ["CONCRETE", "FOLD, LONDON · 2025", photos.club],
            ["SIGNAL", "BRISTOL · 2024", photos.dj],
          ].map(([title, meta, image]) => (
            <article className="previous-gig" key={title}>
              <img src={image} alt="" />
              <span>{meta}</span>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section">
        <PortfolioHeading index="02" title="WORK HISTORY" />
        <div className="history-list">
          <article>
            <span>2023—NOW</span>
            <div>
              <h3>RESIDENT DJ</h3>
              <p>North Shore / Manchester</p>
              <small>Monthly resident and guest programmer.</small>
            </div>
          </article>
          <article>
            <span>2021—2024</span>
            <div>
              <h3>EVENT PRODUCER</h3>
              <p>Vex Sound / UK</p>
              <small>Production lead for independent club events.</small>
            </div>
          </article>
          <article>
            <span>2019—2022</span>
            <div>
              <h3>TOURING DJ</h3>
              <p>Independent / Europe</p>
              <small>Club and festival bookings across 8 cities.</small>
            </div>
          </article>
        </div>
      </section>

      <section className="portfolio-section">
        <PortfolioHeading index="03" title="PHOTOS" />
        <div className="portfolio-carousel photo-carousel">
          {[photos.mixer, photos.people, photos.crowd, photos.studio].map(
            (image, index) => (
              <img
                src={image}
                alt={`Portfolio performance ${index + 1}`}
                key={image}
              />
            ),
          )}
        </div>
      </section>

      <section className="portfolio-section">
        <PortfolioHeading index="04" title="VIDEO PREVIEWS" />
        <div className="portfolio-carousel">
          {[
            ["LIVE AT CONCRETE", "02:14", photos.club],
            ["NORTH SHORE — CLOSING", "01:48", photos.mixer],
          ].map(([title, length, image]) => (
            <article className="video-card" key={title}>
              <div>
                <img src={image} alt="" />
                <span className="play-mark" aria-hidden="true">
                  <i />
                </span>
                <b>{length}</b>
              </div>
              <h3>{title}</h3>
              <p>PERFORMANCE PREVIEW</p>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section reviews-section">
        <PortfolioHeading index="05" title="DEMO REVIEWS" />
        <div className="portfolio-carousel">
          {[
            [
              "“Mara understood the room immediately. Precise, fearless and incredibly professional.”",
              "JON BELL",
              "CONCRETE / PROMOTER",
            ],
            [
              "“A brilliant collaborator from programming through to the final track. Would book again.”",
              "AISHA ROWE",
              "NORTH SHORE",
            ],
            [
              "“Calm under pressure and technically faultless. The whole crew loved working with her.”",
              "TOM W.",
              "SIGNAL FESTIVAL",
            ],
          ].map(([quote, name, role]) => (
            <article className="review-card" key={name}>
              <div className="stars">★★★★★</div>
              <blockquote>{quote}</blockquote>
              <strong>{name}</strong>
              <span>{role}</span>
            </article>
          ))}
        </div>
      </section>
      <p className="version">GIG. PROFESSIONAL PROFILE · LOCAL PROTOTYPE</p>
    </section>
  )
}

export function DesignSystemScreen({ onBack }: { onBack: () => void }) {
  const [selectedChip, setSelectedChip] = useState("DJs")
  return (
    <section className="page-section design-system-screen">
      <header className="special-screen-header">
        <button onClick={onBack} aria-label="Back to Profile">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">MOBILE REFERENCE · V1.0</span>
          <h1>GIG. SYSTEM</h1>
        </div>
      </header>
      <div className="ds-lead">
        <span>390 × 844</span>
        <h2>
          UNDERGROUND
          <br />
          BY DESIGN.
        </h2>
        <p>
          A practical reference for building clear, fast and unmistakably GIG
          mobile experiences.
        </p>
      </div>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>01</span>
          <div>
            <small>FOUNDATIONS</small>
            <h2>COLOR TOKENS</h2>
          </div>
        </div>
        <div className="token-grid">
          {[
            ["BACKGROUND", "#101010", "token-background"],
            ["SURFACE", "#1C1C1C", "token-surface"],
            ["RED", "#E53935", "token-red"],
            ["PRESSED RED", "#C62828", "token-pressed"],
            ["TEXT", "#FFFFFF", "token-text"],
            ["MUTED", "#A3A3A3", "token-muted"],
            ["BORDER", "#333333", "token-border"],
          ].map(([name, hex, className]) => (
            <article className={className} key={name}>
              <i />
              <span>
                <strong>{name}</strong>
                <small>{hex}</small>
              </span>
            </article>
          ))}
        </div>
        <div className="ds-spec-row">
          <div>
            <span>TYPEFACE</span>
            <strong>Inter</strong>
          </div>
          <div>
            <span>SPACING</span>
            <strong>8px grid</strong>
          </div>
          <div>
            <span>RADIUS</span>
            <strong>4—6px</strong>
          </div>
        </div>
        <div className="type-specimen">
          <span>DISPLAY / 40 / 900</span>
          <h3>CREATE THE EVENT.</h3>
          <span>HEADING / 24 / 900</span>
          <h4>FIND THE PEOPLE.</h4>
          <span>BODY / 12 / 400</span>
          <p>
            Readable supporting copy uses Inter with generous line height and
            high contrast.
          </p>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>02</span>
          <div>
            <small>NAVIGATION</small>
            <h2>APP CHROME</h2>
          </div>
        </div>
        <div className="ds-demo-frame">
          <div className="ds-topbar">
            <span className="wordmark">
              GIG<span>.</span>
            </span>
            <small>EVENT NETWORK · UK</small>
          </div>
          <div className="ds-frame-content">
            <button className="ds-back">
              <Icon name="arrow" size={18} />
            </button>
            <div>
              <span className="eyebrow">SCREEN LABEL</span>
              <strong>PAGE TITLE</strong>
            </div>
          </div>
          <div className="ds-tabbar">
            {tabs.map((item, index) => (
              <div className={index === 1 ? "active" : ""} key={item.id}>
                <Icon name={item.id} size={19} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="ds-note">
          Safe areas remain clear. Content reserves at least 84px beneath the
          fixed tab bar.
        </p>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>03</span>
          <div>
            <small>DISCOVERY</small>
            <h2>SEARCH & FILTER</h2>
          </div>
        </div>
        <SearchBar
          value=""
          onChange={() => {}}
          placeholder="Search people, places, services"
        />
        <div className="ds-chip-row">
          {["All", "DJs", "Venues", "Security"].map((item) => (
            <button
              className={selectedChip === item ? "active" : ""}
              onClick={() => setSelectedChip(item)}
              key={item}
            >
              {item}
            </button>
          ))}
          <button disabled>Disabled</button>
        </div>
        <div className="ds-form-grid">
          <label>
            EVENT DATE
            <input type="date" defaultValue="2026-07-19" />
          </label>
          <label>
            CATEGORY
            <select defaultValue="DJs">
              <option>DJs</option>
              <option>Venues</option>
            </select>
          </label>
          <label className="field-error">
            BUDGET
            <input defaultValue="Not valid" aria-invalid="true" />
            <small>Enter a valid amount.</small>
          </label>
          <label>
            LOCATION
            <input placeholder="City or venue" />
          </label>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>04</span>
          <div>
            <small>ACTIONS</small>
            <h2>BUTTON STATES</h2>
          </div>
        </div>
        <div className="ds-button-stack">
          <button className="button primary full">PRIMARY DEFAULT</button>
          <button className="button primary full ds-pressed">
            PRIMARY PRESSED
          </button>
          <button className="button secondary full">SECONDARY</button>
          <button className="button primary full" disabled>
            DISABLED
          </button>
          <button className="button primary full ds-loading">
            <i />
            LOADING
          </button>
          <button className="button ds-success-button full">
            <Icon name="check" size={17} />
            SUCCESS
          </button>
          <button className="button ds-error-button full">
            <Icon name="close" size={17} />
            ERROR
          </button>
        </div>
        <div className="ds-icon-actions">
          <button aria-label="Back">
            <Icon name="arrow" />
          </button>
          <button className="selected" aria-label="Favorite">
            <Icon name="heart" filled />
          </button>
          <button aria-label="Add">
            <Icon name="plus" />
          </button>
          <span>44 × 44 MINIMUM</span>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>05</span>
          <div>
            <small>MARKETPLACE</small>
            <h2>CARD PATTERNS</h2>
          </div>
        </div>
        <article className="ds-listing-card">
          <div>
            <img src={photos.dj} alt="" />
            <span>AVAILABLE</span>
            <button aria-label="Favorite">
              <Icon name="heart" size={18} />
            </button>
          </div>
          <small>DJ · TECHNO</small>
          <h3>MARA VEX</h3>
          <p>
            <Icon name="pin" size={12} />
            Manchester <strong>FROM £350</strong>
          </p>
        </article>
        <article className="ds-opportunity-card">
          <span>URGENT</span>
          <small>SECURITY · LONDON</small>
          <h3>4× SIA DOOR TEAM</h3>
          <p>Concrete London · 19 Jul · 21:00</p>
          <div>
            <b>£170—£210</b>
            <strong>3 DAYS LEFT</strong>
          </div>
        </article>
        <div className="ds-badge-row">
          <span>URGENT</span>
          <span>NEW</span>
          <span>VERIFIED</span>
          <span>SHORTLISTED</span>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>06</span>
          <div>
            <small>IDENTITY & MEDIA</small>
            <h2>PROFILE / PORTFOLIO</h2>
          </div>
        </div>
        <div className="ds-profile-header">
          <img src={photos.studio} alt="" />
          <div>
            <img src={photos.portrait} alt="" />
            <span>
              <small>PROFESSIONAL PROFILE</small>
              <strong>MARA VEX</strong>
              <p>Manchester, UK</p>
            </span>
          </div>
        </div>
        <div className="ds-portfolio-row">
          {[photos.mixer, photos.crowd, photos.club].map((image, index) => (
            <article key={image}>
              <img src={image} alt="" />
              <span>0{index + 1} · SELECTED WORK</span>
            </article>
          ))}
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>07</span>
          <div>
            <small>COMPLEX FLOWS</small>
            <h2>WIZARD & BUDGET</h2>
          </div>
        </div>
        <div className="ds-wizard">
          <div>
            <span>STEP 02 / 03</span>
            <strong>REQUIREMENTS</strong>
          </div>
          <div className="ds-progress">
            <i className="active" />
            <i className="active" />
            <i />
          </div>
          <p>Select the people, services and equipment your event needs.</p>
          <button className="active">
            <Icon name="check" size={14} />
            SECURITY
          </button>
          <button>LIGHTING</button>
        </div>
        <div className="ds-budget">
          <div>
            <span>TOTAL</span>
            <strong>£10,000</strong>
          </div>
          <div>
            <span>ALLOCATED</span>
            <strong>£8,400</strong>
          </div>
          <div>
            <span>REMAINING</span>
            <strong>£1,600</strong>
          </div>
        </div>
        <div className="ds-budget error">
          <span>OVER BUDGET</span>
          <strong>−£500</strong>
          <p>Reduce one or more allocations before continuing.</p>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>08</span>
          <div>
            <small>MAP & OVERLAYS</small>
            <h2>PINS / BOTTOM SHEET</h2>
          </div>
        </div>
        <div className="ds-map-sample">
          <i className="road road-one" />
          <i className="road road-two" />
          <i className="road road-three" />
          <button className="pin-one" aria-label="Map pin">
            <Icon name="pin" size={28} filled />
          </button>
          <button className="pin-two active" aria-label="Selected map pin">
            <Icon name="pin" size={28} filled />
          </button>
          <span>FICTIONAL CITY MAP</span>
        </div>
        <div className="ds-sheet-sample">
          <i />
          <div>
            <span className="eyebrow">BOTTOM SHEET</span>
            <h3>FILTER THE SCENE</h3>
          </div>
          <button aria-label="Close">
            <Icon name="close" size={18} />
          </button>
          <p>
            Sheets rise from the bottom, retain context and keep controls within
            thumb reach.
          </p>
          <button className="button primary full">APPLY FILTERS</button>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-section-title">
          <span>09</span>
          <div>
            <small>FEEDBACK</small>
            <h2>SYSTEM STATES</h2>
          </div>
        </div>
        <div className="ds-state-grid">
          <article className="success">
            <span>
              <Icon name="check" />
            </span>
            <strong>SUCCESS</strong>
            <p>Changes saved locally.</p>
          </article>
          <article className="error">
            <span>
              <Icon name="close" />
            </span>
            <strong>ERROR</strong>
            <p>Check required fields.</p>
          </article>
          <article className="loading">
            <i />
            <strong>LOADING</strong>
            <p>Preparing results…</p>
          </article>
        </div>
        <div className="ds-confirmation-sample">
          <span>
            <Icon name="check" size={24} />
          </span>
          <small>CONFIRMATION SCREEN</small>
          <h3>YOU’RE ALL SET.</h3>
          <p>Your demo action was saved locally.</p>
          <button className="button primary full">VIEW DETAILS</button>
        </div>
        <EmptyState
          title="Nothing here yet"
          text="Adjust your filters or create the first item."
        />
      </section>

      <section className="ds-section ds-accessibility">
        <div className="ds-section-title">
          <span>10</span>
          <div>
            <small>QUALITY BAR</small>
            <h2>ACCESSIBILITY</h2>
          </div>
        </div>
        {[
          "44 × 44px minimum touch targets",
          "Visible labels for every form field",
          "High-contrast text and controls",
          "Persistent focus and selected states",
          "Bottom navigation clearance",
          "Safe-area aware fixed UI",
        ].map((item) => (
          <p key={item}>
            <Icon name="check" size={14} />
            {item}
          </p>
        ))}
      </section>
    </section>
  )
}

function FavoritesScreen({
  marketplace,
  opportunities,
  events,
  saved,
  toggleSaved,
  onBack,
  onOpen,
}: {
  marketplace: MarketplaceListing[]
  opportunities: Opportunity[]
  events: EventProject[]
  saved: string[]
  toggleSaved: (id: string) => void
  onBack: () => void
  onOpen: (listing: MarketplaceListing) => void
}) {
  const [eventId, setEventId] = useState(events[0]?.id || "fictional-concrete")
  const [shortlists, setShortlists] = useState<Record<string, string[]>>(() =>
    readLocalValue("gig-event-shortlists", {}),
  )
  const favoriteProviders = marketplace.filter((item) =>
    saved.includes(item.id),
  )
  const favoriteOpportunities = opportunities.filter((item) =>
    saved.includes(item.id),
  )
  const toggleShortlist = (listingId: string) => {
    const current = shortlists[eventId] || []
    const next = {
      ...shortlists,
      [eventId]: current.includes(listingId)
        ? current.filter((id) => id !== listingId)
        : [...current, listingId],
    }
    setShortlists(next)
    writeLocalValue("gig-event-shortlists", next)
  }
  return (
    <section className="page-section favorites-screen">
      <header className="special-screen-header">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">YOUR COLLECTION</span>
          <h1>FAVORITES</h1>
        </div>
      </header>
      <div className="shortlist-event-picker">
        <label>
          ASSIGN PROVIDERS TO EVENT SHORTLIST
          <select value={eventId} onChange={(e) => setEventId(e.target.value)}>
            <option value="fictional-concrete">Concrete: All Night</option>
            <option value="fictional-signal">Signal / Open Air</option>
            {events.map((event) => (
              <option value={event.id} key={event.id}>
                {event.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <SectionTitle
        eyebrow={`${favoriteProviders.length} SAVED`}
        title="PROVIDERS & SERVICES"
      />
      <div className="favorite-list">
        {favoriteProviders.map((listing) => {
          const assigned = (shortlists[eventId] || []).includes(listing.id)
          return (
            <article key={listing.id}>
              <button className="favorite-main" onClick={() => onOpen(listing)}>
                <img src={listing.image} alt="" />
                <span>
                  <small>{listing.category}</small>
                  <strong>{listing.title}</strong>
                  <p>{listing.location}</p>
                  <b>FROM £{listing.price}</b>
                </span>
                <Icon name="arrow" size={18} />
              </button>
              <div className="favorite-actions">
                <button
                  className={assigned ? "assigned" : ""}
                  onClick={() => toggleShortlist(listing.id)}
                >
                  {assigned ? "SHORTLISTED" : "ADD TO SHORTLIST"}
                </button>
                <button
                  onClick={() => toggleSaved(listing.id)}
                  aria-label={`Remove ${listing.title} from favorites`}
                >
                  <Icon name="heart" size={18} filled />
                </button>
              </div>
            </article>
          )
        })}
      </div>
      {!favoriteProviders.length && (
        <EmptyState
          title="No saved providers"
          text="Tap a heart on Explore, Map or Trending to build your shortlist."
        />
      )}

      {favoriteOpportunities.length > 0 && (
        <section className="favorite-opportunities">
          <SectionTitle
            eyebrow={`${favoriteOpportunities.length} SAVED`}
            title="OPPORTUNITIES"
          />
          {favoriteOpportunities.map((opportunity) => (
            <article key={opportunity.id}>
              <img src={opportunity.image} alt="" />
              <div>
                <span>{opportunity.category}</span>
                <strong>{opportunity.title}</strong>
                <p>
                  {opportunity.city} · £{opportunity.payMin}—£
                  {opportunity.payMax}
                </p>
              </div>
              <button
                onClick={() => toggleSaved(opportunity.id)}
                aria-label="Remove favorite"
              >
                <Icon name="heart" size={18} filled />
              </button>
            </article>
          ))}
        </section>
      )}
    </section>
  )
}

function TrendingScreen({
  listings,
  saved,
  toggleSaved,
  onBack,
  onOpen,
}: {
  listings: MarketplaceListing[]
  saved: string[]
  toggleSaved: (id: string) => void
  onBack: () => void
  onOpen: (listing: MarketplaceListing) => void
}) {
  const groups = [
    { title: "DJS", categories: ["DJs"] },
    { title: "VENUES", categories: ["Venues"] },
    { title: "SECURITY", categories: ["Security"] },
    { title: "EQUIPMENT", categories: ["Equipment"] },
    { title: "TRANSPORT", categories: ["Transport"] },
    { title: "EVENT SERVICES", categories: ["Staff", "Catering"] },
  ]
  return (
    <section className="page-section trending-screen">
      <header className="special-screen-header">
        <button onClick={onBack} aria-label="Back">
          <Icon name="arrow" />
        </button>
        <div>
          <span className="eyebrow">FICTIONAL DEMO RANKINGS</span>
          <h1>TRENDING NOW</h1>
        </div>
      </header>
      <p className="trending-intro">
        Popularity scores are fictional demo metrics based on imaginary views,
        saves and shortlist activity.
      </p>
      {groups.map((group, groupIndex) => {
        const items = listings
          .filter((item) => group.categories.includes(item.category))
          .slice(0, 4)
        return (
          <section className="trending-group" key={group.title}>
            <div className="trending-heading">
              <span>0{groupIndex + 1}</span>
              <h2>{group.title}</h2>
              <small>SWIPE</small>
            </div>
            <div className="trending-carousel">
              {items.map((listing, index) => (
                <article key={listing.id}>
                  <button
                    className="trending-card-main"
                    onClick={() => onOpen(listing)}
                  >
                    <div>
                      <img src={listing.image} alt="" />
                      <b>#{index + 1}</b>
                    </div>
                    <span>
                      DEMO POPULARITY ·{" "}
                      {(9.8 - index * 0.6 - groupIndex * 0.1).toFixed(1)}K
                    </span>
                    <h3>{listing.title}</h3>
                    <p>
                      {listing.location} · FROM £{listing.price}
                    </p>
                  </button>
                  <BookmarkButton
                    id={listing.id}
                    saved={saved.includes(listing.id)}
                    onToggle={toggleSaved}
                  />
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </section>
  )
}

function CreateEventWizard({
  initialEvent,
  onClose,
  onSave,
  onDone,
}: {
  initialEvent?: EventProject
  onClose: () => void
  onSave: (event: EventProject) => void
  onDone: () => void
}) {
  const [step, setStep] = useState(1)
  const [success, setSuccess] = useState(false)
  const [name, setName] = useState(initialEvent?.name || "")
  const [type, setType] = useState(initialEvent?.type || "")
  const [date, setDate] = useState(initialEvent?.date || "")
  const [time, setTime] = useState(initialEvent?.time || "")
  const [city, setCity] = useState(initialEvent?.city || "")
  const [location, setLocation] = useState(initialEvent?.location || "")
  const [attendance, setAttendance] = useState(
    String(initialEvent?.attendance || ""),
  )
  const [totalBudget, setTotalBudget] = useState(
    String(initialEvent?.totalBudget || ""),
  )
  const [requirements, setRequirements] = useState<EventRequirement[]>(
    initialEvent?.requirements || [],
  )
  const [budgets, setBudgets] = useState<Record<string, EventBudgetItem>>(
    initialEvent?.budgets || {},
  )
  const allocated = Object.values(budgets).reduce(
    (sum, item) => sum + item.amount,
    0,
  )
  const remaining = Number(totalBudget || 0) - allocated

  const toggleRequirement = (category: string) => {
    setRequirements((current) =>
      current.some((item) => item.category === category)
        ? current.filter((item) => item.category !== category)
        : [...current, { category, quantity: 1, details: "", area: city }],
    )
    if (requirements.some((item) => item.category === category)) {
      setBudgets((current) => {
        const next = { ...current }
        delete next[category]
        return next
      })
    }
  }
  const updateRequirement = (
    category: string,
    key: keyof EventRequirement,
    value: string | number,
  ) =>
    setRequirements((current) =>
      current.map((item) =>
        item.category === category ? { ...item, [key]: value } : item,
      ),
    )
  const updateBudget = (category: string, patch: Partial<EventBudgetItem>) =>
    setBudgets((current) => ({
      ...current,
      [category]: {
        amount: 0,
        priority: "Important",
        ...current[category],
        ...patch,
      },
    }))

  const save = () => {
    const normalizedBudgets = Object.fromEntries(
      requirements.map((requirement) => [
        requirement.category,
        budgets[requirement.category] || { amount: 0, priority: "Important" },
      ]),
    ) as Record<string, EventBudgetItem>
    const event: EventProject = {
      id: initialEvent?.id || `event-project-${Date.now()}`,
      name,
      type,
      date,
      time,
      city,
      location,
      attendance: Number(attendance),
      totalBudget: Number(totalBudget),
      requirements,
      budgets: normalizedBudgets,
      image: initialEvent?.image || photos.crowd,
      status: initialEvent?.status || "Planning",
    }
    onSave(event)
    setSuccess(true)
  }

  if (success) {
    return (
      <section className="event-wizard success">
        <div className="event-success">
          <span>
            <Icon name="check" size={29} />
          </span>
          <p className="eyebrow">
            {initialEvent ? "EVENT UPDATED" : "EVENT CREATED"}
          </p>
          <h1>{name.toUpperCase()}</h1>
          <p>
            Your event, requirements and budget plan are saved locally on this
            device.
          </p>
          <button className="button primary full" onClick={onDone}>
            VIEW MY EVENTS <Icon name="arrow" size={18} />
          </button>
          <button className="button secondary full" onClick={onClose}>
            CLOSE
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="event-wizard" aria-label="Create event wizard">
      <header className="wizard-header">
        <button onClick={onClose} aria-label="Close event wizard">
          <Icon name="close" />
        </button>
        <div>
          <span className="eyebrow">
            {initialEvent ? "EDIT EVENT" : "CREATE EVENT"}
          </span>
          <h1>
            {step === 1 ? "BASICS" : step === 2 ? "REQUIREMENTS" : "BUDGET"}
          </h1>
        </div>
        <strong>0{step} / 03</strong>
      </header>
      <div className="wizard-progress">
        {[1, 2, 3].map((item) => (
          <i className={item <= step ? "active" : ""} key={item} />
        ))}
      </div>

      <div className="wizard-scroll">
        {step === 1 && (
          <form
            id="event-basics"
            className="wizard-form"
            onSubmit={(event) => {
              event.preventDefault()
              setStep(2)
            }}
          >
            <div className="wizard-intro">
              <span className="eyebrow">STEP ONE</span>
              <h2>TELL US ABOUT THE EVENT.</h2>
              <p>Start with the core details. You can edit everything later.</p>
            </div>
            <label>
              EVENT NAME
              <input
                required
                minLength={3}
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. After Dark"
              />
            </label>
            <label>
              EVENT PURPOSE / TYPE
              <select
                required
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="" disabled>
                  Select event type
                </option>
                <option>Club night</option>
                <option>Festival</option>
                <option>Live music</option>
                <option>Corporate event</option>
                <option>Private event</option>
                <option>Community event</option>
              </select>
            </label>
            <div className="wizard-pair">
              <label>
                DATE
                <input
                  required
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label>
                TIME
                <input
                  required
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </label>
            </div>
            <label>
              CITY
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Manchester"
              />
            </label>
            <label>
              LOCATION
              <input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Venue, address or TBC"
              />
            </label>
            <div className="wizard-pair">
              <label>
                EXPECTED ATTENDANCE
                <input
                  required
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                  placeholder="250"
                />
              </label>
              <label>
                TOTAL BUDGET (£)
                <input
                  required
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(e.target.value)}
                  placeholder="10000"
                />
              </label>
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="requirements-step">
            <div className="wizard-intro">
              <span className="eyebrow">STEP TWO</span>
              <h2>WHAT DO YOU NEED?</h2>
              <p>Select services, then add quantities and a short brief.</p>
            </div>
            <div className="requirement-selector">
              {requirementCategories.map((category) => {
                const selected = requirements.some(
                  (item) => item.category === category,
                )
                return (
                  <button
                    className={selected ? "active" : ""}
                    onClick={() => toggleRequirement(category)}
                    key={category}
                  >
                    <span>{category.toUpperCase()}</span>
                    <i>{selected && <Icon name="check" size={14} />}</i>
                  </button>
                )
              })}
            </div>
            <div className="selected-requirements">
              {requirements.map((requirement) => (
                <article key={requirement.category}>
                  <div className="selected-requirement-title">
                    <strong>{requirement.category.toUpperCase()}</strong>
                    <button
                      onClick={() => toggleRequirement(requirement.category)}
                    >
                      REMOVE
                    </button>
                  </div>
                  <label>
                    QUANTITY
                    <input
                      type="number"
                      min="1"
                      value={requirement.quantity}
                      onChange={(e) =>
                        updateRequirement(
                          requirement.category,
                          "quantity",
                          Number(e.target.value),
                        )
                      }
                    />
                  </label>
                  <label>
                    DETAILS
                    <textarea
                      rows={3}
                      value={requirement.details}
                      onChange={(e) =>
                        updateRequirement(
                          requirement.category,
                          "details",
                          e.target.value,
                        )
                      }
                      placeholder={`What do you need from ${requirement.category.toLowerCase()}?`}
                    />
                  </label>
                  <label>
                    LOCATION / RADIUS
                    <input
                      value={requirement.area}
                      onChange={(e) =>
                        updateRequirement(
                          requirement.category,
                          "area",
                          e.target.value,
                        )
                      }
                      placeholder={`${city} or travel radius`}
                    />
                  </label>
                </article>
              ))}
            </div>
            {!requirements.length && (
              <p className="selection-note">
                Select at least one requirement to continue.
              </p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="budget-step">
            <div className="wizard-intro">
              <span className="eyebrow">STEP THREE</span>
              <h2>ALLOCATE YOUR BUDGET.</h2>
              <p>Set a working amount and priority for each requirement.</p>
            </div>
            <div className="budget-summary">
              <div>
                <span>TOTAL</span>
                <strong>£{Number(totalBudget || 0).toLocaleString()}</strong>
              </div>
              <div>
                <span>ALLOCATED</span>
                <strong>£{allocated.toLocaleString()}</strong>
              </div>
              <div className={remaining < 0 ? "over" : ""}>
                <span>REMAINING</span>
                <strong>£{remaining.toLocaleString()}</strong>
              </div>
            </div>
            {remaining < 0 && (
              <div className="budget-warning">
                OVER BUDGET BY £{Math.abs(remaining).toLocaleString()}. Adjust
                allocations before saving.
              </div>
            )}
            <div className="budget-allocations">
              {requirements.map((requirement) => {
                const item = budgets[requirement.category] || {
                  amount: 0,
                  priority: "Important",
                }
                return (
                  <article key={requirement.category}>
                    <strong>{requirement.category.toUpperCase()}</strong>
                    <label>
                      ALLOCATED AMOUNT (£)
                      <input
                        type="number"
                        min="0"
                        inputMode="numeric"
                        value={item.amount || ""}
                        onChange={(e) =>
                          updateBudget(requirement.category, {
                            amount: Number(e.target.value),
                          })
                        }
                        placeholder="0"
                      />
                    </label>
                    <fieldset>
                      <legend>PRIORITY</legend>
                      <div>
                        {(["Essential", "Important", "Optional"] as const).map(
                          (priority) => (
                            <button
                              className={
                                item.priority === priority ? "active" : ""
                              }
                              onClick={() =>
                                updateBudget(requirement.category, { priority })
                              }
                              key={priority}
                            >
                              {priority}
                            </button>
                          ),
                        )}
                      </div>
                    </fieldset>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>

      <footer className="wizard-footer">
        <button
          className="button secondary"
          onClick={() => (step === 1 ? onClose() : setStep(step - 1))}
        >
          {step === 1 ? "CANCEL" : "BACK"}
        </button>
        {step === 1 ? (
          <button className="button primary" type="submit" form="event-basics">
            CONTINUE <Icon name="arrow" size={17} />
          </button>
        ) : step === 2 ? (
          <button
            className="button primary"
            disabled={!requirements.length}
            onClick={() => setStep(3)}
          >
            CONTINUE <Icon name="arrow" size={17} />
          </button>
        ) : (
          <button
            className="button primary"
            disabled={remaining < 0}
            onClick={save}
          >
            {initialEvent ? "SAVE EVENT" : "CREATE EVENT"}{" "}
            <Icon name="check" size={17} />
          </button>
        )}
      </footer>
    </section>
  )
}

export function TopBar() {
  return (
    <header className="topbar">
      <span className="wordmark">
        GIG<span>.</span>
      </span>
      <span className="topbar-label">EVENT NETWORK · UK</span>
    </header>
  )
}

const tabs: { id: Tab; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "events", label: "Events" },
  { id: "gigs", label: "Gigs" },
  { id: "profile", label: "Profile" },
]

export function BottomNavigation({ tab, onSelect }: { tab: Tab; onSelect: (tab: Tab) => void }) {
  return (
        <nav className="tabbar" aria-label="Primary navigation">
          {tabs.map((item) => (
            <button
              className={tab === item.id ? "active" : ""}
              onClick={() => onSelect(item.id)}
              aria-current={tab === item.id ? "page" : undefined}
              key={item.id}
            >
              <span className="tab-icon">
                <Icon name={item.id} size={21} />
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
  )
}

export default function App() {
  const [tab, setTab] = useState<Tab>("home")
  const [saved, setSaved] = useState<string[]>(() =>
    readLocalValue("gig-saved", []),
  )
  const [customEvents] = useState<Listing[]>(() =>
    readLocalValue("gig-events", []),
  )
  const [eventProjects, setEventProjects] = useState<EventProject[]>(() =>
    readLocalValue("gig-event-projects", []),
  )
  const [customMarketListings, setCustomMarketListings] =
    useState<MarketplaceListing[]>(() =>
      readLocalValue("gig-market-listings", []),
    )
  const [customOpportunities, setCustomOpportunities] = useState<Opportunity[]>(
    () => {
      const validEventIds = new Set([
        ...eventProjects.map((event) => event.id),
        ...sharedEventCatalog.map((event) => event.id),
      ])
      return readLocalValue<Opportunity[]>("gig-opportunities", []).filter(
        (opportunity) => validEventIds.has(opportunity.eventId),
      )
    },
  )
  const [applications, setApplications] = useState<GigApplication[]>(() => {
    const opportunityIds = new Set([
      ...customOpportunities.map((opportunity) => opportunity.id),
      ...opportunityListings.map((opportunity) => opportunity.id),
    ])
    const profileIds = new Set([
      ...sharedProfileCatalog.map((profile) => profile.id),
      readStoredProfile().id,
    ])
    return readLocalValue("gig-applications", initialApplications)
      .filter((application) => opportunityIds.has(application.opportunityId))
      .map((application) => ({
        ...application,
        profileId:
          application.profileId || profileIdForName(application.providerName),
      }))
      .filter((application) => profileIds.has(application.profileId))
  })
  const [customUrgentRequests, setCustomUrgentRequests] =
    useState<UrgentRequest[]>(() => readLocalValue("gig-urgent-requests", []))
  const [urgentResponses, setUrgentResponses] = useState<UrgentResponse[]>(
    () => {
      const requestIds = new Set([
        ...customUrgentRequests.map((request) => request.id),
        ...urgentRequestSeed.map((request) => request.id),
      ])
      const profileIds = new Set([
        ...sharedProfileCatalog.map((profile) => profile.id),
        readStoredProfile().id,
      ])
      return readLocalValue("gig-urgent-responses", initialUrgentResponses)
        .filter((response) => requestIds.has(response.requestId))
        .map((response) => ({
          ...response,
          profileId:
            response.profileId || profileIdForName(response.providerName),
        }))
        .filter((response) => profileIds.has(response.profileId))
    },
  )
  const [urgentOpen, setUrgentOpen] = useState(false)
  const [specialView, setSpecialView] =
    useState<"none" | "favorites" | "trending" | "design-system">("none")
  const [detailReturn, setDetailReturn] =
    useState<"none" | "favorites" | "trending">("none")
  const [showCreate, setShowCreate] = useState(false)
  const [editingEvent, setEditingEvent] = useState<EventProject | undefined>()
  const [myEventsSignal, setMyEventsSignal] = useState(0)
  const [marketView, setMarketView] =
    useState<"browse" | "detail" | "inquiry" | "create">("browse")
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null)
  const [editingMarketId, setEditingMarketId] = useState<string | null>(null)
  const exploreMarketListings = useMemo(
    () => [...customMarketListings, ...marketplaceListings],
    [customMarketListings],
  )
  const allMarketListings = useMemo(
    () => [
      ...exploreMarketListings,
      ...mapMarketplaceListings,
      ...featuredProviderListings,
    ],
    [exploreMarketListings],
  )
  const allOpportunities = useMemo(
    () => [...customOpportunities, ...opportunityListings],
    [customOpportunities],
  )
  const allUrgentRequests = useMemo(
    () => [...customUrgentRequests, ...urgentRequestSeed],
    [customUrgentRequests],
  )
  useEffect(() => {
    const validSavedIds = new Set([
      ...allMarketListings.map((listing) => listing.id),
      ...allOpportunities.map((opportunity) => opportunity.id),
      ...eventListings.map((event) => event.id),
      ...customEvents.map((event) => event.id),
      ...gigs.map((gig) => gig.id),
    ])
    setSaved((current) => {
      const next = current.filter((id) => validSavedIds.has(id))
      if (
        next.length === current.length &&
        next.every((id, index) => id === current[index])
      ) {
        return current
      }
      writeLocalValue("gig-saved", next)
      return next
    })
  }, [allMarketListings, allOpportunities, customEvents])
  const selectedMarketListing = allMarketListings.find(
    (listing) => listing.id === selectedMarketId,
  )

  const scrollAppTop = () =>
    document
      .querySelector(".app-scroll")
      ?.scrollTo({ top: 0, behavior: "smooth" })

  const selectTab = (next: Tab) => {
    setTab(next)
    setUrgentOpen(false)
    setSpecialView("none")
    setDetailReturn("none")
    setMarketView("browse")
    setSelectedMarketId(null)
    scrollAppTop()
  }
  const toggleSaved = (id: string) => {
    setSaved((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
      writeLocalValue("gig-saved", next)
      return next
    })
  }
  const openEventWizard = (event?: EventProject) => {
    setEditingEvent(event)
    setShowCreate(true)
  }
  const saveEventProject = (event: EventProject) => {
    const next = eventProjects.some((item) => item.id === event.id)
      ? eventProjects.map((item) => (item.id === event.id ? event : item))
      : [event, ...eventProjects]
    setEventProjects(next)
    writeLocalValue("gig-event-projects", next)
  }
  const openMarketListing = (
    listing: MarketplaceListing,
    returnTo: "none" | "favorites" | "trending" = "none",
  ) => {
    setDetailReturn(returnTo)
    setSelectedMarketId(listing.id)
    setMarketView("detail")
    scrollAppTop()
  }
  const openCreateListing = () => {
    setTab("explore")
    setEditingMarketId(null)
    setMarketView("create")
    scrollAppTop()
  }
  const saveMarketListing = (listing: MarketplaceListing) => {
    const next = customMarketListings.some((item) => item.id === listing.id)
      ? customMarketListings.map((item) =>
          item.id === listing.id ? listing : item,
        )
      : [listing, ...customMarketListings]
    setCustomMarketListings(next)
    writeLocalValue("gig-market-listings", next)
    setSelectedMarketId(listing.id)
    setEditingMarketId(null)
    setMarketView("detail")
    setTab("explore")
    scrollAppTop()
  }
  const deleteMarketListing = (id: string) => {
    const next = customMarketListings.filter((listing) => listing.id !== id)
    setCustomMarketListings(next)
    writeLocalValue("gig-market-listings", next)
    const shortlists = readLocalValue<Record<string, string[]>>(
      "gig-event-shortlists",
      {},
    )
    writeLocalValue(
      "gig-event-shortlists",
      Object.fromEntries(
        Object.entries(shortlists).map(([eventId, listingIds]) => [
          eventId,
          listingIds.filter((listingId) => listingId !== id),
        ]),
      ),
    )
    setSelectedMarketId(null)
    setMarketView("browse")
    scrollAppTop()
  }
  const saveApplication = (application: GigApplication) => {
    const next = [application, ...applications]
    setApplications(next)
    writeLocalValue("gig-applications", next)
  }
  const publishOpportunity = (opportunity: Opportunity) => {
    const next = [opportunity, ...customOpportunities]
    setCustomOpportunities(next)
    writeLocalValue("gig-opportunities", next)
  }
  const updateApplicationStatus = (
    id: string,
    status: GigApplication["status"],
  ) => {
    const next = applications.map((application) =>
      application.id === id ? { ...application, status } : application,
    )
    setApplications(next)
    writeLocalValue("gig-applications", next)
  }
  const postUrgentRequest = (request: UrgentRequest) => {
    const next = [request, ...customUrgentRequests]
    setCustomUrgentRequests(next)
    writeLocalValue("gig-urgent-requests", next)
  }
  const respondToUrgentRequest = (response: UrgentResponse) => {
    const next = [response, ...urgentResponses]
    setUrgentResponses(next)
    writeLocalValue("gig-urgent-responses", next)
  }
  const selectUrgentProvider = (requestId: string, responseId: string) => {
    const next = urgentResponses.map((response) =>
      response.requestId === requestId
        ? {
            ...response,
            status:
              response.id === responseId
                ? "Selected" as const
                : "Not selected" as const,
          }
        : response,
    )
    setUrgentResponses(next)
    writeLocalValue("gig-urgent-responses", next)
  }

  return (
    <div className="viewport">
      <div className="phone-shell">
        <TopBar />
        <main className="app-scroll">
          {specialView === "design-system" ? (
            <DesignSystemScreen
              onBack={() => {
                setSpecialView("none")
                scrollAppTop()
              }}
            />
          ) : specialView === "favorites" ? (
            <FavoritesScreen
              marketplace={allMarketListings}
              opportunities={allOpportunities}
              events={eventProjects}
              saved={saved}
              toggleSaved={toggleSaved}
              onBack={() => {
                setSpecialView("none")
                scrollAppTop()
              }}
              onOpen={(listing) => {
                setSpecialView("none")
                openMarketListing(listing, "favorites")
              }}
            />
          ) : specialView === "trending" ? (
            <TrendingScreen
              listings={[...marketplaceListings, ...mapMarketplaceListings]}
              saved={saved}
              toggleSaved={toggleSaved}
              onBack={() => {
                setSpecialView("none")
                scrollAppTop()
              }}
              onOpen={(listing) => {
                setSpecialView("none")
                openMarketListing(listing, "trending")
              }}
            />
          ) : urgentOpen ? (
            <UrgentRequestsHub
              requests={allUrgentRequests}
              responses={urgentResponses}
              events={eventProjects}
              onBack={() => {
                setUrgentOpen(false)
                scrollAppTop()
              }}
              onPost={postUrgentRequest}
              onRespond={respondToUrgentRequest}
              onSelect={selectUrgentProvider}
            />
          ) : marketView === "detail" && selectedMarketListing ? (
            <ListingDetails
              listing={selectedMarketListing}
              saved={saved.includes(selectedMarketListing.id)}
              onToggle={toggleSaved}
              onBack={() => {
                setMarketView("browse")
                if (detailReturn !== "none") {
                  setSpecialView(detailReturn)
                  setDetailReturn("none")
                }
                scrollAppTop()
              }}
              onInquiry={() => {
                setMarketView("inquiry")
                scrollAppTop()
              }}
              onEdit={() => {
                setEditingMarketId(selectedMarketListing.id)
                setMarketView("create")
                scrollAppTop()
              }}
              onDelete={() => deleteMarketListing(selectedMarketListing.id)}
            />
          ) : marketView === "inquiry" && selectedMarketListing ? (
            <InquiryScreen
              listing={selectedMarketListing}
              onBack={() => {
                setMarketView("detail")
                scrollAppTop()
              }}
            />
          ) : marketView === "create" ? (
            <CreateListingScreen
              listing={allMarketListings.find(
                (listing) => listing.id === editingMarketId,
              )}
              onBack={() => {
                setMarketView(editingMarketId ? "detail" : "browse")
                scrollAppTop()
              }}
              onSave={saveMarketListing}
            />
          ) : tab === "home" ? (
            <Home
              setTab={selectTab}
              saved={saved}
              toggleSaved={toggleSaved}
              openCreate={() => openEventWizard()}
              openUrgent={() => {
                setUrgentOpen(true)
                scrollAppTop()
              }}
              openTrending={() => {
                setSpecialView("trending")
                scrollAppTop()
              }}
              openProvider={openMarketListing}
            />
          ) : tab === "explore" ? (
            <Explore
              listings={exploreMarketListings}
              saved={saved}
              toggleSaved={toggleSaved}
              onOpen={openMarketListing}
              onCreate={openCreateListing}
            />
          ) : tab === "events" ? (
            <Events
              saved={saved}
              toggleSaved={toggleSaved}
              customEvents={customEvents}
              eventProjects={eventProjects}
              opportunities={allOpportunities}
              applications={applications}
              marketplace={allMarketListings}
              openCreate={() => openEventWizard()}
              onEdit={openEventWizard}
              myEventsSignal={myEventsSignal}
              openUrgent={() => {
                setUrgentOpen(true)
                scrollAppTop()
              }}
            />
          ) : tab === "gigs" ? (
            <Gigs
              opportunities={allOpportunities}
              applications={applications}
              events={eventProjects}
              saved={saved}
              toggleSaved={toggleSaved}
              onSaveApplication={saveApplication}
              onPublish={publishOpportunity}
              onStatus={updateApplicationStatus}
            />
          ) : (
            <Profile
              savedCount={saved.length}
              openCreate={openCreateListing}
              openGigs={() => {
                writeLocalString("gig-gigs-view", "My Applications")
                selectTab("gigs")
              }}
              openFavorites={() => {
                setSpecialView("favorites")
                scrollAppTop()
              }}
              openDesignSystem={() => {
                setSpecialView("design-system")
                scrollAppTop()
              }}
            />
          )}
        </main>
        <BottomNavigation tab={tab} onSelect={selectTab} />
        {showCreate && (
          <CreateEventWizard
            initialEvent={editingEvent}
            onClose={() => {
              setShowCreate(false)
              setEditingEvent(undefined)
            }}
            onSave={saveEventProject}
            onDone={() => {
              setShowCreate(false)
              setEditingEvent(undefined)
              setMyEventsSignal((current) => current + 1)
              selectTab("events")
            }}
          />
        )}
      </div>
    </div>
  )
}
