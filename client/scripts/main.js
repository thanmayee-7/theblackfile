
import { CASE001 } from "./data/case001.js";

/* =========================================================
   THE BLACK FILE
   Case 001 — The Vanishing Hour
   Main application controller
   ========================================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const byId = (id) => document.getElementById(id);

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Storage unavailable:", error);
  }
}

/* =========================================================
   STATE
   ========================================================= */

const STORAGE_KEY = "blackFile.case001.state";

const savedState = readStorage(STORAGE_KEY, {});

const state = {
  currentScreen: "entrance",
  currentView: "office",
  currentLocation: "room307",

  collectedEvidence: new Set(
    Array.isArray(savedState.collectedEvidence)
      ? savedState.collectedEvidence
      : []
  ),

  unlockedLocations: new Set([
    ...CASE001.locations
      .filter((location) => location.unlocked)
      .map((location) => location.id),

    ...(Array.isArray(savedState.unlockedLocations)
      ? savedState.unlockedLocations
      : [])
  ]),

  inspectedObjects: new Set(
    Array.isArray(savedState.inspectedObjects)
      ? savedState.inspectedObjects
      : []
  ),

  accepted: Boolean(savedState.accepted)
};

const evidenceByObject = new Map(
  CASE001.evidence.map((item) => [item.objectId, item])
);

function saveState() {
  writeStorage(STORAGE_KEY, {
    collectedEvidence: [...state.collectedEvidence],
    unlockedLocations: [...state.unlockedLocations],
    inspectedObjects: [...state.inspectedObjects],
    accepted: state.accepted
  });
}

/* =========================================================
   NOTIFICATIONS
   ========================================================= */

function notify(message) {
  const notification = byId("notification");

  if (!notification) {
    console.info(message);
    return;
  }

  notification.textContent = message;
  notification.classList.add("show");

  clearTimeout(notify.timeout);

  notify.timeout = setTimeout(() => {
    notification.classList.remove("show");
  }, 2800);
}

/* =========================================================
   SCREEN NAVIGATION
   IMPORTANT: entrance uses id="entrance", NOT
   id="entrance-screen".
   ========================================================= */

function showScreen(screenName) {
  const screenIds = {
    entrance: "entrance",
    letter: "letter-screen",
    bureau: "bureau-screen"
  };

  const targetId = screenIds[screenName];

  if (!targetId) {
    console.error("Unknown screen:", screenName);
    return;
  }

  const target = byId(targetId);

  if (!target) {
    console.error("Screen element not found:", targetId);
    return;
  }

  $$(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });

  target.classList.add("active");
  state.currentScreen = screenName;
}

function showView(viewName) {
  const target = byId(`${viewName}-view`);

  if (!target) {
    console.error("View not found:", `${viewName}-view`);
    return;
  }

  $$(".workspace .view").forEach((view) => {
    view.classList.remove("active");
  });

  target.classList.add("active");

  $$(".nav-item[data-view]").forEach((item) => {
    item.classList.toggle(
      "active",
      item.dataset.view === viewName
    );
  });

  const breadcrumb = byId("breadcrumb-current");

  const labels = {
    office: "Private Office",
    archive: "Case Archive",
    dossier: "Case Dossier",
    evidence: "Evidence Cabinet",
    journal: "Investigator's Journal",
    reports: "Case Reports",
    investigation: "Active Investigation"
  };

  if (breadcrumb) {
    breadcrumb.textContent = labels[viewName] || viewName;
  }

  state.currentView = viewName;
}

/* =========================================================
   INVESTIGATION VISUAL STYLES
   ========================================================= */

function installInvestigationStyles() {
  if (byId("black-file-game-styles")) return;

  const style = document.createElement("style");
  style.id = "black-file-game-styles";

  style.textContent = `
    #investigation-view {
      color:var(--paper,#d0bd9b);
      padding-bottom:45px;
    }

    .game-heading {
      display:flex;
      justify-content:space-between;
      align-items:flex-start;
      flex-wrap:wrap;
      gap:20px;
      margin-bottom:25px;
    }

    .game-eyebrow {
      font-family:'DM Mono',monospace;
      font-size:10px;
      letter-spacing:2px;
      color:var(--brass,#b18a50);
      text-transform:uppercase;
      margin-bottom:9px;
    }

    .game-title {
      font-family:'Cormorant Garamond',serif;
      font-size:clamp(34px,5vw,52px);
      font-weight:500;
      line-height:1;
      margin:0;
    }

    .game-subtitle {
      color:var(--muted,#8d806d);
      font-size:13px;
      line-height:1.7;
      margin-top:10px;
      max-width:600px;
    }

    .game-status {
      border:1px solid var(--border-brass,rgba(177,138,80,.4));
      padding:12px 16px;
      font-family:'DM Mono',monospace;
      font-size:10px;
      letter-spacing:1px;
      color:var(--brass-light,#d0aa70);
    }

    .game-columns {
      display:grid;
      grid-template-columns:minmax(190px,.75fr) minmax(0,2fr);
      gap:20px;
      align-items:start;
    }

    .game-panel {
      background:rgba(23,21,18,.85);
      border:1px solid var(--border,rgba(208,189,155,.15));
      padding:20px;
      min-width:0;
    }

    .game-panel-title {
      font-family:'DM Mono',monospace;
      font-size:10px;
      letter-spacing:1.7px;
      color:var(--brass,#b18a50);
      text-transform:uppercase;
      margin-bottom:15px;
    }

    .game-location {
      display:block;
      width:100%;
      text-align:left;
      padding:13px 12px;
      margin-bottom:8px;
      color:var(--paper,#d0bd9b);
      background:rgba(255,255,255,.025);
      border:1px solid transparent;
      cursor:pointer;
      transition:all .25s ease;
    }

    .game-location:hover:not(:disabled),
    .game-location.selected {
      border-color:var(--border-brass,rgba(177,138,80,.4));
      background:rgba(177,138,80,.09);
    }

    .game-location:disabled {
      opacity:.38;
      cursor:not-allowed;
    }

    .game-location strong {
      display:block;
      font-family:'Cormorant Garamond',serif;
      font-size:20px;
      font-weight:500;
    }

    .game-location small {
      display:block;
      margin-top:4px;
      color:var(--muted,#8d806d);
      font-size:11px;
    }

    .game-scene {
      min-height:280px;
      position:relative;
      overflow:hidden;
      padding:25px;
      background:
        radial-gradient(ellipse at 75% 15%,rgba(177,138,80,.13),transparent 38%),
        linear-gradient(140deg,#30271f,#171512 75%);
      border:1px solid var(--border,rgba(208,189,155,.15));
    }

    .scene-kicker {
      font-family:'DM Mono',monospace;
      color:var(--brass-light,#d0aa70);
      font-size:10px;
      letter-spacing:2px;
      text-transform:uppercase;
    }

    .scene-name {
      font-family:'Cormorant Garamond',serif;
      font-size:38px;
      font-weight:500;
      margin:8px 0;
    }

    .scene-description {
      color:var(--muted,#8d806d);
      font-size:12px;
      line-height:1.7;
      max-width:550px;
      margin-bottom:24px;
    }

    .object-grid {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
      gap:10px;
    }

    .object-card {
      padding:15px;
      border:1px solid var(--border,rgba(208,189,155,.15));
      background:rgba(10,9,8,.45);
      min-height:115px;
      display:flex;
      flex-direction:column;
      justify-content:space-between;
      gap:12px;
    }

    .object-card strong {
      font-family:'Cormorant Garamond',serif;
      font-size:19px;
      font-weight:500;
    }

    .object-card small {
      color:var(--muted,#8d806d);
      font-size:10px;
    }

    .game-button {
      border:1px solid var(--border-brass,rgba(177,138,80,.4));
      background:rgba(177,138,80,.1);
      color:var(--brass-light,#d0aa70);
      padding:9px 12px;
      font-family:'DM Mono',monospace;
      font-size:9px;
      letter-spacing:1px;
      text-transform:uppercase;
      cursor:pointer;
      transition:all .2s ease;
    }

    .game-button:hover:not(:disabled) {
      background:var(--brass,#b18a50);
      color:#171512;
    }

    .game-button:disabled {
      opacity:.4;
      cursor:not-allowed;
    }

    .game-guidance {
      display:flex;
      gap:13px;
      align-items:flex-start;
      padding:15px;
      margin:16px 0;
      background:rgba(177,138,80,.07);
      border-left:2px solid var(--brass,#b18a50);
    }

    .guidance-symbol {
      color:var(--brass-light,#d0aa70);
      font-size:18px;
    }

    .game-guidance strong {
      display:block;
      font-family:'Cormorant Garamond',serif;
      font-size:19px;
      font-weight:500;
      margin-bottom:3px;
    }

    .game-guidance p {
      margin:0;
      color:var(--muted,#8d806d);
      font-size:11px;
      line-height:1.6;
    }

    .game-bottom-grid {
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:20px;
      margin-top:20px;
    }

    .evidence-row {
      padding:11px 0;
      border-bottom:1px solid var(--border,rgba(208,189,155,.15));
      display:flex;
      justify-content:space-between;
      gap:12px;
      align-items:center;
    }

    .evidence-row strong {
      display:block;
      font-family:'Cormorant Garamond',serif;
      font-size:18px;
      font-weight:500;
    }

    .evidence-row small {
      color:var(--muted,#8d806d);
      font-size:10px;
    }

    .game-empty {
      padding:20px 10px;
      color:var(--muted,#8d806d);
      font-size:12px;
      line-height:1.7;
      text-align:center;
      border:1px dashed var(--border,rgba(208,189,155,.15));
    }

    .evidence-detail {
      margin-top:18px;
      padding:20px;
      border:1px solid var(--border-brass,rgba(177,138,80,.4));
      background:rgba(177,138,80,.055);
      animation:gameReveal .35s ease both;
    }

    .evidence-detail h3 {
      font-family:'Cormorant Garamond',serif;
      font-size:27px;
      font-weight:500;
      margin:7px 0;
    }

    .evidence-detail p {
      color:var(--muted,#8d806d);
      font-size:12px;
      line-height:1.8;
    }

    .detail-question {
      color:var(--paper,#d0bd9b)!important;
      font-style:italic;
      border-left:2px solid var(--brass,#b18a50);
      padding-left:12px;
    }

    .portrait-stage {
      display:flex;
      align-items:center;
      gap:18px;
      margin:15px 0 20px;
      padding:16px;
      border:1px solid var(--border,rgba(208,189,155,.15));
      background:rgba(0,0,0,.2);
    }

    .portrait-art {
      width:76px;
      height:94px;
      flex-shrink:0;
      position:relative;
      overflow:hidden;
      display:grid;
      place-items:center;
      background:
        radial-gradient(ellipse at 50% 35%,#80684e 0 13%,transparent 14%),
        radial-gradient(ellipse at 50% 100%,#33271f 0 39%,transparent 40%),
        linear-gradient(145deg,#5a4736,#171512 70%);
      border:1px solid var(--border-brass,rgba(177,138,80,.4));
      animation:portraitBreath 3.5s ease-in-out infinite;
    }

    .portrait-art::before {
      content:"";
      position:absolute;
      width:24px;
      height:33px;
      top:17px;
      left:26px;
      border-radius:45% 45% 42% 42%;
      background:linear-gradient(90deg,#6e513c,#b18a68,#654832);
      box-shadow:0 -7px 0 4px #211b17;
      animation:portraitTurn 7s ease-in-out infinite;
    }

    .portrait-art::after {
      content:"";
      position:absolute;
      width:44px;
      height:39px;
      bottom:-8px;
      left:15px;
      border-radius:50% 50% 0 0;
      background:linear-gradient(90deg,#171512,#554333,#171512);
    }

    .portrait-copy strong {
      display:block;
      font-family:'Cormorant Garamond',serif;
      font-size:21px;
      font-weight:500;
    }

    .portrait-copy small {
      color:var(--muted,#8d806d);
      font-size:10px;
      line-height:1.6;
    }

    @keyframes portraitBreath {
      0%,100% { transform:translateY(0); }
      50% { transform:translateY(-3px); }
    }

    @keyframes portraitTurn {
      0%,40%,100% { transform:rotate(0deg); }
      50%,70% { transform:rotate(3deg); }
    }

    @keyframes gameReveal {
      from { opacity:0; transform:translateY(9px); }
      to { opacity:1; transform:translateY(0); }
    }

    @media(max-width:850px) {
      .game-columns,
      .game-bottom-grid {
        grid-template-columns:1fr;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      .portrait-art,
      .portrait-art::before {
        animation:none!important;
      }
    }
  `;

  document.head.appendChild(style);
}

/* =========================================================
   INVESTIGATION VIEW
   ========================================================= */

function installInvestigationView() {
  const workspace = $(".workspace");

  if (!workspace) {
    console.error("Could not find .workspace in index.html.");
    return;
  }

  if (!byId("investigation-view")) {
    const view = document.createElement("section");

    view.id = "investigation-view";
    view.className = "view";

    view.innerHTML = `
      <div class="game-heading">
        <div>
          <div class="game-eyebrow">
            BLACK FILE BUREAU / ACTIVE ASSIGNMENT BF-001
          </div>

          <h1 class="game-title">The Vanishing Hour</h1>

          <p class="game-subtitle">
            Blackwood Hotel · October 17, 1949
            <br>
            Explore the hotel, inspect documented objects and build your evidence file.
          </p>
        </div>

        <div class="game-status" id="game-progress">
          EVIDENCE: 0 / ${CASE001.evidence.length}
        </div>
      </div>

      <div class="game-guidance">
        <div class="guidance-symbol">✦</div>
        <div>
          <strong>Your first instruction</strong>
          <p>
            Begin in Room 307. Inspect the objects and add relevant
            findings to your evidence cabinet.
          </p>
        </div>
      </div>

      <div class="portrait-stage">
        <div class="portrait-art"></div>
        <div class="portrait-copy">
          <div class="game-eyebrow">PERSON OF INTEREST</div>
          <strong>The Missing Guest</strong>
          <small>
            Identity not yet established in the available case records.
            Examine the room for documented clues.
          </small>
        </div>
      </div>

      <div class="game-columns">
        <aside class="game-panel">
          <div class="game-panel-title">Hotel Directory</div>
          <div id="investigation-location-list"></div>
        </aside>

        <section>
          <div class="game-scene" id="investigation-scene"></div>
          <div id="investigation-detail"></div>
        </section>
      </div>

      <div class="game-bottom-grid">
        <section class="game-panel">
          <div class="game-panel-title">Evidence Cabinet</div>
          <div id="investigation-evidence"></div>
        </section>

        <section class="game-panel">
          <div class="game-panel-title">Investigator's Next Steps</div>
          <div id="investigation-next-steps"></div>
        </section>
      </div>
    `;

    workspace.appendChild(view);
  }

  if (!$('.nav-item[data-view="investigation"]')) {
    const navContainer = $(".sidebar-nav") || $(".sidebar");

    if (navContainer) {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "nav-item";
      button.dataset.view = "investigation";
      button.innerHTML = `<span>✦</span> Investigation`;

      navContainer.appendChild(button);
    }
  }

  installInvestigationStyles();
  renderInvestigation();
}

/* =========================================================
   LOCATION DIRECTORY
   ========================================================= */

function renderLocations() {
  const container = byId("investigation-location-list");
  if (!container) return;

  container.innerHTML = CASE001.locations.map((location) => {
    const unlocked = state.unlockedLocations.has(location.id);
    const selected = state.currentLocation === location.id;

    return `
      <button
        type="button"
        class="game-location ${selected ? "selected" : ""}"
        data-action="location"
        data-id="${escapeHTML(location.id)}"
        ${unlocked ? "" : "disabled"}
      >
        <strong>
          ${unlocked ? "◈" : "🔒"}
          ${escapeHTML(location.name)}
        </strong>
        <small>
          ${unlocked
            ? "Available for investigation"
            : "Location not yet accessible"}
        </small>
      </button>
    `;
  }).join("");
}

/* =========================================================
   LOCATION SCENE
   ========================================================= */

function formatObjectName(objectId) {
  return objectId
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function renderScene() {
  const container = byId("investigation-scene");
  if (!container) return;

  const location = CASE001.locations.find(
    (item) => item.id === state.currentLocation
  );

  if (!location) {
    container.innerHTML =
      `<div class="game-empty">Location record unavailable.</div>`;
    return;
  }

  const objects = location.objects.map((objectId) => {
    const evidence = evidenceByObject.get(objectId);

    if (!evidence) {
      return `
        <article class="object-card">
          <div>
            <strong>${escapeHTML(formatObjectName(objectId))}</strong>
            <small>Object record has not been supplied.</small>
          </div>
          <button class="game-button" disabled>
            RECORD PENDING
          </button>
        </article>
      `;
    }

    const collected = state.collectedEvidence.has(evidence.id);

    return `
      <article class="object-card">
        <div>
          <strong>${escapeHTML(evidence.title)}</strong>
          <small>
            ${escapeHTML(evidence.category)}
            · ${collected ? "Catalogued" : "Unexamined"}
          </small>
        </div>

        <button
          type="button"
          class="game-button"
          data-action="inspect"
          data-id="${escapeHTML(objectId)}"
        >
          ${collected ? "REVIEW CLUE" : "INSPECT OBJECT"}
        </button>
      </article>
    `;
  }).join("");

  container.innerHTML = `
    <div class="scene-kicker">
      CURRENT LOCATION / ${escapeHTML(location.id.toUpperCase())}
    </div>

    <h2 class="scene-name">${escapeHTML(location.name)}</h2>

    <p class="scene-description">
      ${escapeHTML(location.description)}
    </p>

    <div class="game-panel-title">Objects of Interest</div>

    <div class="object-grid">${objects}</div>
  `;
}

/* =========================================================
   INSPECT EVIDENCE
   ========================================================= */

function inspectObject(objectId) {
  const evidence = evidenceByObject.get(objectId);
  const detail = byId("investigation-detail");

  if (!detail) return;

  if (!evidence) {
    detail.innerHTML = `
      <div class="evidence-detail">
        <div class="game-eyebrow">ARCHIVE NOTICE</div>
        <h3>Record unavailable</h3>
        <p>
          This object is listed in the location directory,
          but its detailed case record has not been supplied.
        </p>
      </div>
    `;
    return;
  }

  state.inspectedObjects.add(objectId);
  saveState();

  const collected = state.collectedEvidence.has(evidence.id);

  detail.innerHTML = `
    <div class="evidence-detail">
      <div class="game-eyebrow">
        ${escapeHTML(evidence.id)}
        / ${escapeHTML(evidence.category)}
      </div>

      <h3>${escapeHTML(evidence.title)}</h3>

      <p>
        <strong>Found at:</strong>
        ${escapeHTML(evidence.location)}
      </p>

      <p>${escapeHTML(evidence.description)}</p>

      <p>
        <strong>Recorded observation</strong><br>
        ${escapeHTML(evidence.observation)}
      </p>

      <p class="detail-question">
        ${escapeHTML(evidence.question)}
      </p>

      ${
        collected
          ? `<button class="game-button" disabled>
               ADDED TO EVIDENCE CABINET
             </button>`
          : `<button
               type="button"
               class="game-button"
               data-action="collect"
               data-id="${escapeHTML(evidence.id)}"
             >
               ADD TO EVIDENCE CABINET
             </button>`
      }
    </div>
  `;

  detail.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

/* =========================================================
   COLLECT EVIDENCE
   ========================================================= */

function collectEvidence(evidenceId) {
  const evidence = CASE001.evidence.find(
    (item) => item.id === evidenceId
  );

  if (!evidence) {
    notify("Evidence record could not be found.");
    return;
  }

  if (state.collectedEvidence.has(evidenceId)) {
    notify("This evidence is already in your cabinet.");
    return;
  }

  state.collectedEvidence.add(evidenceId);

  evidence.unlocks.forEach((locationId) => {
    state.unlockedLocations.add(locationId);
  });

  saveState();
  renderInvestigation();

  notify(`${evidence.title} added to your evidence cabinet.`);
}

/* =========================================================
   EVIDENCE CABINET
   ========================================================= */

function renderEvidence() {
  const container = byId("investigation-evidence");
  if (!container) return;

  const collected = CASE001.evidence.filter((item) =>
    state.collectedEvidence.has(item.id)
  );

  if (!collected.length) {
    container.innerHTML = `
      <div class="game-empty">
        Your evidence cabinet is empty.
        <br>
        Inspect an object and add your first clue.
      </div>
    `;
    return;
  }

  container.innerHTML = collected.map((item) => `
    <div class="evidence-row">
      <div>
        <strong>${escapeHTML(item.title)}</strong>
        <small>
          ${escapeHTML(item.id)}
          · ${escapeHTML(item.location)}
        </small>
      </div>

      <button
        type="button"
        class="game-button"
        data-action="review"
        data-id="${escapeHTML(item.objectId)}"
      >
        REVIEW
      </button>
    </div>
  `).join("");
}

/* =========================================================
   NEXT STEPS
   ========================================================= */

function renderNextSteps() {
  const container = byId("investigation-next-steps");
  if (!container) return;

  const uncollected = CASE001.evidence.filter(
    (item) => !state.collectedEvidence.has(item.id)
  );

  const unlocked = CASE001.locations.filter(
    (location) => state.unlockedLocations.has(location.id)
  );

  const nextClue = uncollected.find((item) =>
    unlocked.some((location) =>
      location.objects.includes(item.objectId)
    )
  );

  if (nextClue) {
    container.innerHTML = `
      <div class="game-guidance">
        <div class="guidance-symbol">→</div>
        <div>
          <strong>Continue your investigation</strong>
          <p>
            Look for <b>${escapeHTML(nextClue.title)}</b>
            in ${escapeHTML(nextClue.location)}.
            Inspect it and add it to your cabinet.
          </p>
        </div>
      </div>

      <p class="game-subtitle">
        ${state.collectedEvidence.size}
        of ${CASE001.evidence.length}
        documented clues collected.
      </p>
    `;
    return;
  }

  if (state.collectedEvidence.size === CASE001.evidence.length) {
    container.innerHTML = `
      <div class="game-guidance">
        <div class="guidance-symbol">✦</div>
        <div>
          <strong>Documented clues collected</strong>
          <p>
            All currently supplied evidence has been collected.
            Witness statements, suspect records and the verified
            solution are still needed before a fair final accusation.
          </p>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="game-empty">
      Explore the locations currently available to you.
    </div>
  `;
}

/* =========================================================
   RENDER EVERYTHING
   ========================================================= */

function renderInvestigation() {
  renderLocations();
  renderScene();
  renderEvidence();
  renderNextSteps();

  const progress = byId("game-progress");

  if (progress) {
    progress.textContent =
      `EVIDENCE: ${state.collectedEvidence.size} / ${CASE001.evidence.length}`;
  }
}

/* =========================================================
   START ASSIGNMENT
   ========================================================= */

function startInvestigation() {
  state.accepted = true;
  saveState();

  installInvestigationView();

  showScreen("bureau");
  showView("investigation");

  renderInvestigation();

  notify("Assignment accepted. Investigation opened.");
}

/* =========================================================
   JOURNAL
   ========================================================= */

function loadJournal() {
  const notes = readStorage("blackFile.journal", "");
  const textarea = byId("journal-notes");

  if (textarea) {
    textarea.value = typeof notes === "string" ? notes : "";
  }
}

function saveJournal() {
  const textarea = byId("journal-notes");

  if (!textarea) return;

  writeStorage("blackFile.journal", textarea.value);

  const status = byId("journal-status");

  if (status) {
    status.textContent = "Notes saved.";
  }

  notify("Journal entry saved.");
}

/* =========================================================
   PERSONNEL MODAL
   ========================================================= */

function openPersonnelFile() {
  const modal = byId("personnel-modal");

  if (modal) {
    modal.classList.add("open");
  }
}

function closePersonnelFile() {
  const modal = byId("personnel-modal");

  if (modal) {
    modal.classList.remove("open");
  }
}

/* =========================================================
   DOSSIER
   ========================================================= */

function openCaseDossier() {
  showScreen("bureau");
  showView("dossier");
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */

function bindEvents() {
  byId("begin-btn")?.addEventListener("click", () => {
    showScreen("letter");
  });

  byId("accept-letter-btn")?.addEventListener("click", () => {
    showScreen("bureau");
    showView("office");
  });

  byId("decline-letter-btn")?.addEventListener("click", () => {
    showScreen("entrance");
  });

  byId("open-case-btn")?.addEventListener("click", openCaseDossier);

  byId("archive-open-case")?.addEventListener(
    "click",
    openCaseDossier
  );

  byId("return-office-btn")?.addEventListener("click", () => {
    showView("office");
  });

  byId("assignment-btn")?.addEventListener(
    "click",
    startInvestigation
  );

  byId("personnel-btn")?.addEventListener(
    "click",
    openPersonnelFile
  );

  byId("open-profile-btn")?.addEventListener(
    "click",
    openPersonnelFile
  );

  $$("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closePersonnelFile);
  });

  byId("save-notes-btn")?.addEventListener(
    "click",
    saveJournal
  );

  document.addEventListener("click", (event) => {
    const navButton = event.target.closest(".nav-item[data-view]");

    if (navButton) {
      const view = navButton.dataset.view;

      if (view === "investigation") {
        installInvestigationView();
      }

      showView(view);
    }

    const actionButton = event.target.closest("[data-action]");

    if (!actionButton) return;

    const action = actionButton.dataset.action;
    const id = actionButton.dataset.id;

    if (action === "location") {
      if (!state.unlockedLocations.has(id)) {
        notify("This location is still locked.");
        return;
      }

      state.currentLocation = id;

      renderInvestigation();

      const detail = byId("investigation-detail");

      if (detail) {
        detail.innerHTML = "";
      }

      return;
    }

    if (action === "inspect" || action === "review") {
      inspectObject(id);
      return;
    }

    if (action === "collect") {
      collectEvidence(id);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePersonnelFile();
    }
  });
}

/* =========================================================
   APPLICATION INITIALIZATION
   ========================================================= */

function initializeApplication() {
  if (!byId("entrance")) {
    console.error("Missing #entrance in index.html.");
    return;
  }

  bindEvents();
  loadJournal();

  if (state.accepted) {
    installInvestigationView();
  }

  showScreen("entrance");

  console.log(
    "%cTHE BLACK FILE",
    "font-family:Georgia;font-size:22px;color:#b18a50;"
  );

  console.log("Case loaded:", CASE001.title);
  console.log("Investigation engine initialized.");
}

initializeApplication();
