const confirmedForDemo = "1 Dec 2026";
const teams = [
  { id: "timberline", name: "Timberline HC", initials: "TH", location: "North Valley", level: "Recreational", positions: ["Forward", "Defense"], schedule: "Tuesday evenings", availability: "Weeknights", experience: "Any adult level", spots: 3, badge: "badge-blue" },
  { id: "pine-pioneers", name: "Pine Lake Pioneers", initials: "PP", location: "Pine Lake", level: "Intermediate", positions: ["Forward", "Goalie"], schedule: "Thursday evenings", availability: "Weeknights", experience: "Intermediate", spots: 2, badge: "badge-orange" },
  { id: "cedar-frost", name: "Cedar County Frost", initials: "CF", location: "Cedar County", level: "Competitive", positions: ["Defense", "Goalie"], schedule: "Sunday afternoons", availability: "Weekends", experience: "Competitive", spots: 4, badge: "badge-green" },
  { id: "ridge-rovers", name: "Ridge District Rovers", initials: "RR", location: "Ridge District", level: "Intermediate", positions: ["Forward", "Defense", "Goalie"], schedule: "Wednesday evenings", availability: "Weeknights", experience: "Any adult level", spots: 2, badge: "badge-blue" },
  { id: "lake-lumber", name: "Lake Lumberjacks", initials: "LL", location: "Pine Lake", level: "Recreational", positions: ["Forward", "Goalie"], schedule: "Friday evenings", availability: "Weeknights", experience: "Recreational", spots: 5, badge: "badge-orange" },
  { id: "north-storm", name: "North Valley Storm", initials: "NS", location: "North Valley", level: "Competitive", positions: ["Forward", "Defense"], schedule: "Saturday evenings", availability: "Weekends", experience: "Competitive", spots: 1, badge: "badge-green" },
];

const players = [
  { id: "skater-01", name: "Skater 01", age: 24, adult: true, position: "Forward", location: "North Valley", level: "Recreational", stats: "18 GP · 6 G · 9 A", availability: "Weeknights", travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Quick first step · weeknight availability", badge: "badge-blue" },
  { id: "skater-02", name: "Skater 02", age: 31, adult: true, position: "Goalie", location: "Pine Lake", level: "Intermediate", stats: "Goalie demo · 12 GP · .908 SV%", availability: "Weeknights & weekends", travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Calm in the crease · flexible schedule", badge: "badge-orange" },
  { id: "skater-03", name: "Skater 03", age: 42, adult: true, position: "Defense", location: "Cedar County", level: "Competitive", stats: "22 GP · 2 G · 11 A", availability: "Weekends", travelKm: 50, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Left shot · likes a physical game", badge: "badge-green" },
  { id: "skater-04", name: "Skater 04", age: 29, adult: true, position: "Forward", location: "Ridge District", level: "Intermediate", stats: "Stats not shared", availability: "Weekends", travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Playmaker · available on weekends", badge: "badge-orange" },
  { id: "skater-05", name: "Skater 05", age: 35, adult: true, position: "Defense", location: "North Valley", level: "Recreational", stats: "22 GP · 2 G · 11 A", availability: "Flexible schedule", travelKm: 25, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Defensive-minded · flexible schedule", badge: "badge-blue" },
  { id: "skater-06", name: "Skater 06", age: 27, adult: true, position: "Goalie", location: "Cedar County", level: "Competitive", stats: "Goalie demo · 12 GP · .908 SV%", availability: "Weekends", travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Technical style · weekend availability", badge: "badge-green" },
];

const ruralDistances = {
  "North Valley": { "North Valley": 0, "Pine Lake": 32, "Cedar County": 74, "Ridge District": 46, "Any rural region": 0 },
  "Pine Lake": { "North Valley": 32, "Pine Lake": 0, "Cedar County": 58, "Ridge District": 81, "Any rural region": 0 },
  "Cedar County": { "North Valley": 74, "Pine Lake": 58, "Cedar County": 0, "Ridge District": 65, "Any rural region": 0 },
  "Ridge District": { "North Valley": 46, "Pine Lake": 81, "Cedar County": 65, "Ridge District": 0, "Any rural region": 0 },
  "Any rural region": { "North Valley": 0, "Pine Lake": 0, "Cedar County": 0, "Ridge District": 0, "Any rural region": 0 },
};

const playerPresets = {
  versatile: { location: "North Valley", age: "24", position: "Forward", level: "Recreational", stats: "18 GP · 6 G · 9 A", availability: "Weeknights", travel: "50", interest: "Actively looking" },
  weekend: { location: "Pine Lake", age: "31", position: "Goalie", level: "Intermediate", stats: "Goalie demo · 12 GP · .908 SV%", availability: "Weeknights & weekends", travel: "100", interest: "Actively looking" },
  returning: { location: "Cedar County", age: "42", position: "Defense", level: "Competitive", stats: "22 GP · 2 G · 11 A", availability: "Weekends", travel: "50", interest: "Open to the right fit" },
};

const teamPresets = {
  timber: { name: "Timberline HC", location: "North Valley", level: "Recreational", schedule: "Tuesday evenings", position: "Forward", openings: "3", experience: "Any adult level", availability: "Weeknights" },
  lake: { name: "Pine Lake Pioneers", location: "Pine Lake", level: "Intermediate", schedule: "Thursday evenings", position: "Goalie", openings: "2", experience: "Intermediate", availability: "Weeknights" },
  cedar: { name: "Cedar County Frost", location: "Cedar County", level: "Competitive", schedule: "Sunday afternoons", position: "Defense", openings: "4", experience: "Competitive", availability: "Weekends" },
};

const actionStatus = document.querySelector("#action-status");
const actions = new Set();
const demoProfiles = { player: null, team: null };
let statusTimer;

function announce(message) {
  actionStatus.textContent = message;
  actionStatus.hidden = false;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    actionStatus.hidden = true;
  }, 5000);
}

function distanceBetween(first, second) {
  return ruralDistances[first]?.[second] ?? Infinity;
}

function scheduleFits(playerAvailability, teamAvailability) {
  return playerAvailability === "Flexible schedule" ||
    playerAvailability === "Weeknights & weekends" ||
    teamAvailability === "Weeknights & weekends" ||
    playerAvailability === teamAvailability;
}

function teamList() {
  return demoProfiles.team ? [...teams.filter((team) => team.id !== "demo-team"), demoProfiles.team] : teams;
}

function playerList() {
  return demoProfiles.player ? [...players.filter((player) => player.id !== "demo-player"), demoProfiles.player] : players;
}

function statusButton(entity, actionType) {
  const key = `${actionType}:${entity.id}`;
  const isActive = actions.has(key);
  const label = isActive
    ? actionType === "invite" ? "Mock invite sent · Undo" : "Interest shown · Undo"
    : actionType === "invite" ? "Send mock invite" : "Show mock interest";
  return `<button class="button ${isActive ? "button-confirmed" : "button-dark"} card-action" type="button" data-action="${actionType}" data-id="${entity.id}" aria-pressed="${isActive}">${label}</button>`;
}

function renderTeams() {
  const location = document.querySelector("#location-search").value;
  const position = document.querySelector("#position-search").value;
  const level = document.querySelector("#team-level-search").value;
  const schedule = document.querySelector("#team-schedule-search").value;
  const travelLimit = Number(document.querySelector("#team-travel-search").value) || Infinity;
  const playerOrigin = demoProfiles.player?.location || "North Valley";
  const filtered = teamList().filter((team) => {
    const distance = distanceBetween(playerOrigin, team.location);
    const availablePosition = !position || team.positions.includes(position) || team.positions.includes("Any skater");
    const profilePositionCompatible = !demoProfiles.player ||
      team.positions.includes(demoProfiles.player.position) ||
      team.positions.includes("Any skater");
    const currentProfileCompatible = !demoProfiles.player ||
      (demoProfiles.player.interest !== "Just exploring" &&
        profilePositionCompatible &&
        (team.experience === "Any adult level" || team.experience === demoProfiles.player.level) &&
        scheduleFits(demoProfiles.player.availability, team.availability) &&
        distance <= Number(demoProfiles.player.travelKm));
    return (!location || team.location === location) &&
      availablePosition &&
      (!level || team.level === level) &&
      (!schedule || team.availability === schedule || (schedule === "Weeknights" && team.availability === "Weeknights & weekends") || (schedule === "Weekends" && team.availability === "Weeknights & weekends")) &&
      distance <= travelLimit &&
      currentProfileCompatible;
  });
  document.querySelector("#team-count").textContent = String(filtered.length).padStart(2, "0");
  document.querySelector("#team-grid").innerHTML = filtered.length
    ? filtered.map((team) => `
      <article class="team-card demo-card">
        <div class="team-card-top"><span class="team-badge ${team.badge || "badge-blue"}">${team.initials || "DM"}</span><span class="availability"><i></i> ${team.spots} open ${team.spots === 1 ? "spot" : "spots"}</span><span class="fictional-stamp">FICTIONAL</span></div>
        <div class="team-details"><span class="team-type">${team.level.toUpperCase()} · ADULT DEMO TEAM</span><h3>${team.name}</h3><p><span aria-hidden="true">⌖</span> ${team.location} <span class="detail-dot">·</span> <span aria-hidden="true">⏱</span> ${team.schedule}</p></div>
        <div class="team-tags">${team.positions.map((item) => `<span>${item}</span>`).join("")}<span>${team.experience}</span><span>${team.availability}</span></div>
        ${statusButton(team, "interest")}
      </article>`).join("")
    : '<p class="no-results">No fictional teams match those filters yet. Try another region, position, level, schedule, or travel range.</p>';
  bindActionButtons(document.querySelector("#team-grid"));
}

function renderPlayers() {
  const location = document.querySelector("#player-location-search").value;
  const position = document.querySelector("#player-position-search").value;
  const level = document.querySelector("#experience-search").value;
  const availability = document.querySelector("#player-availability-search").value;
  const interestFilter = document.querySelector("#player-interest-search").value;
  const travelMinimum = Number(document.querySelector("#player-travel-search").value) || 0;
  const teamOrigin = demoProfiles.team?.location || "North Valley";
  const teamSchedule = demoProfiles.team?.availability || "";
  const teamPosition = demoProfiles.team?.position || "";
  const teamExperience = demoProfiles.team?.experience || "";
  const filtered = playerList().filter((player) => {
    const distance = distanceBetween(teamOrigin, player.location);
    const interest = player.interest !== "Just exploring";
    const fitsCreatedTeam = !demoProfiles.team ||
      (interest &&
        (!teamPosition || teamPosition === "Any skater" || teamPosition === player.position) &&
        (!teamExperience || teamExperience === "Any adult level" || teamExperience === player.level) &&
        scheduleFits(player.availability, teamSchedule) &&
        distance <= Number(player.travelKm));
    return (!location || player.location === location) &&
      (!position || player.position === position) &&
      (!level || player.level === level) &&
      (!availability || player.availability === availability || player.availability === "Flexible schedule" || player.availability === "Weeknights & weekends") &&
      (!interestFilter || (interestFilter === "interested" ? player.interest !== "Just exploring" : player.interest === interestFilter)) &&
      player.travelKm >= travelMinimum &&
      player.adult &&
      fitsCreatedTeam;
  });
  document.querySelector("#player-count").textContent = String(filtered.length).padStart(2, "0");
  document.querySelector("#player-grid").innerHTML = filtered.length
    ? filtered.map((player) => `
      <article class="team-card demo-card player-card">
        <div class="team-card-top"><span class="team-badge ${player.badge || "badge-blue"}">${player.name.slice(-2)}</span><span class="fictional-stamp">FICTIONAL</span></div>
        <div class="team-details"><span class="team-type">${player.level.toUpperCase()} · ADULT DEMO PLAYER</span><h3>${player.name}</h3><p><span aria-hidden="true">⌖</span> ${player.location} <span class="detail-dot">·</span> ${player.position} · Age ${player.age} (18+)</p></div>
        <p class="player-note">${player.note || player.stats}</p>
        <div class="team-tags"><span>${player.stats}</span><span>${player.availability}</span><span>Up to ${player.travelKm} km</span><span>${player.interest}</span></div>
        <p class="last-confirmed">Fictional availability check-in: ${player.lastConfirmed}. A real version could ask players to reconfirm monthly.</p>
        ${statusButton(player, "invite")}
      </article>`).join("")
    : '<p class="no-results">No fictional players match those filters yet. Try another region, position, level, availability, or travel range.</p>';
  bindActionButtons(document.querySelector("#player-grid"));
}

function bindActionButtons(container) {
  container.querySelectorAll(".card-action").forEach((button) => {
    button.addEventListener("click", () => {
      const { action, id } = button.dataset;
      const key = `${action}:${id}`;
      const isActive = !actions.has(key);
      if (isActive) actions.add(key);
      else actions.delete(key);
      const entity = (action === "invite" ? playerList() : teamList()).find((item) => item.id === id);
      announce(`${isActive ? "Recorded" : "Removed"} mock ${action === "invite" ? "invite" : "interest"} for ${entity.name}. No real message was sent; this resets when you refresh.`);
      renderTeams();
      renderPlayers();
    });
  });
}

const teamSearch = document.querySelector("#team-search");
teamSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  renderTeams();
});
document.querySelector("#clear-team-filters").addEventListener("click", () => {
  teamSearch.reset();
  renderTeams();
  announce("Team filters reset. No real message was sent.");
});

const playerSearch = document.querySelector("#player-search");
playerSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPlayers();
});
document.querySelector("#clear-player-filters").addEventListener("click", () => {
  playerSearch.reset();
  renderPlayers();
  announce("Player filters reset. No real message was sent.");
});

function profilePresetValues(type, key) {
  return type === "player" ? playerPresets[key] : teamPresets[key];
}

function applyPreset(form, type, key) {
  const values = profilePresetValues(type, key);
  if (!values) return;
  Object.entries(values).forEach(([name, value]) => {
    form.elements[name].value = value;
  });
}

function profileDetails(profile, type) {
  if (type === "player") {
    return [
      ["Age / eligibility", `${profile.age} · adult eligible`],
      ["General location", profile.location],
      ["Position", profile.position],
      ["Highest level played", profile.level],
      ["Fictional statistics", profile.stats],
      ["Availability", profile.availability],
      ["Willing to travel", `Up to ${profile.travelKm} km`],
      ["Interest in a team", profile.interest],
      ["Last confirmed", `${profile.lastConfirmed} · fictional example`],
    ];
  }
  return [
    ["General location", profile.location],
    ["League level", profile.level],
    ["Schedule", profile.schedule],
    ["Positions needed", profile.position],
    ["Roster openings", `${profile.openings} open spots`],
    ["Desired player experience", profile.experience],
    ["Preferred availability", profile.availability],
  ];
}

function renderProfileResult(type) {
  const profile = demoProfiles[type];
  const result = document.querySelector(`[data-profile-result="${type}"]`);
  const title = type === "player" ? profile.name : profile.name;
  const detailMarkup = profileDetails(profile, type)
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");
  result.innerHTML = `
    <div class="profile-result-heading"><span class="fictional-stamp">FICTIONAL DEMO</span><span class="team-type">${type === "player" ? "PLAYER PROFILE" : "TEAM PROFILE"}</span></div>
    <h4>${title}</h4>
    <dl>${detailMarkup}</dl>
    ${type === "player" ? '<p class="monthly-note">In a real version, a player could be asked to reconfirm availability monthly. This is a fixed fictional example only.</p>' : ""}
    <div class="builder-form-actions"><button class="button button-outline profile-edit" type="button" data-profile-edit="${type}">Edit profile</button><button class="button button-outline profile-reset" type="button" data-profile-reset="${type}">Reset profile</button></div>
    <p class="profile-memory-note">Fictional prototype only. No account was created; this profile resets when the page is refreshed.</p>`;
  result.hidden = false;
  result.querySelector("[data-profile-edit]").addEventListener("click", () => editProfile(type));
  result.querySelector("[data-profile-reset]").addEventListener("click", () => resetProfile(type));
}

function editProfile(type) {
  const form = document.querySelector(`[data-profile-form="${type}"]`);
  const profile = demoProfiles[type];
  const entries = type === "player"
    ? { preset: profile.preset, location: profile.location, age: String(profile.age), position: profile.position, level: profile.level, stats: profile.stats, availability: profile.availability, travel: String(profile.travelKm), interest: profile.interest }
    : { preset: profile.preset, name: profile.name, location: profile.location, level: profile.level, schedule: profile.schedule, position: profile.position, openings: String(profile.openings), experience: profile.experience, availability: profile.availability };
  Object.entries(entries).forEach(([name, value]) => {
    form.elements[name].value = value;
  });
  form.dataset.editing = "true";
  document.querySelector(`[data-profile-result="${type}"]`).hidden = true;
  form.hidden = false;
  document.querySelector(`[data-builder-start="${type}"]`).hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetProfile(type) {
  demoProfiles[type] = null;
  actions.delete(type === "player" ? "invite:demo-player" : "interest:demo-team");
  const form = document.querySelector(`[data-profile-form="${type}"]`);
  form.reset();
  form.hidden = true;
  document.querySelector(`[data-builder-start="${type}"]`).hidden = false;
  document.querySelector(`[data-profile-result="${type}"]`).hidden = true;
  if (type === "player") renderTeams();
  else renderPlayers();
  announce(`The fictional ${type} profile was reset. No account was created.`);
}

document.querySelectorAll("[data-builder-start]").forEach((button) => {
  button.addEventListener("click", () => {
    const type = button.dataset.builderStart;
    const form = document.querySelector(`[data-profile-form="${type}"]`);
    if (!demoProfiles[type]) {
      form.reset();
      applyPreset(form, type, form.elements.preset.value);
    }
    form.hidden = false;
    button.hidden = true;
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

document.querySelectorAll("[data-preset]").forEach((preset) => {
  preset.addEventListener("change", () => {
    applyPreset(preset.closest("form"), preset.dataset.preset, preset.value);
  });
});

document.querySelectorAll("[data-profile-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = form.dataset.profileForm;
    const values = Object.fromEntries(new FormData(form).entries());
    if (type === "player") {
      demoProfiles.player = {
        id: "demo-player",
        name: "Demo Player",
        age: Number(values.age),
        adult: true,
        location: values.location,
        position: values.position,
        level: values.level,
        stats: values.stats,
        availability: values.availability,
        travelKm: Number(values.travel),
        interest: values.interest,
        lastConfirmed: confirmedForDemo,
        preset: values.preset,
        badge: "badge-blue",
      };
      renderTeams();
    } else {
      const initials = values.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
      demoProfiles.team = {
        id: "demo-team",
        name: values.name,
        initials,
        location: values.location,
        level: values.level,
        schedule: values.schedule,
        position: values.position,
        positions: values.position === "Any skater" ? ["Forward", "Defense", "Goalie"] : [values.position],
        openings: Number(values.openings),
        spots: Number(values.openings),
        experience: values.experience,
        availability: values.availability,
        preset: values.preset,
        badge: "badge-green",
      };
      renderPlayers();
    }
    delete form.dataset.editing;
    form.hidden = true;
    renderProfileResult(type);
    announce(`Your fictional ${type} profile is ready. It exists only in this page and resets on refresh.`);
  });
});

document.querySelectorAll(".builder-cancel").forEach((button) => {
  button.addEventListener("click", () => {
    const form = button.closest("form");
    const type = form.dataset.profileForm;
    form.hidden = true;
    if (form.dataset.editing && demoProfiles[type]) {
      delete form.dataset.editing;
      document.querySelector(`[data-profile-result="${type}"]`).hidden = false;
    } else {
      document.querySelector(`[data-builder-start="${type}"]`).hidden = false;
    }
  });
});

function updateSimulation() {
  const playerTotal = Number(document.querySelector("#player-volume").value);
  const teamTotal = Number(document.querySelector("#team-volume").value);
  const pairings = playerTotal * teamTotal;
  document.querySelector("#player-volume-output").value = playerTotal;
  document.querySelector("#team-volume-output").value = teamTotal;
  document.querySelector("#team-options").value = playerTotal.toLocaleString();
  document.querySelector("#player-options").value = teamTotal.toLocaleString();
  document.querySelector("#pairing-total").value = pairings.toLocaleString();
  document.querySelector("#pairing-meter").style.width = `${(pairings / 2400) * 100}%`;
}

document.querySelectorAll("#player-volume, #team-volume").forEach((slider) => {
  slider.addEventListener("input", updateSimulation);
});
document.querySelector("#reset-simulation").addEventListener("click", () => {
  document.querySelector("#player-volume").value = 24;
  document.querySelector("#team-volume").value = 8;
  updateSimulation();
  announce("Simulation reset to 24 suitable fictional players and 8 suitable fictional teams.");
});

document.querySelector("#reset-demo").addEventListener("click", () => {
  actions.clear();
  renderTeams();
  renderPlayers();
  announce("Mock actions cleared. All demo state remains in page memory only.");
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.querySelector(".main-nav").classList.toggle("open", isOpen);
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.querySelector(".main-nav").classList.remove("open");
  });
});

renderTeams();
renderPlayers();
updateSimulation();
