/* ============================================================
   EDIT THIS FILE to update the website.
   - Text in [square brackets] is a placeholder and shows highlighted.
   - Photos: put them in "images" and write the path, for example
     image: "images/hero.jpg". Leave "" to show a drawing.
   - Copy a { ... }, block to add an item; delete it to remove one.
   - An empty list [] hides that section.
   ============================================================ */
const SITE = {
  name: "Adv. A. K. Sharma",
  // "Senior Advocate" is a title given by a court. Use it only if it has been conferred.
  designation: "Advocate · Constitutional & Civil Practice",
  headline: "Justice With Integrity, Counsel With Conviction",
  intro: "A legal practice built on research, ethics and constitutional values, guiding every client with clarity, discretion and dedication.",
  heroImage: "",

  phone: "[Phone number]",
  email: "[Email address]",
  whatsapp: "",      // digits with country code, e.g. "919800000000"
  address: "[Chamber number, court complex, city]",
  city: "Chandigarh",
  mapSearch: "",     // your address as typed into Google Maps
  formEndpoint: "",  // optional form service address, e.g. from Formspree
  hours: [
    { day: "Monday – Friday", time: "10:00 – 18:00" },
    { day: "Saturday", time: "10:00 – 14:00" },
    { day: "Sunday", time: "Closed" },
  ],
  subjects: ["Civil Matter", "Constitutional Matter", "Consultation", "Speaking Invitation", "Media / Press"],

  // icon: scales, scroll, people, columns, search, shield, mic, award, book
  practice: [
    { icon: "scales", title: "Civil Litigation", text: "Careful preparation and clear strategy for civil disputes." },
    { icon: "scroll", title: "Constitutional Matters", text: "Upholding constitutional values in complex legal questions." },
    { icon: "people", title: "Client Advisory", text: "Transparent, research-driven guidance before disputes arise." },
    { icon: "columns", title: "Legal Awareness", text: "Seminars and talks that make the law accessible to all." },
    { icon: "search", title: "Legal Research", text: "Detail-first preparation behind every argument and opinion." },
    { icon: "shield", title: "Ethical Practice", text: "Integrity, confidentiality and duty to the profession." },
  ],

  depth: [
    { image: "", icon: "scales", title: "Vision & Philosophy", text: "A commitment to justice, equality and ethical legal practice that shapes every brief, every hearing and every conversation.", points: ["Justice and equality", "Ethical practice", "Impact on society"] },
    { image: "", icon: "book", title: "Working Style", text: "Each case is understood in detail, researched thoroughly and planned strategically, with communication that stays clear and transparent.", points: ["Attention to detail", "Research-driven preparation", "Confidential by default"] },
    { image: "", icon: "mic", title: "Public Appearances", text: "[Name the events where you were Chief Guest or a speaker, with organiser, venue and date.]", points: ["Chief Guest occasions", "Legal seminars", "Community initiatives"] },
  ],

  // The first photo is shown large
  gallery: [
    { image: "", icon: "book", title: "Advocate in chambers" },
    { image: "", icon: "mic", title: "[Chief Guest address: event and date]" },
    { image: "", icon: "award", title: "[Award ceremony: award and date]" },
  ],

  journey: [
    { stage: "Early Years", title: "Inspiration to Study Law", text: "Drawn to justice and constitutional values, the path into law took shape early." },
    { stage: "Law Degree", title: "Formal Legal Education", text: "[Degree, university and year.]" },
    { stage: "Early Practice", title: "Beginning of Legal Practice", text: "[Year of enrolment, State Bar Council and first chamber.]" },
    { stage: "Mid Career", title: "Milestones and Recognition", text: "[Important roles, milestones or recognitions, with years.]" },
    { stage: "Public Life", title: "Chief Guest & Speaker", text: "[Legal forums and community events you have addressed.]" },
    { stage: "Today", title: "Present Practice, Future Vision", text: "Serving clients with integrity, discretion and a commitment to the legal community." },
  ],

  aboutImage: "",
  about: [
    "Adv. A. K. Sharma's practice rests on a simple conviction: the law exists to protect dignity, and every client deserves counsel that is rigorous, honest and unwavering.",
    "The work spans civil, constitutional and advisory matters, and joins legal scholarship with a practical, client-focused approach. Justice is served when ethics, transparency and strategy stand together.",
    "[Add enrolment number, Bar Association membership and qualifications.]",
  ],

  faq: [
    { q: "How do I schedule a consultation?", a: "Use the contact form or call the office directly to request an appointment." },
    { q: "What areas of law does the practice cover?", a: "Civil, constitutional and advisory matters, along with legal opinions." },
    { q: "Are consultations confidential?", a: "Yes. Discussions are held in strict confidence, and professional ethics govern every engagement." },
    { q: "Do you accept briefs from other advocates?", a: "Yes. Briefs and references from fellow members of the bar are welcome." },
    { q: "Can you appear as Chief Guest or speaker at events?", a: "Yes. Institutions, law schools and professional bodies can send invitations through the contact form." },
  ],

  social: [ { label: "LinkedIn", url: "" }, { label: "X", url: "" }, { label: "Facebook", url: "" } ],
  footerIntro: "Justice, ethics and constitutional values in every brief.",
  disclaimer: "This website is for general information only. It is not an advertisement or solicitation, and nothing on it is legal advice. Contacting the office through this website does not create an advocate-client relationship.",
};
