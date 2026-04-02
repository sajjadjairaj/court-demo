export interface Court {
  id: string;
  name: string;
  club: string;
  neighborhood: string;
  sport: "Padel" | "Tennis" | "Pickleball";
  availableSlots: string[];
  pricePerHour: number;
  imageUrl: string;
  memberOnly: boolean;
}

export interface Player {
  name: string;
  initial: string;
  level: string;
  orbitScore: number;
}

export interface Match {
  id: string;
  name: string;
  type: "Padel" | "Tennis";
  sport: string;
  time: string;
  court: string;
  spotsTotal: number;
  spotsFilled: number;
  costToJoin: number;
  orbitMatchScore: number;
  players: Player[];
  description: string;
}

export interface ActivityItem {
  type: "booking" | "match" | "checkin" | "earned";
  title: string;
  date: string;
  flyAmount: number;
  iconType: "court" | "match" | "checkin";
}

export interface User {
  name: string;
  initial: string;
  flyBalance: number;
  orbitTier: string;
  nfcCode: string;
  level: string;
  matchesPlayed: number;
  clubsVisited: number;
  flySpent: number;
}

export const user: User = {
  name: "Alex Mora",
  initial: "A",
  flyBalance: 1240,
  orbitTier: "Insider",
  nfcCode: "88-B.49",
  level: "II",
  matchesPlayed: 38,
  clubsVisited: 7,
  flySpent: 4820,
};

export const courts: Court[] = [
  {
    id: "c1",
    name: "Court 04",
    club: "Padel Haus Williamsburg",
    neighborhood: "Williamsburg",
    sport: "Padel",
    availableSlots: ["09:00", "11:00", "14:00", "16:00"],
    pricePerHour: 80,
    imageUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80",
    memberOnly: false,
  },
  {
    id: "c2",
    name: "Court 01",
    club: "Padel Haus Williamsburg",
    neighborhood: "Williamsburg",
    sport: "Padel",
    availableSlots: ["10:00", "13:00"],
    pricePerHour: 80,
    imageUrl: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80",
    memberOnly: true,
  },
  {
    id: "c3",
    name: "Center Court",
    club: "Reserve Hudson Yards",
    neighborhood: "Hudson Yards",
    sport: "Tennis",
    availableSlots: ["08:00", "12:00", "15:00", "18:00"],
    pricePerHour: 120,
    imageUrl: "https://images.unsplash.com/photo-1545809627-a6b08bfb10ea?w=800&q=80",
    memberOnly: true,
  },
  {
    id: "c4",
    name: "Court 02",
    club: "Reserve Hudson Yards",
    neighborhood: "Hudson Yards",
    sport: "Tennis",
    availableSlots: ["09:00", "14:00"],
    pricePerHour: 100,
    imageUrl: "https://images.unsplash.com/photo-1560012057-4372e14c5085?w=800&q=80",
    memberOnly: false,
  },
  {
    id: "c5",
    name: "Court A",
    club: "Kith Ivy West Village",
    neighborhood: "West Village",
    sport: "Pickleball",
    availableSlots: ["07:00", "10:00", "13:00", "16:00", "19:00"],
    pricePerHour: 60,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    memberOnly: false,
  },
  {
    id: "c6",
    name: "Court B",
    club: "Kith Ivy West Village",
    neighborhood: "West Village",
    sport: "Pickleball",
    availableSlots: ["11:00", "15:00"],
    pricePerHour: 60,
    imageUrl: "https://images.unsplash.com/photo-1551773188-d63e5a43dbce?w=800&q=80",
    memberOnly: true,
  },
];

export const matches: Match[] = [
  {
    id: "m1",
    name: "Morning Padel",
    type: "Padel",
    sport: "Padel",
    time: "Tomorrow, 09:00",
    court: "Court 04 · Padel Haus Williamsburg",
    spotsTotal: 4,
    spotsFilled: 2,
    costToJoin: 50,
    orbitMatchScore: 94,
    description: "2 spots left. Partner profile highly matches your playing style.",
    players: [
      { name: "Marco Diaz", initial: "M", level: "II", orbitScore: 94 },
      { name: "Sana Kato", initial: "S", level: "II", orbitScore: 88 },
    ],
  },
  {
    id: "m2",
    name: "Singles Ladder",
    type: "Tennis",
    sport: "Tennis",
    time: "Tomorrow, 14:00",
    court: "Center Court · Reserve Hudson Yards",
    spotsTotal: 4,
    spotsFilled: 3,
    costToJoin: 75,
    orbitMatchScore: 87,
    description: "Challenging pace. Opponent history suggests a competitive match.",
    players: [
      { name: "Jules Wren", initial: "J", level: "III", orbitScore: 87 },
      { name: "Leo Armas", initial: "L", level: "II", orbitScore: 82 },
      { name: "Nia Osei", initial: "N", level: "III", orbitScore: 91 },
    ],
  },
  {
    id: "m3",
    name: "Evening Mix",
    type: "Padel",
    sport: "Padel",
    time: "Friday, 18:00",
    court: "Court A · Kith Ivy West Village",
    spotsTotal: 4,
    spotsFilled: 1,
    costToJoin: 40,
    orbitMatchScore: 78,
    description: "Social orbit. High concentration of members in your network.",
    players: [
      { name: "Priya Nair", initial: "P", level: "I", orbitScore: 78 },
    ],
  },
];

export const activityFeed: ActivityItem[] = [
  {
    type: "booking",
    title: "Court 04 Booked",
    date: "Today, 14:00",
    flyAmount: -80,
    iconType: "court",
  },
  {
    type: "earned",
    title: "Check-in Reward",
    date: "Yesterday",
    flyAmount: 25,
    iconType: "checkin",
  },
  {
    type: "match",
    title: "Morning Padel Joined",
    date: "Mar 30",
    flyAmount: -50,
    iconType: "match",
  },
  {
    type: "checkin",
    title: "Court 01 Check-in",
    date: "Mar 30",
    flyAmount: 25,
    iconType: "checkin",
  },
  {
    type: "booking",
    title: "Center Court Reserved",
    date: "Mar 28",
    flyAmount: -120,
    iconType: "court",
  },
  {
    type: "earned",
    title: "Orbit Tier Bonus",
    date: "Mar 27",
    flyAmount: 100,
    iconType: "checkin",
  },
  {
    type: "match",
    title: "Singles Ladder Joined",
    date: "Mar 25",
    flyAmount: -75,
    iconType: "match",
  },
  {
    type: "booking",
    title: "Court A Booked",
    date: "Mar 23",
    flyAmount: -60,
    iconType: "court",
  },
];
