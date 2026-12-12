/* =========================================================================
   LOGOMINT — ONLINE LOGO DESIGN STUDIO
   HTML5 Canvas Editor + SVG Export + 10 Categories + Saved Projects & Favorites
   ========================================================================= */

"use strict";

const STORAGE_PROJECTS_KEY = "logomint_saved_projects_v1";
const STORAGE_FAVS_KEY = "logomint_favorites_v1";

const LOGO_CATEGORIES = [
  "Barchasi",
  "Technology",
  "Gaming",
  "Restaurant",
  "Fashion",
  "Education",
  "Sports",
  "Business",
  "Personal Brand",
  "YouTube",
  "Esports"
];

const BUILTIN_ICONS = [
  { id: "rocket", label: "Rocket", path: "M12 2L19 9L14 14L10 10L12 2Z M4.5 16.5L7.5 19.5M9 19L5 20L6 16" },
  { id: "zap", label: "Bolt", path: "M13 2L4 14H12L11 22L20 10H12L13 2Z" },
  { id: "crown", label: "Crown", path: "M3 18L5 7L10 12L12 5L14 12L19 7L21 18H3Z" },
  { id: "shield", label: "Shield", path: "M12 3L4 6V12C4 17 7.4 20.6 12 22C16.6 20.6 20 17 20 12V6L12 3Z" },
  { id: "flame", label: "Flame", path: "M12 3C9.5 7 6 9.5 6 14A6 6 0 0 0 18 14C18 10.5 15.5 7.5 12 3Z" },
  { id: "compass", label: "Compass", path: "M12 22A10 10 0 1 0 12 2A10 10 0 0 0 12 22ZM16 8L14 14L8 16L10 10L16 8Z" },
  { id: "globe", label: "Globe", path: "M12 22A10 10 0 1 0 12 2A10 10 0 0 0 12 22ZM2 12H22M12 2A15 15 0 0 1 16 12A15 15 0 0 1 12 22A15 15 0 0 1 8 12A15 15 0 0 1 12 2Z" },
  { id: "award", label: "Badge", path: "M12 15A6 6 0 1 0 12 3A6 6 0 0 0 12 15ZM8.5 14L7 22L12 19L17 22L15.5 14" }
];

// Sample Logos Across All 10 Categories
const SAMPLE_TEMPLATES = [
  {
    id: "tpl-tech-1",
    name: "Vortex Labs",
    category: "Technology",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "shape", shape: "hexagon", x: 320, y: 185, scale: 1.15, rotation: 0, colorMode: "gradient", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "VORTEX LABS", x: 320, y: 315, scale: 1, rotation: 0, fontFamily: "Space Grotesk", fontSize: 40, fontWeight: "700", colorMode: "solid", color: "#ffffff", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-gaming-1",
    name: "Neon Fang",
    category: "Gaming",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "shape", shape: "triangle", x: 320, y: 180, scale: 1.25, rotation: 0, colorMode: "gradient", color: "#10b981", gradStart: "#10b981", gradEnd: "#7c3aed" },
      { id: "e2", type: "text", text: "NEON FANG", x: 320, y: 325, scale: 1, rotation: 0, fontFamily: "Syne", fontSize: 42, fontWeight: "800", colorMode: "solid", color: "#10b981", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-rest-1",
    name: "Mint & Olive",
    category: "Restaurant",
    bgType: "solid",
    bgColor: "#ffffff",
    elements: [
      { id: "e1", type: "shape", shape: "circle", x: 320, y: 185, scale: 1.1, rotation: 0, colorMode: "solid", color: "#10b981", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "MINT & OLIVE", x: 320, y: 320, scale: 1, rotation: 0, fontFamily: "Space Grotesk", fontSize: 38, fontWeight: "700", colorMode: "solid", color: "#09090b", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-fash-1",
    name: "AURA STUDIO",
    category: "Fashion",
    bgType: "solid",
    bgColor: "#ffffff",
    elements: [
      { id: "e1", type: "shape", shape: "ring", x: 320, y: 185, scale: 1.15, rotation: 0, colorMode: "solid", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "AURA", x: 320, y: 320, scale: 1, rotation: 0, fontFamily: "Syne", fontSize: 46, fontWeight: "800", colorMode: "solid", color: "#09090b", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-edu-1",
    name: "BrightMind",
    category: "Education",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "shape", shape: "square", x: 320, y: 185, scale: 1.05, rotation: 15, colorMode: "gradient", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "BRIGHTMIND", x: 320, y: 320, scale: 1, rotation: 0, fontFamily: "Space Grotesk", fontSize: 38, fontWeight: "700", colorMode: "solid", color: "#ffffff", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-sports-1",
    name: "Pulse Track",
    category: "Sports",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "icon", iconId: "zap", x: 320, y: 180, scale: 2.4, rotation: -8, colorMode: "solid", color: "#10b981", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "PULSE TRACK", x: 320, y: 320, scale: 1, rotation: 0, fontFamily: "Syne", fontSize: 38, fontWeight: "800", colorMode: "solid", color: "#ffffff", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-biz-1",
    name: "Apex Group",
    category: "Business",
    bgType: "solid",
    bgColor: "#ffffff",
    elements: [
      { id: "e1", type: "shape", shape: "hexagon", x: 320, y: 180, scale: 1.05, rotation: 0, colorMode: "solid", color: "#09090b", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "APEX GROUP", x: 320, y: 318, scale: 1, rotation: 0, fontFamily: "Plus Jakarta Sans", fontSize: 36, fontWeight: "700", colorMode: "solid", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-pers-1",
    name: "Sardor.io",
    category: "Personal Brand",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "shape", shape: "circle", x: 320, y: 180, scale: 1, rotation: 0, colorMode: "gradient", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "SARDOR.IO", x: 320, y: 318, scale: 1, rotation: 0, fontFamily: "JetBrains Mono", fontSize: 36, fontWeight: "700", colorMode: "solid", color: "#ffffff", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-yt-1",
    name: "ClipCraft TV",
    category: "YouTube",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "shape", shape: "triangle", x: 320, y: 182, scale: 1.15, rotation: 90, colorMode: "solid", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "CLIPCRAFT", x: 320, y: 320, scale: 1, rotation: 0, fontFamily: "Space Grotesk", fontSize: 40, fontWeight: "800", colorMode: "solid", color: "#10b981", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  },
  {
    id: "tpl-esp-1",
    name: "Shadow Core",
    category: "Esports",
    bgType: "solid",
    bgColor: "#09090b",
    elements: [
      { id: "e1", type: "icon", iconId: "shield", x: 320, y: 180, scale: 2.5, rotation: 0, colorMode: "gradient", color: "#7c3aed", gradStart: "#7c3aed", gradEnd: "#10b981" },
      { id: "e2", type: "text", text: "SHADOW CORE", x: 320, y: 322, scale: 1, rotation: 0, fontFamily: "Syne", fontSize: 38, fontWeight: "800", colorMode: "solid", color: "#ffffff", gradStart: "#7c3aed", gradEnd: "#10b981" }
    ]
  }
];

// =========================================================================
// STATE, HISTORY (UNDO/REDO), SAVED PROJECTS & FAVORITES
// =========================================================================
let activeCategory = "Barchasi";
let savedProjects = loadList(STORAGE_PROJECTS_KEY);
let favoriteIds = loadList(STORAGE_FAVS_KEY);

let editorState = {
  projectId: null,
  title: "Yangi Logo Loyihasi",
  bgType: "solid", // "solid" | "transparent" | "gradient"
  bgColor: "#09090b",
  bgGradStart: "#7c3aed",
  bgGradEnd: "#10b981",
  elements: [],
  selectedId: null,
  zoom: 1
};

let undoStack = [];
let redoStack = [];

function loadList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
}

function saveList(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
  refreshBadges();
}

function refreshBadges() {
  document.getElementById("projects-count-badge").textContent = savedProjects.length;
  document.getElementById("favs-count-badge").textContent = favoriteIds.length;
  document.getElementById("subtab-proj-num").textContent = savedProjects.length;
  document.getElementById("subtab-fav-num").textContent = favoriteIds.length;
}

function showToast(msg) {
  const box = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 250);
  }, 2500);
}

function snapshotHistory() {
  undoStack.push(
    JSON.stringify({
      bgType: editorState.bgType,
      bgColor: editorState.bgColor,
      bgGradStart: editorState.bgGradStart,
      bgGradEnd: editorState.bgGradEnd,
      elements: editorState.elements,
      selectedId: editorState.selectedId
    })
  );
  if (undoStack.length > 40) undoStack.shift();
  redoStack = [];
}

function undoAction() {
  if (undoStack.length === 0) {
    showToast("Bekor qilish uchun tarix bo‘sh.");
    return;
  }
  redoStack.push(
    JSON.stringify({
      bgType: editorState.bgType,
      bgColor: editorState.bgColor,
      bgGradStart: editorState.bgGradStart,
      bgGradEnd: editorState.bgGradEnd,
      elements: editorState.elements,
      selectedId: editorState.selectedId
    })
  );
  const prev = JSON.parse(undoStack.pop());
  Object.assign(editorState, prev);
  syncInspectorToSelected();
  renderCanvas();
}

function redoAction() {
  if (redoStack.length === 0) {
    showToast("Qaytarish uchun amal topilmadi.");
    return;
  }
  undoStack.push(
    JSON.stringify({
      bgType: editorState.bgType,
      bgColor: editorState.bgColor,
      bgGradStart: editorState.bgGradStart,
      bgGradEnd: editorState.bgGradEnd,
      elements: editorState.elements,
      selectedId: editorState.selectedId
    })
  );
  const next = JSON.parse(redoStack.pop());
  Object.assign(editorState, next);
  syncInspectorToSelected();
  renderCanvas();
}

// =========================================================================
// SVG PREVIEW RENDERER FOR TEMPLATES & HERO
// =========================================================================
function buildTemplateSvgMarkup(tpl) {
  const bgRect =
    tpl.bgType === "transparent"
      ? ""
      : `<rect width="640" height="480" fill="${tpl.bgColor || "#09090b"}" />`;

  const elemsMarkup = (tpl.elements || [])
    .map((el) => {
      const fillAttr =
        el.colorMode === "gradient"
          ? `url(#grad-${tpl.id}-${el.id})`
          : el.color || "#7c3aed";

      const gradDef =
        el.colorMode === "gradient"
          ? `<linearGradient id="grad-${tpl.id}-${el.id}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${el.gradStart || "#7c3aed"}"/><stop offset="100%" stop-color="${el.gradEnd || "#10b981"}"/></linearGradient>`
          : "";

      const transform = `translate(${el.x}, ${el.y}) rotate(${el.rotation || 0}) scale(${el.scale || 1})`;

      if (el.type === "text") {
        return `<defs>${gradDef}</defs><text x="0" y="0" transform="${transform}" text-anchor="middle" dominant-baseline="central" fill="${fillAttr}" font-family="${el.fontFamily || "Space Grotesk"}, sans-serif" font-size="${el.fontSize || 38}" font-weight="${el.fontWeight || "700"}">${escapeXml(el.text)}</text>`;
      }

      if (el.type === "shape") {
        if (el.shape === "circle") {
          return `<defs>${gradDef}</defs><circle cx="0" cy="0" r="44" transform="${transform}" fill="${fillAttr}" />`;
        }
        if (el.shape === "ring") {
          return `<defs>${gradDef}</defs><circle cx="0" cy="0" r="44" transform="${transform}" fill="none" stroke="${fillAttr}" stroke-width="10" />`;
        }
        if (el.shape === "square") {
          return `<defs>${gradDef}</defs><rect x="-40" y="-40" width="80" height="80" rx="12" transform="${transform}" fill="${fillAttr}" />`;
        }
        if (el.shape === "triangle") {
          return `<defs>${gradDef}</defs><polygon points="0,-46 44,36 -44,36" transform="${transform}" fill="${fillAttr}" />`;
        }
        if (el.shape === "hexagon") {
          return `<defs>${gradDef}</defs><polygon points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23" transform="${transform}" fill="${fillAttr}" />`;
        }
        if (el.shape === "spark") {
          return `<defs>${gradDef}</defs><polygon points="0,-48 13,-14 48,0 13,14 0,48 -13,14 -48,0 -13,-14" transform="${transform}" fill="${fillAttr}" />`;
        }
      }

      if (el.type === "icon") {
        const ic = BUILTIN_ICONS.find((i) => i.id === el.iconId) || BUILTIN_ICONS[0];
        return `<defs>${gradDef}</defs><g transform="${transform} translate(-12,-12) scale(2)"><path d="${ic.path}" fill="none" stroke="${fillAttr}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      }
      return "";
    })
    .join("");

  return `<svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg">${bgRect}${elemsMarkup}</svg>`;
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// =========================================================================
// LANDING, CATEGORIES, TEMPLATES, SAVED PROJECTS & FAVORITES
// =========================================================================
function renderCategoryPills() {
  const wrap = document.getElementById("category-pills");
  wrap.innerHTML = LOGO_CATEGORIES.map(
    (cat) => `<button type="button" class="cat-pill-btn ${cat === activeCategory ? "active" : ""}" onclick="selectCategory('${cat}')">${cat}</button>`
  ).join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  renderCategoryPills();
  renderSampleTemplates();
}

function renderSampleTemplates() {
  const grid = document.getElementById("sample-logos-grid");
  const list =
    activeCategory === "Barchasi"
      ? SAMPLE_TEMPLATES
      : SAMPLE_TEMPLATES.filter((t) => t.category === activeCategory);

  grid.innerHTML = list
    .map((tpl) => {
      const isFav = favoriteIds.includes(tpl.id);
      return `
      <div class="template-card">
        <div class="template-preview-box">${buildTemplateSvgMarkup(tpl)}</div>
        <div class="template-card-meta">
          <span class="cat-badge">${tpl.category}</span>
          <button type="button" class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFavorite('${tpl.id}')" title="Sevimlilarga qo‘shish">
            <i data-lucide="heart" style="width:15px;height:15px"></i>
          </button>
        </div>
        <strong>${escapeXml(tpl.name)}</strong>
        <div class="template-card-actions">
          <button type="button" class="btn btn-primary btn-sm flex-1" onclick="loadTemplateIntoEditor('${tpl.id}')">
            <i data-lucide="edit-3"></i>
            <span>Tahrirlash</span>
          </button>
        </div>
      </div>`;
    })
    .join("");

  lucide.createIcons();
}

function toggleFavorite(id) {
  const idx = favoriteIds.indexOf(id);
  if (idx !== -1) {
    favoriteIds.splice(idx, 1);
    showToast("Sevimlilardan olib tashlandi.");
  } else {
    favoriteIds.push(id);
    showToast("Sevimli dizaynlarga qo‘shildi!");
  }
  saveList(STORAGE_FAVS_KEY, favoriteIds);
  renderSampleTemplates();
  renderFavoritesPanel();
}

function renderSavedProjectsPanel() {
  const panel = document.getElementById("saved-projects-panel");
  if (savedProjects.length === 0) {
    panel.innerHTML = `<p class="muted-text" style="grid-column:1/-1;padding:1rem">Hali saqlangan loyihalar yo‘q. Editor ichida "Saqlash" tugmasini bosing.</p>`;
    return;
  }

  panel.innerHTML = savedProjects
    .map(
      (proj) => `
    <div class="template-card">
      <div class="template-preview-box">${buildTemplateSvgMarkup(proj)}</div>
      <div class="template-card-meta">
        <span class="cat-badge">Loyiha</span>
        <button type="button" class="fav-btn" onclick="deleteSavedProject('${proj.id}')" title="O‘chirish">
          <i data-lucide="trash-2" style="width:14px;height:14px"></i>
        </button>
      </div>
      <strong>${escapeXml(proj.name)}</strong>
      <div class="template-card-actions">
        <button type="button" class="btn btn-primary btn-sm flex-1" onclick="openSavedProject('${proj.id}')">
          <i data-lucide="folder-open"></i>
          <span>Qayta ochish</span>
        </button>
      </div>
    </div>`
    )
    .join("");
  lucide.createIcons();
}

function renderFavoritesPanel() {
  const panel = document.getElementById("saved-favorites-panel");
  const favItems = SAMPLE_TEMPLATES.filter((t) => favoriteIds.includes(t.id));
  if (favItems.length === 0) {
    panel.innerHTML = `<p class="muted-text" style="grid-column:1/-1;padding:1rem">Sevimli dizaynlar hali tanlanmagan.</p>`;
    return;
  }

  panel.innerHTML = favItems
    .map(
      (tpl) => `
    <div class="template-card">
      <div class="template-preview-box">${buildTemplateSvgMarkup(tpl)}</div>
      <div class="template-card-meta">
        <span class="cat-badge">${tpl.category}</span>
      </div>
      <strong>${escapeXml(tpl.name)}</strong>
      <div class="template-card-actions">
        <button type="button" class="btn btn-primary btn-sm flex-1" onclick="loadTemplateIntoEditor('${tpl.id}')">
          <i data-lucide="edit-3"></i>
          <span>Tahrirlash</span>
        </button>
      </div>
    </div>`
    )
    .join("");
  lucide.createIcons();
}

function saveCurrentProject() {
  const titleVal = document.getElementById("project-title-input").value.trim() || "Nomsiz Logo";
  editorState.title = titleVal;

  const id = editorState.projectId || "proj_" + Date.now();
  editorState.projectId = id;

  const projectObj = {
    id,
    name: titleVal,
    category: "Saved",
    bgType: editorState.bgType,
    bgColor: editorState.bgColor,
    bgGradStart: editorState.bgGradStart,
    bgGradEnd: editorState.bgGradEnd,
    elements: JSON.parse(JSON.stringify(editorState.elements))
  };

  const existingIdx = savedProjects.findIndex((p) => p.id === id);
  if (existingIdx !== -1) savedProjects[existingIdx] = projectObj;
  else savedProjects.unshift(projectObj);

  saveList(STORAGE_PROJECTS_KEY, savedProjects);
  renderSavedProjectsPanel();
  showToast(`"${titleVal}" loyihasi saqlandi!`);
}

function openSavedProject(projId) {
  const proj = savedProjects.find((p) => p.id === projId);
  if (!proj) return;
  undoStack = [];
  redoStack = [];
  editorState = {
    projectId: proj.id,
    title: proj.name,
    bgType: proj.bgType || "solid",
    bgColor: proj.bgColor || "#09090b",
    bgGradStart: proj.bgGradStart || "#7c3aed",
    bgGradEnd: proj.bgGradEnd || "#10b981",
    elements: JSON.parse(JSON.stringify(proj.elements || [])),
    selectedId: proj.elements?.[0]?.id || null,
    zoom: 1
  };
  document.getElementById("project-title-input").value = editorState.title;
  openEditorStudio();
}

function loadTemplateIntoEditor(tplId) {
  const tpl = SAMPLE_TEMPLATES.find((t) => t.id === tplId);
  if (!tpl) return;
  undoStack = [];
  redoStack = [];
  editorState = {
    projectId: null,
    title: `${tpl.name} Copy`,
    bgType: tpl.bgType || "solid",
    bgColor: tpl.bgColor || "#09090b",
    bgGradStart: "#7c3aed",
    bgGradEnd: "#10b981",
    elements: JSON.parse(JSON.stringify(tpl.elements || [])).map((el, idx) => ({
      ...el,
      id: "elem_" + Date.now() + "_" + idx
    })),
    selectedId: null,
    zoom: 1
  };
  if (editorState.elements.length > 0) {
    editorState.selectedId = editorState.elements[0].id;
  }
  document.getElementById("project-title-input").value = editorState.title;
  openEditorStudio();
}

function deleteSavedProject(projId) {
  savedProjects = savedProjects.filter((p) => p.id !== projId);
  saveList(STORAGE_PROJECTS_KEY, savedProjects);
  renderSavedProjectsPanel();
  showToast("Loyiha o‘chirildi.");
}

// =========================================================================
// HTML5 CANVAS LOGO EDITOR ENGINE
// =========================================================================
function openEditorStudio(freshBlank = false) {
  if (freshBlank) {
    undoStack = [];
    redoStack = [];
    const defaultId = "el_" + Date.now();
    editorState = {
      projectId: null,
      title: "Yangi Logo Loyihasi",
      bgType: "solid",
      bgColor: "#09090b",
      bgGradStart: "#7c3aed",
      bgGradEnd: "#10b981",
      elements: [
        {
          id: defaultId,
          type: "text",
          text: "LOGOMINT",
          x: 320,
          y: 240,
          scale: 1,
          rotation: 0,
          fontFamily: "Space Grotesk",
          fontSize: 54,
          fontWeight: "800",
          colorMode: "gradient",
          color: "#ffffff",
          gradStart: "#7c3aed",
          gradEnd: "#10b981"
        }
      ],
      selectedId: defaultId,
      zoom: 1
    };
    document.getElementById("project-title-input").value = editorState.title;
  }

  document.getElementById("landing-view").classList.add("hidden");
  document.getElementById("editor-view").classList.remove("hidden");
  applyZoom(editorState.zoom);
  syncInspectorToSelected();
  renderCanvas();
  lucide.createIcons();
}

function closeEditorStudio() {
  document.getElementById("editor-view").classList.add("hidden");
  document.getElementById("landing-view").classList.remove("hidden");
  renderSavedProjectsPanel();
  renderFavoritesPanel();
  lucide.createIcons();
}

function addTextElement(customText) {
  const textVal = (customText || document.getElementById("new-text-input").value || "BRAND").trim();
  if (!textVal) return;
  snapshotHistory();
  const newEl = {
    id: "el_" + Date.now() + "_" + Math.floor(Math.random() * 100),
    type: "text",
    text: textVal,
    x: 320,
    y: 240,
    scale: 1,
    rotation: 0,
    fontFamily: "Space Grotesk",
    fontSize: 44,
    fontWeight: "700",
    colorMode: "solid",
    color: editorState.bgColor === "#ffffff" ? "#09090b" : "#ffffff",
    gradStart: "#7c3aed",
    gradEnd: "#10b981"
  };
  editorState.elements.push(newEl);
  editorState.selectedId = newEl.id;
  syncInspectorToSelected();
  renderCanvas();
}

function addShapeElement(shapeType) {
  snapshotHistory();
  const newEl = {
    id: "el_" + Date.now() + "_" + Math.floor(Math.random() * 100),
    type: "shape",
    shape: shapeType,
    x: 320,
    y: 240,
    scale: 1,
    rotation: 0,
    colorMode: "gradient",
    color: "#7c3aed",
    gradStart: "#7c3aed",
    gradEnd: "#10b981"
  };
  editorState.elements.push(newEl);
  editorState.selectedId = newEl.id;
  syncInspectorToSelected();
  renderCanvas();
}

function addIconElement(iconId) {
  snapshotHistory();
  const newEl = {
    id: "el_" + Date.now() + "_" + Math.floor(Math.random() * 100),
    type: "icon",
    iconId,
    x: 320,
    y: 240,
    scale: 2,
    rotation: 0,
    colorMode: "solid",
    color: "#10b981",
    gradStart: "#7c3aed",
    gradEnd: "#10b981"
  };
  editorState.elements.push(newEl);
  editorState.selectedId = newEl.id;
  syncInspectorToSelected();
  renderCanvas();
}

function getSelectedElement() {
  return editorState.elements.find((e) => e.id === editorState.selectedId) || null;
}

function syncInspectorToSelected() {
  const el = getSelectedElement();
  const emptyHint = document.getElementById("no-selection-hint");
  const form = document.getElementById("element-controls-form");
  const textBox = document.getElementById("text-only-controls");

  if (!el) {
    emptyHint.classList.remove("hidden");
    form.classList.add("hidden");
    return;
  }

  emptyHint.classList.add("hidden");
  form.classList.remove("hidden");

  if (el.type === "text") {
    textBox.classList.remove("hidden");
    document.getElementById("prop-text-content").value = el.text || "";
    document.getElementById("prop-font-family").value = el.fontFamily || "Space Grotesk";
    document.getElementById("prop-font-size").value = el.fontSize || 42;
    document.getElementById("prop-font-size-val").textContent = el.fontSize || 42;
    document.getElementById("prop-font-weight").value = el.fontWeight || "700";
  } else {
    textBox.classList.add("hidden");
  }

  document.getElementById("prop-pos-x").value = Math.round(el.x);
  document.getElementById("prop-pos-y").value = Math.round(el.y);
  const scalePct = Math.round((el.scale || 1) * 100);
  document.getElementById("prop-scale").value = scalePct;
  document.getElementById("prop-scale-val").textContent = scalePct;

  document.getElementById("prop-rotation").value = Math.round(el.rotation || 0);
  document.getElementById("prop-rotation-val").textContent = Math.round(el.rotation || 0);

  document.getElementById("prop-color-mode").value = el.colorMode || "solid";
  document.getElementById("prop-solid-color").value = el.color || "#7c3aed";
  document.getElementById("prop-grad-start").value = el.gradStart || "#7c3aed";
  document.getElementById("prop-grad-end").value = el.gradEnd || "#10b981";

  const isGrad = (el.colorMode || "solid") === "gradient";
  document.getElementById("solid-color-box").classList.toggle("hidden", isGrad);
  document.getElementById("gradient-color-box").classList.toggle("hidden", !isGrad);
}

function getElementFill(ctx, el) {
  if (el.colorMode === "gradient") {
    const g = ctx.createLinearGradient(-55, -55, 55, 55);
    g.addColorStop(0, el.gradStart || "#7c3aed");
    g.addColorStop(1, el.gradEnd || "#10b981");
    return g;
  }
  return el.color || "#7c3aed";
}

function renderCanvas(includeSelectionOutline = true) {
  const canvas = document.getElementById("logo-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background fill unless transparent
  if (editorState.bgType === "gradient") {
    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGrad.addColorStop(0, editorState.bgGradStart);
    bgGrad.addColorStop(1, editorState.bgGradEnd);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (editorState.bgType === "solid" && editorState.bgColor && editorState.bgColor !== "transparent") {
    ctx.fillStyle = editorState.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // Render elements
  editorState.elements.forEach((el) => {
    ctx.save();
    ctx.translate(el.x, el.y);
    ctx.rotate(((el.rotation || 0) * Math.PI) / 180);
    ctx.scale(el.scale || 1, el.scale || 1);

    const fillStyle = getElementFill(ctx, el);

    if (el.type === "text") {
      ctx.font = `${el.fontWeight || "700"} ${el.fontSize || 42}px "${el.fontFamily || "Space Grotesk"}", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = fillStyle;
      ctx.fillText(el.text || "", 0, 0);

      if (includeSelectionOutline && el.id === editorState.selectedId) {
        const metrics = ctx.measureText(el.text || "");
        const w = metrics.width + 20;
        const h = (el.fontSize || 42) + 14;
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(-w / 2, -h / 2, w, h);
      }
    } else if (el.type === "shape") {
      ctx.fillStyle = fillStyle;
      ctx.strokeStyle = fillStyle;
      ctx.lineWidth = 10;

      if (el.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.fill();
      } else if (el.shape === "ring") {
        ctx.beginPath();
        ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.stroke();
      } else if (el.shape === "square") {
        ctx.beginPath();
        ctx.roundRect(-40, -40, 80, 80, 12);
        ctx.fill();
      } else if (el.shape === "triangle") {
        ctx.beginPath();
        ctx.moveTo(0, -46);
        ctx.lineTo(44, 36);
        ctx.lineTo(-44, 36);
        ctx.closePath();
        ctx.fill();
      } else if (el.shape === "hexagon") {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k - Math.PI / 2;
          const px = Math.cos(ang) * 45;
          const py = Math.sin(ang) * 45;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (el.shape === "spark") {
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const ang = (Math.PI / 4) * k;
          const rad = k % 2 === 0 ? 48 : 16;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }

      if (includeSelectionOutline && el.id === editorState.selectedId) {
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(-52, -52, 104, 104);
      }
    } else if (el.type === "icon") {
      const ic = BUILTIN_ICONS.find((i) => i.id === el.iconId) || BUILTIN_ICONS[0];
      ctx.save();
      ctx.translate(-24, -24);
      ctx.scale(2, 2);
      const path2d = new Path2D(ic.path);
      ctx.strokeStyle = fillStyle;
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(path2d);
      ctx.restore();

      if (includeSelectionOutline && el.id === editorState.selectedId) {
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(-30, -30, 60, 60);
      }
    }

    ctx.restore();
  });
}

function bindCanvasDraggingAndZoom() {
  const canvas = document.getElementById("logo-canvas");
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    // Hit test from topmost element to bottom
    for (let i = editorState.elements.length - 1; i >= 0; i--) {
      const el = editorState.elements[i];
      const radius = 52 * (el.scale || 1);
      const dist = Math.hypot(cx - el.x, cy - el.y);
      if (dist <= radius + 12) {
        snapshotHistory();
        editorState.selectedId = el.id;
        dragging = true;
        offsetX = cx - el.x;
        offsetY = cy - el.y;
        syncInspectorToSelected();
        renderCanvas();
        return;
      }
    }

    editorState.selectedId = null;
    syncInspectorToSelected();
    renderCanvas();
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const el = getSelectedElement();
    if (!el) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    el.x = Math.round((e.clientX - rect.left) * scaleX - offsetX);
    el.y = Math.round((e.clientY - rect.top) * scaleY - offsetY);
    document.getElementById("prop-pos-x").value = el.x;
    document.getElementById("prop-pos-y").value = el.y;
    renderCanvas();
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
  });

  // Zoom controls
  document.getElementById("zoom-in-btn").addEventListener("click", () => applyZoom(editorState.zoom + 0.15));
  document.getElementById("zoom-out-btn").addEventListener("click", () => applyZoom(editorState.zoom - 0.15));
  document.getElementById("zoom-reset-btn").addEventListener("click", () => applyZoom(1));
}

function applyZoom(val) {
  editorState.zoom = Math.max(0.5, Math.min(2, Number(val.toFixed(2))));
  document.getElementById("canvas-zoom-wrapper").style.transform = `scale(${editorState.zoom})`;
  document.getElementById("zoom-level-label").textContent = `${Math.round(editorState.zoom * 100)}%`;
}

// =========================================================================
// EXPORT FUNCTIONS (PNG, TRANSPARENT PNG, JPG, SVG)
// =========================================================================
function triggerDownload(href, filename) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function bindExportHandlers() {
  const modal = document.getElementById("export-modal");
  document.getElementById("open-export-modal-btn").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("close-export-modal-btn").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  const baseName = () => (document.getElementById("project-title-input").value.trim() || "logomint-logo").toLowerCase().replace(/\s+/g, "-");

  // 1. PNG (with current background)
  document.getElementById("export-png-btn").addEventListener("click", () => {
    renderCanvas(false);
    const url = document.getElementById("logo-canvas").toDataURL("image/png");
    renderCanvas(true);
    triggerDownload(url, `${baseName()}.png`);
    showToast("PNG formatida yuklab olindi!");
  });

  // 2. Transparent PNG
  document.getElementById("export-transparent-png-btn").addEventListener("click", () => {
    const prevBgType = editorState.bgType;
    editorState.bgType = "transparent";
    renderCanvas(false);
    const url = document.getElementById("logo-canvas").toDataURL("image/png");
    editorState.bgType = prevBgType;
    renderCanvas(true);
    triggerDownload(url, `${baseName()}-transparent.png`);
    showToast("Shaffof PNG yuklab olindi!");
  });

  // 3. JPG (solid white fallback if transparent)
  document.getElementById("export-jpg-btn").addEventListener("click", () => {
    const srcCanvas = document.getElementById("logo-canvas");
    renderCanvas(false);
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = srcCanvas.width;
    tempCanvas.height = srcCanvas.height;
    const tCtx = tempCanvas.getContext("2d");
    tCtx.fillStyle = editorState.bgType === "transparent" ? "#ffffff" : editorState.bgColor || "#ffffff";
    tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tCtx.drawImage(srcCanvas, 0, 0);
    renderCanvas(true);

    const url = tempCanvas.toDataURL("image/jpeg", 0.94);
    triggerDownload(url, `${baseName()}.jpg`);
    showToast("JPG formatida yuklab olindi!");
  });

  // 4. SVG Vector Export
  document.getElementById("export-svg-btn").addEventListener("click", () => {
    const svgMarkup = buildTemplateSvgMarkup({
      id: "export",
      bgType: editorState.bgType,
      bgColor: editorState.bgColor,
      elements: editorState.elements
    });
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${baseName()}.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("SVG vektor formatida yuklab olindi!");
  });
}

// =========================================================================
// INSPECTOR & GLOBAL EVENTS BINDING
// =========================================================================
function bindInspectorEvents() {
  const updateSelected = (mutator) => {
    const el = getSelectedElement();
    if (!el) return;
    mutator(el);
    renderCanvas();
  };

  document.getElementById("prop-text-content").addEventListener("input", (e) =>
    updateSelected((el) => (el.text = e.target.value))
  );
  document.getElementById("prop-font-family").addEventListener("change", (e) =>
    updateSelected((el) => (el.fontFamily = e.target.value))
  );
  document.getElementById("prop-font-size").addEventListener("input", (e) => {
    document.getElementById("prop-font-size-val").textContent = e.target.value;
    updateSelected((el) => (el.fontSize = Number(e.target.value)));
  });
  document.getElementById("prop-font-weight").addEventListener("change", (e) =>
    updateSelected((el) => (el.fontWeight = e.target.value))
  );
  document.getElementById("prop-pos-x").addEventListener("input", (e) =>
    updateSelected((el) => (el.x = Number(e.target.value) || 0))
  );
  document.getElementById("prop-pos-y").addEventListener("input", (e) =>
    updateSelected((el) => (el.y = Number(e.target.value) || 0))
  );
  document.getElementById("prop-scale").addEventListener("input", (e) => {
    document.getElementById("prop-scale-val").textContent = e.target.value;
    updateSelected((el) => (el.scale = Number(e.target.value) / 100));
  });
  document.getElementById("prop-rotation").addEventListener("input", (e) => {
    document.getElementById("prop-rotation-val").textContent = e.target.value;
    updateSelected((el) => (el.rotation = Number(e.target.value)));
  });
  document.getElementById("prop-color-mode").addEventListener("change", (e) => {
    const mode = e.target.value;
    document.getElementById("solid-color-box").classList.toggle("hidden", mode === "gradient");
    document.getElementById("gradient-color-box").classList.toggle("hidden", mode !== "gradient");
    updateSelected((el) => (el.colorMode = mode));
  });
  document.getElementById("prop-solid-color").addEventListener("input", (e) =>
    updateSelected((el) => (el.color = e.target.value))
  );
  document.getElementById("prop-grad-start").addEventListener("input", (e) =>
    updateSelected((el) => (el.gradStart = e.target.value))
  );
  document.getElementById("prop-grad-end").addEventListener("input", (e) =>
    updateSelected((el) => (el.gradEnd = e.target.value))
  );

  // Duplicate & Delete
  document.getElementById("duplicate-elem-btn").addEventListener("click", () => {
    const el = getSelectedElement();
    if (!el) return;
    snapshotHistory();
    const copy = {
      ...JSON.parse(JSON.stringify(el)),
      id: "el_" + Date.now(),
      x: el.x + 24,
      y: el.y + 24
    };
    editorState.elements.push(copy);
    editorState.selectedId = copy.id;
    syncInspectorToSelected();
    renderCanvas();
  });

  document.getElementById("delete-elem-btn").addEventListener("click", () => {
    const el = getSelectedElement();
    if (!el) return;
    snapshotHistory();
    editorState.elements = editorState.elements.filter((item) => item.id !== el.id);
    editorState.selectedId = editorState.elements[0]?.id || null;
    syncInspectorToSelected();
    renderCanvas();
  });
}

function bindAppEvents() {
  document.getElementById("nav-home-btn").addEventListener("click", closeEditorStudio);
  document.getElementById("back-to-home-btn").addEventListener("click", closeEditorStudio);
  document.getElementById("open-editor-topbar-btn").addEventListener("click", () => openEditorStudio(true));
  document.getElementById("hero-create-logo-btn").addEventListener("click", () => openEditorStudio(true));

  document.getElementById("hero-edit-sample-btn").addEventListener("click", () => {
    loadTemplateIntoEditor(SAMPLE_TEMPLATES[0].id);
  });

  document.getElementById("add-text-btn").addEventListener("click", () => addTextElement());
  document.querySelectorAll("[data-insert-shape]").forEach((btn) => {
    btn.addEventListener("click", () => addShapeElement(btn.dataset.insertShape));
  });

  // Background presets
  document.querySelectorAll(".bg-swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      snapshotHistory();
      const val = btn.dataset.bg;
      if (val === "transparent") {
        editorState.bgType = "transparent";
      } else if (val.startsWith("linear-gradient")) {
        editorState.bgType = "gradient";
        editorState.bgGradStart = "#7c3aed";
        editorState.bgGradEnd = "#10b981";
      } else {
        editorState.bgType = "solid";
        editorState.bgColor = val;
      }
      renderCanvas();
    });
  });

  document.getElementById("custom-bg-color").addEventListener("input", (e) => {
    editorState.bgType = "solid";
    editorState.bgColor = e.target.value;
    renderCanvas();
  });

  document.getElementById("undo-btn").addEventListener("click", undoAction);
  document.getElementById("redo-btn").addEventListener("click", redoAction);
  document.getElementById("save-project-btn").addEventListener("click", saveCurrentProject);

  // Saved subtabs
  const projBtn = document.getElementById("subtab-projects-btn");
  const favBtn = document.getElementById("subtab-favs-btn");
  const projPanel = document.getElementById("saved-projects-panel");
  const favPanel = document.getElementById("saved-favorites-panel");

  projBtn.addEventListener("click", () => {
    projBtn.classList.add("active");
    favBtn.classList.remove("active");
    projPanel.classList.remove("hidden");
    favPanel.classList.add("hidden");
  });

  favBtn.addEventListener("click", () => {
    favBtn.classList.add("active");
    projBtn.classList.remove("active");
    favPanel.classList.remove("hidden");
    projPanel.classList.add("hidden");
  });

  // Topbar tab scrolling
  document.querySelectorAll(".nav-link[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeEditorStudio();
      const t = btn.dataset.tab;
      if (t === "templates") document.getElementById("categories-section").scrollIntoView({ behavior: "smooth" });
      else if (t === "my-projects") {
        projBtn.click();
        document.getElementById("saved-section").scrollIntoView({ behavior: "smooth" });
      } else if (t === "favorites") {
        favBtn.click();
        document.getElementById("saved-section").scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

function renderIconsPicker() {
  document.getElementById("icons-picker-grid").innerHTML = BUILTIN_ICONS.map(
    (ic) => `
    <button type="button" class="icon-insert-btn" onclick="addIconElement('${ic.id}')" title="${ic.label}">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="${ic.path}" />
      </svg>
    </button>`
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("hero-sample-stage").innerHTML = buildTemplateSvgMarkup(SAMPLE_TEMPLATES[0]);
  renderCategoryPills();
  renderSampleTemplates();
  renderSavedProjectsPanel();
  renderFavoritesPanel();
  renderIconsPicker();
  refreshBadges();
  bindAppEvents();
  bindInspectorEvents();
  bindCanvasDraggingAndZoom();
  bindExportHandlers();
  lucide.createIcons();
});
