export type TrackStatus = "SINGLE" | "STREAM" | "LEAKED" | "RUMORED";

export interface Track {
  n: number;
  title: string;
  features?: string;
  producer?: string;
  status: TrackStatus;
  note?: string;
}

export const TRACKS: Track[] = [
  {
    n: 1,
    title: "What Did I Miss?",
    status: "SINGLE",
    note: "Debuted No. 2 Billboard Hot 100",
  },
  {
    n: 2,
    title: "Which One",
    features: "Central Cee",
    status: "SINGLE",
    note: "Premiered Episode 2 — Manchester",
  },
  {
    n: 3,
    title: "Dog House",
    features: "Yeat & Julia Wolf",
    producer: "Smash David, Bosley & BNYX",
    status: "SINGLE",
    note: "Premiered Episode 3 — Milan",
  },
  {
    n: 4,
    title: "No Face",
    status: "STREAM",
    note: "Previewed during rollout streams",
  },
  {
    n: 5,
    title: "Lake Como",
    status: "LEAKED",
    note: "Snippet filmed on location in Italy",
  },
  {
    n: 6,
    title: "Soft Life",
    status: "LEAKED",
  },
  {
    n: 7,
    title: "Gold & Ghosts",
    status: "LEAKED",
  },
  {
    n: 8,
    title: "Four Seasons",
    status: "LEAKED",
  },
  {
    n: 9,
    title: "That's Just How I Feel",
    status: "RUMORED",
  },
  {
    n: 10,
    title: "Supermax",
    status: "RUMORED",
  },
  {
    n: 11,
    title: "Out Loud",
    status: "RUMORED",
  },
  {
    n: 12,
    title: "ICEMAN Freestyle",
    status: "RUMORED",
  },
];

export const STATUS_META: Record<
  TrackStatus,
  { label: string; color: string }
> = {
  SINGLE:  { label: "SINGLE",  color: "text-tiffany    border-tiffany/45" },
  STREAM:  { label: "STREAM",  color: "text-frost-blue border-frost-blue/45" },
  LEAKED:  { label: "LEAKED",  color: "text-amber-300  border-amber-300/45" },
  RUMORED: { label: "RUMORED", color: "text-white/30   border-white/20" },
};
