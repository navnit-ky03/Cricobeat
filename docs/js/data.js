/* ==========================================================================
   CRIC-O-BEAT CRICKET ACADEMY — Central Data Configuration
   Update pending fields (story, coaches, photos, POTM) here.
   ========================================================================== */

window.ACADEMY_DATA = {
  brand: {
    shortName: "Cric-O-Beat",
    fullName: "Cricobeat Cricket Academy",
    displayTitle: "CRIC-O-BEAT",
    // Uncomment once client confirms whether to show both names:
    // venueSubtitle: "At Bhandari Cricket Arena",
    venueSubtitle: "",
    tagline: "Beat the old mindset, your new chapter starts here - Cric-O-Beat",
    foundedYear: 2022,
    cityLabel: "Bengaluru · 3 Branches"
  },

  contact: {
    phoneDisplay: "+91 86600 65429",
    phoneHref: "tel:+918660065429",
    whatsappNumber: "918660065429",
    whatsappMessage: "Hi Cric-O-Beat! I'd like to know more about turf booking and academy enrollment.",
    address: "Sai Layout, Sy No.- 65/4B, Shiva Mandir Rd, near Neha prakash hospital, Attur Layout, Yelahanka New Town, Bengaluru, Karnataka 560064",
    mapEmbedUrl: "https://maps.google.com/maps?q=Bhandari+Cricket+Arena,+Sai+Layout,+Sy+No.-+65%2F4B,+Shiva+Mandir+Rd,+near+Neha+prakash+hospital,+Attur+Layout,+Yelahanka+New+Town,+Bengaluru,+Karnataka+560064&output=embed",
    mapLinkUrl: "https://share.google/Lo3pt6dGyUwdRjTwJ",
    instagramHandle: "@bhandaricricketarena",
    instagramUrl: "https://www.instagram.com/bhandaricricketarena",
    hoursDisplay: "Mon–Sun: 7:00 AM – 10:00 PM (Main Branch)",
    hoursConfirmed: true,
    emailDisplay: "Official email to be updated",
    emailConfirmed: false
  },

  branches: [
    {
      id: "main-branch",
      shortLabel: "Yelahanka",
      name: "Bhandari Cricket Arena — Yelahanka New Town",
      badge: "Main Ground",
      isPlaceholder: false,
      address: "Sai Layout, Sy No.- 65/4B, Shiva Mandir Rd, near Neha prakash hospital, Attur Layout, Yelahanka New Town, Bengaluru, Karnataka 560064",
      phoneDisplay: "+91 86600 65429",
      phoneHref: "tel:+918660065429",
      hoursDisplay: "Mon–Sun: 7:00 AM – 10:00 PM",
      turfsLabel: "Box Cricket · Cricket Nets · Bowling Machine",
      mapEmbedUrl: "https://maps.google.com/maps?q=Bhandari+Cricket+Arena,+Sai+Layout,+Sy+No.-+65%2F4B,+Shiva+Mandir+Rd,+near+Neha+prakash+hospital,+Attur+Layout,+Yelahanka+New+Town,+Bengaluru,+Karnataka+560064&output=embed",
      mapLinkUrl: "https://share.google/Lo3pt6dGyUwdRjTwJ"
    },
    {
      id: "sathanur",
      shortLabel: "Sathanur",
      name: "CRIC-O-BEAT Cricket Academy — Sathanur",
      badge: "Branch 2",
      isPlaceholder: false,
      address: "Cricobeat cricket academy, by Game Theory, in DCube Sports Club, Yelahanka, Sathanur, Bengaluru, Karnataka 562149",
      phoneDisplay: "+91 86600 65429",
      phoneHref: "tel:+918660065429",
      hoursDisplay: "Mon–Sun: 7:30 AM – 6:30 PM",
      turfsLabel: "Inside DCube Sports Club (by Game Theory)",
      mapEmbedUrl: "https://maps.google.com/maps?q=CRIC-O-BEAT+Cricket+Academy,+DCube+Sports+Club,+Yelahanka,+Sathanur,+Bengaluru,+Karnataka+562149&output=embed",
      mapLinkUrl: "https://share.google/9IloQkYaau4PmwP0U"
    },
    {
      id: "chikkajala",
      shortLabel: "Chikkajala",
      name: "CRIC-O-BEAT at Decathlon — Chikkajala",
      badge: "Branch 3",
      isPlaceholder: false,
      address: "Bellary Rd, beside Decathlon, Playground, Chikkajala, Bengaluru, Karnataka 562157",
      phoneDisplay: "+91 86600 65429",
      phoneHref: "tel:+918660065429",
      hoursDisplay: "Tue–Thu & Sat–Sun: 4:00 PM – 7:00 PM · Fri: 4:30 PM – 7:00 PM · Mon: Closed",
      turfsLabel: "Beside Decathlon · Evening Batches",
      mapEmbedUrl: "https://maps.google.com/maps?q=CRIC-O-BEAT+at+Decathlon,+Bellary+Rd,+beside+Decathlon,+Chikkajala,+Bengaluru,+Karnataka+562157&output=embed",
      mapLinkUrl: "https://share.google/NWlBtbOM2BssZd1uI"
    }
  ],

  playerOfTheMonth: {
    isPlaceholder: true,
    monthLabel: "December 2026",
    name: "Player Name TBA",
    ageGroup: "Batch / Age Group TBA",
    branch: "Bhandari Cricket Arena — Yelahanka New Town",
    role: "All-Rounder / Batsman / Bowler",
    stats: [
      { label: "Matches", value: "—" },
      { label: "Runs", value: "—" },
      { label: "Wickets", value: "—" }
    ],
    coachNote: "Short 1–2 line coach highlight on consistency, attitude, and match impact — ready to update every month.",
    image: null // e.g. "assets/images/potm-dec-2026.webp"
  },

  stats: [
    { value: "100+", label: "Active Students" },
    { value: "10+", label: "Expert Coaches" },
    { value: "5–8 Yrs", label: "Coaching Experience" },
    { value: "9", label: "Turfs / Pitches" }
  ],

  story: {
    isPlaceholder: true,
    heading: "Our Story & Mission",
    paragraphs: [
      "Placeholder copy: Share Cric-O-Beat's 2–3 line founding story here — how the academy started in 2022, what makes the training environment stand out, and the long-term vision for players.",
      "This block updates automatically once you replace story.paragraphs in js/data.js and set isPlaceholder to false."
    ]
  },

  facilities: [
    { icon: "wicket", title: "Natural Turf Wicket", note: "Match-grade natural grass pitches built for authentic bounce and pace." },
    { icon: "floodlight", title: "Flood Light Facilities", note: "Bright evening and night lighting for extended matches and turf slots." },
    { icon: "athlete", title: "Multisports Athletic Training", note: "Agility, stamina, and conditioning drills supporting all-round fitness." },
    { icon: "machine", title: "Bowling Machine Available", note: "High-repetition batting practice with adjustable line and speed." },
    { icon: "gear", title: "Sports Equipments / Gears", note: "Essential training equipment and practice gear ready on site." },
    { icon: "speedgun", title: "Bowling Speed Gun", note: "Track bowling pace quantitatively across practice sessions." },
    { icon: "coach", title: "State Level Coaches", note: "Guided training under experienced coaches with competitive backgrounds." },
    { icon: "nutrition", title: "Nutritionists", note: "Diet and hydration guidance tailored for growing athletes." },
    { icon: "physio", title: "Physiotherapist", note: "Injury prevention, mobility support, and recovery care on campus." },
    { icon: "trophy", title: "Regular Matches", note: "Consistent practice fixtures for real match temperament." }
  ],

  coaches: [
    { name: "Head Coach", role: "Details Coming Soon", bio: "Certifications, playing background, and specialization will appear here once shared.", image: null },
    { name: "Batting Coach", role: "Details Coming Soon", bio: "State-level experience and batting coaching highlights — pending client input.", image: null },
    { name: "Bowling Coach", role: "Details Coming Soon", bio: "Pace/spin specialist profile and speed-gun session focus — pending client input.", image: null },
    { name: "Athletic Trainer", role: "Details Coming Soon", bio: "Multisports agility and strength conditioning lead — pending client input.", image: null },
    { name: "Physiotherapist", role: "Details Coming Soon", bio: "Recovery and injury-prevention specialist profile — pending client input.", image: null },
    { name: "Sports Nutritionist", role: "Details Coming Soon", bio: "Athlete fueling and hydration consultant profile — pending client input.", image: null }
  ],

  gallery: [
    { title: "Natural Turf Wickets (Day View)", icon: "wicket", image: null },
    { title: "Floodlit Pitches (Night Play)", icon: "floodlight", image: null },
    { title: "Bowling Machine & Practice Nets", icon: "machine", image: null },
    { title: "Multisports Athletic Zone", icon: "athlete", image: null }
  ],

  ageGroups: {
    isPlaceholder: true,
    chips: ["U-12", "U-16", "U-19", "Adults"],
    note: "Exact age brackets and batch timings are pending final confirmation from the academy."
  },

  achievements: {
    isPlaceholder: true,
    note: "Placeholder for notable district/state player selections, academy awards, and tournament wins once provided."
  }
};
