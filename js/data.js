// RMIT Compass — mock data

const COMPASS = {
  student: {
    name: "Raj Doshi",
    initials: "RD",
    program: "Master of Business Administration",
    year: "Year 2",
    track: "Supply Chain",
    visa: "Subclass 500",
    graduating: "June 2026",
    readiness: 64,
    unitsCompleted: 14,
    unitsTotal: 20,
    mentorSessions: 2,
    mentorTotal: 4,
    employerMatches: 7,
  },

  // 5 skills with current level and employer-required level
  skills: [
    { name: "Supply Chain Analytics",  current: 78, required: 88 },
    { name: "Strategic Thinking",      current: 64, required: 80 },
    { name: "Financial Modelling",     current: 55, required: 75 },
    { name: "Digital Transformation",  current: 42, required: 72 },
    { name: "Leadership",              current: 70, required: 78 },
  ],

  // MBA curriculum — 20 units across 4 semesters
  curriculum: [
    // Semester 1 (complete)
    { code: "BUSM1100", short: "Strat Mgmt",    name: "Strategic Management",        sem: 1, status: "done",     skills: ["Strategic Thinking", "Leadership"], demand: 0.72 },
    { code: "ACCT1014", short: "Acct Fin",      name: "Accounting for Finance",      sem: 1, status: "done",     skills: ["Financial Modelling"],              demand: 0.65 },
    { code: "MKTG1001", short: "Marketing",     name: "Marketing Strategy",          sem: 1, status: "done",     skills: ["Strategic Thinking"],               demand: 0.51 },
    { code: "OMGT1082", short: "Op Mgmt",       name: "Operations Management",       sem: 1, status: "done",     skills: ["Supply Chain Analytics"],           demand: 0.78 },
    { code: "BUSM4554", short: "Leadership",    name: "Leadership & Change",         sem: 1, status: "done",     skills: ["Leadership"],                       demand: 0.60 },

    // Semester 2 (complete)
    { code: "OMGT2086", short: "Supply Chain",  name: "Supply Chain Management",     sem: 2, status: "done",     skills: ["Supply Chain Analytics"],           demand: 0.92 },
    { code: "BAFI1100", short: "Corp Fin",      name: "Corporate Finance",           sem: 2, status: "done",     skills: ["Financial Modelling"],              demand: 0.81 },
    { code: "ECON1062", short: "Mgrl Econ",     name: "Managerial Economics",        sem: 2, status: "done",     skills: ["Strategic Thinking"],               demand: 0.48 },
    { code: "ISYS3414", short: "Bus Analy",     name: "Business Analytics",          sem: 2, status: "done",     skills: ["Supply Chain Analytics", "Digital Transformation"], demand: 0.88 },
    { code: "BUSM4555", short: "Org Beh",       name: "Organisational Behaviour",    sem: 2, status: "done",     skills: ["Leadership"],                       demand: 0.42 },

    // Semester 3 (current)
    { code: "OMGT2199", short: "Adv SCM",       name: "Advanced Supply Chain Mgmt",  sem: 3, status: "done",     skills: ["Supply Chain Analytics"],           demand: 0.95 },
    { code: "BUSM4595", short: "Innov Mgmt",    name: "Innovation Management",       sem: 3, status: "done",     skills: ["Digital Transformation", "Strategic Thinking"], demand: 0.79 },
    { code: "OMGT2255", short: "Procurement",   name: "Strategic Procurement",       sem: 3, status: "done",     skills: ["Supply Chain Analytics"],           demand: 0.74 },
    { code: "ISYS3415", short: "Digital Strat", name: "Digital Strategy",            sem: 3, status: "done",     skills: ["Digital Transformation"],           demand: 0.91 },
    { code: "BUSM1162", short: "Logistics",     name: "Global Logistics",            sem: 3, status: "current",  skills: ["Supply Chain Analytics"],           demand: 0.86 },

    // Semester 4 (upcoming)
    { code: "OMGT2333", short: "SC Strategy",   name: "Supply Chain Strategy",       sem: 4, status: "upcoming", skills: ["Supply Chain Analytics", "Strategic Thinking"], demand: 0.93 },
    { code: "BUSM4561", short: "Lead Cap",      name: "Leadership Capstone",         sem: 4, status: "upcoming", skills: ["Leadership"],                       demand: 0.55 },
    { code: "OMGT2336", short: "Risk Mgmt",     name: "Supply Chain Risk Mgmt",      sem: 4, status: "upcoming", skills: ["Supply Chain Analytics"],           demand: 0.83 },
    { code: "ISYS3416", short: "AI in Biz",     name: "AI in Business",              sem: 4, status: "upcoming", skills: ["Digital Transformation"],           demand: 0.94 },
    { code: "BUSM4598", short: "MBA Cap",       name: "MBA Capstone Project",        sem: 4, status: "upcoming", skills: ["Strategic Thinking", "Leadership"],  demand: 0.70 },
  ],

  // Course intelligence — units with NPS and reviews
  courseUnits: [
    {
      code: "OMGT2086",
      name: "Supply Chain Management",
      nps: 78,
      rating: 4.6,
      reviewCount: 142,
      demandEmployers: 18,
      reviews: [
        "Best unit of the program. Rakesh ties theory to live case work — I used the AGL case in two interviews already.",
        "Heavy workload but the simulation week was worth it. Hire-able skills, not just frameworks.",
      ],
    },
    {
      code: "ISYS3414",
      name: "Business Analytics",
      nps: 65,
      rating: 4.3,
      reviewCount: 128,
      demandEmployers: 22,
      reviews: [
        "Solid intro to Python and SQL for non-tech students. The dashboards module is where it actually clicks.",
        "Excel-heavy first half drags. Stick with it — by week 8 you'll be writing real queries.",
      ],
    },
    {
      code: "BAFI1100",
      name: "Corporate Finance",
      nps: 42,
      rating: 3.7,
      reviewCount: 156,
      demandEmployers: 14,
      reviews: [
        "Theoretically rigorous but disconnected from how finance teams actually work day-to-day.",
        "Could use more modelling practice and fewer derivations. Final exam was brutal.",
      ],
    },
    {
      code: "BUSM4555",
      name: "Organisational Behaviour",
      nps: 28,
      rating: 3.2,
      reviewCount: 98,
      demandEmployers: 6,
      reviews: [
        "Content feels dated. We discussed 1990s case studies for half the term.",
        "Group work component is good. Lectures less so. Reading list needs a refresh.",
      ],
    },
  ],

  // Teacher rating of student (Raj)
  teacherRating: {
    dimensions: [
      { name: "Class Presence",     value: 4.2 },
      { name: "Assignment Quality", value: 3.8 },
      { name: "Peer Contribution",  value: 4.0 },
      { name: "Critical Thinking",  value: 4.5 },
    ],
    note: "Strong analytical skills. Recommend increasing class participation frequency to strengthen peer learning contribution.",
    teacher: "Dr. Rakesh Subramanian",
    unit: "OMGT2086 Supply Chain Management",
  },

  // Program manager view — cohort
  cohort: {
    atRiskUnits: [
      { code: "BUSM4555", name: "Organisational Behaviour", nps: 28, trend: [44, 38, 35, 31, 28] },
      { code: "BAFI1100", name: "Corporate Finance",        nps: 42, trend: [58, 52, 49, 45, 42] },
      { code: "MKTG1001", name: "Marketing Strategy",       nps: 51, trend: [62, 59, 56, 54, 51] },
      { code: "ECON1062", name: "Managerial Economics",     nps: 54, trend: [60, 57, 55, 56, 54] },
    ],
    atRiskStudents: [
      { initials: "AK", name: "Anonymised — Student 04127", engagement: 31, units: 14, flag: "Low attendance + 2 missed submissions" },
      { initials: "MJ", name: "Anonymised — Student 04891", engagement: 38, units: 12, flag: "No mentor sessions booked. Year 2." },
      { initials: "SR", name: "Anonymised — Student 04203", engagement: 41, units: 13, flag: "Visa 500 · 0 employer matches" },
    ],
  },

  // Alumni mentors
  alumni: [
    {
      name: "Priya Mehta",
      role: "Senior Supply Chain Analyst",
      company: "Toll Group",
      industry: "Logistics",
      stage: "Mid-level",
      visaTimeline: [
        { label: "Student 500",                   year: "2020–22", duration: "—" },
        { label: "Graduate 485",                  year: "2022–23", duration: "8 months" },
        { label: "Sponsored 482 (Toll Group)",    year: "2023–25", duration: "Current" },
        { label: "PR applied",                    year: "2025",    duration: "Pending" },
      ],
      playbook: [
        "Targeted only 482-sponsoring employers from semester 3",
        "APICS CSCP certification before graduation",
        "LinkedIn outreach to alumni 3 months before applying",
      ],
      salary: "AUD 82,000 – 91,000",
      rating: 4.9,
    },
    {
      name: "Daniel Okafor",
      role: "Operations Manager",
      company: "Linfox",
      industry: "Logistics",
      stage: "Mid-level",
      visaTimeline: [
        { label: "Student 500",               year: "2019–21", duration: "—" },
        { label: "Graduate 485",              year: "2021–22", duration: "5 months" },
        { label: "Sponsored 482 (Linfox)",    year: "2022–24", duration: "Current" },
        { label: "PR granted",                year: "2024",    duration: "Complete" },
      ],
      playbook: [
        "Sequenced internship → contract → permanent across 18 months",
        "CIPS Level 5 procurement certification",
        "Built a personal supply-chain blog with 12 case studies",
      ],
      salary: "AUD 88,000 – 96,000",
      rating: 5.0,
    },
    {
      name: "Linh Tran",
      role: "Procurement Lead",
      company: "Coles Group",
      industry: "Retail",
      stage: "Entry",
      visaTimeline: [
        { label: "Student 500",            year: "2021–23", duration: "—" },
        { label: "Graduate 485",           year: "2023–24", duration: "4 months" },
        { label: "Sponsored 482 (Coles)",  year: "2024–",   duration: "Current" },
      ],
      playbook: [
        "Did unpaid placement at Coles in Year 2, converted to paid offer",
        "Picked electives based on Coles' job ad skill list (literally)",
        "Three coffee chats per week through whole final semester",
      ],
      salary: "AUD 75,000 – 84,000",
      rating: 4.8,
    },
  ],

  // Outcome Scorecard
  scorecard: {
    domestic: 52,
    intlPR: 41,
    intl482: 29,
    intl500: 24,
    gap: 28,
    paid: 23,
    unpaid: 77,
    employerTrack: [
      { name: "Toll Group",  tier: "gold",   applied: 47, feedbackPct: 96, status: "delivering" },
      { name: "Linfox",      tier: "gold",   applied: 38, feedbackPct: 89, status: "delivering" },
      { name: "Coles Group", tier: "silver", applied: 52, feedbackPct: 64, status: "partial" },
      { name: "BHP",         tier: "bronze", applied: 29, feedbackPct: 18, status: "not-delivering" },
    ],
  },

  // Employer Registry
  employers: [
    {
      name: "Toll Group",
      industry: "Logistics",
      tier: "gold",
      intlHireRate: 38,
      feedback: "Guaranteed",
      hires2025: 14,
      responseStatus: "delivering",
    },
    {
      name: "Linfox",
      industry: "Logistics",
      tier: "gold",
      intlHireRate: 34,
      feedback: "Guaranteed",
      hires2025: 11,
      responseStatus: "delivering",
    },
    {
      name: "Coles Group",
      industry: "Retail",
      tier: "silver",
      intlHireRate: 24,
      feedback: "On Request",
      hires2025: 9,
      responseStatus: "partial",
    },
    {
      name: "BHP",
      industry: "Resources",
      tier: "bronze",
      intlHireRate: 14,
      feedback: "Not Committed",
      hires2025: 4,
      responseStatus: "not-delivering",
    },
  ],

  salaryIntel: [
    { label: "Supply chain · 482 sponsorship", median: 87000, range: [78000, 96000],  color: "blue" },
    { label: "Finance · Permanent Residency",  median: 94000, range: [85000, 108000], color: "good" },
    { label: "Consulting · Student visa 500",  median: 71000, range: [60000, 82000],  color: "warn" },
  ],
};

window.COMPASS = COMPASS;
