const teams = [
  { id: "northwood", name: "Northwood Night Owls", initials: "NO", region: "North Rink", level: "Recreational", positions: ["Forward", "Defense"], schedule: "Tuesday · 8:10 PM", spots: 3, badge: "badge-blue" },
  { id: "ice-cats", name: "Ice Cats", initials: "IC", region: "East Rink", level: "Intermediate", positions: ["Forward", "Goalie"], schedule: "Thursday · 9:00 PM", spots: 2, badge: "badge-orange" },
  { id: "breakaway", name: "Breakaway Club", initials: "BC", region: "West Rink", level: "Competitive", positions: ["Defense", "Goalie"], schedule: "Sunday · 3:30 PM", spots: 4, badge: "badge-green" },
  { id: "blue-line", name: "Blue Line Bandits", initials: "BB", region: "North Rink", level: "Intermediate", positions: ["Forward", "Defense", "Goalie"], schedule: "Wednesday · 7:40 PM", spots: 2, badge: "badge-blue" },
  { id: "puck-luck", name: "Puck Luck", initials: "PL", region: "South Rink", level: "Recreational", positions: ["Forward", "Goalie"], schedule: "Friday · 8:30 PM", spots: 5, badge: "badge-orange" },
  { id: "frostbite", name: "Frostbite Flyers", initials: "FF", region: "East Rink", level: "Competitive", positions: ["Forward", "Defense"], schedule: "Saturday · 6:20 PM", spots: 1, badge: "badge-green" },
];

const players = [
  { id: "skater-01", name: "Skater 01", position: "Forward", region: "North Rink", level: "Recreational", note: "Quick first step · weeknight availability", badge: "badge-blue" },
  { id: "skater-02", name: "Skater 02", position: "Goalie", region: "East Rink", level: "Intermediate", note: "Calm in the crease · flexible schedule", badge: "badge-orange" },
  { id: "skater-03", name: "Skater 03", position: "Defense", region: "West Rink", level: "Competitive", note: "Left shot · likes a physical game", badge: "badge-green" },
  { id: "skater-04", name: "Skater 04", position: "Forward", region: "South Rink", level: "Intermediate", note: "Playmaker · available on Fridays", badge: "badge-orange" },
  { id: "skater-05", name: "Skater 05", position: "Defense", region: "North Rink", level: "Recreational", note: "Defensive-minded · new to the area", badge: "badge-blue" },
  { id: "skater-06", name: "Skater 06", position: "Goalie", region: "West Rink", level: "Competitive", note: "Technical style · weekend availability", badge: "badge-green" },
];

const actionStorageKey = "bench-match-demo-actions";
const actionStatus = document.querySelector("#action-status");
let actions = {};
let statusTimer;

function announce(message) {
  actionStatus.textContent = message;
  actionStatus.hidden = false;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    actionStatus.hidden = true;
  }, 5000);
}

try {
  const savedActions = JSON.parse(localStorage.getItem(actionStorageKey) || "{}");
  if (savedActions && typeof savedActions === "object" && !Array.isArray(savedActions)) {
    actions = savedActions;
  }
} catch (error) {
  console.error("Could not read Bench Match demo actions.", error);
  announce("Saved demo actions could not be read. You can still try mock actions during this visit.");
}

function saveActions() {
  try {
    localStorage.setItem(actionStorageKey, JSON.stringify(actions));
    return true;
  } catch (error) {
    console.error("Could not save the Bench Match demo action.", error);
    announce("This mock action is active for this visit, but browser storage is unavailable so it could not be saved.");
    return false;
  }
}

function statusButton(entity, actionType) {
  const key = `${actionType}:${entity.id}`;
  const isActive = Boolean(actions[key]);
  const inviteAction = actionType === "invite";
  const label = isActive
    ? inviteAction ? "Invited (mock) · Undo" : "Interested (mock) · Undo"
    : inviteAction ? "Send mock invite" : "Show interest (mock)";
  return `<button class="button ${isActive ? "button-confirmed" : "button-dark"} card-action" type="button" data-action="${actionType}" data-id="${entity.id}" aria-pressed="${isActive}">${label}</button>`;
}

function renderTeams() {
  const location = document.querySelector("#location-search").value.trim().toLowerCase();
  const position = document.querySelector("#position-search").value;
  const level = document.querySelector("#team-level-search").value;
  const filtered = teams.filter((team) =>
    (!location || `${team.region} ${team.name}`.toLowerCase().includes(location)) &&
    (!position || team.positions.includes(position)) &&
    (!level || team.level === level)
  );
  document.querySelector("#team-count").textContent = String(filtered.length).padStart(2, "0");
  document.querySelector("#team-grid").innerHTML = filtered.length
    ? filtered.map((team) => `
      <article class="team-card demo-card">
        <div class="team-card-top"><span class="team-badge ${team.badge}">${team.initials}</span><span class="availability"><i></i> ${team.spots} open ${team.spots === 1 ? "spot" : "spots"}</span><span class="fictional-stamp">FICTIONAL</span></div>
        <div class="team-details"><span class="team-type">${team.level.toUpperCase()} · DEMO TEAM</span><h3>${team.name}</h3><p><span aria-hidden="true">⌖</span> ${team.region} <span class="detail-dot">·</span> <span aria-hidden="true">⏱</span> ${team.schedule}</p></div>
        <div class="team-tags">${team.positions.map((item) => `<span>${item}</span>`).join("")}<span>${team.level}</span></div>
        ${statusButton(team, "interest")}
      </article>`).join("")
    : '<p class="no-results">No fictional teams match these filters. Change a filter or reset the demo.</p>';
  bindActionButtons();
}

function renderPlayers() {
  const location = document.querySelector("#player-location-search").value.trim().toLowerCase();
  const position = document.querySelector("#player-position-search").value;
  const level = document.querySelector("#experience-search").value;
  const filtered = players.filter((player) =>
    (!location || `${player.region} ${player.name}`.toLowerCase().includes(location)) &&
    (!position || player.position === position) &&
    (!level || player.level === level)
  );
  document.querySelector("#player-count").textContent = String(filtered.length).padStart(2, "0");
  document.querySelector("#player-grid").innerHTML = filtered.length
    ? filtered.map((player) => `
      <article class="team-card demo-card player-card">
        <div class="team-card-top"><span class="team-badge ${player.badge}">${player.name.slice(-2)}</span><span class="fictional-stamp">FICTIONAL</span></div>
        <div class="team-details"><span class="team-type">${player.level.toUpperCase()} · DEMO PLAYER</span><h3>${player.name}</h3><p><span aria-hidden="true">⌖</span> ${player.region} <span class="detail-dot">·</span> ${player.position}</p></div>
        <p class="player-note">${player.note}</p>
        <div class="team-tags"><span>${player.position}</span><span>${player.level}</span></div>
        ${statusButton(player, "invite")}
      </article>`).join("")
    : '<p class="no-results">No fictional players match these filters. Change a filter or reset the demo.</p>';
  bindActionButtons();
}

function bindActionButtons() {
  document.querySelectorAll(".card-action").forEach((button) => {
    button.addEventListener("click", () => {
      const { action, id } = button.dataset;
      const key = `${action}:${id}`;
      const isActive = !actions[key];
      if (isActive) actions[key] = true;
      else delete actions[key];
      saveActions();
      const entity = (action === "invite" ? players : teams).find((item) => item.id === id);
      const actionLabel = action === "invite" ? "mock invite" : "mock interest";
      announce(`${isActive ? "Recorded" : "Removed"} ${actionLabel} for ${entity.name}. This is a fictional demo action; no real message was sent.`);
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
  announce("Team filters reset.");
});

const playerSearch = document.querySelector("#player-search");
playerSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPlayers();
});
document.querySelector("#clear-player-filters").addEventListener("click", () => {
  playerSearch.reset();
  renderPlayers();
  announce("Player filters reset.");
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
  announce("Network-effects simulation reset to 24 fictional players and 8 fictional teams.");
});

document.querySelector("#reset-demo").addEventListener("click", () => {
  actions = {};
  saveActions();
  renderTeams();
  renderPlayers();
  announce("Mock interests and invites have been cleared from this browser.");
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
