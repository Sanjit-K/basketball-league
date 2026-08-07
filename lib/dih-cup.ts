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

export interface RegistrationNotice {
  id: string
  label: string
  text: string
  emphasis?: boolean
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
    notices: readonly RegistrationNotice[]
  }
  footer: {
    date: string
    location: string
    instagramUrl: string | null
    instagramLabel: string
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
  location: "Preston Meadow Park",
  teamFormat: "Teams of 5",
  prize: "$250+ prize pool",
  availability: "10 teams + open waitlist",
  description:
    "A one-night, competitive soccer tournament built for five-player teams.",
  navigation: [
    { label: "Schedule", href: "#schedule" },
    { label: "Bracket", href: "#schedule" },
  ],
  hero: {
    image: {
      src: "/dih-cup-trophy.webp",
      alt: "World championship soccer trophy with a pixelated RGB distortion effect",
    },
    primaryCta: { label: "View Live Bracket", href: "#schedule" },
    secondaryCta: { label: "Live Schedules", href: "#schedule" },
    angledCopy: ["$250 base prize", "10 teams + waitlist"],
  },
  details: [
    { id: "date", label: "Date", value: "August 7" },
    { id: "time", label: "Time", value: "4:30 PM–9:00 PM" },
    { id: "location", label: "Location", value: "Preston Meadow Park" },
    { id: "teams", label: "Format", value: "Teams of 5" },
    { id: "prize", label: "Prize", value: "$250+ prize pool" },
    { id: "availability", label: "Availability", value: "Open waitlist after 10" },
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
      detail:
        "First place is guaranteed $250, with the final award able to grow through event proceeds.",
    },
    {
      value: "2X",
      label: "Match format",
      detail: "Teams remain in contention until their second loss.",
    },
  ],
  format: [
    {
      id: "team-size",
      label: "Team size",
      value: "5 players",
      detail: "Every registration must include a complete five-player roster.",
      status: "confirmed",
    },
    {
      id: "match-length",
      label: "Match length",
      value: "First to 5 · 20 minutes",
      detail: "Games are first to 5, with a 20-minute time limit if neither team reaches 5 first.",
      status: "confirmed",
    },
    {
      id: "elimination",
      label: "Elimination format",
      value: "Double elimination",
      detail: "A team is eliminated from the tournament after its second loss.",
      status: "confirmed",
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
      value: "Golden goal",
      detail: "If neither team reaches 5 within 20 minutes, play continues to the next goal.",
      status: "confirmed",
    },
    {
      id: "capacity",
      label: "Registration capacity",
      value: "10 teams + waitlist",
      detail: "The first 10 teams enter the field; later registrations remain open on the waitlist.",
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
        "Each team must register exactly five players. One member submits the form for the entire team.",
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
      content:
        "Games are first to 5 with a 20-minute limit. If the score is tied when time expires, play continues to the next goal.",
      status: "confirmed",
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
        "Each team registers five players. Only one member needs to complete the signup for the full team.",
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
        "After registering, the listed contact will be added to an Instagram group chat. Check the email and phone number provided for team confirmation, payment instructions, and tournament updates.",
      status: "confirmed",
    },
  ],
  registration: {
    heading: "Register your team",
    intro:
      "One player may register on behalf of the entire team. The first 10 teams enter the field; later registrations are added to the waitlist.",
    fee: "$5 per player",
    deadline: "August 5",
    paymentLabel: "Sent after signup",
    paymentUrl: null,
    endpointEnvironmentVariable:
      "NEXT_PUBLIC_DIH_CUP_REGISTRATION_ENDPOINT",
    notices: [
      {
        id: "entry-fee",
        label: "Entry & prize",
        text: "Each player contributes a $5 entry fee ($25 per team). Every dollar is allocated to the prize pool; DIH retains no portion. The first-place award begins at $250 and may increase through concessions or an expanded tournament field.",
        emphasis: true,
      },
      {
        id: "event-location",
        label: "Event",
        text: "The tournament is scheduled for August 7 from 4:30 PM to 9:00 PM at Preston Meadow Park, 4340 Lorimar Drive, Plano, TX 75093. Matches are first to 5 with a 20-minute limit and may shift if delays occur.",
      },
      {
        id: "team-updates",
        label: "Communication",
        text: "After registration, the team’s primary contact will be added to an Instagram group chat. Confirmation, payment instructions, and tournament updates will also be sent to the email address and phone number provided.",
      },
    ],
  },
  footer: {
    date: "August 7",
    location: "Preston Meadow Park · Plano, TX",
    instagramUrl:
      "https://www.instagram.com/dallas.international.hoopers?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    instagramLabel: "Instagram",
    wordmark: "DIH CUP",
  },
}
