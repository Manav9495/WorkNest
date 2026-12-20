/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* WorkNest space detail page.
   Reads ?id=&category=&space=&city=&pass= (set by the home search flow), resolves the
   property, then renders gallery, team-size plans, pass pricing, amenities, property
   details, a live map, and recommended spaces from the same category first. */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const imgUrl = (id, w) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  const P_LOUNGE = "photo-1497366216548-37526070297c";
  const P_GLASS = "photo-1497366811353-6870744d04b2";
  const P_DESKS = "photo-1524758631624-e2822e304c36";
  const P_BOARD = "photo-1568992687947-868a62a9f521";
  const P_CAFE = "photo-1521017432531-fbd92d768814";
  const P_WINDOWS = "photo-1497366754035-f200968a6e72";
  const P_TEAM = "photo-1522071820081-009f0129c71c";
  const P_CLINIC = "photo-1629909615184-74f495363b67";
  const P_STUDIO = "photo-1598488035139-bdbb2231ce04";

  const SPACES = [
    {
      id: "sohna-road", name: "Sohna Road, Gurugram", area: "Near Cyber Hub, Gurugram",
      price: 8500, rating: 4.8, reviews: 127, lat: 28.45, lng: 77.028,
      gallery: [P_LOUNGE, P_DESKS, P_GLASS, P_BOARD, P_CAFE, P_WINDOWS], categories: ["coworking"],
      tags: ["Near Cyber Hub", "Premium amenities", "24x7 access"],
      desc1: "A premium WorkNest two minutes from Cyber Hub, spread across three furnished floors with private cabins, dedicated desks and a sound-treated meeting suite.",
      desc2: "The lounge keeps coffee, printing and phone booths on every floor, and the front desk team handles guests, parcels and mail for members.",
      amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Glass meeting rooms for 4 to 14 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "3rd to 5th"], ["Furnishing", "Fully furnished, plug and play"], ["Available from", "Immediate"], ["Lease terms", "Rolling monthly, no lock-in"], ["Working hours", "24x7 for members"], ["Parking", "Two-wheeler included, four-wheeler on request"]],
    },
    {
      id: "connaught-place", name: "Connaught Place, Delhi", area: "Inner Circle, Connaught Place",
      price: 12000, rating: 4.9, reviews: 203, lat: 28.6315, lng: 77.2167,
      gallery: [P_GLASS, P_LOUNGE, P_TEAM, P_CAFE, P_DESKS, P_BOARD], categories: ["coworking", "virtual"],
      tags: ["Central Delhi", "24x7 access", "Metro at the door"],
      desc1: "A landmark WorkNest in the middle of Connaught Place, built for firms that want a prestigious central Delhi address with round the clock access.",
      desc2: "Boardrooms, funded startups and virtual office clients share the floor, with the metro interchange a two minute walk from the lobby.",
      amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Boardrooms for 6 to 18 people", "Virtual office address and mail handling", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and interview rooms", "Metro interchange, 2 minutes away", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "2nd to 6th"], ["Furnishing", "Fully furnished, plug and play"], ["Available from", "Within 7 days"], ["Lease terms", "Monthly, quarterly or annual"], ["Working hours", "24x7 for members"], ["Parking", "Paid parking in the same complex"]],
    },
    {
      id: "hitec-city", name: "HITEC City, Hyderabad", area: "Cybertowers, HITEC City",
      price: 6500, rating: 4.7, reviews: 98, lat: 17.445, lng: 78.391,
      gallery: [P_CAFE, P_TEAM, P_WINDOWS, P_DESKS, P_LOUNGE, P_GLASS], categories: ["coworking", "studio"],
      tags: ["Tech hub", "Flexible plans", "Cafe workspace"],
      desc1: "A bright cafe style WorkNest inside HITEC City, made for product teams who want flexible desks near the tech park without a long lease.",
      desc2: "Open rows, team tables and a large cafe floor keep the energy up, while phone booths and meeting rooms handle calls and reviews.",
      amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Team tables for 4 to 12 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "1st to 3rd"], ["Furnishing", "Fully furnished, plug and play"], ["Available from", "Immediate"], ["Lease terms", "Rolling monthly, no lock-in"], ["Working hours", "24x7 for members"], ["Parking", "Two-wheeler included, four-wheeler on request"]],
    },
    {
      id: "golf-course-road", name: "Golf Course Road, Gurugram", area: "Golf Course Road, Gurugram",
      price: 19000, rating: 4.9, reviews: 176, lat: 28.449, lng: 77.086,
      gallery: [P_BOARD, P_GLASS, P_CLINIC, P_LOUNGE, P_TEAM, P_CAFE], categories: ["coworking", "clinic"],
      tags: ["Premium location", "Luxury amenities", "Rooftop terrace"],
      desc1: "Our flagship on Golf Course Road, with large private suites, a rooftop terrace and clinic-ready rooms on the quiet third floor.",
      desc2: "Suite members get a dedicated account manager, guest passes for clients, and meeting rooms with video conferencing as standard.",
      amenities: ["Gigabit Wi-Fi, up to 1 Gbps at desk level", "Private suites and boardrooms for 18", "Rooftop terrace and event space", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Clinic suites with patient lounge", "Valet and four-wheeler parking", "Staffed reception, 7 AM to 11 PM"],
      property: [["Floors", "3rd to 8th"], ["Furnishing", "Fully furnished, premium finish"], ["Available from", "Within 14 days"], ["Lease terms", "3, 6 or 12 month terms"], ["Working hours", "24x7 for members"], ["Parking", "Valet parking included for suites"]],
    },
    {
      id: "koramangala-bengaluru", name: "Koramangala, Bengaluru", area: "80 Feet Road, Koramangala",
      price: 9800, rating: 4.8, reviews: 154, lat: 12.9358, lng: 77.6245,
      gallery: [P_TEAM, P_CAFE, P_DESKS, P_STUDIO, P_WINDOWS, P_BOARD], categories: ["coworking", "studio"],
      tags: ["Startup hub", "Rooftop cafe", "Creator studios"],
      desc1: "A lively WorkNest on 80 Feet Road surrounded by startups, with hot desks, team suites and small creator studios on the top floor.",
      desc2: "Members get community demos every Friday, a rooftop cafe for calls, and recording booths by the hour for podcast teams.",
      amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Recording booths and creator studios", "Rooftop cafe and event deck", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "2nd to 5th"], ["Furnishing", "Fully furnished, plug and play"], ["Available from", "Immediate"], ["Lease terms", "Rolling monthly, no lock-in"], ["Working hours", "24x7 for members"], ["Parking", "Two-wheeler parking at the door"]],
    },
    {
      id: "bkc-mumbai", name: "Bandra Kurla Complex, Mumbai", area: "Near Metro Station, BKC",
      price: 17500, rating: 4.8, reviews: 167, lat: 19.0596, lng: 72.8656,
      gallery: [P_WINDOWS, P_BOARD, P_GLASS, P_LOUNGE, P_CLINIC, P_TEAM], categories: ["virtual", "coworking"],
      tags: ["Business district", "Virtual office ready", "Metro nearby"],
      desc1: "A polished WorkNest in BKC for finance and consulting teams, with virtual office addresses, meeting suites and quiet cabin floors.",
      desc2: "The virtual office desk handles registered address, mail scanning and call answering, while members book boardrooms by the hour.",
      amenities: ["Gigabit Wi-Fi, up to 1 Gbps at desk level", "Virtual office address with mail scanning", "Boardrooms for 6 to 16 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone answering service", "Paid parking in the same complex", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "4th to 7th"], ["Furnishing", "Fully furnished, premium finish"], ["Available from", "Within 7 days"], ["Lease terms", "Monthly, quarterly or annual"], ["Working hours", "8 AM to 10 PM, cabins 24x7"], ["Parking", "Paid parking in the same complex"]],
    },
    {
      id: "hinjewadi-pune", name: "Hinjewadi Phase 2, Pune", area: "Near Infosys Circle, Hinjewadi",
      price: 7200, rating: 4.7, reviews: 112, lat: 18.5913, lng: 73.7389,
      gallery: [P_DESKS, P_WINDOWS, P_TEAM, P_CAFE, P_GLASS, P_STUDIO], categories: ["coworking", "studio"],
      tags: ["IT park", "Team suites", "Flexible plans"],
      desc1: "A practical WorkNest in Hinjewadi Phase 2 for product and support teams, minutes from the IT park gates and company buses.",
      desc2: "Team suites come with lockers and whiteboards, and the shared studio corner covers webinars, demos and small shoot days.",
      amenities: ["Gigabit Wi-Fi, up to 900 Mbps at desk level", "Team suites for 4 to 25 people", "Coffee, tea and pantry on every floor", "Printing and scanning included", "Phone booths and focus pods", "Mail handling and parcel desk", "Two-wheeler parking included", "Staffed reception, 8 AM to 10 PM"],
      property: [["Floors", "1st to 4th"], ["Furnishing", "Fully furnished, plug and play"], ["Available from", "Immediate"], ["Lease terms", "Rolling monthly, no lock-in"], ["Working hours", "24x7 for members"], ["Parking", "Two-wheeler included, four-wheeler on request"]],
    },
  ];

  const CATEGORY_LABELS = {
    coworking: "Coworking", clinic: "Clinic Spaces", studio: "Studio Spaces",
    virtual: "Virtual Office", warehouse: "Warehouse",
  };
  const WORKSPACES = {
    coworking: [
      { name: "Open Desk", tag: "Best for freelancers", variants: [
        { cap: "1 person", sqft: "Desk with locker", f: 0.45 },
        { cap: "2 people", sqft: "Desk pair with lockers", f: 0.6 },
        { cap: "4 people", sqft: "Desk cluster of 4", f: 0.85 } ] },
      { name: "Private Cabin", tag: "Best for focused teams", variants: [
        { cap: "2 people", sqft: "180 sq.ft. cabin", f: 0.9 },
        { cap: "4 people", sqft: "320 sq.ft. cabin", f: 1.3 },
        { cap: "6 people", sqft: "450 sq.ft. cabin", f: 1.8 } ] },
      { name: "Meeting Room", tag: "Best for reviews and interviews", variants: [
        { cap: "4 people", sqft: "220 sq.ft. room", f: 0.5 },
        { cap: "8 people", sqft: "380 sq.ft. room", f: 0.8 },
        { cap: "14 people", sqft: "600 sq.ft. room", f: 1.2 } ] },
      { name: "Team Suite", tag: "Best for growing teams", variants: [
        { cap: "4 to 10 people", sqft: "450 to 900 sq.ft.", f: 1 },
        { cap: "11 to 25 people", sqft: "950 to 2,200 sq.ft.", f: 1.9 },
        { cap: "25 or more people", sqft: "2,300+ sq.ft.", f: 3.4 } ] },
    ],
    clinic: [
      { name: "Consultation Room", tag: "Best for solo practitioners", variants: [
        { cap: "1 practitioner", sqft: "180 sq.ft. room", f: 0.55 },
        { cap: "1 to 2 practitioners", sqft: "250 to 450 sq.ft.", f: 1 },
        { cap: "2 to 3 practitioners", sqft: "500 sq.ft. rooms", f: 1.5 } ] },
      { name: "Dental Suite", tag: "Best for dental practices", variants: [
        { cap: "1 chair", sqft: "300 sq.ft. suite", f: 1 },
        { cap: "2 chairs", sqft: "550 sq.ft. suite", f: 1.7 },
        { cap: "3 or more chairs", sqft: "800+ sq.ft. suite", f: 2.6 } ] },
      { name: "Physio Studio", tag: "Best for physio teams", variants: [
        { cap: "2 therapists", sqft: "400 sq.ft. studio", f: 0.9 },
        { cap: "3 to 6 therapists", sqft: "500 to 900 sq.ft.", f: 1.6 },
        { cap: "6 or more therapists", sqft: "950+ sq.ft.", f: 2.8 } ] },
      { name: "Diagnostic Lab", tag: "Best for labs and imaging", variants: [
        { cap: "Collection point", sqft: "350 sq.ft. lab", f: 1 },
        { cap: "Full lab", sqft: "700 sq.ft. lab", f: 1.9 },
        { cap: "Lab plus imaging", sqft: "1,100+ sq.ft.", f: 3 } ] },
    ],
    studio: [
      { name: "Recording Studio", tag: "Best for podcasters", variants: [
        { cap: "1 to 3 creators", sqft: "300 to 600 sq.ft.", f: 1 },
        { cap: "4 to 10 creators", sqft: "650 to 1,200 sq.ft.", f: 1.7 },
        { cap: "10 or more creators", sqft: "1,250+ sq.ft.", f: 2.8 } ] },
      { name: "Photo Studio", tag: "Best for product shoots", variants: [
        { cap: "2 to 4 people", sqft: "450 sq.ft. floor", f: 0.9 },
        { cap: "5 to 10 people", sqft: "900 sq.ft. floor", f: 1.6 },
        { cap: "Full floor shoot", sqft: "1,600+ sq.ft.", f: 2.7 } ] },
      { name: "Video Shoot Floor", tag: "Best for video teams", variants: [
        { cap: "4 to 8 people", sqft: "800 sq.ft. floor", f: 1.2 },
        { cap: "9 to 16 people", sqft: "1,400 sq.ft. floor", f: 2 },
        { cap: "Full floor production", sqft: "2,200+ sq.ft.", f: 3.2 } ] },
      { name: "Creator Pod", tag: "Best for solo creators", variants: [
        { cap: "1 creator", sqft: "120 sq.ft. pod", f: 0.45 },
        { cap: "1 to 2 creators", sqft: "200 sq.ft. pod", f: 0.7 },
        { cap: "Creator room", sqft: "320 sq.ft. room", f: 1 } ] },
    ],
    virtual: [
      { name: "Virtual Office", tag: "Best for remote-first firms", variants: [
        { cap: "1 registered address", sqft: "Mail and call handling", f: 1 },
        { cap: "Address plus credits", sqft: "4 meeting rooms every month", f: 1.6 },
        { cap: "Multi-city addresses", sqft: "3 city addresses", f: 2.6 } ] },
      { name: "Meeting Credits", tag: "Best for client meetings", variants: [
        { cap: "4 hours a month", sqft: "Small meeting rooms", f: 0.5 },
        { cap: "12 hours a month", sqft: "All meeting rooms", f: 1 },
        { cap: "25 hours a month", sqft: "Boardrooms included", f: 1.8 } ] },
      { name: "GST Address", tag: "Best for new companies", variants: [
        { cap: "1 state address", sqft: "Registration support", f: 1 },
        { cap: "Address plus desk days", sqft: "4 desk days a month", f: 1.5 },
        { cap: "Multi-state addresses", sqft: "3 state addresses", f: 2.4 } ] },
    ],
    warehouse: [
      { name: "Storage Bay", tag: "Best for stock storage", variants: [
        { cap: "1 storage bay", sqft: "500 to 1,000 sq.ft.", f: 1 },
        { cap: "2 to 5 storage bays", sqft: "1,100 to 3,000 sq.ft.", f: 2.2 },
        { cap: "5 or more bays", sqft: "3,100+ sq.ft.", f: 4 } ] },
      { name: "Packing and Dispatch", tag: "Best for commerce brands", variants: [
        { cap: "1 packing bench", sqft: "Bay plus bench", f: 1.2 },
        { cap: "2 to 4 benches", sqft: "Bays plus dispatch desk", f: 2.1 },
        { cap: "Fulfilment setup", sqft: "Dedicated zone", f: 3.4 } ] },
      { name: "Cold Storage", tag: "Best for food brands", variants: [
        { cap: "1 cold room slot", sqft: "Shared cold room", f: 1.3 },
        { cap: "Dedicated cold room", sqft: "800 sq.ft. cold room", f: 2.4 },
        { cap: "Cold zone", sqft: "1,500+ sq.ft.", f: 3.8 } ] },
    ],
  };
  const TRANSIT_BY_ID = {
    "sohna-road": "2 minutes walk to Cyber Hub Rapid Metro",
    "connaught-place": "2 minutes walk to Rajiv Chowk Metro",
    "hitec-city": "10 minutes walk to HITEC City IT park gates",
    "golf-course-road": "5 minutes walk to Golf Course Road offices",
    "koramangala-bengaluru": "5 minutes walk to Forum Mall bus stop",
    "bkc-mumbai": "3 minutes walk to BKC Metro station",
    "hinjewadi-pune": "5 minutes walk to Infosys Circle bus stop",
  };
  const ICONS = {
    wifi: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9.5a13 13 0 0 1 18 0M6.5 13a8.5 8.5 0 0 1 11 0M10 16.2a4.5 4.5 0 0 1 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M7 3.5c0 1-.8 1.2-.8 2M11 3.5c0 1-.8 1.2-.8 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 14.7c1.5.7 2.4 2 2.7 4.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 8V3h10v5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="4" y="8" width="16" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M7 13h10v8H7v-8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="m3 7 9 6 9-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    parking: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M10 17V7h3.2a3 3 0 0 1 0 6H10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h4a2 2 0 0 1 2 2v10M2 21h20" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 7h2M8 11h2M8 15h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    train: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 11h16M8 21l1.5-4M16 21l-1.5-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.5" cy="14.5" r="0.9" fill="currentColor"/><circle cx="15.5" cy="14.5" r="0.9" fill="currentColor"/></svg>',
  };
  function amenityIcon(text) {
    const t = text.toLowerCase();
    if (t.includes("wi-fi") || t.includes("wifi")) return ICONS.wifi;
    if (t.includes("coffee") || t.includes("tea") || t.includes("pantry") || t.includes("cafe")) return ICONS.coffee;
    if (t.includes("print") || t.includes("scan")) return ICONS.print;
    if (t.includes("mail") || t.includes("parcel")) return ICONS.mail;
    if (t.includes("parking") || t.includes("valet")) return ICONS.parking;
    if (t.includes("phone") || t.includes("booth") || t.includes("pod")) return ICONS.phone;
    if (t.includes("meeting") || t.includes("boardroom") || t.includes("interview") || t.includes("suite") || t.includes("desk") || t.includes("tables") || t.includes("studio") || t.includes("recording")) return ICONS.users;
    if (t.includes("reception") || t.includes("clinic") || t.includes("terrace") || t.includes("rooftop") || t.includes("metro")) return ICONS.building;
    return ICONS.shield;
  }
  const PASSES = [
    { name: "Hourly Pass", short: "Hourly", factor: 1 / 160, unit: "per hour", note: "Pay only for the hours you use." },
    { name: "Day Pass", short: "Day", factor: 1 / 22, unit: "per day", note: "Full day access, 8 AM to 8 PM." },
    { name: "Weekly Pass", short: "Week", factor: 1 / 4.4, unit: "per week", note: "Five working days included." },
    { name: "Monthly Pass", short: "Month", factor: 1, unit: "per month", note: "Rolling monthly, no lock-in." },
    { name: "Quarterly Pass", short: "Quarter", factor: 2.85, unit: "per quarter", note: "Three months billed together, 5 percent saved." },
  ];
  const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Resolve from the URL ---------- */
  const params = new URLSearchParams(location.search);
  const category = CATEGORY_LABELS[params.get("category")] ? params.get("category") : "coworking";
  const CITY_SPACE_IDS = {
    delhi: "connaught-place", hyderabad: "hitec-city", gurugram: "sohna-road",
    gurgaon: "sohna-road", bengaluru: "koramangala-bengaluru", mumbai: "bkc-mumbai", pune: "hinjewadi-pune",
  };
  const citySpaceId = CITY_SPACE_IDS[Object.keys(CITY_SPACE_IDS).find((k) => (params.get("city") || "").toLowerCase().includes(k))];
  const space = SPACES.find((s) => s.id === params.get("id")) || SPACES.find((s) => s.id === citySpaceId) || SPACES[0];
  const spaceType = params.get("space") || "";
  const displaySpaceType = spaceType.startsWith("Virtual Office,") ? "Virtual Office" : spaceType;
  const workspaceTypes = WORKSPACES[category] || WORKSPACES.coworking;
  const TYPE_ALIASES = {
    "Hot Desk": "Open Desk", "Dedicated Desk": "Private Cabin", "Team Room": "Team Suite",
    "Day-care Ward": "Consultation Room", "Edit Suite": "Creator Pod",
    "Packing & Dispatch": "Packing and Dispatch", "FulFilment Centre": "Storage Bay", "Fulfilment Centre": "Storage Bay",
  };
  const wantedType = TYPE_ALIASES[displaySpaceType] || displaySpaceType;
  let typeIndex = Math.max(0, workspaceTypes.findIndex((t) => t.name === wantedType));
  const selectedOnly = !!params.get("space");
  let variantIndex = 0;
  let passIndex = Math.max(0, PASSES.findIndex((p) => p.name === params.get("pass")));
  if (passIndex === 0 && params.get("pass") !== "Hourly Pass") passIndex = 3; // default Monthly Pass
  const transit = TRANSIT_BY_ID[space.id] || space.area;

  document.title = (displaySpaceType ? displaySpaceType + " at " : "") + space.name + " | WorkNest";
  $("#crumbCategory").textContent = CATEGORY_LABELS[category];
  $("#crumbName").textContent = space.name;
  $("#detailTitle").textContent = displaySpaceType ? `${displaySpaceType} at ${space.name}` : space.name;
  $("#detailRating").textContent = space.rating.toFixed(1);
  $("#detailReviews").textContent = space.reviews + " reviews";
  $("#detailLocation").textContent = space.area;
  $("#detailTags").innerHTML = [CATEGORY_LABELS[category], ...space.tags].map((t) => `<span class="tag-pill">${t}</span>`).join("");
  $("#detailDesc1").textContent = space.desc1;
  $("#whyPara").textContent = `Choose ${space.name} for its ${space.tags[0].toLowerCase()} location, thoughtfully designed interiors and flexible work options that suit freelancers, startups and growing teams alike, with high-speed internet, ergonomic furniture and professional meeting rooms. ${space.desc2}`;
  $$(".js-addr-title").forEach((el) => { el.textContent = space.name; });
  $$(".js-addr-note").forEach((el) => { el.textContent = transit; });
  $("#startPrice").textContent = fmt(Math.round(space.price / 22 / 10) * 10);
  /* Merged highlights marquee: why-choose stats + amenity cards in one infinite loop.
     The track is duplicated once (second set aria-hidden) and translated -50% for a
     seamless loop; hover/focus pauses it via CSS. */
  const WHY_STATS = [
    { icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M9 20h6M12 16v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>', value: "120+", label: "Workstations" },
    { icon: ICONS.wifi, value: "900 Mbps", label: "WiFi speed" },
    { icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', value: "24x7", label: "Member access" },
    { icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', value: "100%", label: "Power backup" },
    { icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5V8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.5 6v12" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2.5" stroke-linecap="round"/></svg>', value: "Day pass", label: "Available daily" },
  ];
  const mqSet = [
    ...WHY_STATS.map((st) => `<div class="mq-card mq-stat">${st.icon}<strong>${st.value}</strong><small>${st.label}</small></div>`),
    ...space.amenities.map((a) => {
      const parts = a.split(", ");
      return `<div class="mq-card">${amenityIcon(a)}<strong>${parts[0]}</strong>${parts.length > 1 ? `<small>${parts.slice(1).join(", ")}</small>` : ""}</div>`;
    }),
  ].join("");
  $("#marqueeTrack").innerHTML = mqSet + mqSet.replaceAll('class="mq-card', 'aria-hidden="true" class="mq-card');
  $("#propertyList").innerHTML = space.property.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  const quickFact = (label) => space.property.find(([k]) => k === label);
  $("#quickFacts").innerHTML = ["Floors", "Available from", "Lease terms"].map((label) => {
    const row = quickFact(label);
    return row ? `<li><span>${row[0]}</span><strong>${row[1]}</strong></li>` : "";
  }).join("");
  const captionEl = $("#collageCaption");
  if (captionEl) captionEl.textContent = space.name;
  $("#exploreImg").src = imgUrl(space.gallery[0], 1600);
  $("#exploreCaption").textContent = space.name;
  const parkingValue = (space.property.find(([k]) => k === "Parking") || ["Parking", "On site parking"])[1];
  $("#nearbyList").innerHTML = [
    [ICONS.train, "Metro and transit", transit],
    [ICONS.parking, "Parking", parkingValue],
    [ICONS.coffee, "Cafes and restaurants", "2 minutes walk"],
    [ICONS.building, "Business district", space.tags[0] + ". Surrounded by offices and startups"],
  ].map(([icon, t, sub]) => `<li>${icon}<div><strong>${t}</strong><small>${sub}</small></div></li>`).join("");


  /* ---------- Gallery collage and lightbox slider ----------
   Clicking any collage photo opens the lightbox slider at that photo, with arrows,
   thumbnails, keyboard and swipe navigation. */
  const galleryMain = $("#galleryMain"), galleryCollage = $("#galleryCollage"), featuredCell = $("#featuredCell");
  galleryMain.src = imgUrl(space.gallery[0], 1600);
  galleryMain.alt = "Main photo of " + space.name;

  const lightbox = $("#lightbox"), lbImg = $("#lbImg"), lbFigure = $("#lbFigure");
  const lbCaption = $("#lbCaption"), lbCounter = $("#lbCounter"), lbThumbs = $("#lbThumbs");
  const lbReduced = matchMedia("(prefers-reduced-motion: reduce)");
  let lbIndex = 0;

  space.gallery.forEach((g, i) => {
    const t = document.createElement("button");
    t.type = "button";
    t.className = "lb-thumb";
    t.setAttribute("aria-label", `Show photo ${i + 1}`);
    t.innerHTML = `<img src="${imgUrl(g, 300)}" alt="" />`;
    t.addEventListener("click", () => showLb(i));
    lbThumbs.appendChild(t);
  });

  function showLb(i, instant = false) {
    lbIndex = (i + space.gallery.length) % space.gallery.length;
    const apply = () => {
      lbImg.src = imgUrl(space.gallery[lbIndex], 1600);
      lbImg.alt = `Photo ${lbIndex + 1} of ${space.name}`;
      lbCaption.textContent = `${space.name}, photo ${lbIndex + 1} of ${space.gallery.length}`;
      lbCounter.textContent = `${lbIndex + 1} / ${space.gallery.length}`;
      $$(".lb-thumb", lbThumbs).forEach((t, idx) => t.classList.toggle("active", idx === lbIndex));
      lbFigure.classList.remove("switching");
    };
    if (instant || lbReduced.matches) { apply(); return; }
    lbFigure.classList.add("switching");
    setTimeout(apply, 180);
  }
  function openLightbox(i) {
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    showLb(i, true);
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  function lbNav(dir) {
    showLb(lbIndex + dir);
  }

  space.gallery.slice(1).forEach((g, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "collage-cell";
    b.setAttribute("aria-label", `Open photo ${i + 2} in gallery viewer`);
    b.innerHTML = `<img src="${imgUrl(g, 800)}" alt="" />` + (i === space.gallery.length - 2 ? '<span class="collage-more">+12 photos</span>' : "");
    b.addEventListener("click", () => openLightbox(i + 1));
    galleryCollage.appendChild(b);
  });
  featuredCell.addEventListener("click", () => openLightbox(0));
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => lbNav(-1));
  $("#lbNext").addEventListener("click", () => lbNav(1));
  $$("[data-lb-close]", lightbox).forEach((el) => el.addEventListener("click", closeLightbox));
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbNav(-1);
    if (e.key === "ArrowRight") lbNav(1);
  });
  let lbTouchX = null;
  lbFigure.addEventListener("touchstart", (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  lbFigure.addEventListener("touchend", (e) => {
    if (lbTouchX === null) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 45) lbNav(dx < 0 ? 1 : -1);
    lbTouchX = null;
  }, { passive: true });

/* ---------- Map ---------- */
  const dLat = 0.035, dLng = 0.055;
  $("#detailMap").src = `https://www.openstreetmap.org/export/embed.html?bbox=${space.lng - dLng}%2C${space.lat - dLat}%2C${space.lng + dLng}%2C${space.lat + dLat}&layer=mapnik&marker=${space.lat}%2C${space.lng}`;
  $("#mapBadge").textContent = space.name;
  $("#mapTitle").textContent = space.name;
  $("#directionsBtn").href = $("#mapLink").href = `https://www.google.com/maps/search/?api=1&query=${space.lat},${space.lng}`;

const EXTRA_ICONS = {
    camera: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="13.5" r="3.5" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 7 10 4h4l1.5 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m3 13 9 5 9-5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L15 12l-3-3 2.7-2.7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  };
  const PENCIL_SVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const ADDON_GROUPS_BY_CATEGORY = {
    coworking: [
      { id: "meeting", name: "Meeting & AV", icon: ICONS.users, options: [["Projector Kit", 1499], ["Video Conferencing Kit", 2499], ["Presentation Screen", 999]] },
      { id: "furniture", name: "Furniture & Setup", icon: ICONS.building, options: [["Standing Desk", 899], ["Dual Monitors", 1299], ["Ergonomic Chair", 699]] },
      { id: "coffee", name: "Food & Coffee", icon: ICONS.coffee, options: [["Premium Coffee Plan", 999], ["Snacks Pantry", 1199], ["Catering Credit", 1999]] },
      { id: "services", name: "Workspace Services", icon: ICONS.shield, options: [["Extra Meeting Hours", 1499], ["Guest Passes", 899], ["Mail Handling", 499]] },
      { id: "support", name: "Parking & Support", icon: ICONS.parking, options: [["Dedicated Parking", 2500], ["Printing Pack", 699], ["Phone Booth Priority", 799]] },
    ],
    clinic: [
      { id: "equipment", name: "Medical Equipment", icon: ICONS.shield, options: [["Examination Light", 899], ["Patient Monitor", 1299], ["Sterilizer Unit", 999]] },
      { id: "furniture", name: "Clinic Furniture", icon: ICONS.building, options: [["Waiting Lounge Set", 699], ["Consultation Desk", 599], ["Patient Couch", 799]] },
      { id: "consumables", name: "Consumables", icon: EXTRA_ICONS.layers, options: [["Sterile Supply Pack", 1499], ["PPE Restock Pack", 899], ["Waste Disposal", 499]] },
      { id: "support", name: "Clinic Support", icon: ICONS.users, options: [["Receptionist Hours", 2999], ["Daily Housekeeping", 1499], ["IT Support", 999]] },
    ],
    studio: [
      { id: "camera", name: "Camera", icon: EXTRA_ICONS.camera, options: [["DSLR Budget", 4999], ["DSLR Pro", 7499], ["Cinema Camera", 11999], ["Drone", 6499]] },
      { id: "support", name: "Camera Support", icon: EXTRA_ICONS.wrench, options: [["Tripod Pro", 1499], ["Gimbal Stabilizer", 3999], ["Camera Slider", 2999]] },
      { id: "lighting", name: "Lighting", icon: EXTRA_ICONS.bulb, options: [["LED Panel Set", 3499], ["Studio Light Kit", 5999], ["Ring Light", 1499]] },
      { id: "audio", name: "Audio", icon: EXTRA_ICONS.mic, options: [["Wireless Mic Kit", 2999], ["Field Recorder", 2499], ["Lavalier Set", 1999]] },
      { id: "backdrop", name: "Backdrop", icon: EXTRA_ICONS.layers, options: [["Paper Backdrop", 2499], ["Green Screen", 2999], ["Printed Backdrop", 3499]] },
      { id: "crew", name: "Crew Support", icon: ICONS.users, options: [["Camera Assistant", 5999], ["Sound Assistant", 5499], ["Production Helper", 4499]] },
    ],
    virtual: [
      { id: "address", name: "Address & Mail", icon: ICONS.mail, options: [["Premium Address", 1499], ["Mail Scanning", 699], ["Courier Handling", 899]] },
      { id: "meeting", name: "Meeting Support", icon: ICONS.users, options: [["Meeting Credits", 999], ["Call Answering", 1299], ["Boardroom Access", 1999]] },
      { id: "compliance", name: "Compliance", icon: ICONS.shield, options: [["GST Filing Help", 1999], ["Registered Office", 2499], ["ROC Support", 1799]] },
    ],
    warehouse: [
      { id: "storage", name: "Storage & Racking", icon: ICONS.building, options: [["Extra Racking", 1999], ["Cold Room Slot", 2999], ["Mezzanine Space", 3499]] },
      { id: "handling", name: "Handling & Crew", icon: ICONS.users, options: [["Forklift Access", 1499], ["Packing Crew", 2499], ["Loading Support", 1299]] },
      { id: "dispatch", name: "Dispatch & Courier", icon: ICONS.mail, options: [["Courier Desk", 899], ["Same Day Dispatch", 1599], ["Returns Handling", 1199]] },
    ],
  };
  const ADDON_GROUPS = (ADDON_GROUPS_BY_CATEGORY[category] || ADDON_GROUPS_BY_CATEGORY.coworking).map((g) => ({
    ...g,
    options: g.options.map((o, i) => ({ id: `${g.id}-${i}`, name: o[0], price: o[1] })),
  }));
  const ALL_OPTIONS = ADDON_GROUPS.flatMap((g) => g.options.map((o) => ({ ...o, group: g.name })));
  let expandedGroup = ADDON_GROUPS[0].id;
  const selectedAddons = new Set();
  const addonsSection = $("#addonsSection"), finalSection = $("#finalSection"), confirmSection = $("#confirmSection");
  const addonGrid = $("#addonGrid"), finalPayBtn = $("#finalPayBtn");
  const flowReduced = matchMedia("(prefers-reduced-motion: reduce)");
  const belowEls = [...$$(".why-section,.comfort-section,.explore-section,.location-section"), $("#recTitle")?.closest("section")].filter(Boolean);
  let finalTotalAmount = 0, bookingRef = "";

  function setBelowHidden(hide) { belowEls.forEach((el) => el.classList.toggle("flow-hidden", hide)); }
  function flowScroll(el) { el.scrollIntoView({ behavior: flowReduced.matches ? "auto" : "smooth", block: "start" }); }
  function addonMonthlyTotal() { return [...selectedAddons].reduce((sum, id) => sum + ALL_OPTIONS.find((a) => a.id === id).price, 0); }
  function flowTotals() {
    const factor = DURATION_FACTORS[durationMonths];
    const amount = Math.round(monthlyPrice(typeIndex, variantIndex) * factor);
    const addonsAmount = Math.round(addonMonthlyTotal() * factor);
    const fee = 500;
    const gst = Math.round((amount + addonsAmount + fee) * 0.18);
    return { amount, addonsAmount, fee, gst, total: amount + addonsAmount + fee + gst };
  }
  /* ---------- Available workspaces, pass pricing and billing summary ---------- */
  const wsTabsWrap = $("#workspaceTabs"), wsRowsWrap = $("#workspaceRows");
  let bkDateVal = new Date().toISOString().slice(0, 10);
  let bkTimeVal = "9:00 AM";
  let durationMonths = 1;
  const DURATION_FACTORS = { 1: 1, 3: 2.85, 6: 5.4, 12: 10.2 };

  function monthlyPrice(typeIdx, variantIdx) {
    return Math.round(space.price * workspaceTypes[typeIdx].variants[variantIdx].f / 10) * 10;
  }
  function renderTabs() {
    if (selectedOnly) {
      wsTabsWrap.innerHTML = `<span class="ws-tab active">${workspaceTypes[typeIndex].name}</span>`;
      return;
    }
    wsTabsWrap.innerHTML = workspaceTypes.map((t, i) =>
      `<button type="button" class="ws-tab${i === typeIndex ? " active" : ""}" data-type="${i}" aria-pressed="${i === typeIndex}">${t.name}</button>`).join("");
    $$(".ws-tab", wsTabsWrap).forEach((b) => b.addEventListener("click", () => {
      typeIndex = +b.dataset.type;
      variantIndex = 0;
      renderTabs(); renderRows(); updateBooking();
    }));
  }
  function renderRows() {
    const type = workspaceTypes[typeIndex];
    wsRowsWrap.innerHTML = type.variants.map((v, i) => {
      const monthly = monthlyPrice(typeIndex, i);
      const day = Math.round(monthly / 22 / 10) * 10;
      const sel = i === variantIndex;
      return `<article class="ws-row${sel ? " selected" : ""}" data-variant="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="${type.name}, ${v.cap}, ${fmt(day)} per day">
        <img src="${imgUrl(space.gallery[0], 600)}" alt="" />
        <div>
          <div class="ws-title-row"><h3>${type.name}</h3><span class="ws-cap">${v.cap}</span><span class="ws-pill ok">Available</span><span class="ws-pill tag">${type.tag}</span></div>
          <ul class="ws-feats"><li>${ICONS.wifi}High-speed WiFi</li><li>${ICONS.coffee}Coffee and tea</li><li>${ICONS.print}Printing</li></ul>
        </div>
        <div class="ws-price"><strong>${fmt(day)}<small>/day</small></strong><span class="per-month">${fmt(monthly)}/month</span><button type="button" class="btn btn-sm ${sel ? "btn-amber" : "btn-ghost ws-select"}" data-variant="${i}">${sel ? "Selected" : "Select"}</button></div>
      </article>`;
    }).join("");
    $$(".ws-row", wsRowsWrap).forEach((row) => {
      const pick = () => { variantIndex = +row.dataset.variant; renderRows(); updateBooking(); };
      row.addEventListener("click", pick);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  }
  function updateBooking() {
    const type = workspaceTypes[typeIndex];
    const variant = type.variants[variantIndex];
    const pass = PASSES[passIndex];
    const t = flowTotals();
    const amount = t.amount;
    const fee = t.fee;
    const gst = t.gst;
    const total = t.total;
    $("#bkSpaceLabel").textContent = type.name;
    $("#bkNote").textContent = pass.note;
    $("#billPlan").textContent = `${variant.cap}, ${variant.sqft}`;
    const dateText = bkDateVal ? new Date(bkDateVal + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not selected";
    const durationText = `${durationMonths} month${durationMonths > 1 ? "s" : ""}`;
    $("#billDate").textContent = dateText;
    $("#pickDateVal").textContent = dateText;
    $("#billTime").textContent = bkTimeVal;
    $("#pickTimeVal").textContent = bkTimeVal;
    $("#billDuration").textContent = durationText;
    $("#pickDurationVal").textContent = durationText;
    $("#billType").textContent = pass.name;
    $("#billAmount").textContent = fmt(amount);
    $("#billGst").textContent = fmt(gst);
    $("#billTotal").textContent = fmt(total);
    $("#billAddonsAmt").textContent = fmt(t.addonsAmount);
    const chosenNames = ALL_OPTIONS.filter((a) => selectedAddons.has(a.id));
    const billAddonsList = $("#billAddonsList");
    billAddonsList.hidden = !chosenNames.length;
    if (chosenNames.length) billAddonsList.textContent = "Addons: " + chosenNames.map((a) => `${a.group}: ${a.name}`).join(", ");
    $$(".bk-pass").forEach((el, i) => el.classList.toggle("active", i === passIndex));
  }
  PASSES.forEach((pass, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bk-pass";
    b.textContent = pass.short;
    b.setAttribute("aria-label", pass.name);
    b.addEventListener("click", () => { passIndex = i; updateBooking(); });
    $("#passTabs").appendChild(b);
  });
  $("#bkAgree").addEventListener("change", (e) => {
    $("#bkPay").disabled = !e.target.checked;
    $("#bkPay").classList.toggle("bk-pay-ready", e.target.checked);
  });
  $("#bkPay").addEventListener("click", () => {
    if (!$("#bkAgree").checked) return;
    bpFromPay = true;
    $("#bpConfirm").textContent = "Continue";
    openBookingPopup();
  });

  /* Booking popup: start date, time slots and duration, synced with the panel summary.
     Opened by clicking any date/time/duration field in the panel, or by Make Payment. */
  const bookingPopup = $("#bookingPopup");
  let bpFromPay = false;
  let bpSlot = bkTimeVal, bpMonths = durationMonths;
let bpDateISO = bkDateVal;
  let calYear = 2026, calMonth = 11, calMode = "days";
  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function isoFromDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function syncCalTo(iso) {
    if (!iso) return;
    const p = iso.split("-").map(Number);
    calYear = p[0];
    calMonth = p[1] - 1;
  }
  function selectCalDate(iso) {
    bpDateISO = iso;
    syncCalTo(iso);
    calMode = "days";
    renderCalendar();
    const btn = $(`.cal-day[data-iso="${iso}"]`);
    if (btn) btn.focus({ preventScroll: true });
  }
  function renderCalendar() {
    const todayISO = isoFromDate(new Date());
    $("#calTitle").textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;
    const daysEl = $("#calDays"), monthsEl = $("#calMonths"), weekEl = $("#calWeek");
    const monthsMode = calMode === "months";
    daysEl.hidden = monthsMode;
    weekEl.hidden = monthsMode;
    monthsEl.hidden = !monthsMode;
    if (monthsMode) {
      monthsEl.innerHTML = MONTH_SHORT.map((m, i) =>
        `<button type="button" class="cal-month${i === calMonth ? " active" : ""}" data-month="${i}" aria-pressed="${i === calMonth}">${m}</button>`).join("");
      $$(".cal-month", monthsEl).forEach((b) => b.addEventListener("click", () => {
        calMonth = +b.dataset.month;
        calMode = "days";
        renderCalendar();
      }));
      return;
    }
    const startOffset = new Date(calYear, calMonth, 1).getDay();
    const focusISO = (bpDateISO && bpDateISO.slice(0, 7) === isoFromDate(new Date(calYear, calMonth, 1)).slice(0, 7))
      ? bpDateISO
      : (todayISO.slice(0, 7) === isoFromDate(new Date(calYear, calMonth, 1)).slice(0, 7) ? todayISO : null);
    let firstTabDone = false;
    let html = "";
    for (let i = 0; i < 42; i++) {
      const d = new Date(calYear, calMonth, 1 - startOffset + i);
      const iso = isoFromDate(d);
      const outside = d.getMonth() !== calMonth;
      const disabled = iso < todayISO;
      const isToday = iso === todayISO;
      const isSelected = iso === bpDateISO;
      let tabbable = false;
      if (!disabled && !firstTabDone && (iso === focusISO || (focusISO === null && !outside))) {
        tabbable = true;
        firstTabDone = true;
      }
      const label = d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (isToday ? ", today" : "") + (isSelected ? ", selected" : "");
      html += `<button type="button" class="cal-day${outside ? " outside" : ""}${isToday ? " today" : ""}${isSelected ? " selected" : ""}" data-iso="${iso}" ${disabled ? "disabled" : ""} tabindex="${tabbable ? 0 : -1}" aria-label="${label}" aria-pressed="${isSelected}">${d.getDate()}</button>`;
    }
    daysEl.innerHTML = html;
    $$(".cal-day", daysEl).forEach((b) => b.addEventListener("click", () => selectCalDate(b.dataset.iso)));
  }
  $("#calPrev").addEventListener("click", () => {
    if (calMode === "months") calYear--;
    else { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } }
    renderCalendar();
  });
  $("#calNext").addEventListener("click", () => {
    if (calMode === "months") calYear++;
    else { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } }
    renderCalendar();
  });
  $("#calTitleBtn").addEventListener("click", () => {
    calMode = calMode === "days" ? "months" : "days";
    renderCalendar();
  });
  $("#calClear").addEventListener("click", () => { bpDateISO = ""; renderCalendar(); });
  $("#calToday").addEventListener("click", () => selectCalDate(isoFromDate(new Date())));
  $("#calDays").addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const curISO = (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.iso) || bpDateISO || isoFromDate(new Date());
    const d = new Date(curISO + "T00:00:00");
    d.setDate(d.getDate() + moves[e.key]);
    const target = isoFromDate(d);
    if (target < isoFromDate(new Date())) return;
    if (d.getMonth() !== calMonth || d.getFullYear() !== calYear) { syncCalTo(target); calMode = "days"; renderCalendar(); }
    const btn = $(`.cal-day[data-iso="${target}"]`);
    if (btn) btn.focus({ preventScroll: true });
  });
  const TIME_SLOTS = Array.from({ length: 12 }, (_, i) => {
    const h = 8 + i;
    return `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "PM" : "AM"}`;
  });
  const DURATION_OPTIONS = [
    { m: 1, label: "1 month", save: "Monthly rolling" },
    { m: 3, label: "3 months", save: "Save 5%" },
    { m: 6, label: "6 months", save: "Save 10%" },
    { m: 12, label: "12 months", save: "Save 15%" },
  ];
  $("#bpSlots").innerHTML = TIME_SLOTS.map((t) => `<button type="button" class="bp-slot" data-time="${t}" aria-pressed="false">${t}</button>`).join("");
  $$(".bp-slot").forEach((b) => b.addEventListener("click", () => { bpSlot = b.dataset.time; renderBpSlots(); }));
  function renderBpSlots() {
    $$(".bp-slot").forEach((b) => {
      const on = b.dataset.time === bpSlot;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  function renderBpDurs() {
    $("#bpDurs").innerHTML = DURATION_OPTIONS.map((o) => {
      const perMonth = Math.round(monthlyPrice(typeIndex, variantIndex) * DURATION_FACTORS[o.m] / o.m);
      return `<button type="button" class="bp-dur${o.m === bpMonths ? " active" : ""}" data-months="${o.m}" aria-pressed="${o.m === bpMonths}"><strong>${o.label}</strong><small>${o.save} · ${fmt(perMonth)}/month</small></button>`;
    }).join("");
    $$(".bp-dur").forEach((b) => b.addEventListener("click", () => { bpMonths = +b.dataset.months; renderBpDurs(); }));
  }
  function openBookingPopup() {
    bpDateISO = bkDateVal;
    syncCalTo(bpDateISO || isoFromDate(new Date()));
    calMode = "days";
    renderCalendar();
    bpSlot = bkTimeVal;
    bpMonths = durationMonths;
    renderBpSlots();
    renderBpDurs();
    $("#bpSpace").textContent = `${workspaceTypes[typeIndex].name} at ${space.name}`;
    bookingPopup.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeBookingPopup() {
    bookingPopup.hidden = true;
    document.body.style.overflow = "";
  }
  $$(".bk-pick").forEach((b) => b.addEventListener("click", () => {
    bpFromPay = false;
    $("#bpConfirm").textContent = "Confirm";
    openBookingPopup();
  }));
  $$("[data-bp-close]", bookingPopup).forEach((b) => b.addEventListener("click", closeBookingPopup));
  bookingPopup.addEventListener("click", (e) => { if (e.target === bookingPopup) closeBookingPopup(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !bookingPopup.hidden) closeBookingPopup(); });
  function isoPlus(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
  $$(".bp-chip").forEach((chip) => chip.addEventListener("click", () => {
    if (chip.dataset.nextMonday !== undefined) {
      const day = new Date().getDay();
      selectCalDate(isoPlus(((8 - day) % 7) || 7));
    } else {
      selectCalDate(isoPlus(+chip.dataset.offset));
    }
  }));
  $("#bpConfirm").addEventListener("click", () => {
    if (!bpDateISO || !bpSlot) { toast("Please choose a start date and time."); return; }
    bkDateVal = bpDateISO;
    bkTimeVal = bpSlot;
    durationMonths = bpMonths;
    updateBooking();
    closeBookingPopup();
    if (bpFromPay) {
      enterAddons();
    } else {
      toast(`Start date set to ${$("#billDate").textContent} at ${bkTimeVal}.`);
    }
    bpFromPay = false;
  });

  renderTabs();
  renderRows();
  updateBooking();

  if (params.get("space")) {
    const ctx = $("#searchContext");
    ctx.hidden = false;
    $("#scSpace").textContent = displaySpaceType;
    const scCity = $("#scCity");
    if (params.get("city")) scCity.textContent = params.get("city"); else scCity.hidden = true;
    const scPass = $("#scPass");
    if (params.get("pass")) scPass.textContent = params.get("pass"); else scPass.hidden = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      const target = $("#availableTitle");
      if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }, 450);
  }

/* ---------- Booking flow: addons -> final checking -> payment -> confirmation ----------
   After date/time/duration are confirmed from Make Payment, everything below the
   Available workspaces section is hidden and the Addons step appears in its place.
   Addons feed into a locked Final checking step (only date/time editable, via Edit
   buttons that return to the addons screen). Payment then succeeds with a details
   popup (or declines with a retry popup), ending in a booking confirmation card
   with an Edit option back to plan selection. */
  function renderAddons() {
    addonGrid.innerHTML = ADDON_GROUPS.map((g) => {
      const selCount = g.options.filter((o) => selectedAddons.has(o.id)).length;
      const open = expandedGroup === g.id;
      const optionsHtml = open
        ? `<div class="addon-options">${g.options.map((o) => {
            const on = selectedAddons.has(o.id);
            return `<button type="button" class="addon-option${on ? " active" : ""}" data-addon="${o.id}" aria-pressed="${on}"><span class="addon-option-main"><strong>${o.name}</strong><small>${fmt(o.price)} / month</small></span><span class="addon-box">${CHECK_SVG}</span></button>`;
          }).join("")}</div>`
        : "";
      return `<section class="addon-group" data-group="${g.id}">
        <div class="addon-group-head">${g.icon}<strong>${g.name}</strong><span class="addon-group-status">${selCount ? selCount + " selected" : "None selected"}</span><button type="button" class="change-btn" data-change="${g.id}" aria-expanded="${open}">${PENCIL_SVG}Change</button></div>
        ${optionsHtml}
      </section>`;
    }).join("");
    $$("[data-change]", addonGrid).forEach((b) => b.addEventListener("click", () => {
      expandedGroup = expandedGroup === b.dataset.change ? null : b.dataset.change;
      renderAddons();
    }));
    $$(".addon-option", addonGrid).forEach((card) => card.addEventListener("click", () => {
      const id = card.dataset.addon;
      if (selectedAddons.has(id)) selectedAddons.delete(id); else selectedAddons.add(id);
      renderAddons();
    }));
    const total = addonMonthlyTotal();
    $("#addonSummary").textContent = selectedAddons.size
      ? `${selectedAddons.size} addon${selectedAddons.size > 1 ? "s" : ""} selected · ${fmt(total)}/month`
      : "No addons selected. You can continue without addons.";
  }
  function enterAddons() {
    setBelowHidden(true);
    finalSection.hidden = true;
    confirmSection.hidden = true;
    addonsSection.hidden = false;
    $("#addonContext").textContent = `${workspaceTypes[typeIndex].name} at ${space.name}, ${$("#billDate").textContent} at ${bkTimeVal}, ${durationMonths} month${durationMonths > 1 ? "s" : ""}.`;
    renderAddons();
    flowScroll(addonsSection);
  }
  function backToAddons() {
    finalSection.hidden = true;
    addonsSection.hidden = false;
    renderAddons();
    flowScroll(addonsSection);
  }
  function backToAvailable() {
    updateBooking();
    setBelowHidden(false);
    addonsSection.hidden = true;
    finalSection.hidden = true;
    confirmSection.hidden = true;
    const bkPay = $("#bkPay");
    bkPay.textContent = "Make Payment";
    bkPay.disabled = !$("#bkAgree").checked;
    bkPay.classList.toggle("bk-pay-ready", $("#bkAgree").checked);
    finalPayBtn.textContent = "Make Payment";
    finalPayBtn.disabled = false;
    flowScroll($("#availableTitle"));
  }
  function renderFinal() {
    updateBooking();
    const t = flowTotals();
    finalTotalAmount = t.total;
    $("#finWorkspace").textContent = `${workspaceTypes[typeIndex].name}, ${workspaceTypes[typeIndex].variants[variantIndex].cap}`;
    $("#finProperty").textContent = space.name;
    $("#finPass").textContent = PASSES[passIndex].name;
    $("#finDate").textContent = $("#billDate").textContent;
    $("#finTime").textContent = bkTimeVal;
    $("#finDuration").textContent = $("#billDuration").textContent;
    const chosen = ALL_OPTIONS.filter((a) => selectedAddons.has(a.id));
    $("#finAddons").innerHTML = chosen.length
      ? chosen.map((a) => `<li><span>${a.name}</span><strong>${fmt(a.price)}/mo</strong></li>`).join("")
      : '<li><span>No addons selected</span><strong>₹0</strong></li>';
    $("#finAmount").textContent = fmt(t.amount);
    $("#finAddonsAmount").textContent = fmt(t.addonsAmount);
    $("#finGst").textContent = fmt(t.gst);
    $("#finTotal").textContent = fmt(t.total);
  }
  function enterFinal() {
    renderFinal();
    addonsSection.hidden = true;
    finalSection.hidden = false;
    flowScroll(finalSection);
  }
  function openPayPopup(el) { el.hidden = false; document.body.style.overflow = "hidden"; }
  function closePayPopup(el) { el.hidden = true; document.body.style.overflow = ""; }
  function mapsUrl() { return `https://www.google.com/maps/search/?api=1&query=${space.lat},${space.lng}`; }
  function saveBookingAndLogin() {
    const chosen = ALL_OPTIONS.filter((a) => selectedAddons.has(a.id));
    const booking = {
      ref: bookingRef,
      spaceId: space.id,
      category,
      spaceName: space.name,
      type: workspaceTypes[typeIndex].name,
      variant: workspaceTypes[typeIndex].variants[variantIndex].cap,
      pass: PASSES[passIndex].name,
      dateISO: bkDateVal,
      dateText: $("#billDate").textContent,
      time: bkTimeVal,
      duration: $("#billDuration").textContent,
      addons: chosen.map((a) => ({ name: a.name, price: a.price })),
      total: finalTotalAmount,
      breakdown: flowTotals(),
      lat: space.lat,
      lng: space.lng,
      bookedAt: new Date().toISOString(),
    };
    try {
      const all = JSON.parse(localStorage.getItem("worknest_bookings") || "[]");
      all.unshift(booking);
      localStorage.setItem("worknest_bookings", JSON.stringify(all));
      localStorage.setItem("worknest_user", JSON.stringify({
        name: "WorkNest Member",
        email: "",
        phone: "",
        since: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      }));
    } catch (e) { /* storage unavailable; booking still confirmed on screen */ }
    renderAuthState();

  /* Mega menu: hover intent on desktop, click/keyboard toggle, mobile accordion */
  function initMegaMenu() {
    const wrap = $("#megaWrap"), toggle = $("#megaToggle");
    const mBtn = $("#mobileMegaBtn"), mSub = $("#mobileMegaSub");
    if (wrap && toggle) {
      let closeTimer = null;
      const setOpen = (open) => {
        wrap.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
      };
      const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => setOpen(false), 180); };
      wrap.addEventListener("mouseenter", () => { clearTimeout(closeTimer); setOpen(true); });
      wrap.addEventListener("mouseleave", scheduleClose);
      wrap.addEventListener("focusin", () => { clearTimeout(closeTimer); setOpen(true); });
      wrap.addEventListener("focusout", (e) => { if (!wrap.contains(e.relatedTarget)) setOpen(false); });
      toggle.addEventListener("click", (e) => {
        if (!wrap.classList.contains("open")) { e.preventDefault(); setOpen(true); }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && wrap.classList.contains("open")) { setOpen(false); toggle.focus(); }
      });
      document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) setOpen(false); });
    }
    if (mBtn && mSub) {
      mBtn.addEventListener("click", () => {
        const open = mSub.hidden;
        mSub.hidden = !open;
        mBtn.setAttribute("aria-expanded", String(open));
        mBtn.classList.toggle("open", open);
      });
    }
  }
  initMegaMenu();
  }
  function fillPaySuccess() {
    $("#psRef").textContent = bookingRef;
    $("#psSpace").textContent = `${workspaceTypes[typeIndex].name} at ${space.name}`;
    $("#psSchedule").textContent = `${$("#billDate").textContent}, ${bkTimeVal}`;
    const chosen = ALL_OPTIONS.filter((a) => selectedAddons.has(a.id));
    $("#psAddons").textContent = chosen.length ? chosen.map((a) => a.name).join(", ") : "None";
    $("#psTotal").textContent = fmt(finalTotalAmount);
    $("#psLocation").href = mapsUrl();
  }
  function showConfirmation() {
    setBelowHidden(false);
    addonsSection.hidden = true;
    finalSection.hidden = true;
    confirmSection.hidden = false;
    const chosen = ALL_OPTIONS.filter((a) => selectedAddons.has(a.id));
    $("#cfRef").textContent = "Booking ref " + bookingRef;
    $("#cfSpace").textContent = `${workspaceTypes[typeIndex].name}, ${workspaceTypes[typeIndex].variants[variantIndex].cap}`;
    $("#cfProperty").textContent = space.name;
    $("#cfPass").textContent = PASSES[passIndex].name;
    $("#cfDate").textContent = $("#billDate").textContent;
    $("#cfTime").textContent = bkTimeVal;
    $("#cfDuration").textContent = $("#billDuration").textContent;
    $("#cfAddons").textContent = chosen.length ? chosen.map((a) => a.name).join(", ") : "None";
    $("#cfTotal").textContent = fmt(finalTotalAmount);
    $("#cfLocation").href = mapsUrl();
    $("#cfDetails").href = "booking-detail.html?ref=" + bookingRef;
    flowScroll(confirmSection);
  }
  function doneSuccess() {
    closePayPopup($("#paymentSuccess"));
    showConfirmation();
  }

  $("#addonBack").addEventListener("click", backToAvailable);
  $("#addonContinue").addEventListener("click", enterFinal);
  $("#finalBack").addEventListener("click", backToAddons);
  $$(".final-edit").forEach((b) => b.addEventListener("click", () => {
    bpFromPay = false;
    $("#bpConfirm").textContent = "Confirm";
    backToAddons();
    openBookingPopup();
  }));
  $("#cfEdit").addEventListener("click", backToAvailable);

  finalPayBtn.addEventListener("click", () => {
    finalPayBtn.disabled = true;
    finalPayBtn.textContent = "Processing payment";
    setTimeout(() => {
      finalPayBtn.textContent = "Make Payment";
      finalPayBtn.disabled = false;
      if (finalTotalAmount <= 50000) {
        bookingRef = "WN-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
        saveBookingAndLogin();
        fillPaySuccess();
        openPayPopup($("#paymentSuccess"));
      } else {
        $("#peAmount").textContent = fmt(finalTotalAmount);
        openPayPopup($("#paymentError"));
      }
    }, 1200);
  });
  $("#psDone").addEventListener("click", doneSuccess);
  $("#paymentSuccess").addEventListener("click", (e) => { if (e.target === $("#paymentSuccess")) doneSuccess(); });
  $("#peRetry").addEventListener("click", () => closePayPopup($("#paymentError")));
  $("#peChangePlan").addEventListener("click", () => { closePayPopup($("#paymentError")); backToAvailable(); });
  $("#paymentError").addEventListener("click", (e) => { if (e.target === $("#paymentError")) closePayPopup($("#paymentError")); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#paymentSuccess").hidden) doneSuccess();
    else if (!$("#paymentError").hidden) closePayPopup($("#paymentError"));
  });

/* ---------- Similar spaces nearby: same category first, distance from this space ---------- */
  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371, rad = (x) => x * Math.PI / 180;
    const h = Math.sin(rad(lat2 - lat1) / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const others = SPACES.filter((s) => s.id !== space.id);
  const recommended = [...others.filter((s) => s.categories.includes(category)), ...others.filter((s) => !s.categories.includes(category))].slice(0, 4);
  $("#recSub").textContent = `More ${CATEGORY_LABELS[category]} options first, then other popular WorkNest categories. Distances are from ${space.name}.`;
  $("#recGrid").innerHTML = recommended.map((sp) => {
    const km = haversineKm(space.lat, space.lng, sp.lat, sp.lng);
    const dist = km < 1 ? Math.round(km * 1000) + " m away" : km.toFixed(1) + " km away";
    const day = Math.round(sp.price / 22 / 10) * 10;
    return `<a class="space-card rec-card" href="space-detail.html?id=${sp.id}&category=${category}">
      <div class="space-img">
        <img src="${imgUrl(sp.gallery[0], 1000)}" alt="${sp.name}" />
        <span class="pill">★ ${sp.rating.toFixed(1)} (${sp.reviews} reviews)</span>
      </div>
      <div class="space-body">
        <h3>${sp.name}</h3>
        <p class="space-meta">${sp.area}. ${dist}.</p>
        <div class="space-foot"><p><strong>${fmt(day)}</strong><small>/day</small></p><span class="btn btn-amber btn-sm">View space</span></div>
      </div>
    </a>`;
  }).join("");

  /* ---------- Share link and explore-photo zoom ---------- */
  $("#shareBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); toast("Link copied to clipboard."); }
    catch (e) { toast("Copy this page link from your address bar."); }
  });
  let zoomLevel = 1;
  const exploreImgEl = $("#exploreImg");
  function setZoom(d) {
    zoomLevel = Math.min(1.8, Math.max(1, zoomLevel + d));
    exploreImgEl.style.transform = `scale(${zoomLevel})`;
  }
  $("#zoomIn").addEventListener("click", () => setZoom(0.3));
  $("#zoomOut").addEventListener("click", () => setZoom(-0.3));

/* ---------- Toast, mobile menu, header shadow ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  $$("[data-toast]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); toast(el.dataset.toast); }));

  /* Footer subscribe form (shared markup on home and detail pages) */
  const subscribeForm = $("#subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#subscribeEmail");
      const value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        toast("Please enter a valid email address.");
        input.focus();
        return;
      }
      toast(`Subscribed with ${value}. Welcome to WorkNest updates.`);
      input.value = "";
    });
  }

  /* Header auth state: Login becomes the member avatar/name once logged in,
     and always leads to the profile page. */
  function renderAuthState() {
    const btn = $("[data-auth-btn]");
    if (!btn) return;
    let user = null;
    try { user = JSON.parse(localStorage.getItem("worknest_user") || "null"); } catch (e) { /* storage unavailable */ }
    if (user && user.name) {
      btn.innerHTML = `<span class="auth-avatar" aria-hidden="true">${user.name.trim().charAt(0).toUpperCase()}</span>${user.name.split(" ")[0]}`;
    } else {
      btn.textContent = "Login";
    }
    if (!btn.dataset.authBound) {
      btn.dataset.authBound = "1";
      btn.addEventListener("click", () => { location.href = "auth.html?next=profile.html"; });
    }
  }
  renderAuthState();

  const header = $("#siteHeader");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
  const menuBtn = $("#menuBtn"), mobileMenu = $("#mobileMenu");
  menuBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  /* ---------- Callback modal ---------- */
  const callbackModal = $("#callbackModal");
  function openModal() {
    $("#callbackFormWrap").hidden = false;
    $("#callbackSuccess").hidden = true;
    const interestByCategory = { coworking: "Co-working space", clinic: "Clinic space", studio: "Studio space", virtual: "Virtual office", warehouse: "Warehouse space" };
    const sel = $("#cbInterest");
    const wanted = interestByCategory[category] || "Co-working space";
    [...sel.options].forEach((o) => { if (o.text === wanted) sel.value = o.value || o.text; });
    callbackModal.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cbName").focus(), 60);
  }
  function closeModal() { callbackModal.hidden = true; document.body.style.overflow = ""; }
  $$("[data-open-callback]").forEach((b) => b.addEventListener("click", () => { mobileMenu.classList.remove("open"); openModal(); }));
  callbackModal.addEventListener("click", (e) => { if (e.target === callbackModal) closeModal(); });
  $$("[data-close]", callbackModal).forEach((b) => b.addEventListener("click", closeModal));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !callbackModal.hidden) closeModal(); });

  $("#callbackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cbName").value.trim();
    const phone = $("#cbPhone").value.replace(/\D/g, "");
    const err = $("#cbError");
    if (name.length < 2) { err.textContent = "Please tell us your name."; $("#cbName").focus(); return; }
    if (phone.length < 10) { err.textContent = "Please enter a valid 10-digit phone number."; $("#cbPhone").focus(); return; }
    err.textContent = "";
    $("#callbackFormWrap").hidden = true;
    $("#callbackSuccess").hidden = false;
    const what = displaySpaceType ? `${displaySpaceType} at ${space.name}` : space.name;
    $("#callbackSuccessText").textContent = `Thanks, ${name.split(" ")[0]}. We will call ${phone.slice(-10)} within 30 minutes about ${what}, ${sizes[sizeIndex].label}, on the ${PASSES[passIndex].name.toLowerCase()}.`;
    toast("Callback requested. See you soon.");
  });
})();
