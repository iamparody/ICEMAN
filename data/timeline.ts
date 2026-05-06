export interface TimelineEvent {
  date: string;
  title: string;
  body: string;
  tag: string;
  lyricRef?: string;
  highlight?: boolean;
}

export const EVENTS: TimelineEvent[] = [
  {
    date: "Jul 4, 2025",
    title: "Episode 1 — Toronto",
    body: "An unannounced livestream opens inside an ice sculpting warehouse in Toronto. Drake drives a branded truck through the city, previewing unreleased tracks on the radio.",
    tag: "LIVESTREAM",
  },
  {
    date: "Jul 5, 2025",
    title: '"What Did I Miss?" drops',
    body: 'First single lands on DSPs. Contains a lyric name-dropping Tiffany blue stones — the first public hint of the album era. Debuted at No. 2 on the Billboard Hot 100.',
    tag: "SINGLE",
    lyricRef: '"Iceman, Tiffany blue stones" © Drake / OVO Sound / Republic Records',
  },
  {
    date: "Jul 24, 2025",
    title: "Episode 2 — Manchester",
    body: 'Filmed at Victoria Baths. Green visual palette signals a new phase. "Which One" ft. Central Cee premieres. A recurring Pinocchio figure begins appearing in scenes.',
    tag: "LIVESTREAM",
  },
  {
    date: "Sep 4, 2025",
    title: "Episode 3 — Milan",
    body: '"Dog House" ft. Yeat & Julia Wolf premieres. Pinocchio characters appear at a restaurant table, one writing "LEGACY" in red paint before throwing ice cubes.',
    tag: "LIVESTREAM",
  },
  {
    date: "Mar 2026",
    title: "Juno Awards tribute",
    body: 'Drake closes a video tribute to Nelly Furtado with a direct tease: the album is coming soon.',
    tag: "TEASE",
  },
  {
    date: "Apr 12, 2026",
    title: "Frozen courtside seats",
    body: "Drake's courtside seats at Scotiabank Arena are encased in sculpted ice for the Toronto Raptors' final regular-season game.",
    tag: "STUNT",
  },
  {
    date: "Apr 16, 2026",
    title: "Explosion — Downsview Park",
    body: 'A pre-approved pyrotechnic shoot (filed as "Project Bot Factory") lights up the sky over North York. Drake later shares footage on Instagram. City council opens a review of notification protocols.',
    tag: "VIDEO SHOOT",
  },
  {
    date: "Apr 20, 2026",
    title: '"Release date inside"',
    body: "A massive ice block installation appears in a downtown Toronto parking lot. Fans swarm with sledgehammers and blowtorches. Toronto police respond.",
    tag: "INSTALLATION",
  },
  {
    date: "Apr 21, 2026",
    title: "May 15 confirmed",
    body: 'Streamer Kishka chisels through the ice and finds a sealed blue folder marked "Freeze the World." Inside: May 15. Drake confirms from his Toronto mansion window.',
    tag: "REVEAL",
  },
  {
    date: "Apr 22, 2026",
    title: "Three cryptic posts — ICEMAN acrostic",
    body: "Three all-caps Instagram messages post in sequence. The first letter of each spells ICEMAN. Brands including Chiquita, Chipotle, Coors Light, and the NY Giants respond with their own ice-themed posts.",
    tag: "CIPHER",
  },
  {
    date: "May 5, 2026",
    title: "The thaw begins",
    body: "Ten days out. The ice is moving.",
    tag: "NOW",
    highlight: true,
  },
];
