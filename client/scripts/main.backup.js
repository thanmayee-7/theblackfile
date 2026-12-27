
/* =========================================
   THE BLACK FILE
   Phase 01 — Application Controller
========================================= */

const App = {
  screens: {
    entrance: document.getElementById("entrance"),
    letter: document.getElementById("letter-screen"),
    bureau: document.getElementById("bureau-screen")
  },

  views: [
    "office",
    "archive",
    "dossier",
    "evidence",
    "journal",
    "reports"
  ],

  currentScreen: "entrance",
  currentView: "office",
  notificationTimer: null
};


/* =========================================
   SCREEN NAVIGATION
========================================= */

function showScreen(screenName) {
  Object.values(App.screens).forEach(screen => {
    screen.classList.remove("active");
  });

  const selectedScreen = App.screens[screenName];

  if (!selectedScreen) {
    console.error(`Unknown screen: ${screenName}`);
    return;
  }

  selectedScreen.classList.add("active");
  App.currentScreen = screenName;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* =========================================
   VIEW NAVIGATION
========================================= */

const viewTitles = {
  office: "THE OFFICE",
  archive: "CASE ARCHIVE",
  dossier: "CASE 001 / DOSSIER",
  evidence: "EVIDENCE CABINET",
  journal: "PERSONAL JOURNAL",
  reports: "CASE REPORTS"
};

function showView(viewName) {
  if (!App.views.includes(viewName)) {
    console.error(`Unknown view: ${viewName}`);
    return;
  }

  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
  });

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.remove("active");
  });

  const targetView = document.getElementById(`${viewName}-view`);

  if (!targetView) {
    console.error(`View element missing: ${viewName}`);
    return;
  }

  targetView.classList.add("active");

  const navItem = document.querySelector(
    `.nav-item[data-view="${viewName}"]`
  );

  if (navItem) {
    navItem.classList.add("active");
  }

  document.getElementById("breadcrumb-current").textContent =
    viewTitles[viewName];

  App.currentView = viewName;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* =========================================
   NOTIFICATION SYSTEM
========================================= */

function notify(message) {
  const notification = document.getElementById("notification");

  notification.textContent = message;
  notification.classList.add("show");

  clearTimeout(App.notificationTimer);

  App.notificationTimer = setTimeout(() => {
    notification.classList.remove("show");
  }, 3200);
}


/* =========================================
   OPENING EXPERIENCE
========================================= */

const beginButton = document.getElementById("begin-btn");

beginButton.addEventListener("click", () => {
  showScreen("letter");
});


const acceptLetterButton =
  document.getElementById("accept-letter-btn");

acceptLetterButton.addEventListener("click", () => {
  showScreen("bureau");

  showView("office");

  notify("ASSIGNMENT ACCESS CONFIRMED.");
});


const declineLetterButton =
  document.getElementById("decline-letter-btn");

declineLetterButton.addEventListener("click", () => {
  showScreen("entrance");
});


/* =========================================
   BUREAU NAVIGATION
========================================= */

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    const view = item.dataset.view;

    showView(view);
  });
});


/* =========================================
   CASE ARCHIVE
========================================= */

function openCaseDossier() {
  showView("dossier");

  notify("DOSSIER BF-001 OPENED.");
}

document
  .getElementById("open-case-btn")
  .addEventListener("click", openCaseDossier);

document
  .getElementById("archive-open-case")
  .addEventListener("click", openCaseDossier);


document
  .getElementById("return-office-btn")
  .addEventListener("click", () => {
    showView("office");
  });


/* =========================================
   ASSIGNMENT ACCEPTANCE
========================================= */

document
  .getElementById("assignment-btn")
  .addEventListener("click", () => {

    notify("CASE 001 HAS BEEN ASSIGNED TO YOU.");

    /*
      Phase 01:
      We record the assignment acceptance locally.
      The investigation engine will be developed
      in a later phase.
    */

    try {
      localStorage.setItem(
        "blackFile.case001.accepted",
        "true"
      );
    } catch (error) {
      console.warn("Could not save assignment:", error);
    }

    showView("office");
  });


/* =========================================
   PERSONNEL FILE
========================================= */

const personnelModal =
  document.getElementById("personnel-modal");

function openPersonnelFile() {
  personnelModal.classList.add("open");

  personnelModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closePersonnelFile() {
  personnelModal.classList.remove("open");

  personnelModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

document
  .getElementById("personnel-btn")
  .addEventListener("click", openPersonnelFile);

document
  .getElementById("open-profile-btn")
  .addEventListener("click", openPersonnelFile);

document
  .querySelectorAll("[data-close-modal]")
  .forEach(element => {
    element.addEventListener("click", closePersonnelFile);
  });

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePersonnelFile();
  }
});


/* =========================================
   PERSONAL JOURNAL
========================================= */

const journalInput =
  document.getElementById("journal-notes");

const journalStatus =
  document.getElementById("journal-status");

function loadJournal() {
  try {
    journalInput.value =
      localStorage.getItem("blackFile.journal") || "";
  } catch (error) {
    console.warn("Journal could not be loaded:", error);
  }
}

function saveJournal() {
  try {
    localStorage.setItem(
      "blackFile.journal",
      journalInput.value
    );

    journalStatus.textContent = "NOTES SAVED.";

    notify("YOUR PRIVATE NOTES HAVE BEEN SAVED.");

    setTimeout(() => {
      journalStatus.textContent = "";
    }, 3000);

  } catch (error) {
    journalStatus.textContent = "SAVE FAILED.";
    notify("NOTES COULD NOT BE SAVED.");
  }
}

document
  .getElementById("save-notes-btn")
  .addEventListener("click", saveJournal);


/* =========================================
   APPLICATION INITIALIZATION
========================================= */

function initializeApplication() {
  loadJournal();

  showScreen("entrance");

  console.log(
    "%cTHE BLACK FILE",
    "font-family: Georgia; font-size: 25px; color: #b18a50;"
  );

  console.log(
    "%cBLACK FILE BUREAU — SYSTEM INITIALIZED.",
    "color: #8d806d;"
  );
}

initializeApplication();
