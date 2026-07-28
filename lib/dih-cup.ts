export type ContentStatus = "confirmed" | "tba"

export interface NavigationItem {
  label: string
  href: string
}

export interface EventDetail {
  id: string
  label: string
  value: string
}

export interface OverviewStat {
  value: string
  label: string
  detail: string
}

export interface EditableTournamentItem {
  id: string
  label: string
  value: string
  detail: string
  status: ContentStatus
}

export interface ScheduleItem {
  id: string
  time: string
  label: string
  detail: string
  status: ContentStatus
}

export interface DisclosureItem {
  id: string
  title: string
  content: string
  status: ContentStatus
}

export interface DihCupEvent {
  name: string
  shortName: string
  titleStack: readonly string[]
  year: number
  startsAt: string
  endsAt: string
  date: string
  time: string
  location: string
  teamFormat: string
  prize: string
  availability: string
  description: string
  navigation: readonly NavigationItem[]
  hero: {
    eyebrow: string
    image: {
      src: string
      alt: string
    }
    primaryCta: NavigationItem
    secondaryCta: NavigationItem
    angledCopy: readonly string[]
  }
  details: readonly EventDetail[]
  overview: readonly OverviewStat[]
  format: readonly EditableTournamentItem[]
  schedule: readonly ScheduleItem[]
  rules: readonly DisclosureItem[]
  faq: readonly DisclosureItem[]
  registration: {
    heading: string
    intro: string
    fee: string
    deadline: string
    paymentLabel: string
    paymentUrl: string | null
    endpointEnvironmentVariable: string
  }
  footer: {
    date: string
    location: string
    contactEmail: string | null
    instagramUrl: string | null
    instagramLabel: string
    registrationHref: string
    wordmark: string
  }
}

/**
 * Single source of truth for the DIH Cup landing page.
 *
 * Tournament terms that have not been supplied by the organizer are intentionally
 * marked `TBA`. Update them here once they are confirmed; no component copy needs
 * to be changed.
 */
export const dihCupEvent: DihCupEvent = {
  name: "The DIH Cup",
  shortName: "DIH Cup",
  titleStack: ["THE", "DIH", "CUP"],
  year: 2026,
  startsAt: "2026-08-07T16:30:00-05:00",
  endsAt: "2026-08-07T21:00:00-05:00",
  date: "August 7",
  time: "4:30 PM–9:00 PM",
  location: "Preston Meadow",
  teamFormat: "Teams of 5",
  prize: "$250+ grand prize",
  availability: "10 team limit",
  description:
    "A one-night, competitive soccer tournament built for five-player teams.",
  navigation: [
    { label: "Format", href: "#format" },
    { label: "Register", href: "#register" },
  ],
  hero: {
    eyebrow: "One night. Limited field.",
    image: {
      src: "/dih-cup-trophy.webp",
      alt: "World championship soccer trophy with a pixelated RGB distortion effect",
    },
    primaryCta: { label: "Register Your Team", href: "#register" },
    secondaryCta: { label: "View Details", href: "#format" },
    angledCopy: ["$250+ grand prize", "Only 10 teams"],
  },
  details: [
    { id: "date", label: "Date", value: "August 7" },
    { id: "time", label: "Time", value: "4:30 PM–9:00 PM" },
    { id: "location", label: "Location", value: "Preston Meadow" },
    { id: "teams", label: "Format", value: "Teams of 5" },
    { id: "prize", label: "Prize", value: "$250+ grand prize" },
    { id: "availability", label: "Availability", value: "10 teams only" },
  ],
  overview: [
    {
      value: "5v5",
      label: "Team format",
      detail: "Five-player teams meet in a compact competitive format.",
    },
    {
      value: "01",
      label: "One-night tournament",
      detail: "The full event takes place on August 7.",
    },
    {
      value: "10",
      label: "Team capacity",
      detail: "Only 10 teams can compete in the tournament.",
    },
    {
      value: "$250+",
      label: "Grand prize",
      detail: "The winning team takes the announced grand prize.",
    },
    {
      value: "COMPETE",
      label: "Match format",
      detail: "A competitive tournament structure; final rules are TBA.",
    },
  ],
  format: [
    {
      id: "team-size",
      label: "Team size",
      value: "5 players",
      detail: "The announced tournament format is teams of five.",
      status: "confirmed",
    },
    {
      id: "match-length",
      label: "Match length",
      value: "TBA",
      detail: "Match duration will be confirmed by the organizer.",
      status: "tba",
    },
    {
      id: "elimination",
      label: "Elimination format",
      value: "TBA",
      detail: "The bracket and advancement structure are not yet confirmed.",
      status: "tba",
    },
    {
      id: "substitutions",
      label: "Substitutions",
      value: "TBA",
      detail: "Substitution limits and procedures will be published with the rules.",
      status: "tba",
    },
    {
      id: "tie-breaking",
      label: "Tie-breaking",
      value: "TBA",
      detail: "Tie-breaking and penalty procedures are not yet confirmed.",
      status: "tba",
    },
    {
      id: "capacity",
      label: "Registration capacity",
      value: "10 teams",
      detail: "Registration closes when all 10 team spots are confirmed.",
      status: "confirmed",
    },
  ],
  schedule: [
    {
      id: "check-in",
      time: "4:30 PM",
      label: "Team check-in",
      detail: "Preliminary arrival window for roster verification and captain check-in.",
      status: "tba",
    },
    {
      id: "opening-matches",
      time: "5:00 PM",
      label: "Opening matches",
      detail: "Preliminary first-kick window; final pairings follow the completed bracket.",
      status: "tba",
    },
    {
      id: "elimination-rounds",
      time: "6:30 PM",
      label: "Elimination rounds",
      detail: "Projected knockout window, subject to the final tournament field.",
      status: "tba",
    },
    {
      id: "championship",
      time: "8:00 PM",
      label: "Championship match",
      detail: "Projected final kickoff within the announced event window.",
      status: "tba",
    },
    {
      id: "awards",
      time: "8:45 PM",
      label: "Award ceremony",
      detail: "Grand-prize presentation immediately after the championship match.",
      status: "tba",
    },
  ],
  rules: [
    {
      id: "team-size",
      title: "Team size",
      content:
        "The announced format is teams of five. Any reserve-player allowance will be confirmed in the final rules.",
      status: "confirmed",
    },
    {
      id: "substitutions",
      title: "Substitutions",
      content: "Substitution limits and procedures are TBA.",
      status: "tba",
    },
    {
      id: "fouls",
      title: "Fouls",
      content: "The foul standard and disciplinary process are TBA.",
      status: "tba",
    },
    {
      id: "penalties",
      title: "Penalties",
      content: "Penalty and shootout procedures are TBA.",
      status: "tba",
    },
    {
      id: "eligibility",
      title: "Player eligibility",
      content: "Player age and eligibility requirements are TBA.",
      status: "tba",
    },
    {
      id: "equipment",
      title: "Equipment",
      content: "Required and prohibited equipment details are TBA.",
      status: "tba",
    },
    {
      id: "tie-breaking",
      title: "Tie-breaking",
      content: "Tie-breaking procedures are TBA.",
      status: "tba",
    },
    {
      id: "weather",
      title: "Weather policy",
      content: "The delay, rescheduling, and cancellation policy is TBA.",
      status: "tba",
    },
  ],
  faq: [
    {
      id: "participation",
      title: "Who can participate?",
      content: "Player eligibility requirements are TBA.",
      status: "tba",
    },
    {
      id: "roster-size",
      title: "How many players can register?",
      content:
        "The announced format is teams of five. Any reserve-player allowance is TBA.",
      status: "confirmed",
    },
    {
      id: "what-to-bring",
      title: "What should players bring?",
      content: "The final equipment and arrival checklist is TBA.",
      status: "tba",
    },
    {
      id: "spectators",
      title: "Are spectators allowed?",
      content: "Spectator access details are TBA.",
      status: "tba",
    },
    {
      id: "rain",
      title: "What happens if it rains?",
      content: "The tournament weather policy is TBA.",
      status: "tba",
    },
    {
      id: "updates",
      title: "How will teams receive updates?",
      content:
        "The organizer's official update channel will be confirmed before registration opens.",
      status: "tba",
    },
  ],
  registration: {
    heading: "Register your team",
    intro:
      "Submit your team details to request one of 10 places in the DIH Cup. A spot is not confirmed until the organizer follows up.",
    fee: "TBA",
    deadline: "TBA",
    paymentLabel: "Payment link TBA",
    paymentUrl: null,
    endpointEnvironmentVariable:
      "NEXT_PUBLIC_DIH_CUP_REGISTRATION_ENDPOINT",
  },
  footer: {
    date: "August 7",
    location: "Preston Meadow",
    contactEmail: null,
    instagramUrl: null,
    instagramLabel: "Instagram TBA",
    registrationHref: "#register",
    wordmark: "DIH CUP",
  },
}
