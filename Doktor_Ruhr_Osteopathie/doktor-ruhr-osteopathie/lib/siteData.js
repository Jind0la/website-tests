export const PRACTICE = {
  name: "Dr. med. J. Klein-Soetebier",
  subtitle: "Arztpraxis für Osteopathie · Bochum",
  phone: "+49 (0234) 544 59 196",
  email: "termin@doktor.ruhr",
  address: "Mauritiusstr. 4a, 44789 Bochum",
  bookingLabel: "Termin online",
  bookingHref: process.env.NEXT_PUBLIC_BOOKING_URL || "#termin-online"
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/praxisphilosophie", label: "Praxisphilosophie" },
  { href: "/der-arzt", label: "Der Arzt" },
  { href: "/behandlung", label: "Behandlung" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/download", label: "Download" }
];

export const HOME_CARDS = [
  {
    href: "/behandlung/saeuglinge",
    title: "Säuglinge",
    desc: "Sanfte, achtsame Behandlung – mit viel Zeit und Ruhe.",
    image: "/media/saeuglinge.jpg"
  },
  {
    href: "/behandlung/schwangerschaft",
    title: "Schwangerschaft",
    desc: "Begleitung vor, während und nach der Geburt.",
    image: "/media/baby-bauch.jpg"
  },
  {
    href: "/behandlung/atlastherapie",
    title: "Atlastherapie",
    desc: "Kopfgelenk/Atlas – ein Schwerpunkt der Praxis.",
    image: "/media/atlas.jpg"
  }
];

export const SECONDARY_PATHS = [
  { href: "/behandlung/erwachsene", label: "Erwachsene" },
  { href: "/behandlung/kinder-und-jugendliche", label: "Kinder & Jugendliche" },
  { href: "/behandlung/behandlungsverfahren", label: "Behandlungsverfahren" },
  { href: "/behandlung/fragen-und-antworten", label: "Fragen & Antworten" },
  { href: "/behandlung/uebungen", label: "Übungen" }
];


