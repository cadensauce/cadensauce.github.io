// Projects Hub: add a project by copying one block below.
//   name    the project's name
//   desc    one or two short sentences
//   status  "Live", "In development", "Paused" or "Archived"
//   url     optional: where the card links (website, repo or download)
//   notes   optional: short facts shown as small tags
//   icon    optional: logo, either an image URL or inline <svg> code; without one the card shows the first letter
//   repo    optional: "owner/name" on GitHub; the card shows when it was last updated
//   updated optional: a date like "2026-11-17" if there is no repo
//   roblox  optional: a Roblox place ID; when status is "Live" the card opens the game page
//           and gets a Play button that launches the game
const PROJECTS = [
  {
    name: "Scoreline",
    desc: "Free fan sports app with live scores and game detail for NFL, college football, NBA, MLB and F1. Web, Windows and Android.",
    status: "Live",
    url: "https://cadensauce.github.io/scoreline/",
    icon: '<svg viewBox="0 0 32 32"><path d="M7 22h18M7 16h12M7 10h7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    repo: "cadensauce/scoreline",
    notes: ["Website", "Windows", "Android"]
  },
  {
    name: "Classroom Hub",
    desc: "School day dashboard: bell schedule, countdown to the final bell, weather, a daily streak and quick links.",
    status: "Live",
    url: "https://cadensauce.github.io/classroom-hub/",
    icon: '<svg viewBox="0 0 32 32"><rect x="3.5" y="3.5" width="25" height="25" rx="8.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="16" cy="16" r="4.2" fill="currentColor"/></svg>',
    repo: "cadensauce/classroom-hub"
  },
  {
    name: "Halcyra",
    desc: "Idle incremental game: grow from Earth across 10 worlds, each with its own currency, then rebirth and prestige to go further.",
    status: "Live",
    url: "https://cadensauce.github.io/halcyra/",
    icon: "https://cadensauce.github.io/halcyra/icon.svg",
    repo: "cadensauce/halcyra",
    notes: ["Web", "PC", "Mobile"]
  }
];
