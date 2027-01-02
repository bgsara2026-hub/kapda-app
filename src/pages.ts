import { el, clear } from "./ui";
import { createSearchList, SearchItem } from "./search";
import { renderStockOverview } from "./stockoverview";
import { renderFabricAccountDetail } from "./fabricaccount";
import { demoParties, demoCategories, Party, PartyRole, Category } from "./partydata";

export function renderFabricRegister(content: HTMLElement): void {
  clear(content);

  const toolbar = el("div", "toolbar");
  const search = createSearchList({
    placeholder: "Search by Fabric ID, code, name, category, supplier, book/page…",
    emptyText: "Fabric account search connects to records in a later phase.",
    onSelect: () => {},
  });
  search.setItems([]);
  toolbar.appendChild(search.container);

  const newBtn = el("button", "primary", "+ New Fabric");
  newBtn.type = "button";
  const editBtn = el("button", undefined, "Edit Fabric");
  editBtn.type = "button";
  toolbar.appendChild(newBtn);
  toolbar.appendChild(editBtn);

  const tabs = ["Fabric Accounts", "Fabric IN", "Fabric OUT", "Inventory & Ledger", "Bulk Import / Export", "Stock Overview"];
  const tabbar = el("div", "tabs");
  const panel = el("div", "panel");

  const showTab = (name: string): void => {
    clear(panel);
    if (name === "Stock Overview") {
      renderStockOverview(panel);
      return;
    }
    if (name === "Fabric Accounts") {
      renderFabricAccountDetail(panel);
      return;
    }
    panel.appendChild(
      el("p", "notice", `${name}: approved entry forms and database workflow arrive in later phases. This Part A covers layout, branding, navigation and login only.`)
    );
  };

  tabs.forEach((name, i) => {
    const tab = el("button", `tab${i === 0 ? " selected" : ""}`, name);
    tab.type = "button";
    tab.addEventListener("click", () => {
      tabbar.querySelectorAll(".tab").forEach((t) => t.classList.remove("selected"));
      tab.classList.add("selected");
      showTab(name);
    });
    tabbar.appendChild(tab);
  });

  content.appendChild(toolbar);
  content.appendChild(tabbar);
  content.appendChild(panel);
  showTab(tabs[0]);
}

interface PartyStore {
  parties: Party[];
  categories: Category[];
}
const store: PartyStore = { parties: demoParties(), categories: demoCategories() };

const PARTY_FIELDS: { key: keyof Party; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "phone", label: "Phone" },
  { key: "company", label: "Company" },
  { key: "city", label: "City" },
  { key: "remarks", label: "Remarks" },
];

export function renderSupplier(content: HTMLElement): void {
  clear(content);

  const tabs: (PartyRole | "Category Management")[] = ["Supplier", "Tailor", "Supervisor", "Category Management"];
  const tabbar = el("div", "tabs");
  const panel = el("div", "panel");

  const showTab = (name: PartyRole | "Category Management"): void => {
    clear(panel);
    if (name === "Category Management") renderCategoryTab(panel);
    else renderPartyTab(panel, name);
  };

  tabs.forEach((name, i) => {
    const tab = el("button", `tab${i === 0 ? " selected" : ""}`, name);
    tab.type = "button";
    tab.addEventListener("click", () => {
      tabbar.querySelectorAll(".tab").forEach((t) => t.classList.remove("selected"));
      tab.classList.add("selected");
      showTab(name);
    });
    tabbar.appendChild(tab);
  });

  content.appendChild(tabbar);
  content.appendChild(panel);
  showTab(tabs[0]);
}

function renderPartyTab(panel: HTMLElement, role: PartyRole): void {
  panel.appendChild(el("p", "demo-note", "Demo data only — records connect to the app database in the database phase."));

  const toolbar = el("div", "toolbar");
  const addBtn = el("button", "primary", `+ Add ${role}`);
  addBtn.type = "button";
  const search = createSearchList({
    placeholder: "Search by name, code, phone, company, city…",
    emptyText: "",
    onSelect: (id) => openPartyForm(panel, role, store.parties.find((p) => p.id === id) ?? null, refresh),
  });
  toolbar.appendChild(search.container);
  toolbar.appendChild(addBtn);
  panel.appendChild(toolbar);

  const listWrap = el("div");
  panel.appendChild(listWrap);

  function partyItems(): SearchItem[] {
    return store.parties
      .filter((p) => p.role === role)
      .map((p) => ({
        id: p.id,
        label: `${p.code} — ${p.name}`,
        keywords: [p.phone, p.company, p.city].filter(Boolean).join(" "),
      }));
  }

  function partyTable(): HTMLElement {
    const rows = store.parties.filter((p) => p.role === role);
    const wrap = el("div", "table-wrap");
    const table = el("table", "report-table parties-table");
    const thead = el("thead");
    const hr = el("tr");
    ["Code", "Name", "Phone", "Company", "City", "Remarks", ""].forEach((h) => hr.appendChild(el("th", undefined, h)));
    thead.appendChild(hr);
    const tbody = el("tbody");
    for (const p of rows) {
      const tr = el("tr");
      [p.code, p.name, p.phone, p.company, p.city, p.remarks].forEach((v) =>
        tr.appendChild(el("td", undefined, v || "—"))
      );
      const actions = el("td");
      const editBtn = el("button", "linklike", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", () => openPartyForm(panel, role, p, refresh));
      actions.appendChild(editBtn);
      tr.appendChild(actions);
      tbody.appendChild(tr);
    }
    if (rows.length === 0) {
      const tr = el("tr");
      const td = el("td", "search-no-match", `No ${role.toLowerCase()} records yet. Use “+ Add ${role}”.`);
      td.colSpan = 7;
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    table.append(thead, tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function refresh(): void {
    clear(listWrap);
    listWrap.appendChild(partyTable());
    search.setItems(partyItems());
  }

  addBtn.addEventListener("click", () => openPartyForm(panel, role, null, refresh));
  refresh();
}

function nextPartyCode(role: PartyRole): string {
  const prefix = role === "Supplier" ? "SUP" : role === "Tailor" ? "TLR" : "SV";
  const nums = store.parties
    .filter((p) => p.role === role && p.code.startsWith(`${prefix}-`))
    .map((p) => Number(p.code.slice(prefix.length + 1)))
    .filter((n) => !Number.isNaN(n));
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `${prefix}-${String(next).padStart(3, "0")}`;
}

function openPartyForm(
  panel: HTMLElement,
  role: PartyRole,
  party: Party | null,
  onSaved: () => void
): void {
  const existing = document.querySelector(".party-form-overlay");
  if (existing) existing.remove();

  const overlay = el("div", "party-form-overlay");
  const dialog = el("form", "party-form") as HTMLFormElement;
  dialog.appendChild(el("h3", undefined, party ? `Edit ${role} — ${party.code}` : `New ${role} — ${nextPartyCode(role)}`));

  const inputs = new Map<keyof Party, HTMLInputElement>();
  for (const f of PARTY_FIELDS) {
    const label = el("label", "field");
    label.appendChild(el("span", "field-label", f.label));
    const input = el("input") as HTMLInputElement;
    input.type = "text";
    input.value = party ? String(party[f.key]) : "";
    label.appendChild(input);
    dialog.appendChild(label);
    inputs.set(f.key, input);
  }

  const err = el("p", "form-error");
  err.hidden = true;
  const actions = el("div", "party-form-actions");
  const cancelBtn = el("button", undefined, "Cancel");
  cancelBtn.type = "button";
  const saveBtn = el("button", "primary", "Save");
  saveBtn.type = "submit";
  actions.append(cancelBtn, saveBtn);
  dialog.append(err, actions);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);

  inputs.get("name")!.focus();

  const close = (): void => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  cancelBtn.addEventListener("click", close);

  dialog.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = inputs.get("name")!.value.trim();
    if (!name) {
      err.textContent = "Name is required.";
      err.hidden = false;
      return;
    }
    if (party) {
      party.name = name;
      for (const f of PARTY_FIELDS) if (f.key !== "name") (party[f.key] as string) = inputs.get(f.key)!.value.trim();
    } else {
      const p: Party = {
        id: `${role.toLowerCase()}-${Date.now()}`,
        role,
        code: nextPartyCode(role),
        name,
        phone: inputs.get("phone")!.value.trim(),
        company: inputs.get("company")!.value.trim(),
        city: inputs.get("city")!.value.trim(),
        remarks: inputs.get("remarks")!.value.trim(),
      };
      store.parties.push(p);
    }
    close();
    onSaved();
  });
}

function renderCategoryTab(panel: HTMLElement): void {
  panel.appendChild(el("p", "demo-note", "Demo data only — categories connect to the app database in the database phase."));

  const toolbar = el("div", "toolbar");
  const addBtn = el("button", "primary", "+ Add Category");
  addBtn.type = "button";
  toolbar.appendChild(addBtn);
  panel.appendChild(toolbar);

  const listWrap = el("div");
  panel.appendChild(listWrap);

  function categoryTable(): HTMLElement {
    const wrap = el("div", "table-wrap");
    const table = el("table", "report-table");
    const thead = el("thead");
    const hr = el("tr");
    ["Name", "Season", "Remarks", ""].forEach((h) => hr.appendChild(el("th", undefined, h)));
    thead.appendChild(hr);
    const tbody = el("tbody");
    for (const c of store.categories) {
      const tr = el("tr");
      [c.name, c.season, c.remarks].forEach((v) => tr.appendChild(el("td", undefined, v || "—")));
      const actions = el("td");
      const editBtn = el("button", "linklike", "Edit");
      editBtn.type = "button";
      editBtn.addEventListener("click", () => openCategoryForm(c, refresh));
      actions.appendChild(editBtn);
      tr.appendChild(actions);
      tbody.appendChild(tr);
    }
    if (store.categories.length === 0) {
      const tr = el("tr");
      const td = el("td", "search-no-match", "No categories yet. Use “+ Add Category”.");
      td.colSpan = 4;
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    table.append(thead, tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function refresh(): void {
    clear(listWrap);
    listWrap.appendChild(categoryTable());
  }

  addBtn.addEventListener("click", () => openCategoryForm(null, refresh));
  refresh();
}

function openCategoryForm(category: Category | null, onSaved: () => void): void {
  const existing = document.querySelector(".party-form-overlay");
  if (existing) existing.remove();

  const overlay = el("div", "party-form-overlay");
  const dialog = el("form", "party-form") as HTMLFormElement;
  dialog.appendChild(el("h3", undefined, category ? `Edit Category — ${category.name}` : "New Category"));

  const nameInput = el("input") as HTMLInputElement;
  nameInput.type = "text";
  nameInput.value = category ? category.name : "";
  const seasonInput = el("input") as HTMLInputElement;
  seasonInput.type = "text";
  seasonInput.value = category ? category.season : "";
  const remarksInput = el("input") as HTMLInputElement;
  remarksInput.type = "text";
  remarksInput.value = category ? category.remarks : "";

  const mkField = (labelText: string, input: HTMLInputElement): HTMLLabelElement => {
    const label = el("label", "field");
    label.appendChild(el("span", "field-label", labelText));
    label.appendChild(input);
    return label;
  };
  dialog.append(mkField("Name", nameInput), mkField("Season", seasonInput), mkField("Remarks", remarksInput));

  const err = el("p", "form-error");
  err.hidden = true;
  const actions = el("div", "party-form-actions");
  const cancelBtn = el("button", undefined, "Cancel");
  cancelBtn.type = "button";
  const saveBtn = el("button", "primary", "Save");
  saveBtn.type = "submit";
  actions.append(cancelBtn, saveBtn);
  dialog.append(err, actions);
  overlay.appendChild(dialog);
  document.body.appendChild(overlay);
  nameInput.focus();

  const close = (): void => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  cancelBtn.addEventListener("click", close);

  dialog.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
      err.textContent = "Name is required.";
      err.hidden = false;
      return;
    }
    if (category) {
      category.name = name;
      category.season = seasonInput.value.trim();
      category.remarks = remarksInput.value.trim();
    } else {
      store.categories.push({
        id: `cat-${Date.now()}`,
        name,
        season: seasonInput.value.trim(),
        remarks: remarksInput.value.trim(),
      });
    }
    close();
    onSaved();
  });
}

export function renderSettings(content: HTMLElement): void {
  clear(content);

  const cards = el("div", "cards");

  const loginCard = el("section", "panel");
  loginCard.appendChild(el("h2", undefined, "Login Password"));
  const loginForm = el("form", "settings-form") as HTMLFormElement;
  const cur = passwordField("Current login password");
  const next = passwordField("New login password");
  const confirm = passwordField("Confirm new login password");
  const loginErr = el("p", "form-error");
  loginErr.hidden = true;
  const loginOk = el("p", "form-success");
  loginOk.hidden = true;
  const loginSave = el("button", "primary", "Save login password");
  loginSave.type = "submit";
  loginForm.append(cur.wrap, next.wrap, confirm.wrap, loginErr, loginOk, loginSave);
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Password persistence connects to the backend in a later phase.
    const problem =
      !cur.input.value || !next.input.value
        ? "Fill in the current and new password fields."
        : next.input.value !== confirm.input.value
          ? "New passwords do not match."
          : "";
    loginOk.hidden = true;
    if (problem) {
      loginErr.textContent = problem;
      loginErr.hidden = false;
      return;
    }
    loginErr.hidden = true;
    loginOk.textContent = "Password change will persist once the database phase is complete.";
    loginOk.hidden = false;
  });
  loginCard.appendChild(loginForm);

  const editCard = el("section", "panel");
  editCard.appendChild(el("h2", undefined, "Editing Password"));
  editCard.appendChild(
    el("p", "muted", "Separate from the login password. Required to edit protected records and sub-ledger entries.")
  );
  const editForm = el("form", "settings-form") as HTMLFormElement;
  const ecur = passwordField("Current editing password");
  const enext = passwordField("New editing password");
  const econfirm = passwordField("Confirm new editing password");
  const editErr = el("p", "form-error");
  editErr.hidden = true;
  const editOk = el("p", "form-success");
  editOk.hidden = true;
  const editSave = el("button", "primary", "Save editing password");
  editSave.type = "submit";
  editForm.append(ecur.wrap, enext.wrap, econfirm.wrap, editErr, editOk, editSave);
  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const problem =
      !ecur.input.value || !enext.input.value
        ? "Fill in the current and new password fields."
        : enext.input.value !== econfirm.input.value
          ? "New passwords do not match."
          : "";
    editOk.hidden = true;
    if (problem) {
      editErr.textContent = problem;
      editErr.hidden = false;
      return;
    }
    editErr.hidden = true;
    editOk.textContent = "Password change will persist once the database phase is complete.";
    editOk.hidden = false;
  });
  editCard.appendChild(editForm);

  const backupCard = el("section", "panel");
  backupCard.appendChild(el("h2", undefined, "Backup & Restore"));
  backupCard.appendChild(
    el("p", "muted", "Excel emergency backup and complete USB backup/restore are implemented in a later phase. OneDrive-ready architecture; cloud automation is a later phase.")
  );

  cards.appendChild(loginCard);
  cards.appendChild(editCard);
  cards.appendChild(backupCard);
  content.appendChild(cards);
}

function passwordField(labelText: string): { wrap: HTMLLabelElement; input: HTMLInputElement } {
  const wrap = el("label", "field");
  wrap.appendChild(el("span", "field-label", labelText));
  const input = el("input") as HTMLInputElement;
  input.type = "password";
  input.autocomplete = "new-password";
  wrap.appendChild(input);
  return { wrap, input };
}

export function renderAbout(content: HTMLElement): void {
  clear(content);
  const panel = el("div", "panel about");

  const brand = el("div", "about-brand");
  const photo = el("div", "owner-photo", "OWNER PHOTO");
  photo.title = "Replace with owner's photo";
  const info = el("div");
  info.appendChild(el("h2", undefined, "Kapda App"));
  info.appendChild(el("p", undefined, "Created by Murtaza"));
  const logo = el("div", "logo-placeholder", "LOGO");
  logo.title = "Replace with owner's logo";
  info.appendChild(logo);
  brand.appendChild(photo);
  brand.appendChild(info);

  panel.appendChild(brand);
  panel.appendChild(
    el("p", "muted", "Focused Fabric Management Module. Owner profile, logo and photo placeholders are replaced with real assets when provided, without changing the layout.")
  );
  content.appendChild(panel);
}
