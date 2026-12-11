/* ============================================================
   WEDDING CONFIGURATION FILE — the ONLY file you need to edit.
   Change the plain text values below and reload the website.
   No HTML/CSS/JS knowledge required.
   ============================================================ */

const WEDDING_CONFIG = {

  /* ---------- The Couple ---------- */
  couple: {
    brideFirstName: "Rimjhim",
    brideFullName: "Rimjhim Singh",
    groomFirstName: "Yesh Vardhan",
    groomFullName: "Yesh Vardhan Singh",
    tagline: "Two Souls, One Beautiful Journey",
  },

  /* ---------- Traditional invocation (set to "" to hide) ---------- */
  blessing: {
    invocation: "॥ श्री गणेशाय नमः ॥",
  },

  /* ---------- Wedding date (countdown target) ----------
     Keep the +05:30 offset — it anchors the countdown to
     Asia/Kolkata regardless of the visitor's timezone.      */
  wedding: {
    weddingDateISO: "2027-04-27T00:00:00+05:30",
    weddingDateDisplay: "27 · 04 · 2027",
    weddingDateLong: "Tuesday, the Twenty-Seventh of April, Two Thousand Twenty-Seven",
    timezone: "Asia/Kolkata",
  },

  /* ---------- The Four Celebrations ----------
     "time" is intentionally blank — fill it in when confirmed,
     e.g. time: "10:00 AM onwards".                            */
  events: [
    {
      title: "Tilak Ceremony",
      date: "23 April 2027",
      time: "",
      icon: "tilak",
      theme: "gold",
      description: "A sacred ceremony marking the formal acceptance of the alliance.",
    },
    {
      title: "Haldi Ceremony",
      date: "26 April 2027",
      time: "",
      icon: "haldi",
      theme: "haldi",
      description: "A joyous turmeric ritual blessing the couple with radiance.",
    },
    {
      title: "Wedding Ceremony",
      date: "27 April 2027",
      time: "",
      icon: "mandap",
      theme: "royal",
      description: "The sacred union of Rimjhim and Yesh Vardhan, blessed amidst the mandap.",
    },
    {
      title: "Bidai Ceremony",
      date: "29 April 2027",
      time: "",
      icon: "doli",
      theme: "ivory",
      description: "A heartfelt farewell as the bride departs for her new home.",
    },
  ],

  /* ---------- Venue ----------
     googleMapsDirectionsUrl uses the exact link that was supplied.
     The embed simply searches for the venue name — no invented
     coordinates. Replace googleMapsEmbedUrl with the exact embed
     code if one is provided later.                              */
  venue: {
    name: "Mahuadhi (Rampur Banahar)",
    addressLine1: "Karjahan, Deoria",
    addressLine2: "Uttar Pradesh, India",
    fullAddress: "Mahuadhi (Rampur Banahar), Karjahan, Deoria, Uttar Pradesh, India",
    googleMapsDirectionsUrl: "https://maps.app.goo.gl/fYL8BtCRDQWCmjmZ6",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=26.620338,83.752314&hl=hi&z=15&output=embed",
  },

  /* ---------- Families ----------
     Bride's family: grandfather and brother have separate portraits;
     parents appear TOGETHER in ONE photograph.
     Groom's family: two group photographs; captions stay blank
     until names are provided. All photos load only from assets/images/. */
  families: {
    bride: {
      heading: "The Bride's Family",
      memberName: "Rimjhim Singh",
      details: [
        { relation: "Grandfather", name: "Mukhlal Singh" },
        { relation: "Father", name: "Ramhoshil Singh" },
        { relation: "Mother", name: "Maya Devi" },
        { relation: "Brother", name: "Hariom Singh" },
      ],
      grandfatherPhoto: "assets/images/bride-Grandfather.jpg",
      grandfatherCaption: "Mukhlal Singh",
      grandfatherRole: "Grandfather of the Bride",
      parentsPhoto: "assets/images/bride-parents-together.jpg",
      parentsCaption: "Ramhoshil Singh & Maya Devi",
      parentsRole: "Father & Mother of the Bride",
      brotherPhoto: "assets/images/brother-hariom-singh.jpg",
      brotherCaption: "Hariom Singh",
      brotherRole: "Brother of the Bride",
    },
    groom: {
      heading: "The Groom's Family",
      memberName: "Yesh Vardhan Singh",
      groupPhotos: [
        { src: "assets/images/groom-family-group-01.jpg", caption: "" },
        { src: "assets/images/groom-family-group-02.jpg", caption: "" },
      ],
      photoRole: "The Groom's Family",
      namesNote: "[ Family members' names to be added ]",
    },
  },

  /* ---------- Invitation words ---------- */
  invitationMessage: {
    line1: "With immense joy and the blessings of our families, we invite you to celebrate the beautiful union of Rimjhim and Yesh Vardhan.",
    line2: "Your gracious presence and blessings will make this occasion truly unforgettable.",
  },

  finalBlessing: {
    line1: "Your presence will make our celebration more special.",
    line2: "We look forward to welcoming you.",
  },

  /* ---------- Countdown celebration message (after 27 Apr 2027) ---------- */
  celebration: {
    title: "The Celebration Has Begun",
    message: "Rimjhim and Yesh Vardhan have begun their forever. Thank you for your love and blessings.",
  },

  /* ---------- Site + sharing ----------
     After deploying, replace site.url with your live address so
     the WhatsApp share and copy-link buttons send the real URL. */
  site: {
    url: "https://weddinginvitation-8sbq.vercel.app/",
    shareText: "✨ Mr. Ramhosil Singh की ओर से आपको 27 अप्रैल 2027 को अपनी पुत्री के मंगल विवाह का सादर आमंत्रण है—आपकी गरिमामयी उपस्थिति एवं शुभाशीष हमारे लिए हर्ष और सौभाग्य का विषय होगा। 🙏💐 You are cordially invited to the wedding of Rimjhim & Yesh Vardhan — 27 April 2027, Deoria, Uttar Pradesh",
  },

  /* ---------- Media paths ----------
     Portrait photos (faces are never altered — only natural
     colour correction and cropping of the original uploads):

       bride-rimjhim-portrait.jpg / groom-yesh-vardhan-portrait.jpg
         → framed 3:4 crops used in the hero + portrait section
       bride-rimjhim.jpg / groom-yesh-vardhan.jpg
         → full originals (optimized), used in the Wedding Gallery

     The Wedding Gallery holds EXACTLY two photographs — one of the
     bride and one of the groom. Do not add group/family photos here. */
  media: {
    backgroundMusic: "assets/audio/wedding-music.mp3",

    bridePortrait: "assets/images/bride-rimjhim-portrait.jpg",
    groomPortrait: "assets/images/groom-yesh-vardhan-portrait.jpg",

    gallery: [
      { src: "assets/images/bride-rimjhim.jpg", full: "assets/images/bride-rimjhim.jpg", label: "The Bride — Rimjhim Singh" },
      { src: "assets/images/groom-yesh-vardhan.jpg", full: "assets/images/groom-yesh-vardhan.jpg", label: "The Groom — Yesh Vardhan Singh" },
    ],
  },
};

/* Make the config available everywhere */
window.WEDDING_CONFIG = WEDDING_CONFIG;
