export const TRAVEL_SITE = {
  brand: "Guest Squad Travel",
  tagline: "Guest operations support for travel & tourism businesses.",
  url: "https://guestsquad.com",
  baseUrl: "https://guestsquad.com/travel",
  email: "travel@guestsquad.com",
  calendlyUrl: "TRAVEL_CALENDLY_URL", // Replace when real Calendly link is available
};

export type TravelService = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "marine" | "land" | "air" | "additional";
  tagline: string;
  description: string;
};

export const TRAVEL_SERVICES: TravelService[] = [
  {
    slug: "marine-cruise",
    title: "Marine & Cruise Operations",
    shortTitle: "Marine & Cruise",
    category: "marine",
    tagline: "Reservations, shore excursion inquiries, and guest communication for cruise lines and marine operators.",
    description:
      "Live guest support for cruise lines, ferry operators, yacht charter companies, and marine tourism businesses. Bookings, itinerary questions, shore excursion coordination, and passenger communication handled around the clock.",
  },
  {
    slug: "tours-activities",
    title: "Tours & Activities Operations",
    shortTitle: "Tours & Activities",
    category: "land",
    tagline: "Booking support, availability inquiries, and guest communication for tour operators and activity providers.",
    description:
      "Real-time booking support, availability inquiries, cancellation handling, and guest communication for tour operators, activity providers, and experience companies. Never miss a booking call.",
  },
  {
    slug: "ground-transportation",
    title: "Ground Transportation Operations",
    shortTitle: "Ground Transportation",
    category: "land",
    tagline: "Dispatch support, booking management, and passenger communication for ground transport operators.",
    description:
      "24/7 dispatch coordination, booking management, driver communication, and passenger support for car services, shuttle operators, transfer companies, and limousine fleets.",
  },
  {
    slug: "travel-agencies",
    title: "Travel Agency & DMC Support",
    shortTitle: "Travel Agencies & Air Ticketing",
    category: "land",
    tagline: "Client services, itinerary support, and booking operations for travel agencies and destination management companies.",
    description:
      "Client-facing support, itinerary inquiries, booking changes, and destination information for travel agencies, destination management companies, and inbound tour operators.",
  },
  {
    slug: "airline-operations",
    title: "Airline & Aviation Operations",
    shortTitle: "Airline & Aviation",
    category: "air",
    tagline: "Passenger communication, flight inquiry support, and operations assistance for airlines and aviation businesses.",
    description:
      "Passenger support, flight inquiry handling, rebooking assistance, and operations communication for regional airlines, charter operators, and aviation businesses.",
  },
  {
    slug: "rail-operations",
    title: "Rail & Passenger Transport",
    shortTitle: "Rail & Passenger Transport",
    category: "land",
    tagline: "Rail reservations, passenger support and group sales administration for rail operators and rail tourism businesses.",
    description:
      "Managed rail reservations, passenger communications, group sales administration and dedicated remote staffing for rail operators, rail tourism businesses and ticketing platforms.",
  },
];

export const TRAVEL_NAV_CATEGORIES = [
  {
    label: "Marine",
    services: TRAVEL_SERVICES.filter((s) => s.category === "marine"),
  },
  {
    label: "Land",
    services: TRAVEL_SERVICES.filter((s) => s.category === "land"),
  },
  {
    label: "Air",
    services: TRAVEL_SERVICES.filter((s) => s.category === "air"),
  },
  {
    label: "Additional Services",
    services: TRAVEL_SERVICES.filter((s) => s.category === "additional"),
  },
];
