/* ==========================================================================
   CRIC-O-BEAT CRICKET ACADEMY — Central Data Configuration
   Update pending fields (story, coaches, photos, hours, email) right here
   without modifying HTML layout files.
   ========================================================================== */

window.ACADEMY_DATA = {
  brand: {
    shortName: "Cric-O-Beat",
    fullName: "Cricobeat Cricket Academy",
    displayTitle: "CRIC-O-BEAT",
    // Optional venue subtitle — uncomment after client confirms whether to show both names:
    // venueSubtitle: "At Bhandari Cricket Arena",
    venueSubtitle: "",
    tagline: "Beat the old mindset, your new chapter starts here - Cric-O-Beat",
    foundedYear: 2022,
    cityLabel: "Yelahanka, Bengaluru"
  },

  contact: {
    phoneDisplay: "+91 86600 65429",
    phoneHref: "tel:+918660065429",
    whatsappNumber: "918660065429",
    whatsappMessage: "Hi Cric-O-Beat! I'd like to know more about turf booking and academy enrollment.",
    address: "Shiva Mandir Rd, Yelahanka 5th Phase, Attur Layout, Yelahanka New Town, Bengaluru, Karnataka 560064",
    mapEmbedUrl: "https://maps.google.com/maps?q=Shiva+Mandir+Rd,+Yelahanka+5th+Phase,+Attur+Layout,+Yelahanka+New+Town,+Bengaluru,+Karnataka+560064&output=embed",
    mapLinkUrl: "https://www.google.com/maps/search/?api=1&query=Shiva+Mandir+Rd,+Yelahanka+5th+Phase,+Attur+Layout,+Yelahanka+New+Town,+Bengaluru,+Karnataka+560064",
    instagramHandle: "@bhandaricricketarena",
    instagramUrl: "https://www.instagram.com/bhandaricricketarena",
    // Pending fields — replace null/empty values once client shares them:
    hoursDisplay: "Opening & closing hours to be confirmed",
    hoursConfirmed: false,
    emailDisplay: "Official email to be updated",
    emailConfirmed: false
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
      "This block will update automatically once you replace story.paragraphs in js/data.js and set isPlaceholder to false."
    ]
  },

  facilities: [
    {
      icon: "wicket",
      title: "Natural Turf Wicket",
      note: "Match-grade natural grass pitches built for authentic bounce and pace."
    },
    {
      icon: "floodlight",
      title: "Flood Light Facilities",
      note: "Bright evening and night lighting for extended matches and turf slots."
    },
    {
      icon: "athlete",
      title: "Multisports Athletic Training",
      note: "Agility, stamina, and conditioning drills supporting all-round fitness."
    },
    {
      icon: "machine",
      title: "Bowling Machine Available",
      note: "High-repetition batting practice with adjustable line and speed."
    },
    {
      icon: "gear",
      title: "Sports Equipments / Gears",
      note: "Essential training equipment and practice gear ready on site."
    },
    {
      icon: "speedgun",
      title: "Bowling Speed Gun",
      note: "Track bowling pace quantitatively across practice sessions."
    },
    {
      icon: "coach",
      title: "State Level Coaches",
      note: "Guided training under experienced coaches with competitive backgrounds."
    },
    {
      icon: "nutrition",
      title: "Nutritionists",
      note: "Diet and hydration guidance tailored for growing athletes."
    },
    {
      icon: "physio",
      title: "Physiotherapist",
      note: "Injury prevention, mobility support, and recovery care on campus."
    },
    {
      icon: "trophy",
      title: "Regular Matches",
      note: "Consistent practice fixtures for real match temperament."
    }
  ],

  // Coach profiles placeholder — add real names, bios & image filenames in assets/images/
  coaches: [
    {
      name: "Head Coach",
      role: "Details Coming Soon",
      bio: "Certifications, playing background, and specialization will appear here once shared.",
      image: null
    },
    {
      name: "Batting Coach",
      role: "Details Coming Soon",
      bio: "State-level experience and batting coaching highlights — pending client input.",
      image: null
    },
    {
      name: "Bowling Coach",
      role: "Details Coming Soon",
      bio: "Pace/spin specialist profile and speed-gun session focus — pending client input.",
      image: null
    },
    {
      name: "Athletic Trainer",
      role: "Details Coming Soon",
      bio: "Multisports agility and strength conditioning lead — pending client input.",
      image: null
    },
    {
      name: "Physiotherapist",
      role: "Details Coming Soon",
      bio: "Recovery and injury-prevention specialist profile — pending client input.",
      image: null
    },
    {
      name: "Sports Nutritionist",
      role: "Details Coming Soon",
      bio: "Athlete fueling and hydration consultant profile — pending client input.",
      image: null
    }
  ],

  // Gallery photo slots — replace image: null with e.g. "assets/images/turf-day.webp"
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
