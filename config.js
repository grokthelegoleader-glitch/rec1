/**
 * ============================================================================
 * RAFP RECRUITMENT & ORBAT CONFIGURATION SCRIPT
 * Edit values below to customize your unit, intake quotas, Chain of Command,
 * application questions, and Discord webhook integration.
 * ============================================================================
 */
const DEFAULT_CONFIG = {
  organization: {
    badgeLetter: "D",
    shortName: "RAFP Recruitment",
    fullName: "Royal Air Force Police — Enlistment & Selection",
    subDepartment: "Defence School of Policing and Guarding",
    tagline: "Uphold service law, aviation security, and force protection across operational stations.",
    accentColor: "#1d4ed8",
    discordWebhookUrl: "" // Optional: Paste Discord Webhook URL to receive live applications
  },
  intake: {
    isOpen: true,
    cycleName: "Cycle 2026-Q4",
    noticeText: "Priority billets open for Phase 1 Trainees & Station Provost",
    quotas: [
      { label: "Overall", current: 55, target: 80, unit: "recruits" },
      { label: "Phase 1", current: 29, target: 40, unit: "slots" },
      { label: "Specialist", current: 12, target: 20, unit: "billets" }
    ]
  },
  kpis: [
    { label: "Serving Personnel", value: "81", sub: "+55 joined this month" },
    { label: "Active Intake Slots", value: "25", sub: "Open across 3 wings" },
    { label: "Pending Vetting", value: "0", sub: "All clear in queue" },
    { label: "In Training (DSPG)", value: "81", sub: "Phase 1 & 2 cohorts" }
  ],
  units: [
    { name: "School Headquarters", count: 2, color: "#dc2626" },
    { name: "Teaching Department", count: 29, color: "#1d4ed8" },
    { name: "Graduates & Provost", count: 50, color: "#c084fc" }
  ],
  /**
   * CHAIN OF COMMAND (INFINITE CANVAS ORBAT TREE)
   * Add, edit, or nest subordinates inside `children: []`
   */
  chainOfCommand: {
    id: "cmd-1",
    rank: "Wg Cdr",
    name: "oscar_80x",
    role: "Commandant, DSPG",
    unit: "School Headquarters",
    unitColor: "#dc2626",
    callsign: "PROVOST-01",
    status: "Active",
    qualifications: ["Commandant", "Senior Provost", "Vetting Authority"],
    children: [
      {
        id: "cmd-2",
        rank: "Sqn Ldr",
        name: "urlocalbrochacho",
        role: "Chief Instructor & XO",
        unit: "School Headquarters",
        unitColor: "#dc2626",
        callsign: "PROVOST-02",
        status: "Active",
        qualifications: ["DSPG Instructor", "Phase 1 Lead", "Discipline Board"],
        children: [
          {
            id: "cmd-3",
            rank: "Flt Lt",
            name: "Vanguard_Actual",
            role: "OC Training Wing",
            unit: "Teaching Department",
            unitColor: "#1d4ed8",
            callsign: "ALPHA-1",
            status: "Active",
            qualifications: ["Lead Assessor", "Tactical Policing"],
            children: [
              {
                id: "cmd-6",
                rank: "Sgt",
                name: "Kestrel_UK",
                role: "Senior Drill & Law Instructor",
                unit: "Teaching Department",
                unitColor: "#1d4ed8",
                callsign: "ALPHA-2",
                status: "Active",
                qualifications: ["Service Law", "Drill Instructor"],
                children: []
              },
              {
                id: "cmd-7",
                rank: "Cpl",
                name: "mrlox_clqflqhqvfl01",
                role: "Phase 1 Course Corporal",
                unit: "Teaching Department",
                unitColor: "#1d4ed8",
                callsign: "ALPHA-3",
                status: "On Leave",
                qualifications: ["Cadet Mentor", "Fieldcraft"],
                children: []
              }
            ]
          },
          {
            id: "cmd-4",
            rank: "Flt Lt",
            name: "Aegis_Provost",
            role: "OC Force Protection",
            unit: "Graduates & Provost",
            unitColor: "#7c3aed",
            callsign: "BRAVO-1",
            status: "Active",
            qualifications: ["Aviation Security", "Counter-Intel"],
            children: [
              {
                id: "cmd-8",
                rank: "Chf Tech",
                name: "JJakuboberc2012",
                role: "Flight Sergeant Provost",
                unit: "Graduates & Provost",
                unitColor: "#7c3aed",
                callsign: "BRAVO-2",
                status: "Active",
                qualifications: ["Station Watch", "Armoury Escort"],
                children: []
              },
              {
                id: "cmd-9",
                rank: "Cpl",
                name: "Nightjar_RAF",
                role: "Section Commander",
                unit: "Graduates & Provost",
                unitColor: "#7c3aed",
                callsign: "BRAVO-3",
                status: "In Training",
                qualifications: ["MWD Handler", "Patrol Lead"],
                children: []
              }
            ]
          },
          {
            id: "cmd-5",
            rank: "Fg Off",
            name: "Sentinel_Vetting",
            role: "Head of Recruitment & HR",
            unit: "Teaching Department",
            unitColor: "#1d4ed8",
            callsign: "RECRUIT-01",
            status: "Active",
            qualifications: ["Dossier Vetting", "Onboarding"],
            children: []
          }
        ]
      }
    ]
  },
  requirements: [
    "OR-2B+",
    "Ability to Join VC's.",
    "Must not be blacklisted from RAFP",
    "Professional conduct and adherence to Service Law"
  ],
  tracks: [
    {
      badge: "Core Entry",
      title: "General Duties Provost",
      description: "Station policing, entry gate security, patrol operations, and incident response across RAF airfields.",
      rankRange: "AS2 – Cpl",
      slots: "14 Slots Open"
    },
    {
      badge: "Specialist",
      title: "Tactical & Aviation Security",
      description: "High-readiness aircraft guarding, VIP escort, and deployed force protection in contested environments.",
      rankRange: "AS1 – Sgt",
      slots: "6 Slots Open"
    },
    {
      badge: "DSPG Faculty",
      title: "Instructional & Vetting Staff",
      description: "Deliver Phase 1 & Phase 2 courses at DSPG, assess recruits, and maintain training compliance.",
      rankRange: "Cpl – Flt Lt",
      slots: "5 Slots Open"
    }
  ],
  pipeline: [
    { step: "Stage 01", title: "Dossier Submission", description: "Submit your enlistment form and background declaration for HR vetting." },
    { step: "Stage 02", title: "Selection Interview", description: "Brief structured interview with DSPG Recruiting Staff via Discord." },
    { step: "Stage 03", title: "Phase 1 & 2 DSPG", description: "Complete Service Law, Arrest & Restraint, and Station Patrol modules." },
    { step: "Stage 04", title: "Operational Posting", description: "Graduate to active Provost duty and receive your station assignment." }
  ],
  applicationQuestions: [
    { id: "robloxUser", label: "Roblox / Candidate Username", type: "text", placeholder: "e.g. oscar_80x", required: true },
    { id: "discordTag", label: "Discord Username", type: "text", placeholder: "e.g. urlocalbrochacho", required: true },
    { id: "branch", label: "Preferred Career Track", type: "select", options: ["General Duties Provost", "Tactical & Aviation Security", "Instructional & Vetting Staff"], required: true },
    { id: "timezone", label: "Timezone / Region", type: "select", options: ["GMT / BST (UK)", "CET (Europe)", "EST / EDT (US East)", "PST / PDT (US West)", "AEST (Australia)"], required: true },
    { id: "experience", label: "Prior Military / Policing Experience", type: "textarea", placeholder: "Outline any previous RAF, UK military, or law enforcement roles...", required: true },
    { id: "motivation", label: "Why do you want to join the RAF Police?", type: "textarea", placeholder: "Explain your motivation and availability to meet weekly activity quotas...", required: true }
  ]
};
