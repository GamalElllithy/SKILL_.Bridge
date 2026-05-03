export const landingSnapshot = {
  headlineMetrics: [
    { label: "Students activated", value: "18.4k", detail: "+27% QoQ" },
    { label: "Warm intros created", value: "4.2k", detail: "Across 126 partners" },
    { label: "Median match lift", value: "31%", detail: "After guided learning" }
  ],
  trustLogos: ["Northstar Labs", "NexaPay", "BlueOrbit", "Dune Data", "Acorn Cloud"],
  features: [
    {
      title: "Career intelligence for students",
      copy: "Translate raw potential into a clear readiness score, learning priorities, and targeted job momentum."
    },
    {
      title: "Hiring clarity for companies",
      copy: "Review real skill signals, live project evidence, and fit narratives before opening another spreadsheet."
    },
    {
      title: "One matching engine",
      copy: "Both sides share the same source of truth, so recommendations feel transparent instead of mysterious."
    }
  ],
  milestones: [
    { label: "Talent DNA completion", value: "93%", direction: "up" },
    { label: "Profiles with portfolio proof", value: "71%", direction: "up" },
    { label: "Time to shortlist", value: "2.4 days", direction: "down" }
  ]
};

export const studentDashboard = {
  student: {
    name: "Lina Farouk",
    role: "Data Intelligence Fellow",
    school: "Alexandria Tech University",
    readinessScore: 84,
    matchLift: 19,
    focusArea: "SQL automation",
    headline:
      "You are one focused skill sprint away from moving into the top candidate tier for entry-level analytics roles.",
    badges: ["Portfolio ready", "Interview warm", "Visible to partner companies"],
    stats: [
      { label: "Readiness score", value: "84%", change: "+8 this month" },
      { label: "Applied roles", value: "14", change: "5 active this week" },
      { label: "Project proof", value: "7", change: "2 reviewed by mentors" },
      { label: "Company saves", value: "9", change: "3 in the last 72h" }
    ],
    weeklyPlan: [
      "Finish the SQL dashboard optimization sprint.",
      "Record a 60-second walkthrough for the sales insights case study.",
      "Apply to three operations analytics internships before Friday."
    ],
    skillStrengths: [
      { name: "Analytical reasoning", level: 92 },
      { name: "Dashboard storytelling", level: 87 },
      { name: "Stakeholder communication", level: 79 }
    ],
    skillGaps: [
      { name: "SQL automation", level: 63, payoff: "High impact" },
      { name: "Experiment design", level: 58, payoff: "Medium impact" },
      { name: "Python packaging", level: 44, payoff: "Future unlock" }
    ],
    activity: [
      { label: "Readiness jump after mentor review", value: "+6" },
      { label: "Profile views from hiring teams", value: "29" },
      { label: "New match opportunities", value: "12" }
    ]
  },
  recommendedJobs: [
    {
      id: "job-analytics-1",
      title: "Junior Business Analyst",
      company: "Northstar Labs",
      type: "Internship",
      location: "Cairo / Hybrid",
      match: 92,
      salary: "$650 / month",
      reasons: ["Strong SQL base", "Has dashboard proof", "Communication fit"]
    },
    {
      id: "job-data-2",
      title: "Revenue Operations Analyst",
      company: "BlueOrbit",
      type: "Full-time",
      location: "Remote",
      match: 87,
      salary: "$1,100 / month",
      reasons: ["CRM reporting overlap", "Fast-learning signal", "Cross-team collaboration"]
    },
    {
      id: "job-product-3",
      title: "Insights Associate",
      company: "Dune Data",
      type: "Graduate program",
      location: "Alexandria",
      match: 80,
      salary: "$900 / month",
      reasons: ["Problem framing", "Presentation strength", "Portfolio evidence"]
    }
  ],
  timeline: [
    { month: "Jan", score: 58 },
    { month: "Feb", score: 64 },
    { month: "Mar", score: 71 },
    { month: "Apr", score: 84 }
  ]
};

export const companyDashboard = {
  company: {
    name: "Northstar Labs",
    industry: "Growth analytics and product intelligence",
    teamSize: "126 employees",
    hiringHealth: "High signal pipeline",
    overview:
      "Your strongest talent lane right now is data-oriented early talent with strong storytelling and project proof.",
    stats: [
      { label: "Open roles", value: "12", change: "4 urgent" },
      { label: "Qualified candidates", value: "58", change: "+13 this week" },
      { label: "Median match", value: "81%", change: "+9 after profile update" },
      { label: "Interview starts", value: "21", change: "6 scheduled today" }
    ]
  },
  activeRoles: [
    {
      id: "role-1",
      title: "Junior Business Analyst",
      track: "Data",
      applicants: 23,
      matchAverage: 88,
      blockers: ["Need more SQL automation depth", "Want stronger stakeholder examples"]
    },
    {
      id: "role-2",
      title: "Associate Product Analyst",
      track: "Product",
      applicants: 17,
      matchAverage: 79,
      blockers: ["Portfolio proof varies widely", "Interview readiness mixed"]
    },
    {
      id: "role-3",
      title: "Frontend Intern",
      track: "Engineering",
      applicants: 11,
      matchAverage: 74,
      blockers: ["Projects look generic", "Accessibility knowledge inconsistent"]
    }
  ],
  topCandidates: [
    {
      id: "candidate-1",
      name: "Lina Farouk",
      track: "Data Intelligence",
      readiness: 84,
      status: "Interview warm",
      highlights: ["SQL", "BI storytelling", "Case study video"]
    },
    {
      id: "candidate-2",
      name: "Karim Adel",
      track: "Product Analytics",
      readiness: 81,
      status: "Needs recruiter touch",
      highlights: ["User research", "A/B thinking", "Looker dashboard"]
    },
    {
      id: "candidate-3",
      name: "Maha Samir",
      track: "Frontend Systems",
      readiness: 77,
      status: "Portfolio strong",
      highlights: ["React", "Accessibility", "Motion polish"]
    }
  ],
  pipelineMoments: [
    "7 new candidates crossed the 80% match line in the last week.",
    "Roles with explicit portfolio criteria get 22% better shortlisting accuracy.",
    "Students with mentor-reviewed work samples interview 1.7x faster."
  ]
};

export const matchingData = {
  filters: {
    types: ["All", "Remote", "Internship", "Full-time", "Graduate"],
    tracks: ["All", "Data", "Product", "Engineering", "Design"]
  },
  jobs: [
    {
      id: "m-1",
      title: "Junior Business Analyst",
      company: "Northstar Labs",
      type: "Internship",
      track: "Data",
      location: "Cairo / Hybrid",
      match: 92,
      snippet: "A strong fit for students who can turn messy business questions into clear reporting workflows."
    },
    {
      id: "m-2",
      title: "Insights Associate",
      company: "BlueOrbit",
      type: "Full-time",
      track: "Data",
      location: "Remote",
      match: 87,
      snippet: "Rewards portfolio proof and decision-ready presentation thinking."
    },
    {
      id: "m-3",
      title: "Product Operations Analyst",
      company: "Acorn Cloud",
      type: "Graduate",
      track: "Product",
      location: "Dubai / Hybrid",
      match: 78,
      snippet: "Best for students who can connect research, metrics, and delivery rituals."
    },
    {
      id: "m-4",
      title: "Frontend Experience Intern",
      company: "NexaPay",
      type: "Internship",
      track: "Engineering",
      location: "Remote",
      match: 74,
      snippet: "Seeks motion-aware UI craft, accessibility instincts, and systems thinking."
    }
  ],
  candidates: [
    {
      id: "cm-1",
      name: "Lina Farouk",
      company: "Available to Northstar Labs",
      track: "Data",
      readiness: 84,
      state: "Ready for shortlist",
      summary: "Best for analytics roles that value communication, project evidence, and quick upskilling."
    },
    {
      id: "cm-2",
      name: "Youssef Omar",
      company: "Available to BlueOrbit",
      track: "Engineering",
      readiness: 79,
      state: "Portfolio heavy",
      summary: "Strong on frontend systems and UI craft, lighter on backend depth."
    },
    {
      id: "cm-3",
      name: "Maha Samir",
      company: "Available to NexaPay",
      track: "Design",
      readiness: 76,
      state: "Fast learner",
      summary: "Excellent storytelling and strong product taste with clear motion and layout instincts."
    },
    {
      id: "cm-4",
      name: "Karim Adel",
      company: "Available to Acorn Cloud",
      track: "Product",
      readiness: 81,
      state: "Research fluent",
      summary: "Bridges metrics and decision framing well, especially for product ops workflows."
    }
  ]
};

export const studentProfile = {
  basics: {
    name: "Lina Farouk",
    title: "Data Intelligence Fellow",
    location: "Alexandria, Egypt",
    summary:
      "I turn scattered operational data into dashboards and narratives that help teams move faster.",
    availability: "Open to internships and entry-level analyst roles"
  },
  pillars: [
    { title: "Proof of work", body: "7 case studies, 3 mentor-reviewed dashboards, and one live reporting automation sample." },
    { title: "Signature strengths", body: "Analytical reasoning, storytelling with data, and structured stakeholder updates." },
    { title: "Next unlock", body: "Deeper SQL automation and a tighter Python workflow for cleaner reporting pipelines." }
  ],
  experience: [
    { title: "Sales Insights Capstone", detail: "Built a reporting layer for weekly sales performance with anomaly flags and commentary." },
    { title: "Retention Tracker", detail: "Mapped churn signals and designed an executive view for product and support teams." },
    { title: "Mentor Sprint", detail: "Improved dashboard clarity and metric hierarchy through weekly reviews." }
  ],
  strengths: [
    { label: "Analytical reasoning", value: 92 },
    { label: "Storytelling", value: 87 },
    { label: "SQL", value: 73 },
    { label: "Python", value: 62 }
  ]
};

export const companyProfile = {
  basics: {
    name: "Northstar Labs",
    title: "Analytics partner for fast-growing product teams",
    location: "Cairo and remote",
    summary:
      "We help product and growth teams move from noisy reporting to confident operating decisions.",
    availability: "Hiring analysts, product operations talent, and frontend interns"
  },
  pillars: [
    { title: "Culture", body: "High trust, sharp thinking, and strong communication beat loud certainty every time." },
    { title: "What we reward", body: "Signal over polish. We care about proof of work, decision quality, and growth velocity." },
    { title: "What students love", body: "Small teams, visible ownership, fast feedback loops, and projects that ship into real workflows." }
  ],
  openRoles: [
    { title: "Junior Business Analyst", detail: "Own reporting quality, stakeholder updates, and insight packaging." },
    { title: "Associate Product Analyst", detail: "Support experimentation, metric framing, and product ops." },
    { title: "Frontend Experience Intern", detail: "Shape polished interfaces with systems thinking and accessibility." }
  ],
  signals: [
    { label: "Response time", value: "1.6 days" },
    { label: "Interview conversion", value: "42%" },
    { label: "Return offers", value: "68%" }
  ]
};
