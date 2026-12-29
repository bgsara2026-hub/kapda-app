import "./styles.css";
import { invoke } from "@tauri-apps/api/core";

type Section = "Fabric Register" | "Supplier" | "Settings" | "About";
const sections: Section[] = ["Fabric Register", "Supplier", "Settings", "About"];
let active: Section = "Fabric Register";
let backendStatus = "Checking local database…";
const app = document.querySelector<HTMLDivElement>("#app")!;

function render(): void {
  app.innerHTML = `
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-copy"><strong>Kapda App</strong><small>Created by Murtaza</small></div>
        <div class="logo-placeholder" title="Replace with owner's logo">LOGO</div>
      </div>
      <nav>${sections.map(s => `<button class="nav-item ${active===s?"active":""}" data-section="${s}">${s}</button>`).join("")}</nav>
      <div class="side-status">${backendStatus}</div>
    </aside>
    <main class="main">
      <header class="topbar"><h1>${active}</h1></header>
      <section id="content">${sectionContent()}</section>
    </main>
  </div>`;
  app.querySelectorAll<HTMLButtonElement>("[data-section]").forEach(b => b.onclick = () => { active = b.dataset.section as Section; render(); });
  app.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach(b => b.onclick = () => {
    app.querySelectorAll("[data-tab]").forEach(x => x.classList.remove("selected"));
    b.classList.add("selected");
    const box = document.querySelector<HTMLDivElement>("#tab-content");
    if (box) box.innerHTML = `<div class="empty"><h2>${b.dataset.tab}</h2><p>Build the complete approved entry form and database workflow for this section.</p></div>`;
    bindSearch();
  });
  app.querySelectorAll<HTMLButtonElement>("[data-action]").forEach(b => b.onclick = () => showAction(b.dataset.action || ""));
  bindSearch();
}
function sectionContent(): string {
  if (active === "Fabric Register") return `
    <div class="toolbar">
      <label class="search"><span>⌕</span><input id="fabric-search" placeholder="Search by Fabric ID, code, name, category, supplier, book/page…"></label>
      <button class="primary" data-action="new-fabric">+ New Fabric</button><button data-action="edit-fabric">Edit Fabric</button><button data-action="bulk">Bulk Import / Export</button>
    </div>
    <div class="tabs">${["Fabric Accounts","Fabric IN","Fabric OUT","Inventory & Ledger","Bulk Import / Export"].map((x,i)=>`<button class="tab ${i===0?"selected":""}" data-tab="${x}">${x}</button>`).join("")}</div>
    <div id="tab-content" class="panel"><div class="empty"><h2>Fabric Accounts</h2><p>Fabric account list and instant search results will be connected to SQLite during implementation.</p></div></div>`;
  if (active === "Supplier") return `
    <div class="tabs">${["Supplier","Tailor","Supervisor","Category Management"].map((x,i)=>`<button class="tab ${i===0?"selected":""}" data-tab="${x}">${x}</button>`).join("")}</div>
    <div id="tab-content" class="panel"><div class="toolbar"><label class="search"><span>⌕</span><input id="party-search" placeholder="Search by name, partial name, code, phone, company, city…"></label><button class="primary" data-action="add-party">+ Add</button></div><div class="empty"><h2>Supplier List</h2><p>Searchable party records will be connected to SQLite.</p></div></div>`;
  if (active === "Settings") return `<div class="cards"><article class="panel"><h2>Security</h2><p>Login password and separate Editing Password settings.</p></article><article class="panel"><h2>Backup & Restore</h2><p>Excel emergency backup and complete USB backup/restore. OneDrive-ready architecture; cloud automation is a later phase.</p></article><article class="panel"><h2>Preferences</h2><p>Application preferences.</p></article></div>`;
  return `<div class="panel about"><div class="about-brand"><div class="owner-photo">OWNER PHOTO</div><div><h2>Kapda App</h2><p>Created by Murtaza</p><div class="logo-placeholder">LOGO</div></div></div><p>Owner profile, real logo and photo will be inserted from user-provided image files.</p></div>`;
}
function bindSearch(): void {
  app.querySelectorAll<HTMLInputElement>(".search input").forEach(input => input.oninput = () => {
    const box = document.querySelector<HTMLDivElement>("#tab-content");
    if (!box) return;
    let feedback = box.querySelector<HTMLDivElement>(".search-feedback");
    if (!feedback) { feedback = document.createElement("div"); feedback.className = "search-feedback"; box.prepend(feedback); }
    feedback.textContent = input.value.trim() ? `Search term: ${input.value} — implement case-insensitive partial matching across names, codes and numeric IDs.` : "Type any part of a name or code to search.";
  });
}
function showAction(action: string): void {
  const box = document.querySelector<HTMLDivElement>("#tab-content");
  if (!box) return;
  const title = action==="new-fabric" ? "New Fabric Account" : action==="edit-fabric" ? "Edit Fabric Account" : action==="bulk" ? "Bulk Import / Export" : "Add Party";
  box.innerHTML = `<div class="panel"><h2>${title}</h2><p class="notice">Starter navigation placeholder. Bolt must implement the complete approved form, validation, password checks and SQLite persistence. This is not yet a working data-entry form.</p><button id="back" class="primary">Back</button></div>`;
  document.querySelector<HTMLButtonElement>("#back")!.onclick = render;
}
async function start(): Promise<void> {
  try { backendStatus = await invoke<string>("initialize_database"); }
  catch { backendStatus = "Preview shell — Tauri backend not connected"; }
  render();
}
start();
