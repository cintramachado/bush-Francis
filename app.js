import { calculateScores, scaleItems } from "./scale-data.js";

const STORAGE_KEY = "bush-francis-assessment-v1";
const initialMetadata = {
  patientName: "",
  assessmentDate: "",
  assessmentTime: "",
  examinerName: ""
};

const state = {
  responses: {},
  metadata: { ...initialMetadata },
  filter: "all"
};

const elements = {
  container: document.querySelector("#itemsContainer"),
  severity: document.querySelector("#severityScore"),
  screening: document.querySelector("#screeningScore"),
  completion: document.querySelector("#completionText"),
  progress: document.querySelector("#progressBar"),
  message: document.querySelector("#summaryMessage"),
  saveStatus: document.querySelector("#saveStatus"),
  resetDialog: document.querySelector("#resetDialog")
};

function createItemCard(item) {
  const article = document.createElement("article");
  article.className = "scale-item";
  article.dataset.itemId = item.id;

  const titleRow = document.createElement("div");
  titleRow.className = "item-title-row";
  titleRow.innerHTML = `
    <span class="item-number">${item.id}</span>
    <div class="item-info">
      <h3>${item.name}</h3>
      <p>${item.definition}</p>
      ${item.note ? `<p class="item-note">${item.note}</p>` : ""}
    </div>`;

  const binary = item.options.filter(Boolean).length === 2;
  const options = document.createElement("div");
  options.className = `options${binary ? " binary" : ""}`;
  options.setAttribute("role", "radiogroup");
  options.setAttribute("aria-label", `${item.id}. ${item.name}`);

  item.options.forEach((text, value) => {
    if (!text) return;
    const wrapper = document.createElement("div");
    wrapper.className = "option";
    const id = `item-${item.id}-score-${value}`;
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `item-${item.id}`;
    input.id = id;
    input.value = value;
    input.dataset.itemId = item.id;

    const label = document.createElement("label");
    label.htmlFor = id;
    label.innerHTML = `<span>${value}</span><span>${text}</span>`;

    wrapper.append(input, label);
    options.append(wrapper);
  });

  article.append(titleRow, options);
  return article;
}

function renderItems() {
  const fragment = document.createDocumentFragment();
  let renderedAdditionalHeading = false;

  for (const item of scaleItems) {
    if (state.filter === "screening" && item.id > 14) continue;
    if (item.section === "additional" && !renderedAdditionalHeading) {
      const heading = document.createElement("p");
      heading.className = "item-group-label";
      heading.textContent = "Itens adicionais de gravidade";
      fragment.append(heading);
      renderedAdditionalHeading = true;
    }
    fragment.append(createItemCard(item));
  }

  elements.container.replaceChildren(fragment);
  restoreSelectedAnswers();
}

function restoreSelectedAnswers() {
  document.querySelectorAll("input[data-item-id]").forEach(input => {
    const selected = state.responses[Number(input.dataset.itemId)];
    input.checked = selected !== undefined && Number(input.value) === selected;
    input.closest(".scale-item").classList.toggle("answered", selected !== undefined);
  });
}

function updateSummary() {
  const scores = calculateScores(state.responses);
  elements.severity.textContent = scores.severity;
  elements.screening.textContent = scores.screening;
  elements.completion.textContent = `${scores.answered} de 23`;
  elements.progress.style.width = `${(scores.answered / 23) * 100}%`;

  elements.message.classList.toggle("complete", scores.answered === 23);
  const message = scores.answered === 0
    ? "Selecione os itens para iniciar."
    : scores.answered < 23
      ? `Faltam ${23 - scores.answered} ${23 - scores.answered === 1 ? "item" : "itens"} para concluir a escala.`
      : "Todos os 23 itens foram preenchidos.";
  elements.message.querySelector("p").textContent = message;
}

let saveTimer;
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      responses: state.responses,
      metadata: state.metadata
    }));
    elements.saveStatus.textContent = "Salvo neste dispositivo";
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      elements.saveStatus.textContent = "Salvamento automático";
    }, 1800);
  } catch {
    elements.saveStatus.textContent = "Não foi possível salvar";
    elements.saveStatus.title = "O armazenamento local está indisponível neste navegador.";
  }
}

function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return;
    state.responses = saved.responses && typeof saved.responses === "object" ? saved.responses : {};
    state.metadata = { ...initialMetadata, ...(saved.metadata || {}) };
  } catch {
    elements.saveStatus.textContent = "Dados anteriores indisponíveis";
    elements.saveStatus.title = "Não foi possível recuperar o rascunho salvo.";
  }
}

function setDefaultDateTime() {
  if (state.metadata.assessmentDate || state.metadata.assessmentTime) return;
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  state.metadata.assessmentDate = local.toISOString().slice(0, 10);
  state.metadata.assessmentTime = local.toISOString().slice(11, 16);
}

function populateMetadata() {
  for (const [key, value] of Object.entries(state.metadata)) {
    document.querySelector(`#${key}`).value = value;
  }
}

elements.container.addEventListener("change", event => {
  const input = event.target.closest("input[data-item-id]");
  if (!input) return;
  state.responses[Number(input.dataset.itemId)] = Number(input.value);
  input.closest(".scale-item").classList.add("answered");
  updateSummary();
  persist();
});

document.querySelector(".patient-fields").addEventListener("input", event => {
  if (!(event.target instanceof HTMLInputElement)) return;
  state.metadata[event.target.id] = event.target.value;
  persist();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(toggle => {
      const active = toggle === button;
      toggle.classList.toggle("active", active);
      toggle.setAttribute("aria-pressed", String(active));
    });
    renderItems();
  });
});

document.querySelector("#printButton").addEventListener("click", () => window.print());
document.querySelector("#resetButton").addEventListener("click", () => elements.resetDialog.showModal());
elements.resetDialog.addEventListener("close", () => {
  if (elements.resetDialog.returnValue !== "confirm") return;
  state.responses = {};
  state.metadata = { ...initialMetadata };
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    elements.saveStatus.textContent = "Não foi possível apagar o rascunho";
    elements.saveStatus.title = "O armazenamento local está indisponível neste navegador.";
  }
  setDefaultDateTime();
  populateMetadata();
  renderItems();
  updateSummary();
  document.querySelector("#patientName").focus();
});

loadSavedState();
setDefaultDateTime();
populateMetadata();
renderItems();
updateSummary();
