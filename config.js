/**
 * ============================================================================
 * MyFRAF — Fuzzy's Royal Air Force Configuration Script (config.js)
 * Edit values below to customize community info, RAF typography settings,
 * Discord channel embed/widget options, roles & Group Command blacklists,
 * career logs, joint event notices/requests, and Air Command statistics.
 * ============================================================================
 */
const MYFRAF_CONFIG = {
  app: {
    name: "MyFRAF",
    community: "Fuzzy's Royal Air Force",
    subtitle: "Fuzzy's RAF Command, Career & Operations Hub",
    accentColor: "#0071e3",
    secondaryAccent: "#1d4ed8",
    // Official IRL RAF display/roundel styling uses crisp neo-grotesque / stencil-inspired typography;
    // optionally point `customRafFontUrl` to a hosted .woff2/.ttf file (e.g. RAF stencil/display font)
    // and set `rafFontFamily` to its font-family name.
    rafFontFamily: "'RAF Display', 'Gill Sans', 'Trebuchet MS', -apple-system, BlinkMacSystemFont, sans-serif",
    customRafFontUrl: "",
    uiFontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', sans-serif"
  },

  // Discord Channel Embed & Server Widget Configuration
  // Note: Discord blocks direct iframe embedding of live chat channels natively;
  // this supports Discord's official Server Widget (`/widget?id=...`) AND third-party
  // channel embed iframes (such as WidgetBot) or a custom live feed URL.
  discordChannel: {
    mode: "widget", // "widget" | "embed_iframe" | "feed_preview"
    serverId: "123456789012345678",
    channelId: "123456789012345679",
    embedIframeUrl: "", // Optional: e.g. https://e.widgetbot.io/channels/<serverId>/<channelId>
    inviteUrl: "https://discord.gg/fuzzys-raf",
    channelLabel: "#raf-operations-briefing",
    previewMessages: [
      {
        author: "Fuzzy_Actual",
        roleBadge: "Air Command",
        time: "Today at 14:10",
        text: "Welcome to MyFRAF. Group Command joint event requests for January sorties are now open."
      },
      {
        author: "WingCmdr_Vance",
        roleBadge: "Group Command",
        time: "Today at 14:42",
        text: "Updated squadron readiness telemetry is live in Air Command Statistics."
      }
    ]
  },

  // Roles & Group Command Blacklist Permissions
  roles: {
    availableRoles: [
      { id: "member", name: "RAF Member", tier: 1, color: "#64748b", canBlacklist: false, canJointEvent: false, canViewAirStats: false },
      { id: "group_command", name: "Group Command", tier: 2, color: "#0071e3", canBlacklist: true, canJointEvent: true, canViewAirStats: false },
      { id: "air_command", name: "Air Command", tier: 3, color: "#1d4ed8", canBlacklist: true, canJointEvent: true, canViewAirStats: true }
    ],
    defaultActiveUser: {
      username: "Fuzzy_Actual",
      callsign: "FRAF-01",
      roleId: "air_command"
    },
    roster: [
      { id: "u1", username: "Fuzzy_Actual", callsign: "FRAF-01", roleId: "air_command", squadron: "Air Command HQ" },
      { id: "u2", username: "WingCmdr_Vance", callsign: "VIPER-1", roleId: "group_command", squadron: "No. 1 Fighter Wing" },
      { id: "u3", username: "SqnLdr_Kestrel", callsign: "KESTREL-2", roleId: "group_command", squadron: "No. 4 Tactical Ops" },
      { id: "u4", username: "FltLt_Sterling", callsign: "FALCON-7", roleId: "member", squadron: "No. 1 Fighter Wing" },
      { id: "u5", username: "PltOff_Hawke", callsign: "HAWK-12", roleId: "member", squadron: "Training & Standards" }
    ]
  },

  initialBlacklists: [
    {
      id: "BL-101",
      targetUser: "RoguePilot_99",
      targetId: "998877665544332211",
      reason: "Repeated airfield disruption and failure to follow command orders",
      issuedBy: "WingCmdr_Vance",
      scope: "All Fuzzy's RAF Squadrons",
      date: "2026-11-28",
      active: true
    }
  ],

  // Group Information Directory
  groupInfo: {
    overview: "Fuzzy's Royal Air Force (FRAF) unites flight operations, tactical ground/air coordination, training wings, and command staff under a single structured aviation community.",
    motto: "Per Ardua ad Astra — Fuzzy's RAF Command",
    established: "2024",
    activeWings: 4,
    divisions: [
      {
        code: "HQ-AIR",
        name: "Air Command",
        lead: "Fuzzy_Actual",
        summary: "Oversees strategic direction, force readiness, promotions, and cross-group analytics.",
        membersCount: 6,
        readinessPct: 98
      },
      {
        code: "WG-01",
        name: "No. 1 Fighter & Strike Wing",
        lead: "WingCmdr_Vance",
        summary: "Air superiority patrols, interception sorties, and joint coalition engagements.",
        membersCount: 44,
        readinessPct: 91
      },
      {
        code: "WG-04",
        name: "No. 4 Tactical & Support Wing",
        lead: "SqnLdr_Kestrel",
        summary: "Base security, air traffic coordination, logistics, and joint event operations.",
        membersCount: 31,
        readinessPct: 87
      },
      {
        code: "TRG-02",
        name: "Flight Training & Standards",
        lead: "FltLt_Sterling",
        summary: "Wings evaluation, callsign checkrides, and new pilot onboarding.",
        membersCount: 19,
        readinessPct: 94
      }
    ]
  },

  // 'My Career' History & Time Served
  careerProfiles: {
    Fuzzy_Actual: {
      displayName: "Fuzzy_Actual",
      currentRank: "Air Chief Marshal",
      currentRole: "Air Command",
      totalTimeServed: "1 yr 9 mos",
      sortieHours: 248,
      positions: [
        { title: "Air Chief Marshal (Founder / Air Command)", unit: "Air Command HQ", period: "May 2025 – Present", duration: "1 yr 7 mos", status: "Active" },
        { title: "Wing Commander", unit: "No. 1 Fighter & Strike Wing", period: "Mar 2025 – May 2025", duration: "2 mos", status: "Completed" }
      ]
    },
    WingCmdr_Vance: {
      displayName: "WingCmdr_Vance",
      currentRank: "Wing Commander",
      currentRole: "Group Command",
      totalTimeServed: "1 yr 2 mos",
      sortieHours: 176,
      positions: [
        { title: "Wing Commander (OC Wing)", unit: "No. 1 Fighter & Strike Wing", period: "Jan 2026 – Present", duration: "11 mos", status: "Active" },
        { title: "Squadron Leader", unit: "No. 4 Tactical & Support Wing", period: "Oct 2025 – Jan 2026", duration: "3 mos", status: "Completed" }
      ]
    },
    SqnLdr_Kestrel: {
      displayName: "SqnLdr_Kestrel",
      currentRank: "Squadron Leader",
      currentRole: "Group Command",
      totalTimeServed: "9 mos",
      sortieHours: 112,
      positions: [
        { title: "Squadron Leader", unit: "No. 4 Tactical & Support Wing", period: "Jul 2026 – Present", duration: "5 mos", status: "Active" },
        { title: "Flight Lieutenant", unit: "Flight Training & Standards", period: "Mar 2026 – Jul 2026", duration: "4 mos", status: "Completed" }
      ]
    },
    FltLt_Sterling: {
      displayName: "FltLt_Sterling",
      currentRank: "Flight Lieutenant",
      currentRole: "RAF Member",
      totalTimeServed: "6 mos",
      sortieHours: 84,
      positions: [
        { title: "Flight Lieutenant & Instructor", unit: "Flight Training & Standards", period: "Sep 2026 – Present", duration: "3 mos", status: "Active" },
        { title: "Pilot Officer", unit: "No. 1 Fighter & Strike Wing", period: "Jun 2026 – Sep 2026", duration: "3 mos", status: "Completed" }
      ]
    },
    PltOff_Hawke: {
      displayName: "PltOff_Hawke",
      currentRank: "Pilot Officer",
      currentRole: "RAF Member",
      totalTimeServed: "2 mos",
      sortieHours: 31,
      positions: [
        { title: "Pilot Officer (Cadet Pilot)", unit: "Flight Training & Standards", period: "Oct 2026 – Present", duration: "2 mos", status: "Active" }
      ]
    }
  },

  // Group Command Event Notices & Joint Event Requests
  eventNotices: [
    {
      id: "NOT-204",
      title: "Winter Airspace Joint Exercise Directive",
      category: "Joint Ops Notice",
      postedBy: "Air Command",
      date: "2026-12-12",
      priority: "High",
      summary: "Group Commanders may submit joint event proposals with allied wings or internal squadrons at least 72 hours prior to takeoff."
    },
    {
      id: "NOT-203",
      title: "Comms & Callsign Discipline Reminder",
      category: "Command Notice",
      postedBy: "Air Command",
      date: "2026-12-05",
      priority: "Standard",
      summary: "Ensure all joint event rosters list participating Group Commanders and confirmed attendance caps."
    }
  ],

  initialJointRequests: [
    {
      id: "JE-501",
      title: "Midnight Scramble & CAP Joint Sortie",
      requestingGroup: "No. 1 Fighter & Strike Wing",
      partnerGroup: "No. 4 Tactical & Support Wing",
      proposedDate: "2026-12-20 20:00 GMT",
      submittedBy: "WingCmdr_Vance",
      notes: "Combined air interception and ground radar control training exercise.",
      status: "Approved"
    }
  ],

  // Air Command Group Statistics
  airCommandStats: {
    totalMembers: 100,
    activeThisWeek: 74,
    avgAttendanceRate: "88%",
    monthlySorties: 42,
    blacklistCountActive: 1,
    growthTrend: [
      { label: "Aug", value: 62 },
      { label: "Sep", value: 71 },
      { label: "Oct", value: 84 },
      { label: "Nov", value: 93 },
      { label: "Dec", value: 100 }
    ]
  }
};
