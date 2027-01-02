import { el, clear } from "./ui";
import { createSearchList, SearchItem } from "./search";
import { renderStockOverview } from "./stockoverview";
import { renderFabricAccountDetail } from "./fabricaccount";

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

export function renderSupplier(content: HTMLElement): void {
  clear(content);

  const tabs = ["Supplier", "Tailor", "Supervisor", "Category Management"];
  const tabbar = el("div", "tabs");
  const panel = el("div", "panel");
  let search: ReturnType<typeof createSearchList> | null = null;

  const showTab = (name: string): void => {
    clear(panel);
    if (name === "Category Management") {
      panel.appendChild(
        el("p", "notice", "Category Management: approved category list (name, season, remarks) is managed in a later phase.")
      );
      return;
    }
    const toolbar = el("div", "toolbar");
    search = createSearchList({
      placeholder: "Search by name, partial name, code, phone, company, city…",
      emptyText: `${name} records connect to the database in a later phase.`,
      onSelect: () => {},
    });
    search.setItems(samplePartyItems(name));
    toolbar.appendChild(search.container);
    const addBtn = el("button", "primary", "+ Add");
    addBtn.type = "button";
    toolbar.appendChild(addBtn);
    panel.appendChild(toolbar);
    panel.appendChild(
      el("p", "notice", `${name} records and code sequences (SUP-, TLR-, SV-) arrive in later phases.`)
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

  content.appendChild(tabbar);
  content.appendChild(panel);
  showTab(tabs[0]);
}

function samplePartyItems(prefix: string): SearchItem[] {
  return [
    { id: `${prefix}-demo-1`, label: `${prefix} records appear here` },
  ];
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
