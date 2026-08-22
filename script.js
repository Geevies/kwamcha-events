// Add future trials here. Set status to "open" and paste the form's public
// /viewform URL to automatically enable its Google Forms RSVP button.
const events = [
  {
    id: "sedantis",
    title: "Escape from Sedantis",
    type: "Combat / Survival",
    experiencedTime: "One week",
    realTime: "Four hours",
    status: "archived",
    statusLabel: "Archived",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfwQiLdIz00XGXyYE6Drs2vu2pbOfODkIj6rSezFPHSv35v7A/viewform",
    description: "Assume the role of a combat tunneler and fight your way from the core of Sedantis to the surface in time to escape aboard one of the hiveships.\n\nHone your senses, grow strong bonds with your fellow Vaurca, and gain an appreciation for the sacrifices the warriors of old made for those who came after.",
    rules: ["Please be respectful to each other.", "No infighting.", "Warriors, please let the Workers have some fun."]
  },
  {
    id: "bursa",
    title: "Battle for Bursa",
    type: "Combat / Strategy",
    experiencedTime: "Two weeks",
    realTime: "Six hours",
    status: "archived",
    statusLabel: "Archived",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScCCZvFdN6jOgl9qvWJwmECh_fVqk04qzhVll_mDt5Q6xyxPw/viewform",
    description: "Assume the role of a human Elyran soldier in a squad led by Touyl. Shelter in place, survive the Lii'drane incursion, then launch a counter-offensive to eliminate the Relay-Queen.\n\nWarriors serve as infantry and heavy-weapons crews. Workers serve as combat medics and sappers. Learn the limits of the human body, the tactics of the Lii'drane, and the fundamentals of resisting an invading force.",
    rules: ["Please be respectful to each other.", "No infighting.", "Please share your weapons with the Workers this time."]
  },
  {
    id: "test",
    title: "Test",
    type: "Test / Event",
    experiencedTime: "Three days",
    realTime: "Five hours",
    status: "open",
    statusLabel: "RSVP open",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfOhA6Ob2vKjrm-yqjgu1Cdyz4uCdoWOGcbXJyowdOIZe2K_g/viewform?usp=publish-editor",
    description: "Lorem ipsum.",
    rules: ["Please be respectful to each other.", "No infighting.", "Please report any bugs."]
  }
];

const list = document.querySelector("#event-list");
const dialog = document.querySelector("#event-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector(".dialog-close");

events.forEach((event, index) => {
  const card = document.createElement("button");
  card.className = `event-card ${event.status}`;
  card.type = "button";
  card.dataset.eventId = event.id;
  card.setAttribute("aria-label", `Open briefing for ${event.title}`);
  card.innerHTML = `
    <span class="event-number">${String(index + 1).padStart(2, "0")}</span>
    <h3 class="event-title">${event.title}</h3>
    <span class="event-meta"><span>◈ ${event.type}</span><span>◷ ${event.realTime}</span></span>
    <span class="event-status ${event.status}">${event.statusLabel}</span>
    <span class="event-arrow" aria-hidden="true">↗</span>`;
  list.appendChild(card);
});

function openBriefing(event) {
  const isOpen = event.status === "open";
  const embedUrl = event.formUrl ? `${event.formUrl.split("?")[0]}?embedded=true` : "";
  const embeddedForm = isOpen && embedUrl
    ? `<section class="embedded-rsvp" aria-labelledby="rsvp-title">
        <div class="embedded-rsvp-heading">
          <div><span>Secure registration</span><h3 id="rsvp-title">Reserve your place</h3></div>
          <a href="${event.formUrl}" target="_blank" rel="noopener">Open form in a new tab ↗</a>
        </div>
        <iframe src="${embedUrl}" title="RSVP for ${event.title}" loading="lazy">Loading RSVP form…</iframe>
      </section>`
    : "";
  const action = isOpen
    ? ""
    : `<button class="button button-disabled" type="button" disabled>This trial is archived</button>`;
  dialogContent.innerHTML = `
    <div class="dialog-hero"><p class="dialog-kicker">Vedhra simulation / ${event.type}</p><h2 id="dialog-title">${event.title}</h2></div>
    <div class="dialog-body">
      <p class="dialog-summary">${event.description}</p>
      <div class="dialog-facts">
        <div><span>Experienced time</span><strong>${event.experiencedTime}</strong></div>
        <div><span>Real time</span><strong>${event.realTime}</strong></div>
        <div><span>Registration</span><strong>${event.statusLabel}</strong></div>
      </div>
      <div class="dialog-rules"><h3>Rules of engagement</h3><ol>${event.rules.map(rule => `<li>${rule}</li>`).join("")}</ol></div>
      ${embeddedForm}
      <div class="dialog-actions">
        ${action}
        <p class="dialog-note">Hosted by Ta'Akaix'Kwamcha K'lax<br>of the Vedhra brood</p>
      </div>
    </div>`;
  dialog.showModal();
}

list.addEventListener("click", (event) => {
  const card = event.target.closest(".event-card");
  if (!card) return;
  openBriefing(events.find(item => item.id === card.dataset.eventId));
});
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});
