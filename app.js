const confirmedForDemo = "1 Dec 2026";
const teams = [
  { id: "timberline", name: "Timberline HC", initials: "TH", location: "North Valley", level: "Adult recreational", positions: ["Forward", "Defense"], gameDay: "Tuesday", gameTime: "Late evening", experience: "Any adult level", spots: 3, badge: "badge-blue" },
  { id: "pine-pioneers", name: "Pine Lake Pioneers", initials: "PP", location: "Pine Lake", level: "Adult intermediate", positions: ["Forward", "Goalie"], gameDay: "Thursday", gameTime: "Late evening", experience: "Adult intermediate", spots: 2, badge: "badge-orange" },
  { id: "cedar-frost", name: "Cedar County Frost", initials: "CF", location: "Cedar County", level: "Adult competitive", positions: ["Defense", "Goalie"], gameDay: "Sunday", gameTime: "Afternoon", experience: "Senior AAA", spots: 4, badge: "badge-green" },
  { id: "ridge-rovers", name: "Ridge District Rovers", initials: "RR", location: "Ridge District", level: "Adult intermediate", positions: ["Forward", "Defense", "Goalie"], gameDay: "Wednesday", gameTime: "Early evening", experience: "Any adult level", spots: 2, badge: "badge-blue" },
  { id: "lake-lumber", name: "Lake Lumberjacks", initials: "LL", location: "Pine Lake", level: "Adult recreational", positions: ["Forward", "Goalie"], gameDay: "Friday", gameTime: "Late evening", experience: "Adult recreational", spots: 5, badge: "badge-orange" },
  { id: "north-storm", name: "North Valley Storm", initials: "NS", location: "North Valley", level: "Senior AAA", positions: ["Forward", "Defense"], gameDay: "Saturday", gameTime: "Early evening", experience: "AAA", spots: 1, badge: "badge-green" },
  { id: "ridge-maulers", name: "Ridge District Maulers", initials: "RM", location: "Ridge District", level: "Adult competitive", positions: ["Forward", "Goalie"], gameDay: "Monday", gameTime: "Late evening", experience: "AAA", spots: 2, badge: "badge-blue" },
];

const players = [
  { id: "skater-01", name: "Skater 01", age: 24, adult: true, position: "Forward", location: "North Valley", level: "AAA", stats: "18 GP · 6 G · 9 A", availabilityDays: ["Monday", "Tuesday", "Thursday"], travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Quick first step · Monday, Tuesday & Thursday", badge: "badge-blue" },
  { id: "skater-02", name: "Skater 02", age: 31, adult: true, position: "Goalie", location: "Pine Lake", level: "Junior A", stats: "Goalie demo · 12 GP · .908 SV%", availabilityDays: ["Tuesday", "Thursday", "Saturday"], travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Calm in the crease · flexible schedule", badge: "badge-orange" },
  { id: "skater-03", name: "Skater 03", age: 42, adult: true, position: "Defense", location: "Cedar County", level: "Senior AAA", stats: "22 GP · 2 G · 11 A", availabilityDays: ["Friday", "Saturday", "Sunday"], travelKm: 50, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Left shot · likes a physical game", badge: "badge-green" },
  { id: "skater-04", name: "Skater 04", age: 29, adult: true, position: "Forward", location: "Ridge District", level: "Major Junior (QMJHL)", stats: "Stats not shared", availabilityDays: ["Wednesday", "Saturday"], travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Playmaker · available on select nights", badge: "badge-orange" },
  { id: "skater-05", name: "Skater 05", age: 35, adult: true, position: "Defense", location: "North Valley", level: "B or below", stats: "22 GP · 2 G · 11 A", availabilityDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], travelKm: 25, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Defensive-minded · several weeknights open", badge: "badge-blue" },
  { id: "skater-06", name: "Skater 06", age: 27, adult: true, position: "Goalie", location: "Cedar County", level: "Semi-professional", stats: "Goalie demo · 12 GP · .908 SV%", availabilityDays: ["Saturday", "Sunday"], travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Technical style · weekend availability", badge: "badge-green" },
  { id: "skater-07", name: "Skater 07", age: 22, adult: true, position: "Forward", location: "Pine Lake", level: "A", stats: "14 GP · 4 G · 5 A", availabilityDays: ["Tuesday", "Friday"], travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Developing two-way game · available twice weekly", badge: "badge-orange" },
  { id: "skater-08", name: "Skater 08", age: 26, adult: true, position: "Defense", location: "Ridge District", level: "AA", stats: "20 GP · 3 G · 8 A", availabilityDays: ["Monday", "Wednesday", "Saturday"], travelKm: 100, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Mobile defense · broad travel range", badge: "badge-blue" },
  { id: "skater-09", name: "Skater 09", age: 30, adult: true, position: "Goalie", location: "North Valley", level: "Junior B", stats: "Goalie demo · 16 GP · .901 SV%", availabilityDays: ["Monday", "Thursday"], travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Steady goalie · prefers early starts", badge: "badge-green" },
  { id: "skater-10", name: "Skater 10", age: 33, adult: true, position: "Defense", location: "Pine Lake", level: "Major team", stats: "21 GP · 5 G · 12 A", availabilityDays: ["Friday", "Saturday"], travelKm: 100, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Veteran blue-liner · Friday or Saturday", badge: "badge-orange" },
  { id: "skater-11", name: "Skater 11", age: 37, adult: true, position: "Forward", location: "Cedar County", level: "Senior A", stats: "19 GP · 7 G · 10 A", availabilityDays: ["Wednesday", "Sunday"], travelKm: 100, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Experienced center · midweek or Sunday", badge: "badge-green" },
  { id: "skater-12", name: "Skater 12", age: 28, adult: true, position: "Forward", location: "Ridge District", level: "Professional", stats: "Stats not shared", availabilityDays: ["Tuesday", "Thursday"], travelKm: 100, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Former pro · open to the right adult team", badge: "badge-blue" },
  { id: "skater-13", name: "Skater 13", age: 25, adult: true, position: "Defense", location: "North Valley", level: "College / university", stats: "18 GP · 1 G · 7 A", availabilityDays: ["Monday", "Wednesday", "Friday"], travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Recently graduated · available weeknights", badge: "badge-orange" },
  { id: "skater-14", name: "Skater 14", age: 40, adult: true, position: "Forward", location: "Pine Lake", level: "No organized experience", stats: "Stats not shared", availabilityDays: ["Saturday", "Sunday"], travelKm: 25, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "New to organized hockey · keen to learn", badge: "badge-green" },
  { id: "skater-15", name: "Skater 15", age: 36, adult: true, position: "Forward", location: "Cedar County", level: "Adult recreational", stats: "14 GP · 5 G · 4 A", availabilityDays: ["Thursday", "Sunday"], travelKm: 25, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Recreational league experience · Sunday availability", badge: "badge-blue" },
  { id: "skater-16", name: "Skater 16", age: 32, adult: true, position: "Defense", location: "Ridge District", level: "Adult intermediate", stats: "18 GP · 2 G · 8 A", availabilityDays: ["Monday", "Wednesday"], travelKm: 50, interest: "Open to the right fit", lastConfirmed: confirmedForDemo, note: "Intermediate adult league · steady two-way play", badge: "badge-orange" },
  { id: "skater-17", name: "Skater 17", age: 29, adult: true, position: "Goalie", location: "North Valley", level: "Adult competitive", stats: "Goalie demo · 20 GP · .914 SV%", availabilityDays: ["Tuesday", "Friday"], travelKm: 50, interest: "Actively looking", lastConfirmed: confirmedForDemo, note: "Competitive adult league · Tuesday or Friday", badge: "badge-green" },
];

const ruralDistances = {
  "North Valley": { "North Valley": 0, "Pine Lake": 32, "Cedar County": 74, "Ridge District": 46, "Any rural region": 0 },
  "Pine Lake": { "North Valley": 32, "Pine Lake": 0, "Cedar County": 58, "Ridge District": 81, "Any rural region": 0 },
  "Cedar County": { "North Valley": 74, "Pine Lake": 58, "Cedar County": 0, "Ridge District": 65, "Any rural region": 0 },
  "Ridge District": { "North Valley": 46, "Pine Lake": 81, "Cedar County": 65, "Ridge District": 0, "Any rural region": 0 },
  "Any rural region": { "North Valley": 0, "Pine Lake": 0, "Cedar County": 0, "Ridge District": 0, "Any rural region": 0 },
};

const playerPresets = {
  versatile: { location: "North Valley", age: "24", position: "Forward", level: "AAA", stats: "18 GP · 6 G · 9 A", availabilityDays: ["Monday", "Tuesday", "Thursday"], travel: "50", interest: "Actively looking" },
  weekend: { location: "Pine Lake", age: "31", position: "Goalie", level: "Junior A", stats: "Goalie demo · 12 GP · .908 SV%", availabilityDays: ["Tuesday", "Thursday", "Saturday"], travel: "100", interest: "Actively looking" },
  returning: { location: "Cedar County", age: "42", position: "Defense", level: "Senior AAA", stats: "22 GP · 2 G · 11 A", availabilityDays: ["Friday", "Saturday", "Sunday"], travel: "50", interest: "Open to the right fit" },
};

const teamPresets = {
  timber: { name: "Timberline HC", location: "North Valley", level: "Adult recreational", gameDay: "Tuesday", position: "Forward", openings: "3", experience: "Any adult level", gameTime: "Late evening" },
  lake: { name: "Pine Lake Pioneers", location: "Pine Lake", level: "Adult intermediate", gameDay: "Thursday", position: "Goalie", openings: "2", experience: "Junior A", gameTime: "Late evening" },
  cedar: { name: "Cedar County Frost", location: "Cedar County", level: "Adult competitive", gameDay: "Sunday", position: "Defense", openings: "4", experience: "Senior AAA", gameTime: "Afternoon" },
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
  return Array.isArray(playerAvailability) && playerAvailability.includes(teamAvailability);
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
  const gameDay = document.querySelector("#team-schedule-search").value;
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
        scheduleFits(demoProfiles.player.availabilityDays, team.gameDay) &&
        distance <= Number(demoProfiles.player.travelKm));
    return (!location || team.location === location) &&
      availablePosition &&
      (!level || team.level === level) &&
      (!gameDay || team.gameDay === gameDay) &&
      distance <= travelLimit &&
      currentProfileCompatible;
  });
  document.querySelector("#team-count").textContent = String(filtered.length).padStart(2, "0");
  document.querySelector("#team-grid").innerHTML = filtered.length
    ? filtered.map((team) => `
      <article class="team-card demo-card">
        <div class="team-card-top"><span class="team-badge ${team.badge || "badge-blue"}">${team.initials || "DM"}</span><span class="availability"><i></i> ${team.spots} open ${team.spots === 1 ? "spot" : "spots"}</span><span class="fictional-stamp">FICTIONAL</span></div>
        <div class="team-details"><span class="team-type">${team.level.toUpperCase()} · ADULT DEMO TEAM</span><h3>${team.name}</h3><p><span aria-hidden="true">⌖</span> ${team.location} <span class="detail-dot">·</span> <span aria-hidden="true">⏱</span> ${team.gameDay} · ${team.gameTime}</p></div>
        <div class="team-tags">${team.positions.map((item) => `<span>${item}</span>`).join("")}<span>Seeking: ${team.experience}</span></div>
        ${statusButton(team, "interest")}
      </article>`).join("")
    : '<p class="no-results">No fictional teams match those filters yet. Try another region, position, level, schedule, or travel range.</p>';
  bindActionButtons(document.querySelector("#team-grid"));
}

function renderPlayers() {
  const location = document.querySelector("#player-location-search").value;
  const position = document.querySelector("#player-position-search").value;
  const level = document.querySelector("#experience-search").value;
  const gameDay = document.querySelector("#player-availability-search").value;
  const interestFilter = document.querySelector("#player-interest-search").value;
  const travelMinimum = Number(document.querySelector("#player-travel-search").value) || 0;
  const teamOrigin = demoProfiles.team?.location || "North Valley";
  const teamGameDay = demoProfiles.team?.gameDay || "";
  const teamPosition = demoProfiles.team?.position || "";
  const teamExperience = demoProfiles.team?.experience || "";
  const filtered = playerList().filter((player) => {
    const distance = distanceBetween(teamOrigin, player.location);
    const interest = player.interest !== "Just exploring";
    const fitsCreatedTeam = !demoProfiles.team ||
      (interest &&
        (!teamPosition || teamPosition === "Any skater" || teamPosition === player.position) &&
        (!teamExperience || teamExperience === "Any adult level" || teamExperience === player.level) &&
        scheduleFits(player.availabilityDays, teamGameDay) &&
        distance <= Number(player.travelKm));
    return (!location || player.location === location) &&
      (!position || player.position === position) &&
      (!level || player.level === level) &&
      (!gameDay || player.availabilityDays.includes(gameDay)) &&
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
        <div class="team-tags"><span>${player.stats}</span><span>${player.availabilityDays.join(", ")}</span><span>Up to ${player.travelKm} km</span><span>${player.interest}</span></div>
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
    if (Array.isArray(value)) {
      form.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
        input.checked = value.includes(input.value);
      });
    } else {
      form.elements[name].value = value;
    }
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
      ["Available game nights", profile.availabilityDays.join(", ")],
      ["Willing to travel", `Up to ${profile.travelKm} km`],
      ["Interest in a team", profile.interest],
      ["Last confirmed", `${profile.lastConfirmed} · fictional example`],
    ];
  }
  return [
    ["General location", profile.location],
    ["League level", profile.level],
    ["Game night & time", `${profile.gameDay} · ${profile.gameTime}`],
    ["Positions needed", profile.position],
    ["Roster openings", `${profile.openings} open spots`],
    ["Desired player experience", profile.experience],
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
    ? { preset: profile.preset, location: profile.location, age: String(profile.age), position: profile.position, level: profile.level, stats: profile.stats, availabilityDays: profile.availabilityDays, travel: String(profile.travelKm), interest: profile.interest }
    : { preset: profile.preset, name: profile.name, location: profile.location, level: profile.level, gameDay: profile.gameDay, gameTime: profile.gameTime, position: profile.position, openings: String(profile.openings), experience: profile.experience };
  Object.entries(entries).forEach(([name, value]) => {
    if (Array.isArray(value)) {
      form.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
        input.checked = value.includes(input.value);
      });
    } else {
      form.elements[name].value = value;
    }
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
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());
    if (type === "player") {
      const availabilityDays = formData.getAll("availabilityDays");
      if (!availabilityDays.length) {
        announce("Choose at least one available game night for the fictional player profile.");
        form.querySelector('input[name="availabilityDays"]').focus();
        return;
      }
      demoProfiles.player = {
        id: "demo-player",
        name: "Demo Player",
        age: Number(values.age),
        adult: true,
        location: values.location,
        position: values.position,
        level: values.level,
        stats: values.stats,
        availabilityDays,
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
        gameDay: values.gameDay,
        gameTime: values.gameTime,
        position: values.position,
        positions: values.position === "Any skater" ? ["Forward", "Defense", "Goalie"] : [values.position],
        openings: Number(values.openings),
        spots: Number(values.openings),
        experience: values.experience,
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
