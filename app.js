const dialog = document.querySelector("#signup-dialog");
const signupForm = document.querySelector("#signup-form");
const formMessage = document.querySelector("#form-message");
const accountTabs = [...document.querySelectorAll(".account-tab")];
const teamFields = document.querySelector(".team-fields");
const playerFields = document.querySelector(".player-fields");
const teamNameInput = signupForm.elements.teamName;
const lookingForInput = signupForm.elements.lookingFor;
let accountType = "player";

function setAccountType(type) {
  accountType = type;
  accountTabs.forEach((tab) => {
    const active = tab.dataset.accountType === type;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  const isTeam = type === "team";
  playerFields.hidden = isTeam;
  teamFields.hidden = !isTeam;
  signupForm.elements.position.required = !isTeam;
  signupForm.elements.experience.required = !isTeam;
  teamNameInput.required = isTeam;
  lookingForInput.required = isTeam;
  document.querySelector("#dialog-title").innerHTML = isTeam
    ? "Let’s build your<br><span>next lineup.</span>"
    : "Let’s get you<br><span>in the game.</span>";
  formMessage.hidden = true;
}

function openSignup(type = "player") {
  setAccountType(type);
  if (!dialog.open) dialog.showModal();
  formMessage.hidden = true;
}

document.querySelectorAll("[data-open-signup]").forEach((button) => {
  button.addEventListener("click", () => openSignup(button.dataset.openSignup));
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
accountTabs.forEach((tab) => {
  tab.addEventListener("click", () => setAccountType(tab.dataset.accountType));
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!signupForm.reportValidity()) return;

  const values = Object.fromEntries(new FormData(signupForm).entries());
  const profile = {
    accountType,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    location: values.location.trim(),
    ...(accountType === "player"
      ? { position: values.position, experience: values.experience }
      : { teamName: values.teamName.trim(), lookingFor: values.lookingFor }),
    createdAt: new Date().toISOString(),
  };

  try {
    const profiles = JSON.parse(localStorage.getItem("bench-match-profiles") || "[]");
    if (!Array.isArray(profiles)) throw new Error("Saved profile data is invalid.");
    profiles.push(profile);
    localStorage.setItem("bench-match-profiles", JSON.stringify(profiles));
    formMessage.classList.remove("error");
    formMessage.textContent = `You’re on the roster, ${profile.firstName}! Your ${accountType} profile has been saved in this browser. Bench Match is a demo, so no team has been notified.`;
    formMessage.hidden = false;
    signupForm.reset();
  } catch (error) {
    console.error("Could not save the Bench Match profile.", error);
    formMessage.classList.add("error");
    formMessage.textContent = "We couldn’t save your profile in this browser. Check your browser storage settings and try again.";
    formMessage.hidden = false;
  }
});

const searchForm = document.querySelector("#team-search");
const locationSearch = document.querySelector("#location-search");
const positionSearch = document.querySelector("#position-search");
const teamCards = [...document.querySelectorAll(".team-card")];
const listingCount = document.querySelector("#listing-count");
const noResults = document.querySelector("#no-results");

function filterTeams() {
  const location = locationSearch.value.trim().toLowerCase();
  const position = positionSearch.value.toLowerCase();
  let visibleCount = 0;

  teamCards.forEach((card) => {
    const matchesLocation = !location || card.dataset.location.includes(location);
    const matchesPosition = !position || card.dataset.positions.split(" ").includes(position);
    const visible = matchesLocation && matchesPosition;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  listingCount.textContent = String(visibleCount).padStart(2, "0");
  noResults.hidden = visibleCount > 0;
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterTeams();
  document.querySelector("#teams").scrollIntoView({ behavior: "smooth", block: "start" });
});
positionSearch.addEventListener("change", filterTeams);
document.querySelector("#clear-search").addEventListener("click", () => {
  searchForm.reset();
  filterTeams();
});
document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.classList.toggle("saved");
    button.textContent = isSaved ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(isSaved));
  });
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.querySelector(".main-nav").classList.toggle("open", isOpen);
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    document.querySelector(".main-nav").classList.remove("open");
  });
});
