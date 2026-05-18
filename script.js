const DB_NAME = "fitness-dagboek";
const DB_VERSION = 1;
const STORE_WORKOUTS = "workouts";
const STORE_EXERCISES = "exercises";
const STORE_SETS = "sets";
const LANG_STORAGE_KEY = "fitness-dagboek-lang";
const THEME_STORAGE_KEY = "fitness-dagboek-theme";
const DEFAULT_LANG = "nl";
const DEFAULT_THEME = "light";
const MAX_ACTIVE_WORKOUTS = 2;

const EXERCISE_PALETTE = [
  "#7ee0c5",
  "#8aa8ff",
  "#ff8a5b",
  "#f5c96d",
  "#c089ff",
  "#67d0ff",
  "#ff6f91",
  "#72e1a9",
];

const DEFAULT_EXERCISES = [
  { name: "Bench Press", muscleGroup: "Chest", symbol: "BP", accent: "#ff8a5b" },
  { name: "Incline Dumbbell Press", muscleGroup: "Chest", symbol: "IDP", accent: "#f5c96d" },
  { name: "Squat", muscleGroup: "Legs", symbol: "SQ", accent: "#7ee0c5" },
  { name: "Romanian Deadlift", muscleGroup: "Legs / Back", symbol: "RDL", accent: "#8aa8ff" },
  { name: "Lat Pulldown", muscleGroup: "Back", symbol: "LP", accent: "#c089ff" },
  { name: "Seated Row", muscleGroup: "Back", symbol: "SR", accent: "#67d0ff" },
  { name: "Shoulder Press", muscleGroup: "Shoulders", symbol: "SP", accent: "#ff6f91" },
  { name: "Cable Crunch", muscleGroup: "Core", symbol: "CC", accent: "#72e1a9" },
];

const I18N = {
  nl: {
    meta: {
      title: "Fitness Dagboek",
      description:
        "Fitness Dagboek - een privé webapp om workouts, sets, reps, gewicht, intensity en notities bij te houden.",
    },
    hero: {
      eyebrow: "Privé fitness tracker",
      title: "Fitness Dagboek",
    },
    buttons: {
      newWorkout: "Nieuwe training",
      lightTheme: "Licht",
      darkTheme: "Donker",
      addCurrentWorkout: "Voeg huidige training toe",
      showDetails: "Meer details",
      hideDetails: "Minder details",
      showQuickAdd: "Toon toevoegen",
      hideQuickAdd: "Verberg toevoegen",
      showExerciseList: "Toon lijst",
      hideExerciseList: "Verberg lijst",
      mobileAddExercise: "+ Oefening",
      mobileAddSet: "+ Set",
      mobileSwitchWorkout: "Wissel persoon",
      collapseExercise: "Inklappen",
      expandExercise: "Uitklappen",
      addExerciseInline: "Direct toevoegen",
      exportJson: "Export JSON",
      exportCsv: "Export CSV",
      exportExcel: "Export Excel",
      completeWorkout: "Afronden",
      reopenWorkout: "Heropen",
      duplicateWorkout: "Kopieer",
      newExercise: "Nieuwe oefening",
      addExercise: "Toevoegen",
      goToExercises: "Naar oefeningen",
      openWorkout: "Openen",
      deleteWorkout: "Verwijderen",
      importJson: "Import JSON",
      resetAll: "Reset alles",
      close: "Sluiten",
      removeExercise: "Verwijderen",
      addSet: "+ Set",
      addSetCompact: "Set",
      deleteSet: "Set verwijderen",
    },
    labels: {
      saved: "Lokaal opgeslagen",
      language: "Taal",
      theme: "Thema",
      offline: "Offline-ready",
      browserDb: "Browser database",
      exercises: "Oefeningen",
      library: "Bibliotheek",
      search: "Zoeken",
      newExercise: "Nieuwe oefening",
      quickExerciseName: "Oefening toevoegen",
      quickMuscleGroup: "Spiergroep voor nieuwe oefening",
      muscleGroup: "Spiergroep",
      personName: "Persoon",
      reps: "Reps",
      weight: "Gewicht",
      notes: "Notities",
      activeWorkout: "Actieve training",
      activeWorkouts: "Actieve trainingen",
      workout: "Training",
      title: "Titel",
      date: "Datum",
      workoutNotes: "Workout notities",
      workoutDetails: "Workout details",
      logbook: "Logboek",
      quickAdd: "Snel toevoegen",
      exerciseList: "Oefenlijst",
      selectedExercise: "Geselecteerde oefening",
      mobileSummaryEmpty: "Kies een training om te beginnen.",
      history: "Geschiedenis",
      recentWorkouts: "Recente trainingen",
      backup: "Backup",
      trainingCount: "Trainingen",
      setCount: "Sets",
      volume: "Volume",
      intensity: "Intensity",
      customExercise: "Custom oefening",
      standardExercise: "Standaard oefening",
      draft: "Draft",
      completed: "Voltooid",
      noExercisesCustom: "Geen custom oefening gevonden. Voeg er zelf een toe via het formulier hierboven.",
      noExercisesSearch: "Geen oefening gevonden. Probeer een andere zoekterm.",
      noActiveWorkout: "Er is nog geen training geopend.",
      noActiveWorkoutHint: "Start een nieuwe training of open een eerdere uit de geschiedenis.",
      noWorkoutExercises: "Voeg een oefening toe om te beginnen.",
      noWorkoutExercisesHint: "Gebruik de bibliotheek links om je workout op te bouwen.",
      libraryHelp: "Klik in de bibliotheek op een oefening om die toe te voegen aan de training.",
      quickAddHelp: "Zoek een bestaande oefening of maak direct een nieuwe aan zonder de training-tab te verlaten.",
      exerciseListHelp: "Je oefeningen en sets voor deze training staan hieronder.",
      quickAddEmpty: "Begin met typen om oefeningen te zoeken of direct een nieuwe oefening toe te voegen.",
      quickAddCreate: 'Maak "{name}" aan en voeg direct toe',
      backupHelp: "Je data blijft lokaal in de browser. Exporteren is slim als extra veiligheidsnet.",
      noSets: "Nog geen sets gelogd",
      setsLogged: "sets gelogd",
      readyToLog: "{name} is klaar om te loggen. Voeg sets, reps, gewicht en intensity toe.",
      notFound: "Oefening niet gevonden",
      noWorkouts: "Nog geen trainingen opgeslagen.",
      noNotes: "Geen notities",
      defaultWorkoutPrefix: "Training",
      copySuffix: " - kopie",
      latestWorkout: "Laatste training {date}",
      noLatestWorkout: "Nog geen training",
      workoutCountHint: "Opgeslagen in deze browser",
      activeWorkoutCount: "Actief {count}/{max}",
      activeWorkoutHint: "Houd maximaal twee open trainingen tegelijk bij.",
      activeWorkoutLimit: "Je kunt maximaal twee actieve trainingen tegelijk open hebben.",
      setCountHint: "Totaal gelogde sets",
      volumeHint: "Reps x gewicht",
      dataSaved: "Lokaal opgeslagen",
      currentWorkoutAdded: "Partner-workout toegevoegd",
      newWorkoutStarted: "Nieuwe training gestart",
      workoutCompleted: "Training afgerond",
      workoutReopened: "Training weer opengezet",
      workoutDuplicated: "Training gekopieerd",
      workoutOpened: "Training geopend",
      workoutSaved: "Training opgeslagen",
      exerciseAddedToWorkout: "Oefening toegevoegd aan training",
      exerciseAdded: "Oefening toegevoegd",
      exerciseExists: "Oefening bestaat al",
      setAdded: "Set toegevoegd",
      exerciseSelected: "Oefening geselecteerd",
      exerciseRemoved: "Oefening verwijderd",
      setRemoved: "Set verwijderd",
      setSaved: "Set opgeslagen",
      workoutDeleted: "Training verwijderd",
      dataReset: "Data gereset",
      importDone: "Import voltooid",
      exportJsonDone: "JSON geexporteerd",
      exportCsvDone: "CSV geexporteerd",
      exportExcelDone: "Excel geexporteerd",
      opstartMislukt: "Opstart mislukt",
      loadErrorTitle: "Kon de app niet laden",
      loadErrorBody:
        "Er ging iets mis bij het openen van de database. Open de browserconsole voor de foutmelding.",
      loadErrorHelp: "Open de browserconsole voor de foutmelding.",
      confirmDeleteWorkout: 'Weet je zeker dat je "{title}" wilt verwijderen?',
      partnerSuffix: " - partner",
      defaultPerson: "Jij",
      partnerPerson: "Partner",
    },
    nav: {
      training: "Training",
      exercises: "Oefeningen",
      history: "Geschiedenis",
    },
  },
  en: {
    meta: {
      title: "Fitness Diary",
      description:
        "Fitness Diary - a private web app for tracking workouts, sets, reps, weight, intensity, and notes.",
    },
    hero: {
      eyebrow: "Private fitness tracker",
      title: "Fitness Diary",
    },
    buttons: {
      newWorkout: "New workout",
      lightTheme: "Light",
      darkTheme: "Dark",
      addCurrentWorkout: "Add current workout",
      showDetails: "More details",
      hideDetails: "Less details",
      showQuickAdd: "Show add section",
      hideQuickAdd: "Hide add section",
      showExerciseList: "Show list",
      hideExerciseList: "Hide list",
      mobileAddExercise: "+ Exercise",
      mobileAddSet: "+ Set",
      mobileSwitchWorkout: "Switch person",
      collapseExercise: "Collapse",
      expandExercise: "Expand",
      addExerciseInline: "Add instantly",
      exportJson: "Export JSON",
      exportCsv: "Export CSV",
      exportExcel: "Export Excel",
      completeWorkout: "Complete",
      reopenWorkout: "Reopen",
      duplicateWorkout: "Duplicate",
      newExercise: "New exercise",
      addExercise: "Add",
      goToExercises: "Go to exercises",
      openWorkout: "Open",
      deleteWorkout: "Delete",
      importJson: "Import JSON",
      resetAll: "Reset all",
      close: "Close",
      removeExercise: "Remove",
      addSet: "+ Set",
      addSetCompact: "Set",
      deleteSet: "Delete set",
    },
    labels: {
      saved: "Saved locally",
      language: "Language",
      theme: "Theme",
      offline: "Offline-ready",
      browserDb: "Browser database",
      exercises: "Exercises",
      library: "Library",
      search: "Search",
      newExercise: "New exercise",
      quickExerciseName: "Add exercise",
      quickMuscleGroup: "Muscle group for new exercise",
      muscleGroup: "Muscle group",
      personName: "Person",
      reps: "Reps",
      weight: "Weight",
      notes: "Notes",
      activeWorkout: "Active workout",
      activeWorkouts: "Active workouts",
      workout: "Workout",
      title: "Title",
      date: "Date",
      workoutNotes: "Workout notes",
      workoutDetails: "Workout details",
      logbook: "Logbook",
      quickAdd: "Quick add",
      exerciseList: "Exercise list",
      selectedExercise: "Selected exercise",
      mobileSummaryEmpty: "Pick a workout to get started.",
      history: "History",
      recentWorkouts: "Recent workouts",
      backup: "Backup",
      trainingCount: "Workouts",
      setCount: "Sets",
      volume: "Volume",
      intensity: "Intensity",
      customExercise: "Custom exercise",
      standardExercise: "Standard exercise",
      draft: "Draft",
      completed: "Completed",
      noExercisesCustom: "No custom exercises found. Add one using the form above.",
      noExercisesSearch: "No exercise found. Try a different search term.",
      noActiveWorkout: "No workout is open yet.",
      noActiveWorkoutHint: "Start a new workout or open an older one from history.",
      noWorkoutExercises: "Add an exercise to get started.",
      noWorkoutExercisesHint: "Use the library on the left to build your workout.",
      libraryHelp: "Click an exercise in the library to add it to the workout.",
      quickAddHelp: "Search an existing exercise or create a new one directly without leaving the workout tab.",
      exerciseListHelp: "Your exercises and sets for this workout are listed below.",
      quickAddEmpty: "Start typing to search exercises or add a new one right away.",
      quickAddCreate: 'Create "{name}" and add it right away',
      backupHelp: "Your data stays local in the browser. Exporting is a smart extra safety net.",
      noSets: "No sets logged yet",
      setsLogged: "sets logged",
      readyToLog: "{name} is ready to log. Add sets, reps, weight, and intensity.",
      notFound: "Exercise not found",
      noWorkouts: "No workouts saved yet.",
      noNotes: "No notes",
      defaultWorkoutPrefix: "Workout",
      copySuffix: " - copy",
      latestWorkout: "Latest workout {date}",
      noLatestWorkout: "No workout yet",
      workoutCountHint: "Saved in this browser",
      activeWorkoutCount: "Active {count}/{max}",
      activeWorkoutHint: "Keep at most two open workouts at the same time.",
      activeWorkoutLimit: "You can only keep two active workouts open at the same time.",
      setCountHint: "Total logged sets",
      volumeHint: "Reps x weight",
      dataSaved: "Saved locally",
      currentWorkoutAdded: "Partner workout added",
      newWorkoutStarted: "New workout started",
      workoutCompleted: "Workout completed",
      workoutReopened: "Workout reopened",
      workoutDuplicated: "Workout duplicated",
      workoutOpened: "Workout opened",
      workoutSaved: "Workout saved",
      exerciseAddedToWorkout: "Exercise added to workout",
      exerciseAdded: "Exercise added",
      exerciseExists: "Exercise already exists",
      setAdded: "Set added",
      exerciseSelected: "Exercise selected",
      exerciseRemoved: "Exercise removed",
      setRemoved: "Set removed",
      setSaved: "Set saved",
      workoutDeleted: "Workout deleted",
      dataReset: "Data reset",
      importDone: "Import complete",
      exportJsonDone: "JSON exported",
      exportCsvDone: "CSV exported",
      exportExcelDone: "Excel exported",
      opstartMislukt: "Startup failed",
      loadErrorTitle: "Could not load the app",
      loadErrorBody: "Something went wrong while opening the database. Open the browser console for the error message.",
      loadErrorHelp: "Open the browser console for the error message.",
      confirmDeleteWorkout: 'Are you sure you want to delete "{title}"?',
      partnerSuffix: " - partner",
      defaultPerson: "You",
      partnerPerson: "Partner",
    },
    nav: {
      training: "Workout",
      exercises: "Exercises",
      history: "History",
    },
  },
};

const els = {
  statsGrid: document.getElementById("stats-grid"),
  saveStatus: document.getElementById("save-status"),
  exerciseCount: document.getElementById("exercise-count"),
  historyCount: document.getElementById("history-count"),
  activeWorkoutCount: document.getElementById("active-workout-count"),
  mobileWorkoutSummary: document.getElementById("mobile-workout-summary"),
  workoutHeading: document.getElementById("workout-heading"),
  workoutMetaSummary: document.getElementById("workout-meta-summary"),
  appHeading: document.getElementById("app-heading"),
  themeButtons: Array.from(document.querySelectorAll("[data-theme-choice]")),
  exerciseSearch: document.getElementById("exercise-search"),
  exerciseForm: document.getElementById("exercise-form"),
  exerciseName: document.getElementById("exercise-name"),
  exerciseGroup: document.getElementById("exercise-group"),
  exerciseList: document.getElementById("exercise-list"),
  quickExerciseForm: document.getElementById("quick-exercise-form"),
  quickExerciseName: document.getElementById("quick-exercise-name"),
  quickExerciseGroup: document.getElementById("quick-exercise-group"),
  quickExerciseResults: document.getElementById("quick-exercise-results"),
  quickAddContent: document.getElementById("quick-add-content"),
  quickAddToggle: document.getElementById("quick-add-toggle"),
  quickAddSection: document.getElementById("quick-add-section"),
  activeExercises: document.getElementById("active-exercises"),
  workoutPersonName: document.getElementById("workout-person-name"),
  workoutTitle: document.getElementById("workout-title"),
  workoutDate: document.getElementById("workout-date"),
  workoutNotes: document.getElementById("workout-notes"),
  workoutMetaFields: document.getElementById("workout-meta-fields"),
  workoutMetaToggle: document.getElementById("workout-meta-toggle"),
  logbookShell: document.getElementById("logbook-shell"),
  exerciseListToggle: document.getElementById("exercise-list-toggle"),
  exerciseListSection: document.getElementById("exercise-list-section"),
  historyList: document.getElementById("history-list"),
  activeWorkoutSwitcher: document.getElementById("active-workout-switcher"),
  mobileActionBar: document.getElementById("mobile-actionbar"),
  mobileAddExerciseBtn: document.getElementById("mobile-add-exercise-btn"),
  mobileAddSetBtn: document.getElementById("mobile-add-set-btn"),
  mobileSwitchWorkoutBtn: document.getElementById("mobile-switch-workout-btn"),
  newWorkoutBtn: document.getElementById("new-workout-btn"),
  addCurrentWorkoutBtn: document.getElementById("add-current-workout-btn"),
  completeWorkoutBtn: document.getElementById("complete-workout-btn"),
  duplicateWorkoutBtn: document.getElementById("duplicate-workout-btn"),
  exportJsonBtn: document.getElementById("export-json-btn"),
  exportCsvBtn: document.getElementById("export-csv-btn"),
  exportExcelBtn: document.getElementById("export-excel-btn"),
  importJsonBtn: document.getElementById("import-json-btn"),
  importFile: document.getElementById("import-file"),
  resetDataBtn: document.getElementById("reset-data-btn"),
  scrollLibraryBtn: document.getElementById("scroll-library-btn"),
  libraryPanel: document.querySelector(".library-panel"),
  workoutPanel: document.querySelector(".workout-panel"),
  historyPanel: document.querySelector(".history-panel"),
  languageButtons: Array.from(document.querySelectorAll("[data-lang-choice]")),
  mobileTabButtons: Array.from(document.querySelectorAll("[data-mobile-tab]")),
};

const state = {
  db: null,
  exercises: [],
  workouts: [],
  sets: [],
  activeWorkoutId: null,
  search: "",
  quickExerciseSearch: "",
  lang: loadLanguage(),
  theme: loadTheme(),
  mobileTab: "workout",
  workoutMetaExpanded: false,
  quickAddExpanded: true,
  exerciseListExpanded: true,
  selectedExerciseByWorkout: {},
  collapsedExercises: {},
  saving: false,
};

bootstrap().catch((error) => {
  console.error(error);
  els.saveStatus.textContent = t("labels.opstartMislukt");
  els.saveStatus.style.background = "rgba(255, 107, 107, 0.16)";
  els.saveStatus.style.borderColor = "rgba(255, 107, 107, 0.24)";
  els.saveStatus.style.color = "#ffd5d5";
  els.workoutHeading.textContent = t("labels.loadErrorTitle");
  els.activeExercises.innerHTML = `
    <div class="empty-state">
      <strong>${t("labels.loadErrorTitle")}</strong>
      <p class="card-hint">${t("labels.loadErrorHelp")}</p>
    </div>
  `;
});

async function bootstrap() {
  state.db = await openDatabase();
  await seedExercisesIfNeeded();
  await hydrate();
  ensureActiveWorkoutSelection();

  bindEvents();
  applyTheme();
  applyTranslations();
  await refresh();
  renderAll();
  setSaveStatus(t("labels.dataSaved"));
  registerServiceWorker();
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_WORKOUTS)) {
        const workouts = db.createObjectStore(STORE_WORKOUTS, { keyPath: "id" });
        workouts.createIndex("byDate", "date", { unique: false });
        workouts.createIndex("byStatus", "status", { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_EXERCISES)) {
        db.createObjectStore(STORE_EXERCISES, { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains(STORE_SETS)) {
        const sets = db.createObjectStore(STORE_SETS, { keyPath: "id" });
        sets.createIndex("byWorkout", "workoutId", { unique: false });
        sets.createIndex("byExercise", "exerciseId", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function seedExercisesIfNeeded() {
  const existingExercises = await getAll(STORE_EXERCISES);
  if (existingExercises.length > 0) {
    return;
  }

  const seeded = DEFAULT_EXERCISES.map((exercise, index) => ({
    id: slugify(exercise.name),
    name: exercise.name,
    muscleGroup: exercise.muscleGroup,
    symbol: exercise.symbol,
    accent: exercise.accent || EXERCISE_PALETTE[index % EXERCISE_PALETTE.length],
    image: buildExerciseArt(exercise.name, exercise.accent || EXERCISE_PALETTE[index % EXERCISE_PALETTE.length], exercise.symbol),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    source: "seed",
  }));

  await putMany(STORE_EXERCISES, seeded);
}

async function hydrate() {
  const [exercises, workouts, sets] = await Promise.all([
    getAll(STORE_EXERCISES),
    getAll(STORE_WORKOUTS),
    getAll(STORE_SETS),
  ]);

  state.exercises = exercises.sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
  state.workouts = workouts.sort((a, b) => compareDates(b.date, a.date) || compareIso(b.updatedAt, a.updatedAt));
  state.sets = sets.sort((a, b) => a.setNumber - b.setNumber || compareIso(a.createdAt, b.createdAt));
}

async function refresh() {
  await hydrate();
  ensureActiveWorkoutSelection();

  applyTranslations();
  renderAll();
}

function bindEvents() {
  els.exerciseSearch.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderExerciseList();
  });

  for (const button of els.languageButtons) {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.langChoice);
    });
  }

  for (const button of els.themeButtons) {
    button.addEventListener("click", () => {
      setTheme(button.dataset.themeChoice);
    });
  }

  for (const button of els.mobileTabButtons) {
    button.addEventListener("click", () => {
      state.mobileTab = button.dataset.mobileTab || "workout";
      renderMobileLayout();
    });
  }

  els.workoutMetaToggle.addEventListener("click", () => {
    state.workoutMetaExpanded = !state.workoutMetaExpanded;
    renderMobileLayout();
  });

  els.quickAddToggle.addEventListener("click", () => {
    state.quickAddExpanded = !state.quickAddExpanded;
    renderMobileLayout();
  });

  els.exerciseListToggle.addEventListener("click", () => {
    state.exerciseListExpanded = !state.exerciseListExpanded;
    renderMobileLayout();
  });

  els.exerciseForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await handleExerciseSubmit({
      name: els.exerciseName.value,
      muscleGroup: els.exerciseGroup.value,
      onDone: () => {
        els.exerciseForm.reset();
        els.exerciseName.focus();
      },
    });
  });

  els.quickExerciseName.addEventListener("input", (event) => {
    state.quickExerciseSearch = event.target.value.trim().toLowerCase();
    renderQuickExerciseResults();
  });

  els.quickExerciseForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await handleExerciseSubmit({
      name: els.quickExerciseName.value,
      muscleGroup: els.quickExerciseGroup.value,
      onDone: () => {
        els.quickExerciseForm.reset();
        state.quickExerciseSearch = "";
        renderQuickExerciseResults();
        els.quickExerciseName.focus();
      },
    });
  });

  els.workoutTitle.addEventListener("input", async (event) => {
    await updateWorkoutField("title", event.target.value);
  });

  els.workoutPersonName.addEventListener("input", async (event) => {
    await updateWorkoutField("personName", event.target.value);
  });

  els.workoutDate.addEventListener("input", async (event) => {
    await updateWorkoutField("date", event.target.value || todayIso());
  });

  els.workoutNotes.addEventListener("input", async (event) => {
    await updateWorkoutField("notes", event.target.value);
  });

  els.newWorkoutBtn.addEventListener("click", async () => {
    if (!hasDraftWorkoutCapacity()) {
      setSaveStatus(t("labels.activeWorkoutLimit"));
      return;
    }

    const workout = await createWorkoutRecord(makeFreshWorkoutData());
    state.activeWorkoutId = workout.id;
    await refresh();
    setSaveStatus(t("labels.newWorkoutStarted"));
  });

  els.addCurrentWorkoutBtn.addEventListener("click", async () => {
    if (!hasDraftWorkoutCapacity()) {
      setSaveStatus(t("labels.activeWorkoutLimit"));
      return;
    }

    const workout = getActiveWorkout();
    const partnerWorkout = workout ? await createPartnerWorkout(workout) : await createWorkoutRecord(makeFreshWorkoutData());
    state.activeWorkoutId = partnerWorkout.id;
    await refresh();
    setSaveStatus(workout ? t("labels.currentWorkoutAdded") : t("labels.newWorkoutStarted"));
  });

  els.completeWorkoutBtn.addEventListener("click", async () => {
    const workout = getActiveWorkout();
    if (!workout) {
      return;
    }

    const nextStatus = workout.status === "completed" ? "draft" : "completed";
    await updateWorkoutRecord(workout.id, { status: nextStatus });
    await refresh();
    setSaveStatus(nextStatus === "completed" ? t("labels.workoutCompleted") : t("labels.workoutReopened"));
  });

  els.duplicateWorkoutBtn.addEventListener("click", async () => {
    const workout = getActiveWorkout();
    if (!workout) {
      return;
    }

    if (!hasDraftWorkoutCapacity()) {
      setSaveStatus(t("labels.activeWorkoutLimit"));
      return;
    }

    const copy = await duplicateWorkout(workout);
    state.activeWorkoutId = copy.id;
    await refresh();
    setSaveStatus(t("labels.workoutDuplicated"));
  });

  els.exportJsonBtn.addEventListener("click", exportJson);
  els.exportCsvBtn.addEventListener("click", exportCsv);
  els.exportExcelBtn.addEventListener("click", exportExcel);
  els.importJsonBtn.addEventListener("click", () => els.importFile.click());
  els.importFile.addEventListener("change", handleImport);

  els.resetDataBtn.addEventListener("click", async () => {
    const confirmed = confirm(state.lang === "en" ? "Are you sure you want to erase all local data? This cannot be undone." : "Weet je zeker dat je alle lokale data wilt wissen? Dit is niet terug te draaien.");
    if (!confirmed) {
      return;
    }

    await clearAllData();
    await seedExercisesIfNeeded();
    await refresh();
    setSaveStatus(t("labels.dataReset"));
  });

  els.scrollLibraryBtn.addEventListener("click", () => {
    if (isMobileViewport()) {
      state.mobileTab = "library";
      renderMobileLayout();
    }
    els.libraryPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.exerciseList.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    if (button.dataset.action === "add-exercise") {
      await addExerciseToWorkout(state.activeWorkoutId, button.dataset.exerciseId);
      await refresh();
      setSaveStatus(t("labels.exerciseAddedToWorkout"));
    }
  });

  els.mobileAddExerciseBtn.addEventListener("click", () => {
    state.quickAddExpanded = true;
    renderMobileLayout();
    els.quickAddSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      els.quickExerciseName?.focus();
    }, 180);
  });

  els.mobileAddSetBtn.addEventListener("click", async () => {
    const workout = getActiveWorkout();
    if (!workout) {
      return;
    }

    const selectedExerciseId = getSelectedExerciseId(workout);
    if (!selectedExerciseId) {
      state.quickAddExpanded = true;
      renderMobileLayout();
      els.quickAddSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        els.quickExerciseName?.focus();
      }, 180);
      return;
    }

    await addSetToExercise(workout.id, selectedExerciseId);
    await refresh();
    setSaveStatus(t("labels.setAdded"));
    focusExerciseCard(workout.id, selectedExerciseId);
  });

  els.mobileSwitchWorkoutBtn.addEventListener("click", async () => {
    const switched = cycleActiveWorkout();
    if (!switched) {
      return;
    }

    await refresh();
    setSaveStatus(t("labels.workoutOpened"));
  });

  els.quickExerciseResults.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    if (button.dataset.action === "quick-add-exercise") {
      await addExerciseToWorkout(state.activeWorkoutId, button.dataset.exerciseId);
      await refresh();
      setSaveStatus(t("labels.exerciseAddedToWorkout"));
      return;
    }

    if (button.dataset.action === "quick-create-exercise") {
      await handleExerciseSubmit({
        name: button.dataset.exerciseName || "",
        muscleGroup: els.quickExerciseGroup.value,
        onDone: () => {
          els.quickExerciseForm.reset();
          state.quickExerciseSearch = "";
          renderQuickExerciseResults();
          els.quickExerciseName.focus();
        },
      });
    }
  });

  els.activeWorkoutSwitcher.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action='select-active-workout']");
    if (!button) {
      return;
    }

    state.activeWorkoutId = button.dataset.workoutId;
    await refresh();
    setSaveStatus(t("labels.workoutOpened"));
  });

  els.activeExercises.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    const { action, workoutId, exerciseId, setId } = button.dataset;

    if (action === "select-exercise") {
      selectExercise(workoutId, exerciseId);
      renderActiveWorkout();
      renderMobileLayout();
      setSaveStatus(t("labels.exerciseSelected"));
      return;
    }

    if (action === "toggle-exercise") {
      selectExercise(workoutId, exerciseId);
      toggleExerciseCollapsed(workoutId, exerciseId);
      renderActiveWorkout();
      renderMobileLayout();
      return;
    }

    if (action === "add-set") {
      selectExercise(workoutId, exerciseId);
      await addSetToExercise(workoutId, exerciseId);
      await refresh();
      setSaveStatus(t("labels.setAdded"));
      return;
    }

    if (action === "remove-exercise") {
      const confirmed = confirm(state.lang === "en" ? "Remove this exercise from the workout?" : "Oefening uit deze training verwijderen?");
      if (!confirmed) {
        return;
      }

      await removeExerciseFromWorkout(workoutId, exerciseId);
      await refresh();
      setSaveStatus(t("labels.exerciseRemoved"));
      return;
    }

    if (action === "delete-set") {
      await deleteSet(setId);
      await refresh();
      setSaveStatus(t("labels.setRemoved"));
    }
  });

  els.activeExercises.addEventListener("input", async (event) => {
    const input = event.target.closest("[data-set-field], [data-workout-field]");
    if (!input) {
      return;
    }

    if (input.dataset.setField) {
      await updateSetField(input.dataset.setId, input.dataset.setField, input.value);
      setSaveStatus(t("labels.setSaved"));
      return;
    }

    if (input.dataset.workoutField) {
      await updateWorkoutField(input.dataset.workoutField, input.value);
    }
  });

  els.historyList.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    if (button.dataset.action === "open-workout") {
      state.activeWorkoutId = button.dataset.workoutId;
      if (isMobileViewport()) {
        state.mobileTab = "workout";
      }
      await refresh();
      setSaveStatus(t("labels.workoutOpened"));
      return;
    }

    if (button.dataset.action === "delete-workout") {
      const workout = state.workouts.find((item) => item.id === button.dataset.workoutId);
      if (!workout) {
        return;
      }

      const confirmed = confirm(t("labels.confirmDeleteWorkout", { title: workout.title || t("labels.workout") }));
      if (!confirmed) {
        return;
      }

      await removeWorkoutRecord(workout.id);
      await refresh();
      setSaveStatus(t("labels.workoutDeleted"));
    }
  });

  window.addEventListener("resize", () => {
    renderMobileLayout();
  });
}

function renderAll() {
  renderStats();
  renderExerciseList();
  renderQuickExerciseResults();
  renderActiveWorkoutSwitcher();
  renderActiveWorkout();
  renderHistory();
  renderMobileWorkoutSummary();
  renderMobileLayout();
  els.exerciseCount.textContent = `${state.exercises.filter((exercise) => exercise.source === "custom").length} ${t("labels.exercises").toLowerCase()}`;
  els.historyCount.textContent = `${state.workouts.length} ${t("labels.trainingCount").toLowerCase()}`;
}

function renderActiveWorkoutSwitcher() {
  const workouts = getDraftWorkouts();
  const selectedWorkout = getActiveWorkout();
  const isAtCapacity = workouts.length >= MAX_ACTIVE_WORKOUTS;

  if (els.activeWorkoutCount) {
    els.activeWorkoutCount.textContent = t("labels.activeWorkoutCount", {
      count: String(workouts.length),
      max: String(MAX_ACTIVE_WORKOUTS),
    });
  }

  if (els.addCurrentWorkoutBtn) {
    els.addCurrentWorkoutBtn.disabled = isAtCapacity;
  }

  if (els.newWorkoutBtn) {
    els.newWorkoutBtn.disabled = isAtCapacity;
  }

  if (!workouts.length) {
    els.activeWorkoutSwitcher.innerHTML = `
      <div class="empty-state">
        <strong>${t("labels.noActiveWorkout")}</strong>
        <p class="card-hint">${t("labels.noActiveWorkoutHint")}</p>
      </div>
    `;
    return;
  }

  els.activeWorkoutSwitcher.innerHTML = workouts
    .map((workout) => {
      const exerciseCount = Array.isArray(workout.exerciseIds) ? workout.exerciseIds.length : 0;
      const setCount = state.sets.filter((entry) => entry.workoutId === workout.id).length;
      const isSelected = selectedWorkout?.id === workout.id;

      return `
        <button
          class="active-workout-chip ${isSelected ? "active" : ""}"
          type="button"
          data-action="select-active-workout"
          data-workout-id="${workout.id}"
        >
          <small>${escapeHtml(getWorkoutPersonName(workout))}</small>
          <strong>${escapeHtml(workout.title || t("labels.workout"))}</strong>
          <span>${formatDate(workout.date, "compact")}</span>
          <span>${exerciseCount} ${t("labels.exercises").toLowerCase()} · ${setCount} ${t("labels.setCount").toLowerCase()}</span>
        </button>
      `;
    })
    .join("");
}

function renderExerciseList() {
  const filtered = state.exercises.filter((exercise) => {
    const matchesSearch =
      !state.search ||
      String(exercise.name || "").toLowerCase().includes(state.search) ||
      String(exercise.muscleGroup || "").toLowerCase().includes(state.search);

    if (!matchesSearch) {
      return false;
    }

    if (state.search) {
      return true;
    }

    return exercise.source === "custom";
  });

  if (!filtered.length) {
    els.exerciseList.innerHTML = `
      <div class="empty-state">
        ${state.search ? t("labels.noExercisesSearch") : t("labels.noExercisesCustom")}
      </div>
    `;
    return;
  }

  els.exerciseList.innerHTML = filtered
    .map(
      (exercise) => `
        <article class="exercise-card ${exercise.source === "custom" ? "custom" : "seed"}">
          <div class="exercise-image">
            <img src="${getExerciseImage(exercise)}" alt="${escapeHtml(exercise.name || "Oefening")}">
          </div>
          <div class="card-body">
            <div class="card-head">
              <div>
                <h3>${escapeHtml(exercise.name)}</h3>
                <p class="card-subtitle">${escapeHtml(exercise.muscleGroup || t("labels.muscleGroup"))}</p>
              </div>
              <button class="button primary" type="button" data-action="add-exercise" data-exercise-id="${exercise.id}">${t("buttons.addExercise")}</button>
            </div>
            <p>${exercise.source === "custom" ? t("labels.customExercise") : t("labels.standardExercise")}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderQuickExerciseResults() {
  if (!els.quickExerciseResults) {
    return;
  }

  const query = String(state.quickExerciseSearch || "").trim().toLowerCase();
  if (!query) {
    els.quickExerciseResults.innerHTML = `<p class="card-hint quick-add-hint">${t("labels.quickAddEmpty")}</p>`;
    return;
  }

  const filtered = state.exercises
    .filter((exercise) =>
      String(exercise.name || "").toLowerCase().includes(query) ||
      String(exercise.muscleGroup || "").toLowerCase().includes(query)
    )
    .slice(0, 4);

  const exactMatch = Boolean(findExerciseByName(els.quickExerciseName.value.trim()));

  const results = filtered.map(
    (exercise) => `
      <button
        class="quick-result-item"
        type="button"
        data-action="quick-add-exercise"
        data-exercise-id="${exercise.id}"
      >
        <strong>${escapeHtml(exercise.name)}</strong>
        <span>${escapeHtml(exercise.muscleGroup || t("labels.muscleGroup"))}</span>
      </button>
    `
  );

  if (!exactMatch) {
    results.push(`
      <button
        class="quick-result-item quick-result-create"
        type="button"
        data-action="quick-create-exercise"
        data-exercise-name="${escapeHtml(els.quickExerciseName.value.trim())}"
      >
        <strong>${t("labels.quickAddCreate", { name: escapeHtml(els.quickExerciseName.value.trim()) })}</strong>
        <span>${t("labels.quickAddHelp")}</span>
      </button>
    `);
  }

  els.quickExerciseResults.innerHTML = results.join("");
}

function renderStats() {
  const workoutsCount = state.workouts.length;
  const setCount = state.sets.length;
  const totalVolume = state.sets.reduce((sum, entry) => sum + safeNumber(entry.reps) * safeNumber(entry.weight), 0);
  const avgIntensity = state.sets.length
    ? state.sets.reduce((sum, entry) => sum + safeNumber(entry.intensity), 0) / state.sets.length
    : 0;
  const latestWorkout = [...state.workouts].sort((a, b) => compareDates(b.date, a.date) || compareIso(b.updatedAt, a.updatedAt))[0];

  const cards = [
    { label: t("labels.trainingCount"), value: workoutsCount.toString(), hint: t("labels.workoutCountHint") },
    { label: t("labels.setCount"), value: setCount.toString(), hint: t("labels.setCountHint") },
    { label: t("labels.volume"), value: formatNumber(totalVolume), hint: t("labels.volumeHint") },
    {
      label: t("labels.intensity"),
      value: avgIntensity ? avgIntensity.toFixed(1) : "-",
      hint: latestWorkout ? t("labels.latestWorkout", { date: formatDate(latestWorkout.date, "compact") }) : t("labels.noLatestWorkout"),
    },
  ];

  els.statsGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="stat-card">
          <span class="section-label">${card.label}</span>
          <strong>${card.value}</strong>
          <p class="card-hint">${card.hint}</p>
        </article>
      `
    )
    .join("");
}

function renderActiveWorkout() {
  const workout = getActiveWorkout();
  if (!workout) {
    els.workoutHeading.textContent = t("labels.noActiveWorkout");
    els.activeExercises.innerHTML = `
      <div class="empty-state">
        <strong>${t("labels.noActiveWorkout")}</strong>
        <p class="card-hint">${t("labels.noActiveWorkoutHint")}</p>
      </div>
    `;
    fillWorkoutFields(null);
    return;
  }

  els.workoutHeading.textContent = workout.title || t("labels.workout");
  fillWorkoutFields(workout);

  const exerciseIds = Array.isArray(workout.exerciseIds) ? workout.exerciseIds : [];
  if (!exerciseIds.length) {
    els.activeExercises.innerHTML = `
      <div class="empty-state">
        <strong>${t("labels.noWorkoutExercises")}</strong>
        <p class="card-hint">${t("labels.noWorkoutExercisesHint")}</p>
      </div>
    `;
    return;
  }

  els.activeExercises.innerHTML = exerciseIds
    .map((exerciseId) => {
      const exercise = state.exercises.find((item) => item.id === exerciseId);
      if (!exercise) {
        return `
          <article class="workout-exercise">
            <strong>${t("labels.notFound")}</strong>
          </article>
        `;
      }

      const sets = state.sets
        .filter((entry) => entry.workoutId === workout.id && entry.exerciseId === exerciseId)
        .sort((a, b) => a.setNumber - b.setNumber);
      const collapsed = isExerciseCollapsed(workout.id, exercise.id);
      const selected = getSelectedExerciseId(workout) === exercise.id;

      return `
        <article
          class="workout-exercise ${collapsed ? "collapsed" : ""} ${selected ? "selected" : ""}"
          data-workout-card="true"
          data-workout-id="${workout.id}"
          data-exercise-id="${exercise.id}"
        >
          <div
            class="exercise-toolbar"
            data-action="select-exercise"
            data-workout-id="${workout.id}"
            data-exercise-id="${exercise.id}"
          >
            <div class="exercise-title">
              <div class="card-head">
                <div>
                  <h3>${escapeHtml(exercise.name)}</h3>
                  <p class="meta">${escapeHtml(exercise.muscleGroup || t("labels.muscleGroup"))}</p>
                </div>
              </div>
              <p class="card-hint">${sets.length ? `${sets.length} ${t("labels.setsLogged")}` : t("labels.noSets")}${selected ? ` · ${t("labels.selectedExercise").toLowerCase()}` : ""}</p>
            </div>
            <div class="exercise-toolbar-actions">
              <button
                class="button ghost exercise-collapse-toggle"
                type="button"
                data-action="toggle-exercise"
                data-workout-id="${workout.id}"
                data-exercise-id="${exercise.id}"
                aria-expanded="${collapsed ? "false" : "true"}"
                aria-label="${collapsed ? t("buttons.expandExercise") : t("buttons.collapseExercise")}"
              >
                <span class="button-icon" aria-hidden="true">${collapsed ? chevronDownIcon() : chevronUpIcon()}</span>
                <span class="button-label">${collapsed ? t("buttons.expandExercise") : t("buttons.collapseExercise")}</span>
              </button>
              <button
                class="button secondary compact-action-button"
                type="button"
                data-action="add-set"
                data-workout-id="${workout.id}"
                data-exercise-id="${exercise.id}"
                aria-label="${t("buttons.addSet")}"
              >
                <span class="button-icon" aria-hidden="true">${plusIcon()}</span>
                <span class="button-label">${t("buttons.addSetCompact")}</span>
              </button>
              <button
                class="button ghost danger compact-action-button"
                type="button"
                data-action="remove-exercise"
                data-workout-id="${workout.id}"
                data-exercise-id="${exercise.id}"
                aria-label="${t("buttons.removeExercise")}"
              >
                <span class="button-icon" aria-hidden="true">${trashIcon()}</span>
                <span class="button-label">${t("buttons.removeExercise")}</span>
              </button>
            </div>
          </div>

          <div class="workout-exercise-body ${collapsed ? "hidden" : ""}">
            <div class="exercise-card">
              <div class="exercise-image">
                <img src="${getExerciseImage(exercise)}" alt="${escapeHtml(exercise.name || "Oefening")}">
              </div>
              <div class="card-body">
                <div class="tag-row">
                  <span class="tag">${escapeHtml(exercise.muscleGroup || t("labels.muscleGroup"))}</span>
                  <span class="tag">${exercise.source === "custom" ? t("labels.customExercise") : t("labels.standardExercise")}</span>
                </div>
                <p>${t("labels.readyToLog", { name: escapeHtml(exercise.name) })}</p>
              </div>
            </div>

            <div class="table-wrap">
              <table class="set-table">
                <thead>
                  <tr>
                    <th>${t("labels.setCount")}</th>
                    <th>${t("labels.reps")}</th>
                    <th>${t("labels.weight")}</th>
                    <th>${t("labels.intensity")}</th>
                    <th>${t("labels.notes")}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${renderSetRows(workout.id, exercise.id, sets)}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSetRows(workoutId, exerciseId, sets) {
  const rows = sets.length ? sets : [createOptimisticSetRow(1)];
  return rows
    .map((entry) => {
      const setNumber = entry.setNumber || 1;
      const setId = entry.id || "";

      return `
        <tr>
          <td><strong>${setNumber}</strong></td>
          <td>
            <span class="mobile-cell-label">${t("labels.reps")}</span>
            <input
              type="number"
              min="0"
              step="1"
              placeholder="8"
              value="${entry.reps ?? ""}"
              data-set-id="${setId}"
              data-set-field="reps"
            >
          </td>
          <td>
            <span class="mobile-cell-label">${t("labels.weight")}</span>
            <input
              type="number"
              min="0"
              step="0.5"
              placeholder="80"
              value="${entry.weight ?? ""}"
              data-set-id="${setId}"
              data-set-field="weight"
            >
          </td>
          <td>
            <span class="mobile-cell-label">${t("labels.intensity")}</span>
            <input
              type="number"
              min="0"
              max="10"
              step="0.5"
              placeholder="7.5"
              value="${entry.intensity ?? ""}"
              data-set-id="${setId}"
              data-set-field="intensity"
            >
          </td>
          <td>
            <span class="mobile-cell-label">${t("labels.notes")}</span>
            <textarea
              rows="1"
              placeholder="Bijv. zwaar maar strak"
              data-set-id="${setId}"
              data-set-field="notes"
            >${escapeHtml(entry.notes ?? "")}</textarea>
          </td>
          <td>
            <div class="set-actions">
              <button class="icon-button danger" type="button" data-action="delete-set" data-set-id="${setId}" aria-label="Set verwijderen">&times;</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderHistory() {
  if (!state.workouts.length) {
    els.historyList.innerHTML = `
      <div class="history-empty">${t("labels.noWorkouts")}</div>
    `;
    return;
  }

  const workouts = [...state.workouts].sort((a, b) => compareDates(b.date, a.date) || compareIso(b.updatedAt, a.updatedAt)).slice(0, 12);
  els.historyList.innerHTML = workouts
    .map((workout) => {
      const exerciseCount = Array.isArray(workout.exerciseIds) ? workout.exerciseIds.length : 0;
      const setCount = state.sets.filter((entry) => entry.workoutId === workout.id).length;
      const isActive = workout.id === state.activeWorkoutId;

      return `
        <article class="history-card ${isActive ? "active" : ""}">
          <div class="history-top">
            <div>
              <h3>${escapeHtml(workout.title || t("labels.workout"))}</h3>
              <p class="card-subtitle">${formatDate(workout.date, "full")}</p>
            </div>
            <span class="status-pill soft">${workout.status === "completed" ? t("labels.completed") : t("labels.draft")}</span>
          </div>
          <div class="history-meta">
            <span>${exerciseCount} ${t("labels.exercises")}</span>
            <span>${setCount} ${t("labels.setCount")}</span>
          </div>
          <p class="card-hint">${escapeHtml(workout.notes || t("labels.noNotes"))}</p>
          <div class="history-actions">
            <button class="button secondary" type="button" data-action="open-workout" data-workout-id="${workout.id}">${t("buttons.openWorkout")}</button>
            <button class="button ghost danger" type="button" data-action="delete-workout" data-workout-id="${workout.id}">${t("buttons.deleteWorkout")}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderMobileWorkoutSummary() {
  if (!els.mobileWorkoutSummary) {
    return;
  }

  const workout = getActiveWorkout();
  if (!workout) {
    els.mobileWorkoutSummary.innerHTML = `
      <div class="mobile-summary-card empty">
        <strong>${t("labels.mobileSummaryEmpty")}</strong>
      </div>
    `;
    return;
  }

  const exerciseCount = Array.isArray(workout.exerciseIds) ? workout.exerciseIds.length : 0;
  const setCount = state.sets.filter((entry) => entry.workoutId === workout.id).length;
  const selectedExercise = state.exercises.find((exercise) => exercise.id === getSelectedExerciseId(workout));

  els.mobileWorkoutSummary.innerHTML = `
    <div class="mobile-summary-card">
      <div>
        <small>${escapeHtml(getWorkoutPersonName(workout))}</small>
        <strong>${escapeHtml(workout.title || t("labels.workout"))}</strong>
      </div>
      <div class="mobile-summary-meta">
        <span>${formatDate(workout.date || todayIso(), "compact")}</span>
        <span>${exerciseCount} ${t("labels.exercises").toLowerCase()} · ${setCount} ${t("labels.setCount").toLowerCase()}</span>
        <span>${t("labels.selectedExercise")}: ${escapeHtml(selectedExercise?.name || t("labels.noWorkoutExercises"))}</span>
      </div>
    </div>
  `;
}

function fillWorkoutFields(workout) {
  if (!workout) {
    els.workoutPersonName.value = "";
    els.workoutTitle.value = "";
    els.workoutDate.value = todayIso();
    els.workoutNotes.value = "";
    renderWorkoutMetaSummary(null);
    els.completeWorkoutBtn.textContent = t("buttons.completeWorkout");
    els.completeWorkoutBtn.disabled = true;
    els.duplicateWorkoutBtn.disabled = true;
    return;
  }

  els.workoutPersonName.value = getWorkoutPersonName(workout);
  els.workoutTitle.value = workout.title || "";
  els.workoutDate.value = workout.date || todayIso();
  els.workoutNotes.value = workout.notes || "";
  renderWorkoutMetaSummary(workout);
  els.completeWorkoutBtn.textContent = workout.status === "completed" ? t("buttons.reopenWorkout") : t("buttons.completeWorkout");
  els.completeWorkoutBtn.disabled = false;
  els.duplicateWorkoutBtn.disabled = !hasDraftWorkoutCapacity();
}

async function updateWorkoutField(field, value) {
  const workout = getActiveWorkout();
  if (!workout) {
    return;
  }

  const patch = { [field]: value, updatedAt: new Date().toISOString() };
  await updateWorkoutRecord(workout.id, patch);
  if (field === "title") {
    els.workoutHeading.textContent = value || t("labels.workout");
  }

  renderStats();
  renderHistory();
  setSaveStatus(t("labels.workoutSaved"));
}

async function addExerciseToWorkout(workoutId, exerciseId) {
  const workout = state.workouts.find((item) => item.id === workoutId);
  if (!workout || !exerciseId) {
    return;
  }

  const exerciseIds = Array.isArray(workout.exerciseIds) ? [...workout.exerciseIds] : [];
  if (!exerciseIds.includes(exerciseId)) {
    exerciseIds.push(exerciseId);
    await updateWorkoutRecord(workoutId, { exerciseIds, updatedAt: new Date().toISOString() });
  }

  selectExercise(workoutId, exerciseId);
  delete state.collapsedExercises[exerciseCollapseKey(workoutId, exerciseId)];

  const existingSets = state.sets.filter((entry) => entry.workoutId === workoutId && entry.exerciseId === exerciseId);
  if (!existingSets.length) {
    await putRecord(STORE_SETS, createSetEntry(workoutId, exerciseId, 1, existingSets[0]));
  }
}

async function handleExerciseSubmit({ name, muscleGroup, onDone }) {
  const trimmedName = String(name || "").trim();
  const resolvedGroup = String(muscleGroup || "").trim() || "Custom";

  if (!trimmedName) {
    return;
  }

  const existingExercise = findExerciseByName(trimmedName);
  if (existingExercise) {
    const workout = getActiveWorkout();
    if (workout) {
      await addExerciseToWorkout(workout.id, existingExercise.id);
    }

    if (typeof onDone === "function") {
      onDone();
    }
    await refresh();
    setSaveStatus(t("labels.exerciseExists"));
    return;
  }

  const accent = pickAccent(trimmedName);
  const symbol = trimmedName
    .split(" ")
    .slice(0, 3)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const exercise = {
    id: slugify(`${trimmedName}-${crypto.randomUUID().slice(0, 8)}`),
    name: trimmedName,
    muscleGroup: resolvedGroup,
    symbol,
    accent,
    image: buildExerciseArt(trimmedName, accent, symbol),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    source: "custom",
  };

  await putRecord(STORE_EXERCISES, exercise);

  const workout = getActiveWorkout();
  if (workout) {
    await addExerciseToWorkout(workout.id, exercise.id);
  }

  if (typeof onDone === "function") {
    onDone();
  }

  await refresh();
  setSaveStatus(t("labels.exerciseAdded"));
}

async function addSetToExercise(workoutId, exerciseId) {
  const relevantSets = state.sets
    .filter((entry) => entry.workoutId === workoutId && entry.exerciseId === exerciseId)
    .sort((a, b) => a.setNumber - b.setNumber);
  const nextSetNumber = relevantSets.length ? relevantSets[relevantSets.length - 1].setNumber + 1 : 1;
  const previous = relevantSets[relevantSets.length - 1] || null;
  await putRecord(STORE_SETS, createSetEntry(workoutId, exerciseId, nextSetNumber, previous));
  await updateWorkoutRecord(workoutId, { updatedAt: new Date().toISOString() });
}

async function removeExerciseFromWorkout(workoutId, exerciseId) {
  const workout = state.workouts.find((item) => item.id === workoutId);
  if (!workout) {
    return;
  }

  const exerciseIds = (workout.exerciseIds || []).filter((id) => id !== exerciseId);
  await updateWorkoutRecord(workoutId, { exerciseIds, updatedAt: new Date().toISOString() });
  delete state.collapsedExercises[exerciseCollapseKey(workoutId, exerciseId)];

  const entries = state.sets.filter((entry) => entry.workoutId === workoutId && entry.exerciseId === exerciseId);
  await deleteMany(STORE_SETS, entries.map((entry) => entry.id));
}

async function removeWorkoutRecord(workoutId) {
  if (!workoutId) {
    return;
  }

  const workout = state.workouts.find((item) => item.id === workoutId);
  if (!workout) {
    return;
  }

  const entries = state.sets.filter((entry) => entry.workoutId === workoutId);
  await deleteMany(STORE_SETS, entries.map((entry) => entry.id));
  await deleteRecord(STORE_WORKOUTS, workoutId);
  for (const key of Object.keys(state.collapsedExercises)) {
    if (key.startsWith(`${workoutId}:`)) {
      delete state.collapsedExercises[key];
    }
  }
}

async function deleteSet(setId) {
  if (!setId) {
    return;
  }

  const entry = state.sets.find((item) => item.id === setId);
  await deleteRecord(STORE_SETS, setId);
  if (entry) {
    await updateWorkoutRecord(entry.workoutId, { updatedAt: new Date().toISOString() });
    const remaining = state.sets.filter(
      (item) => item.workoutId === entry.workoutId && item.exerciseId === entry.exerciseId && item.id !== setId
    );
    if (!remaining.length) {
      await putRecord(STORE_SETS, createSetEntry(entry.workoutId, entry.exerciseId, 1));
    }
  }
}

async function updateSetField(setId, field, value) {
  const entry = state.sets.find((item) => item.id === setId);
  if (!entry) {
    return;
  }

  const patch = { [field]: field === "notes" ? value : normalizeNumericInput(value), updatedAt: new Date().toISOString() };
  await putRecord(STORE_SETS, { ...entry, ...patch });
  Object.assign(entry, patch);
  await updateWorkoutRecord(entry.workoutId, { updatedAt: new Date().toISOString() });
  renderStats();
}

async function createWorkoutRecord(data) {
  const workout = {
    id: crypto.randomUUID(),
    personName: data.personName,
    title: data.title,
    date: data.date,
    notes: data.notes,
    status: data.status || "draft",
    exerciseIds: Array.isArray(data.exerciseIds) ? data.exerciseIds : [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  await putRecord(STORE_WORKOUTS, workout);
  return workout;
}

async function updateWorkoutRecord(workoutId, patch) {
  const workout = state.workouts.find((item) => item.id === workoutId);
  if (!workout) {
    return;
  }

  const updated = { ...workout, ...patch, updatedAt: new Date().toISOString() };
  await putRecord(STORE_WORKOUTS, updated);
  Object.assign(workout, updated);
}

async function duplicateWorkout(workout) {
  const copy = await createWorkoutRecord({
    personName: getWorkoutPersonName(workout),
    title: `${workout.title || t("labels.workout")}${t("labels.copySuffix")}`,
    date: todayIso(),
    notes: workout.notes || "",
    status: "draft",
    exerciseIds: [...(workout.exerciseIds || [])],
  });

  const sourceSets = state.sets.filter((entry) => entry.workoutId === workout.id);
  for (const source of sourceSets) {
    await putRecord(STORE_SETS, {
      ...createSetEntry(copy.id, source.exerciseId, source.setNumber, source),
      reps: source.reps,
      weight: source.weight,
      intensity: source.intensity,
      notes: source.notes,
    });
  }

  return copy;
}

async function createPartnerWorkout(workout) {
  const partnerWorkout = await createWorkoutRecord({
    personName: buildPartnerPersonName(),
    title: buildPartnerWorkoutTitle(workout),
    date: workout.date || todayIso(),
    notes: "",
    status: "draft",
    exerciseIds: [...(workout.exerciseIds || [])],
  });

  for (const exerciseId of partnerWorkout.exerciseIds) {
    await putRecord(STORE_SETS, createSetEntry(partnerWorkout.id, exerciseId, 1));
  }

  return partnerWorkout;
}

function createSetEntry(workoutId, exerciseId, setNumber, previous = null) {
  return {
    id: crypto.randomUUID(),
    workoutId,
    exerciseId,
    setNumber,
    reps: previous?.reps ?? "",
    weight: previous?.weight ?? "",
    intensity: previous?.intensity ?? "",
    notes: previous?.notes ?? "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function createOptimisticSetRow(setNumber) {
  return { setNumber, reps: "", weight: "", intensity: "", notes: "" };
}

function findExerciseByName(name) {
  const normalizedName = normalizeText(name);
  if (!normalizedName) {
    return null;
  }

  return state.exercises.find((exercise) => normalizeText(exercise.name) === normalizedName) || null;
}

function makeFreshWorkoutData() {
  const date = todayIso();
  return {
    personName: t("labels.defaultPerson"),
    title: `${t("labels.defaultWorkoutPrefix")} - ${formatDate(date, "compact")}`,
    date,
    notes: "",
    status: "draft",
    exerciseIds: [],
  };
}

function getActiveWorkout() {
  return state.workouts.find((workout) => workout.id === state.activeWorkoutId) || null;
}

function getDraftWorkouts() {
  return state.workouts
    .filter((workout) => workout.status === "draft")
    .sort((a, b) => compareIso(b.updatedAt, a.updatedAt) || compareDates(b.date, a.date));
}

function hasDraftWorkoutCapacity() {
  return getDraftWorkouts().length < MAX_ACTIVE_WORKOUTS;
}

function ensureActiveWorkoutSelection() {
  const current = state.workouts.find((workout) => workout.id === state.activeWorkoutId) || null;
  if (current) {
    return;
  }

  const drafts = getDraftWorkouts();
  if (drafts.length) {
    state.activeWorkoutId = drafts[0].id;
    return;
  }

  state.activeWorkoutId = current?.id || state.workouts[0]?.id || null;
}

function buildPartnerWorkoutTitle(workout) {
  const baseTitle = String(workout?.title || "").trim() || `${t("labels.defaultWorkoutPrefix")} - ${formatDate(workout?.date || todayIso(), "compact")}`;
  const suffix = t("labels.partnerSuffix");
  return baseTitle.endsWith(suffix) ? `${baseTitle} 2` : `${baseTitle}${suffix}`;
}

function buildPartnerPersonName() {
  const baseName = t("labels.partnerPerson");
  const existingNames = new Set(
    getDraftWorkouts()
      .map((workout) => normalizeText(workout.personName))
      .filter(Boolean)
  );

  if (!existingNames.has(normalizeText(baseName))) {
    return baseName;
  }

  let index = 2;
  while (existingNames.has(normalizeText(`${baseName} ${index}`))) {
    index += 1;
  }

  return `${baseName} ${index}`;
}

function exerciseCollapseKey(workoutId, exerciseId) {
  return `${workoutId}:${exerciseId}`;
}

function isExerciseCollapsed(workoutId, exerciseId) {
  return Boolean(state.collapsedExercises[exerciseCollapseKey(workoutId, exerciseId)]);
}

function toggleExerciseCollapsed(workoutId, exerciseId) {
  if (!workoutId || !exerciseId) {
    return;
  }

  const key = exerciseCollapseKey(workoutId, exerciseId);
  state.collapsedExercises[key] = !state.collapsedExercises[key];
}

function selectExercise(workoutId, exerciseId) {
  if (!workoutId || !exerciseId) {
    return;
  }

  state.selectedExerciseByWorkout[workoutId] = exerciseId;
}

function getSelectedExerciseId(workout) {
  const workoutId = workout?.id;
  if (!workoutId) {
    return null;
  }

  const selected = state.selectedExerciseByWorkout[workoutId];
  const exerciseIds = Array.isArray(workout.exerciseIds) ? workout.exerciseIds : [];
  if (selected && exerciseIds.includes(selected)) {
    return selected;
  }

  const fallback = exerciseIds[0] || null;
  if (fallback) {
    state.selectedExerciseByWorkout[workoutId] = fallback;
  }
  return fallback;
}

function cycleActiveWorkout() {
  const drafts = getDraftWorkouts();
  if (!drafts.length) {
    return false;
  }

  const currentIndex = drafts.findIndex((workout) => workout.id === state.activeWorkoutId);
  const nextWorkout = drafts[(currentIndex + 1 + drafts.length) % drafts.length];
  if (!nextWorkout) {
    return false;
  }

  state.activeWorkoutId = nextWorkout.id;
  return true;
}

function focusExerciseCard(workoutId, exerciseId) {
  if (!workoutId || !exerciseId) {
    return;
  }

  const selector = `[data-workout-card="true"][data-workout-id="${workoutId}"][data-exercise-id="${exerciseId}"]`;
  const element = document.querySelector(selector);
  element?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getWorkoutPersonName(workout) {
  return String(workout?.personName || "").trim() || t("labels.defaultPerson");
}

function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function formatNumber(value) {
  const locale = state.lang === "en" ? "en-US" : "nl-NL";
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function safeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeNumericInput(value) {
  if (value === "") {
    return "";
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : "";
}

function loadLanguage() {
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return stored === "en" ? "en" : DEFAULT_LANG;
}

function loadTheme() {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "dark" ? "dark" : DEFAULT_THEME;
}

function setLanguage(lang) {
  state.lang = lang === "en" ? "en" : DEFAULT_LANG;
  window.localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  applyTranslations();
  renderAll();
  setSaveStatus(t("labels.dataSaved"));
}

function setTheme(theme) {
  state.theme = theme === "dark" ? "dark" : DEFAULT_THEME;
  window.localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  applyTheme();
  applyTranslations();
  renderAll();
}

function applyTheme() {
  document.body.dataset.theme = state.theme;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.content = state.theme === "dark" ? "#101927" : "#efe3d1";
  }
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function t(path, vars = {}) {
  const parts = String(path).split(".");
  let value = I18N[state.lang] || I18N[DEFAULT_LANG];

  for (const part of parts) {
    value = value?.[part];
  }

  const fallback = parts.reduce((acc, part) => acc?.[part], I18N[DEFAULT_LANG]);
  const text = typeof value === "string" ? value : typeof fallback === "string" ? fallback : path;

  return text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}

function formatDate(dateValue, variant = "full") {
  const locale = state.lang === "en" ? "en-US" : "nl-NL";
  const options =
    variant === "compact"
      ? { day: "numeric", month: "short" }
      : { day: "numeric", month: "short", year: "numeric" };

  return new Intl.DateTimeFormat(locale, options).format(new Date(dateValue));
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t("meta.title");

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = t("meta.description");
  }

  if (els.appHeading) els.appHeading.textContent = t("hero.title");
  if (els.newWorkoutBtn) els.newWorkoutBtn.textContent = t("buttons.newWorkout");
  if (els.addCurrentWorkoutBtn) els.addCurrentWorkoutBtn.textContent = t("buttons.addCurrentWorkout");
  if (els.workoutMetaToggle) {
    els.workoutMetaToggle.textContent = state.workoutMetaExpanded ? t("buttons.hideDetails") : t("buttons.showDetails");
  }
  if (els.quickAddToggle) {
    els.quickAddToggle.textContent = state.quickAddExpanded ? t("buttons.hideQuickAdd") : t("buttons.showQuickAdd");
  }
  if (els.exerciseListToggle) {
    els.exerciseListToggle.textContent = state.exerciseListExpanded ? t("buttons.hideExerciseList") : t("buttons.showExerciseList");
  }
  if (els.exportJsonBtn) els.exportJsonBtn.textContent = t("buttons.exportJson");
  if (els.exportCsvBtn) els.exportCsvBtn.textContent = t("buttons.exportCsv");
  if (els.exportExcelBtn) els.exportExcelBtn.textContent = t("buttons.exportExcel");
  if (els.duplicateWorkoutBtn) els.duplicateWorkoutBtn.textContent = t("buttons.duplicateWorkout");
  if (els.exerciseSearch) els.exerciseSearch.placeholder = state.lang === "en" ? "e.g. bench press" : "Bijv. bench press";
  if (els.exerciseName) els.exerciseName.placeholder = state.lang === "en" ? "e.g. Bulgarian Split Squat" : "Bijv. Bulgarian Split Squat";
  if (els.exerciseGroup) els.exerciseGroup.placeholder = state.lang === "en" ? "e.g. Legs" : "Bijv. Legs";
  if (els.quickExerciseName) {
    els.quickExerciseName.placeholder = state.lang === "en" ? "Search or create an exercise" : "Zoek of maak een oefening";
  }
  if (els.quickExerciseGroup) {
    els.quickExerciseGroup.placeholder = state.lang === "en" ? "Only needed for a new exercise" : "Alleen nodig bij nieuwe oefening";
  }
  if (els.workoutNotes) {
    els.workoutNotes.placeholder =
      state.lang === "en" ? "How did the workout feel? Focus points?" : "Hoe voelde de training? Focuspunten?";
  }
  if (els.exerciseForm) {
    const submit = els.exerciseForm.querySelector('button[type="submit"]');
    if (submit) submit.textContent = t("buttons.addExercise");
  }
  if (els.quickExerciseForm) {
    const submit = els.quickExerciseForm.querySelector('button[type="submit"]');
    if (submit) submit.textContent = t("buttons.addExerciseInline");
  }
  if (els.workoutHeading && !getActiveWorkout()) {
    els.workoutHeading.textContent = t("labels.noActiveWorkout");
  }
  if (els.completeWorkoutBtn) {
    const workout = getActiveWorkout();
    els.completeWorkoutBtn.textContent = workout?.status === "completed" ? t("buttons.reopenWorkout") : t("buttons.completeWorkout");
  }
  if (els.scrollLibraryBtn) els.scrollLibraryBtn.textContent = t("buttons.goToExercises");
  if (els.importJsonBtn) els.importJsonBtn.textContent = t("buttons.importJson");
  if (els.resetDataBtn) els.resetDataBtn.textContent = t("buttons.resetAll");
  if (els.languageButtons.length) {
    for (const button of els.languageButtons) {
      const isActive = button.dataset.langChoice === state.lang;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }
  if (els.themeButtons.length) {
    for (const button of els.themeButtons) {
      const isActive = button.dataset.themeChoice === state.theme;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
      button.innerHTML = getThemeButtonMarkup(
        button.dataset.themeChoice === "dark" ? moonIcon() : sunIcon(),
        button.dataset.themeChoice === "dark" ? t("buttons.darkTheme") : t("buttons.lightTheme")
      );
    }
  }
  if (els.mobileTabButtons.length) {
    for (const button of els.mobileTabButtons) {
      const key = button.dataset.mobileTab === "library" ? "nav.exercises" : button.dataset.mobileTab === "history" ? "nav.history" : "nav.training";
      const icon =
        button.dataset.mobileTab === "library"
          ? libraryIcon()
          : button.dataset.mobileTab === "history"
            ? historyIcon()
            : workoutIcon();
      button.innerHTML = getMobileNavButtonMarkup(icon, t(key));
    }
  }
  if (els.mobileAddExerciseBtn) {
    els.mobileAddExerciseBtn.innerHTML = getMobileActionButtonMarkup(addExerciseIcon(), t("buttons.mobileAddExercise"));
  }
  if (els.mobileAddSetBtn) {
    els.mobileAddSetBtn.innerHTML = getMobileActionButtonMarkup(plusIcon(), t("buttons.mobileAddSet"));
  }
  if (els.mobileSwitchWorkoutBtn) {
    els.mobileSwitchWorkoutBtn.innerHTML = getMobileActionButtonMarkup(swapIcon(), t("buttons.mobileSwitchWorkout"));
  }

  const elements = {
    "[data-i18n='labels.saved']": t("labels.saved"),
    "[data-i18n='labels.language']": t("labels.language"),
    "[data-i18n='labels.theme']": t("labels.theme"),
    "[data-i18n='status.offline']": t("labels.offline"),
    "[data-i18n='status.browserDb']": t("labels.browserDb"),
    "[data-i18n='section.exercises']": t("labels.exercises"),
    "[data-i18n='section.library']": t("labels.library"),
    "[data-i18n='field.search']": t("labels.search"),
    "[data-i18n='field.newExercise']": t("labels.newExercise"),
    "[data-i18n='field.quickExerciseName']": t("labels.quickExerciseName"),
    "[data-i18n='field.quickMuscleGroup']": t("labels.quickMuscleGroup"),
    "[data-i18n='field.muscleGroup']": t("labels.muscleGroup"),
    "[data-i18n='section.activeWorkout']": t("labels.activeWorkout"),
    "[data-i18n='section.activeWorkouts']": t("labels.activeWorkouts"),
    "[data-i18n='section.workoutDetails']": t("labels.workoutDetails"),
    "[data-i18n='section.quickAdd']": t("labels.quickAdd"),
    "[data-i18n='section.exerciseList']": t("labels.exerciseList"),
    "[data-i18n='field.personName']": t("labels.personName"),
    "[data-i18n='field.title']": t("labels.title"),
    "[data-i18n='field.date']": t("labels.date"),
    "[data-i18n='field.workoutNotes']": t("labels.workoutNotes"),
    "[data-i18n='section.logbook']": t("labels.logbook"),
    "[data-i18n='section.history']": t("labels.history"),
    "[data-i18n='section.recentWorkouts']": t("labels.recentWorkouts"),
    "[data-i18n='section.backup']": t("labels.backup"),
    "[data-i18n='labels.libraryHelp']": t("labels.libraryHelp"),
    "[data-i18n='labels.quickAddHelp']": t("labels.quickAddHelp"),
    "[data-i18n='labels.exerciseListHelp']": t("labels.exerciseListHelp"),
    "[data-i18n='labels.activeWorkoutHint']": t("labels.activeWorkoutHint"),
    "[data-i18n='labels.backupHelp']": t("labels.backupHelp"),
  };

  for (const [selector, text] of Object.entries(elements)) {
    for (const element of document.querySelectorAll(selector)) {
      element.textContent = text;
    }
  }
}

function renderWorkoutMetaSummary(workout) {
  if (!els.workoutMetaSummary) {
    return;
  }

  if (!workout) {
    els.workoutMetaSummary.textContent = t("labels.noActiveWorkout");
    return;
  }

  els.workoutMetaSummary.textContent = [
    getWorkoutPersonName(workout),
    formatDate(workout.date || todayIso(), "compact"),
    workout.title || t("labels.workout"),
  ].join(" · ");
}

function renderMobileLayout() {
  const mobile = isMobileViewport();
  document.body.classList.toggle("mobile-mode", mobile);

  const panelMap = [
    [els.libraryPanel, "library"],
    [els.workoutPanel, "workout"],
    [els.historyPanel, "history"],
  ];

  for (const [panel, key] of panelMap) {
    if (!panel) {
      continue;
    }
    panel.classList.toggle("mobile-panel-hidden", mobile && state.mobileTab !== key);
  }

  if (els.mobileTabButtons.length) {
    for (const button of els.mobileTabButtons) {
      const isActive = button.dataset.mobileTab === state.mobileTab;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  if (els.workoutMetaFields) {
    els.workoutMetaFields.classList.toggle("hidden", mobile && !state.workoutMetaExpanded);
  }

  if (els.workoutMetaToggle) {
    els.workoutMetaToggle.classList.toggle("hidden", !mobile);
    els.workoutMetaToggle.textContent = state.workoutMetaExpanded ? t("buttons.hideDetails") : t("buttons.showDetails");
  }

  if (!mobile && els.workoutMetaFields) {
    els.workoutMetaFields.classList.remove("hidden");
  }

  if (els.mobileWorkoutSummary) {
    els.mobileWorkoutSummary.classList.toggle("hidden", !mobile || state.mobileTab !== "workout");
  }

  if (els.quickAddContent) {
    els.quickAddContent.classList.toggle("hidden", !state.quickAddExpanded);
  }

  if (els.quickAddSection) {
    els.quickAddSection.classList.toggle("collapsed", !state.quickAddExpanded);
  }

  if (els.activeExercises) {
    els.activeExercises.classList.toggle("hidden", !state.exerciseListExpanded);
  }

  if (els.exerciseListSection) {
    els.exerciseListSection.classList.toggle("collapsed", !state.exerciseListExpanded);
  }

  if (els.quickAddToggle) {
    els.quickAddToggle.textContent = state.quickAddExpanded ? t("buttons.hideQuickAdd") : t("buttons.showQuickAdd");
  }

  if (els.exerciseListToggle) {
    els.exerciseListToggle.textContent = state.exerciseListExpanded ? t("buttons.hideExerciseList") : t("buttons.showExerciseList");
  }

  if (els.mobileActionBar) {
    els.mobileActionBar.classList.toggle("hidden", !mobile || state.mobileTab !== "workout");
  }
}

function pickAccent(text) {
  const sum = [...text].reduce((acc, character) => acc + character.charCodeAt(0), 0);
  return EXERCISE_PALETTE[sum % EXERCISE_PALETTE.length];
}

function getExerciseImage(exercise) {
  const name = exercise?.name || "Oefening";
  const accent = exercise?.accent || pickAccent(name);
  const symbol = exercise?.symbol || name
    .split(" ")
    .slice(0, 3)
    .map((part) => part[0] || "")
    .join("")
    .toUpperCase() || "EX";

  return exercise?.image || buildExerciseArt(name, accent, symbol);
}

function buildExerciseArt(name, accent, symbol) {
  const safeName = escapeXml(name);
  const safeSymbol = escapeXml(symbol);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" role="img" aria-label="${safeName}">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="#0d1728"/>
        </linearGradient>
      </defs>
      <rect width="420" height="420" rx="42" fill="url(#bg)"/>
      <rect x="28" y="28" width="364" height="364" rx="34" fill="rgba(255,255,255,0.06)"/>
      <circle cx="100" cy="118" r="24" fill="rgba(255,255,255,0.18)"/>
      <circle cx="320" cy="298" r="28" fill="rgba(255,255,255,0.12)"/>
      <path d="M88 252c0-9 7-16 16-16h38v-46c0-10 8-18 18-18h16c10 0 18 8 18 18v46h48v-46c0-10 8-18 18-18h16c10 0 18 8 18 18v46h38c9 0 16 7 16 16s-7 16-16 16h-38v46c0 10-8 18-18 18h-16c-10 0-18-8-18-18v-46h-48v46c0 10-8 18-18 18h-16c-10 0-18-8-18-18v-46h-38c-9 0-16-7-16-16Z" fill="rgba(6,16,25,0.75)"/>
      <text x="50%" y="92" text-anchor="middle" fill="#f5f7fb" font-size="34" font-weight="700" letter-spacing="4">${safeSymbol}</text>
      <text x="50%" y="360" text-anchor="middle" fill="rgba(245,247,251,0.95)" font-size="24" font-weight="600">${safeName}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function plusIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 3.25v9.5M3.25 8h9.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"/>
    </svg>
  `;
}

function chevronDownIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="m4.25 6.25 3.75 3.75 3.75-3.75" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"/>
    </svg>
  `;
}

function chevronUpIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="m4.25 9.75 3.75-3.75 3.75 3.75" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"/>
    </svg>
  `;
}

function trashIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M5.75 2.75h4.5M3.75 4.5h8.5M6.5 6.5v4.25M9.5 6.5v4.25M5 4.5l.45 7.05c.05.76.68 1.35 1.45 1.35h2.2c.77 0 1.4-.59 1.45-1.35L11 4.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"/>
    </svg>
  `;
}

function workoutIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M2.5 6.25h1.5v3.5H2.5m9.5-3.5h1.5v3.5H12M4 8h8M5.5 5v6M10.5 5v6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"/>
    </svg>
  `;
}

function libraryIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 3.25h10v9.5H3zM5.5 3.25v9.5M8.75 3.25v9.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25"/>
    </svg>
  `;
}

function historyIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 8a5 5 0 1 0 1.45-3.5M3 3.5v3h3" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"/>
      <path d="M8 5.5V8l1.85 1.35" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"/>
    </svg>
  `;
}

function addExerciseIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 4h6v9H3zM10.75 5.5v5M8.25 8h5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"/>
    </svg>
  `;
}

function swapIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.25 5.25h7.5m0 0-2-2m2 2-2 2M12.75 10.75h-7.5m0 0 2-2m-2 2 2 2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35"/>
    </svg>
  `;
}

function sunIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.55 3.55l1.05 1.05M11.4 11.4l1.05 1.05M12.45 3.55 11.4 4.6M4.6 11.4l-1.05 1.05" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.2"/>
    </svg>
  `;
}

function moonIcon() {
  return `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M10.9 2.45a5.45 5.45 0 1 0 2.65 10.2A5.95 5.95 0 0 1 10.9 2.45Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.3"/>
    </svg>
  `;
}

function getMobileNavButtonMarkup(icon, label) {
  return `<span class="mobile-button-icon" aria-hidden="true">${icon}</span><span class="mobile-button-text">${escapeHtml(label)}</span>`;
}

function getMobileActionButtonMarkup(icon, label) {
  return `<span class="mobile-button-icon" aria-hidden="true">${icon}</span><span class="mobile-button-text">${escapeHtml(label)}</span>`;
}

function getThemeButtonMarkup(icon, label) {
  return `<span class="theme-button-icon" aria-hidden="true">${icon}</span><span class="theme-button-text">${escapeHtml(label)}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "item";
}

function compareIso(a, b) {
  if (a === b) {
    return 0;
  }

  return String(a).localeCompare(String(b));
}

function compareDates(a, b) {
  if (a === b) {
    return 0;
  }

  return new Date(String(a)).getTime() - new Date(String(b)).getTime();
}

function setSaveStatus(text) {
  els.saveStatus.textContent = text;
  els.saveStatus.style.background = "rgba(126, 224, 197, 0.14)";
  els.saveStatus.style.borderColor = "rgba(126, 224, 197, 0.18)";
  els.saveStatus.style.color = "var(--text)";
  window.clearTimeout(state.saving);
  state.saving = window.setTimeout(() => {
    els.saveStatus.textContent = t("labels.dataSaved");
  }, 1600);
}

async function exportJson() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    workouts: await getAll(STORE_WORKOUTS),
    exercises: await getAll(STORE_EXERCISES),
    sets: await getAll(STORE_SETS),
  };

  downloadFile(`fitness-dagboek-${todayIso()}.json`, JSON.stringify(payload, null, 2), "application/json");
  setSaveStatus(t("labels.exportJsonDone"));
}

async function exportCsv() {
  const workouts = await getAll(STORE_WORKOUTS);
  const exercises = await getAll(STORE_EXERCISES);
  const sets = await getAll(STORE_SETS);
  const exerciseLookup = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  const workoutLookup = new Map(workouts.map((workout) => [workout.id, workout]));

  const rows = [
    ["person_name", "workout_title", "workout_date", "workout_notes", "status", "exercise", "muscle_group", "set_number", "reps", "weight", "intensity", "notes"],
    ...sets.map((entry) => {
      const workout = workoutLookup.get(entry.workoutId) || {};
      const exercise = exerciseLookup.get(entry.exerciseId) || {};
      return [
        getWorkoutPersonName(workout),
        workout.title || "",
        formatCsvDate(workout.date),
        (workout.notes || "").replaceAll("\n", " "),
        workout.status || "",
        exercise.name || "",
        exercise.muscleGroup || "",
        entry.setNumber ?? "",
        entry.reps ?? "",
        entry.weight ?? "",
        entry.intensity ?? "",
        (entry.notes || "").replaceAll("\n", " "),
      ];
    }),
  ];

  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  downloadFile(`fitness-dagboek-${todayIso()}.csv`, csv, "text/csv");
  setSaveStatus(t("labels.exportCsvDone"));
}

async function exportExcel() {
  const workouts = await getAll(STORE_WORKOUTS);
  const exercises = await getAll(STORE_EXERCISES);
  const sets = await getAll(STORE_SETS);
  const exerciseLookup = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  const workoutLookup = new Map(workouts.map((workout) => [workout.id, workout]));
  const groupedRows = new Map();

  for (const workout of workouts) {
    const personName = getWorkoutPersonName(workout);
    if (!groupedRows.has(personName)) {
      groupedRows.set(personName, []);
    }
  }

  for (const entry of sets) {
    const workout = workoutLookup.get(entry.workoutId) || {};
    const exercise = exerciseLookup.get(entry.exerciseId) || {};
    const personName = getWorkoutPersonName(workout);

    if (!groupedRows.has(personName)) {
      groupedRows.set(personName, []);
    }

    groupedRows.get(personName).push([
      workout.title || "",
      formatCsvDate(workout.date),
      (workout.notes || "").replaceAll("\n", " "),
      workout.status || "",
      exercise.name || "",
      exercise.muscleGroup || "",
      entry.setNumber ?? "",
      entry.reps ?? "",
      entry.weight ?? "",
      entry.intensity ?? "",
      (entry.notes || "").replaceAll("\n", " "),
    ]);
  }

  if (!groupedRows.size) {
    groupedRows.set(t("labels.defaultPerson"), []);
  }

  const workbookXml = buildWorkbookXml(groupedRows);
  downloadFile(`fitness-dagboek-${todayIso()}.xls`, workbookXml, "application/vnd.ms-excel");
  setSaveStatus(t("labels.exportExcelDone"));
}

async function handleImport(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const text = await file.text();
  let payload;

  try {
    payload = JSON.parse(text);
  } catch {
    alert(state.lang === "en" ? "This does not look like a valid JSON backup." : "Dit lijkt geen geldige JSON-backup.");
    return;
  }

  const confirmed = confirm(state.lang === "en" ? "Importing will replace the current local data. Are you sure you want to continue?" : "Importeren vervangt de huidige lokale data. Weet je zeker dat je door wilt gaan?");
  if (!confirmed) {
    return;
  }

  await clearAllData();
  if (Array.isArray(payload.exercises) && payload.exercises.length) {
    await putMany(STORE_EXERCISES, payload.exercises);
  } else {
    await seedExercisesIfNeeded();
  }

  if (Array.isArray(payload.workouts) && payload.workouts.length) {
    await putMany(STORE_WORKOUTS, payload.workouts);
  }

  if (Array.isArray(payload.sets) && payload.sets.length) {
    await putMany(STORE_SETS, payload.sets);
  }

  await refresh();
  setSaveStatus(t("labels.importDone"));
  event.target.value = "";
}

function downloadFile(filename, content, mimeType) {
  const normalizedContent =
    mimeType.includes("csv") || mimeType.includes("excel")
      ? `\uFEFF${content}`
      : content;
  const blob = new Blob([normalizedContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
}

function formatCsvDate(dateValue) {
  if (!dateValue) {
    return "";
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function buildWorkbookXml(groupedRows) {
  const header = ["workout_title", "workout_date", "workout_notes", "status", "exercise", "muscle_group", "set_number", "reps", "weight", "intensity", "notes"];
  const sheetsXml = [...groupedRows.entries()]
    .map(([personName, rows]) => {
      const safeSheetName = sanitizeWorksheetName(personName);
      const allRows = [header, ...rows];
      const rowXml = allRows
        .map((row) => `<Row>${row.map((value) => `<Cell><Data ss:Type="String">${escapeXml(String(value ?? ""))}</Data></Cell>`).join("")}</Row>`)
        .join("");

      return `<Worksheet ss:Name="${escapeXml(safeSheetName)}"><Table>${rowXml}</Table></Worksheet>`;
    })
    .join("");

  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">${sheetsXml}</Workbook>`;
}

function sanitizeWorksheetName(name) {
  const cleaned = String(name || t("labels.defaultPerson"))
    .replace(/[\\/*?:[\]]/g, " ")
    .trim()
    .slice(0, 31);

  return cleaned || t("labels.defaultPerson");
}

async function clearAllData() {
  await clearStore(STORE_WORKOUTS);
  await clearStore(STORE_EXERCISES);
  await clearStore(STORE_SETS);
}

async function addData(storeName, data) {
  const tx = state.db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  store.add(data);
  return txComplete(tx);
}

async function putRecord(storeName, data) {
  const tx = state.db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  store.put(data);
  return txComplete(tx);
}

async function putMany(storeName, items) {
  const tx = state.db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  for (const item of items) {
    store.put(item);
  }
  return txComplete(tx);
}

async function deleteRecord(storeName, key) {
  const tx = state.db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  store.delete(key);
  return txComplete(tx);
}

async function deleteMany(storeName, keys) {
  if (!keys.length) {
    return;
  }

  const tx = state.db.transaction(storeName, "readwrite");
  const store = tx.objectStore(storeName);
  for (const key of keys) {
    store.delete(key);
  }
  return txComplete(tx);
}

async function clearStore(storeName) {
  const tx = state.db.transaction(storeName, "readwrite");
  tx.objectStore(storeName).clear();
  return txComplete(tx);
}

async function getAll(storeName) {
  const tx = state.db.transaction(storeName, "readonly");
  const store = tx.objectStore(storeName);
  return requestToPromise(store.getAll());
}

async function txComplete(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((error) => {
      console.warn("Service worker registration failed", error);
    });
  });
}
