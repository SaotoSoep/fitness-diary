const DB_NAME = "fitness-dagboek";
const DB_VERSION = 1;
const STORE_WORKOUTS = "workouts";
const STORE_EXERCISES = "exercises";
const STORE_SETS = "sets";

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

const els = {
  statsGrid: document.getElementById("stats-grid"),
  saveStatus: document.getElementById("save-status"),
  exerciseCount: document.getElementById("exercise-count"),
  historyCount: document.getElementById("history-count"),
  workoutHeading: document.getElementById("workout-heading"),
  exerciseSearch: document.getElementById("exercise-search"),
  exerciseForm: document.getElementById("exercise-form"),
  exerciseName: document.getElementById("exercise-name"),
  exerciseGroup: document.getElementById("exercise-group"),
  exerciseList: document.getElementById("exercise-list"),
  activeExercises: document.getElementById("active-exercises"),
  workoutTitle: document.getElementById("workout-title"),
  workoutDate: document.getElementById("workout-date"),
  workoutNotes: document.getElementById("workout-notes"),
  historyList: document.getElementById("history-list"),
  newWorkoutBtn: document.getElementById("new-workout-btn"),
  completeWorkoutBtn: document.getElementById("complete-workout-btn"),
  duplicateWorkoutBtn: document.getElementById("duplicate-workout-btn"),
  exportJsonBtn: document.getElementById("export-json-btn"),
  exportCsvBtn: document.getElementById("export-csv-btn"),
  importJsonBtn: document.getElementById("import-json-btn"),
  importFile: document.getElementById("import-file"),
  resetDataBtn: document.getElementById("reset-data-btn"),
  scrollLibraryBtn: document.getElementById("scroll-library-btn"),
  libraryPanel: document.querySelector(".library-panel"),
  workoutPanel: document.querySelector(".workout-panel"),
};

const state = {
  db: null,
  exercises: [],
  workouts: [],
  sets: [],
  activeWorkoutId: null,
  search: "",
  saving: false,
};

const dateFormatter = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const compactDateFormatter = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "short",
});

bootstrap().catch((error) => {
  console.error(error);
  els.saveStatus.textContent = "Opstart mislukt";
  els.saveStatus.style.background = "rgba(255, 107, 107, 0.16)";
  els.saveStatus.style.borderColor = "rgba(255, 107, 107, 0.24)";
  els.saveStatus.style.color = "#ffd5d5";
  els.workoutHeading.textContent = "Kon de app niet laden";
  els.activeExercises.innerHTML = `
    <div class="empty-state">
      <strong>Er ging iets mis bij het openen van de database.</strong>
      <p class="card-hint">Open de browserconsole voor de foutmelding. Als je wilt, kan ik dit straks ook omzetten naar een exporteerbaar bugrapport.</p>
    </div>
  `;
});

async function bootstrap() {
  state.db = await openDatabase();
  await seedExercisesIfNeeded();
  await hydrate();

  if (!state.workouts.length) {
    const workout = await createWorkoutRecord(makeFreshWorkoutData());
    state.workouts.unshift(workout);
    state.activeWorkoutId = workout.id;
  } else {
    const draft = state.workouts.find((workout) => workout.status === "draft");
    if (draft) {
      state.activeWorkoutId = draft.id;
    } else {
      const workout = await createWorkoutRecord(makeFreshWorkoutData());
      state.workouts.unshift(workout);
      state.activeWorkoutId = workout.id;
    }
  }

  bindEvents();
  await refresh();
  renderAll();
  setSaveStatus("Lokaal opgeslagen");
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

  if (!state.workouts.length) {
    const workout = await createWorkoutRecord(makeFreshWorkoutData());
    state.workouts.unshift(workout);
    state.activeWorkoutId = workout.id;
  }

  if (!state.activeWorkoutId || !state.workouts.some((workout) => workout.id === state.activeWorkoutId)) {
    state.activeWorkoutId = state.workouts[0]?.id ?? null;
  }

  renderAll();
}

function bindEvents() {
  els.exerciseSearch.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderExerciseList();
  });

  els.exerciseForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = els.exerciseName.value.trim();
    const muscleGroup = els.exerciseGroup.value.trim() || "Custom";

    if (!name) {
      return;
    }

    const accent = pickAccent(name);
    const symbol = name
      .split(" ")
      .slice(0, 3)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

    const exercise = {
      id: slugify(`${name}-${crypto.randomUUID().slice(0, 8)}`),
      name,
      muscleGroup,
      symbol,
      accent,
      image: buildExerciseArt(name, accent, symbol),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      source: "custom",
    };

    await putRecord(STORE_EXERCISES, exercise);
    els.exerciseForm.reset();
    els.exerciseName.focus();

    const workout = getActiveWorkout();
    if (workout) {
      await addExerciseToWorkout(workout.id, exercise.id);
    }

    await refresh();
    setSaveStatus("Oefening toegevoegd");
  });

  els.workoutTitle.addEventListener("input", async (event) => {
    await updateWorkoutField("title", event.target.value);
  });

  els.workoutDate.addEventListener("input", async (event) => {
    await updateWorkoutField("date", event.target.value || todayIso());
  });

  els.workoutNotes.addEventListener("input", async (event) => {
    await updateWorkoutField("notes", event.target.value);
  });

  els.newWorkoutBtn.addEventListener("click", async () => {
    const workout = await createWorkoutRecord(makeFreshWorkoutData());
    state.activeWorkoutId = workout.id;
    await refresh();
    setSaveStatus("Nieuwe training gestart");
  });

  els.completeWorkoutBtn.addEventListener("click", async () => {
    const workout = getActiveWorkout();
    if (!workout) {
      return;
    }

    const nextStatus = workout.status === "completed" ? "draft" : "completed";
    await updateWorkoutRecord(workout.id, { status: nextStatus });
    await refresh();
    setSaveStatus(nextStatus === "completed" ? "Training afgerond" : "Training weer opengezet");
  });

  els.duplicateWorkoutBtn.addEventListener("click", async () => {
    const workout = getActiveWorkout();
    if (!workout) {
      return;
    }

    const copy = await duplicateWorkout(workout);
    state.activeWorkoutId = copy.id;
    await refresh();
    setSaveStatus("Training gekopieerd");
  });

  els.exportJsonBtn.addEventListener("click", exportJson);
  els.exportCsvBtn.addEventListener("click", exportCsv);
  els.importJsonBtn.addEventListener("click", () => els.importFile.click());
  els.importFile.addEventListener("change", handleImport);

  els.resetDataBtn.addEventListener("click", async () => {
    const confirmed = confirm("Weet je zeker dat je alle lokale data wilt wissen? Dit is niet terug te draaien.");
    if (!confirmed) {
      return;
    }

    await clearAllData();
    await seedExercisesIfNeeded();
    await refresh();
    setSaveStatus("Data gereset");
  });

  els.scrollLibraryBtn.addEventListener("click", () => {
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
      setSaveStatus("Oefening toegevoegd aan training");
    }
  });

  els.activeExercises.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) {
      return;
    }

    const { action, workoutId, exerciseId, setId } = button.dataset;

    if (action === "add-set") {
      await addSetToExercise(workoutId, exerciseId);
      await refresh();
      setSaveStatus("Set toegevoegd");
      return;
    }

    if (action === "remove-exercise") {
      const confirmed = confirm("Oefening uit deze training verwijderen?");
      if (!confirmed) {
        return;
      }

      await removeExerciseFromWorkout(workoutId, exerciseId);
      await refresh();
      setSaveStatus("Oefening verwijderd");
      return;
    }

    if (action === "delete-set") {
      await deleteSet(setId);
      await refresh();
      setSaveStatus("Set verwijderd");
    }
  });

  els.activeExercises.addEventListener("input", async (event) => {
    const input = event.target.closest("[data-set-field], [data-workout-field]");
    if (!input) {
      return;
    }

    if (input.dataset.setField) {
      await updateSetField(input.dataset.setId, input.dataset.setField, input.value);
      setSaveStatus("Set opgeslagen");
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
      await refresh();
      setSaveStatus("Training geopend");
    }
  });
}

function renderAll() {
  renderStats();
  renderExerciseList();
  renderActiveWorkout();
  renderHistory();
  els.exerciseCount.textContent = `${state.exercises.length} oefeningen`;
  els.historyCount.textContent = `${state.workouts.length} trainingen`;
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
    { label: "Trainingen", value: workoutsCount.toString(), hint: "Opgeslagen in deze browser" },
    { label: "Sets", value: setCount.toString(), hint: "Totaal gelogde sets" },
    { label: "Volume", value: formatNumber(totalVolume), hint: "Reps x gewicht" },
    {
      label: "Intensity",
      value: avgIntensity ? avgIntensity.toFixed(1) : "-",
      hint: latestWorkout ? `Laatste training ${compactDateFormatter.format(new Date(latestWorkout.date))}` : "Nog geen training",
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

function renderExerciseList() {
  const filtered = state.exercises.filter((exercise) => {
    if (!state.search) {
      return true;
    }

    return (
      String(exercise.name || "").toLowerCase().includes(state.search) ||
      String(exercise.muscleGroup || "").toLowerCase().includes(state.search)
    );
  });

  if (!filtered.length) {
    els.exerciseList.innerHTML = `
      <div class="empty-state">
        Geen oefening gevonden. Probeer een andere zoekterm of voeg een custom oefening toe.
      </div>
    `;
    return;
  }

  els.exerciseList.innerHTML = filtered
    .map(
      (exercise) => `
        <article class="exercise-card">
          <div class="exercise-image">
            <img src="${getExerciseImage(exercise)}" alt="${escapeHtml(exercise.name || "Oefening")}">
          </div>
          <div class="card-body">
            <div class="card-head">
              <div>
                <h3>${escapeHtml(exercise.name)}</h3>
                <p class="card-subtitle">${escapeHtml(exercise.muscleGroup || "Spiergroep onbekend")}</p>
              </div>
              <button class="button primary" type="button" data-action="add-exercise" data-exercise-id="${exercise.id}">Toevoegen</button>
            </div>
            <p>${exercise.source === "custom" ? "Custom oefening" : "Standaard oefening"}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderActiveWorkout() {
  const workout = getActiveWorkout();
  if (!workout) {
    els.workoutHeading.textContent = "Geen actieve training";
    els.activeExercises.innerHTML = `
      <div class="empty-state">
        <strong>Er is nog geen training geopend.</strong>
        <p class="card-hint">Start een nieuwe training of open een eerdere uit de geschiedenis.</p>
      </div>
    `;
    fillWorkoutFields(null);
    return;
  }

  els.workoutHeading.textContent = workout.title || "Training";
  fillWorkoutFields(workout);

  const exerciseIds = Array.isArray(workout.exerciseIds) ? workout.exerciseIds : [];
  if (!exerciseIds.length) {
    els.activeExercises.innerHTML = `
      <div class="empty-state">
        <strong>Voeg een oefening toe om te beginnen.</strong>
        <p class="card-hint">Gebruik de bibliotheek links om je workout op te bouwen.</p>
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
            <strong>Oefening niet gevonden</strong>
          </article>
        `;
      }

      const sets = state.sets
        .filter((entry) => entry.workoutId === workout.id && entry.exerciseId === exerciseId)
        .sort((a, b) => a.setNumber - b.setNumber);

      return `
        <article class="workout-exercise">
          <div class="exercise-toolbar">
            <div class="exercise-title">
              <div class="card-head">
                <div>
                  <h3>${escapeHtml(exercise.name)}</h3>
                  <p class="meta">${escapeHtml(exercise.muscleGroup || "Spiergroep onbekend")}</p>
                </div>
              </div>
              <p class="card-hint">${sets.length ? `${sets.length} sets gelogd` : "Nog geen sets gelogd"}</p>
            </div>
            <div class="panel-actions">
              <button class="button secondary" type="button" data-action="add-set" data-workout-id="${workout.id}" data-exercise-id="${exercise.id}">+ Set</button>
              <button class="button ghost danger" type="button" data-action="remove-exercise" data-workout-id="${workout.id}" data-exercise-id="${exercise.id}">Verwijderen</button>
            </div>
          </div>

          <div class="exercise-card">
            <div class="exercise-image">
              <img src="${getExerciseImage(exercise)}" alt="${escapeHtml(exercise.name || "Oefening")}">
            </div>
            <div class="card-body">
              <div class="tag-row">
                <span class="tag">${escapeHtml(exercise.muscleGroup || "Spiergroep onbekend")}</span>
                <span class="tag">${exercise.source === "custom" ? "Custom" : "Standaard"}</span>
              </div>
              <p>${escapeHtml(exercise.name)} is klaar om te loggen. Voeg sets, reps, gewicht en intensity toe.</p>
            </div>
          </div>

          <div class="table-wrap">
            <table class="set-table">
              <thead>
                <tr>
                  <th>Set</th>
                  <th>Reps</th>
                  <th>Gewicht</th>
                  <th>Intensity</th>
                  <th>Notities</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${renderSetRows(workout.id, exercise.id, sets)}
              </tbody>
            </table>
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
            <textarea
              rows="1"
              placeholder="Bijv. zwaar maar strak"
              data-set-id="${setId}"
              data-set-field="notes"
            >${escapeHtml(entry.notes ?? "")}</textarea>
          </td>
          <td>
            <div class="set-actions">
              <button class="icon-button" type="button" data-action="delete-set" data-set-id="${setId}" aria-label="Set verwijderen">&times;</button>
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
      <div class="history-empty">Nog geen trainingen opgeslagen.</div>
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
              <h3>${escapeHtml(workout.title || "Training")}</h3>
              <p class="card-subtitle">${dateFormatter.format(new Date(workout.date))}</p>
            </div>
            <span class="status-pill soft">${workout.status === "completed" ? "Voltooid" : "Draft"}</span>
          </div>
          <div class="history-meta">
            <span>${exerciseCount} oefeningen</span>
            <span>${setCount} sets</span>
          </div>
          <p class="card-hint">${escapeHtml(workout.notes || "Geen notities")}</p>
          <div class="history-actions">
            <button class="button secondary" type="button" data-action="open-workout" data-workout-id="${workout.id}">Openen</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function fillWorkoutFields(workout) {
  if (!workout) {
    els.workoutTitle.value = "";
    els.workoutDate.value = todayIso();
    els.workoutNotes.value = "";
    els.completeWorkoutBtn.textContent = "Afronden";
    return;
  }

  els.workoutTitle.value = workout.title || "";
  els.workoutDate.value = workout.date || todayIso();
  els.workoutNotes.value = workout.notes || "";
  els.completeWorkoutBtn.textContent = workout.status === "completed" ? "Heropen" : "Afronden";
}

async function updateWorkoutField(field, value) {
  const workout = getActiveWorkout();
  if (!workout) {
    return;
  }

  const patch = { [field]: value, updatedAt: new Date().toISOString() };
  await updateWorkoutRecord(workout.id, patch);
  if (field === "title") {
    els.workoutHeading.textContent = value || "Training";
  }

  renderStats();
  renderHistory();
  setSaveStatus("Training opgeslagen");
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

  const existingSets = state.sets.filter((entry) => entry.workoutId === workoutId && entry.exerciseId === exerciseId);
  if (!existingSets.length) {
    await putRecord(STORE_SETS, createSetEntry(workoutId, exerciseId, 1, existingSets[0]));
  }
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

  const entries = state.sets.filter((entry) => entry.workoutId === workoutId && entry.exerciseId === exerciseId);
  await deleteMany(STORE_SETS, entries.map((entry) => entry.id));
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
    title: `${workout.title || "Training"} - kopie`,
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

function makeFreshWorkoutData() {
  const date = todayIso();
  return {
    title: `Training - ${compactDateFormatter.format(new Date(date))}`,
    date,
    notes: "",
    status: "draft",
    exerciseIds: [],
  };
}

function getActiveWorkout() {
  return state.workouts.find((workout) => workout.id === state.activeWorkoutId) || null;
}

function todayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function formatNumber(value) {
  return new Intl.NumberFormat("nl-NL", {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function safeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function normalizeNumericInput(value) {
  if (value === "") {
    return "";
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : "";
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
    els.saveStatus.textContent = "Lokaal opgeslagen";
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
  setSaveStatus("JSON geexporteerd");
}

async function exportCsv() {
  const workouts = await getAll(STORE_WORKOUTS);
  const exercises = await getAll(STORE_EXERCISES);
  const sets = await getAll(STORE_SETS);
  const exerciseLookup = new Map(exercises.map((exercise) => [exercise.id, exercise]));
  const workoutLookup = new Map(workouts.map((workout) => [workout.id, workout]));

  const rows = [
    ["workout_title", "workout_date", "status", "exercise", "muscle_group", "set_number", "reps", "weight", "intensity", "notes"],
    ...sets.map((entry) => {
      const workout = workoutLookup.get(entry.workoutId) || {};
      const exercise = exerciseLookup.get(entry.exerciseId) || {};
      return [
        workout.title || "",
        workout.date || "",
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
  setSaveStatus("CSV geexporteerd");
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
    alert("Dit lijkt geen geldige JSON-backup.");
    return;
  }

  const confirmed = confirm("Importeren vervangt de huidige lokale data. Weet je zeker dat je door wilt gaan?");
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
  setSaveStatus("Import voltooid");
  event.target.value = "";
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`;
  }
  return text;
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

