const MUTED = "#A8A29E";
const GROUP_LABEL = "text-[9px] font-semibold uppercase tracking-[0.18em]";

// Thin client wrapper so onError works inside a server-rendered parent
import { IconLogo } from "./platform-icon-logo";

const OTA = [
  { src: "/images/platforms/booking-com.svg", name: "Booking.com" },
  { src: "/images/platforms/expedia.ico",     name: "Expedia" },
  { src: "/images/platforms/airbnb.png",      name: "Airbnb" },
  { src: "/images/platforms/vrbo.ico",        name: "Vrbo" },
  { src: "/images/platforms/hotels-com.ico",  name: "Hotels.com" },
];

const PMS = [
  { src: "/images/platforms/cloudbeds.svg",        name: "Cloudbeds" },
  { src: "/images/platforms/mews.ico",             name: "Mews" },
  { src: "/images/platforms/oracle.ico",           name: "Opera PMS" },
  { src: "/images/platforms/little-hotelier.ico",  name: "Little Hotelier" },
  { src: "/images/platforms/resnexus.ico",         name: "ResNexus" },
];

const VR_PMS = [
  { src: "/images/platforms/guesty.ico",           name: "Guesty" },
  { src: "/images/platforms/hostaway.ico",         name: "Hostaway" },
  { src: "/images/platforms/lodgify.png",          name: "Lodgify" },
  { src: "/images/platforms/hospitable.png",       name: "Hospitable" },
  { src: "/images/platforms/ownerrez.ico",         name: "OwnerRez" },
  { src: "/images/platforms/hostfully.png",        name: "Hostfully" },
  { src: "/images/platforms/igms.ico",             name: "iGMS" },
];

const CHANNELS = [
  {
    name: "Phone",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M2 1h2.5l1 2.5-1.5 1a7 7 0 003.5 3.5l1-1.5L11 7.5V10a1 1 0 01-1 1A9 9 0 011 2a1 1 0 011-1z" stroke={MUTED} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "SMS",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M10 1H2a1 1 0 00-1 1v6a1 1 0 001 1h2l2 2 2-2h2a1 1 0 001-1V2a1 1 0 00-1-1z" stroke={MUTED} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Email",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="1" y="2.5" width="10" height="7" rx="1" stroke={MUTED} strokeWidth="1.1"/>
        <path d="M1 4l5 3.5L11 4" stroke={MUTED} strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="5" stroke={MUTED} strokeWidth="1.1"/>
        <path d="M3.5 6c0 1.4 1.1 2.5 2.5 2.5.4 0 .8-.1 1.1-.3l1.1.3-.3-1.1c.2-.3.3-.7.3-1.1C8.2 4.9 7.2 4 6 4S3.5 4.9 3.5 6z" stroke={MUTED} strokeWidth="0.9" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Live Chat",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1 2.5A1.5 1.5 0 012.5 1h7A1.5 1.5 0 0111 2.5v5A1.5 1.5 0 019.5 9H7l-2 2V9H2.5A1.5 1.5 0 011 7.5v-5z" stroke={MUTED} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.5 4.5h5M3.5 6.5h3" stroke={MUTED} strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export function PlatformLogos({
  channelsLabel = "Additional guest communication channels",
  heading = "Works inside the systems your team already uses",
  description = "OTA inboxes, PMS tools, and guest communication channels — without forcing your team into a new operating stack.",
  pmsFirst = false,
}: {
  channelsLabel?: string;
  heading?: string;
  description?: string;
  pmsFirst?: boolean;
} = {}) {
  const logoGroups = pmsFirst
    ? [
        { label: "Hotel Property Management Systems (PMS)", items: PMS },
        { label: "Vacation Rental Management Systems", items: VR_PMS },
        { label: "Online Travel Agency (OTA) Platforms", items: OTA },
      ]
    : [
        { label: "Online Travel Agency (OTA) Platforms", items: OTA },
        { label: "Hotel Property Management Systems (PMS)", items: PMS },
        { label: "Vacation Rental Management Systems", items: VR_PMS },
      ];

  return (
    <div className="border-b border-line bg-paper">
      <div className="container py-9">
        <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:gap-12 md:items-start">

          {/* Left — copy */}
          <div className="md:pt-0.5">
            <p className={`${GROUP_LABEL} mb-2.5`} style={{ color: MUTED }}>
              Channels and platforms we cover
            </p>
            <h2 className="text-base font-semibold leading-snug text-ink">
              {heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {description}
            </p>
          </div>

          {/* Right — grouped logos */}
          <div className="flex flex-col gap-4">

            {logoGroups.map((group, i) => (
              <>
                {i > 0 && <div key={`div-${i}`} className="border-t border-line/40" />}
                <div key={group.label}>
                  <h3 className={`${GROUP_LABEL} mb-2.5`} style={{ color: MUTED }}>{group.label}</h3>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    {group.items.map((l) => (
                      <div key={l.name} className="opacity-70 transition-opacity hover:opacity-100">
                        <IconLogo src={l.src} name={l.name} iconSize={20} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ))}

            <div className="border-t border-line/40" />

            {/* Communication channels */}
            <div>
              <h3 className={`${GROUP_LABEL} mb-2.5`} style={{ color: MUTED }}>{channelsLabel}</h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {CHANNELS.map((ch) => (
                  <span key={ch.name} className="flex items-center gap-1.5 text-sm text-ink-soft opacity-60">
                    {ch.icon}
                    {ch.name}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
