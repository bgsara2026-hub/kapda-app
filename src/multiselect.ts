// Reusable searchable multi-select dropdown with Select All / Deselect All.
import { el, clear } from "./ui";

export interface MultiSelect {
  container: HTMLElement;
  selected: () => string[];
  setSelected: (values: string[]) => void;
  setOptions: (labels: string[]) => void;
}

export function createMultiSelect(
  placeholder: string,
  allLabel: string
): MultiSelect {
  let options: string[] = [];
  const chosen = new Set<string>();
  let onChange: () => void = () => {};

  const container = el("div", "multiselect");
  const header = el("button", "multiselect-header");
  header.type = "button";
  const headerText = el("span", undefined, allLabel);
  const arrow = el("span", "multiselect-arrow", "▾");
  header.append(headerText, arrow);

  const dropdown = el("div", "multiselect-dropdown");
  dropdown.hidden = true;

  const searchInput = el("input") as HTMLInputElement;
  searchInput.type = "text";
  searchInput.placeholder = placeholder;
  searchInput.autocomplete = "off";

  const actions = el("div", "multiselect-actions");
  const selectAllBtn = el("button", "linklike", "Select All");
  selectAllBtn.type = "button";
  const deselectAllBtn = el("button", "linklike", "Deselect All");
  deselectAllBtn.type = "button";
  actions.append(selectAllBtn, deselectAllBtn);

  const list = el("ul", "multiselect-list");

  // Similar-word-first ranking: exact prefix > word-start > partial.
  function rank(label: string, q: string): number {
    const l = label.toLowerCase();
    const query = q.toLowerCase();
    if (!query) return 2;
    if (l.startsWith(query)) return 0;
    if (l.split(/\s+/).some((w) => w.startsWith(query))) return 1;
    return 2;
  }

  function renderList(): void {
    clear(list);
    const q = searchInput.value.trim();
    const ranked = options
      .map((label) => ({ label, r: rank(label, q), match: label.toLowerCase().includes(q.toLowerCase()) }))
      .filter((o) => o.match)
      .sort((a, b) => a.r - b.r || a.label.localeCompare(b.label));
    for (const opt of ranked) {
      const li = el("li");
      const lab = el("label");
      const cb = el("input") as HTMLInputElement;
      cb.type = "checkbox";
      cb.checked = chosen.has(opt.label);
      cb.addEventListener("change", () => {
        if (cb.checked) chosen.add(opt.label);
        else chosen.delete(opt.label);
        updateHeader();
        onChange();
      });
      lab.append(cb, document.createTextNode(opt.label));
      li.appendChild(lab);
      list.appendChild(li);
    }
    if (ranked.length === 0) {
      list.appendChild(el("li", "search-no-match", "No matches"));
    }
  }

  function updateHeader(): void {
    headerText.textContent =
      chosen.size === 0 ? allLabel : chosen.size === 1 ? `${chosen.size} selected` : `${chosen.size} selected`;
  }

  header.addEventListener("click", () => {
    dropdown.hidden = !dropdown.hidden;
    if (!dropdown.hidden) {
      searchInput.value = "";
      renderList();
      searchInput.focus();
    }
  });

  selectAllBtn.addEventListener("click", () => {
    // Select All applies to the currently filtered (visible) options.
    const q = searchInput.value.trim().toLowerCase();
    for (const o of options) if (!q || o.toLowerCase().includes(q)) chosen.add(o);
    renderList();
    updateHeader();
    onChange();
  });

  deselectAllBtn.addEventListener("click", () => {
    chosen.clear();
    renderList();
    updateHeader();
    onChange();
  });

  document.addEventListener("click", (e) => {
    // Dropdown stays open while selecting; closes only on DONE or outside click.
    if (!container.contains(e.target as Node)) dropdown.hidden = true;
  });

  const doneBtn = el("button", "primary multiselect-done", "Done");
  doneBtn.type = "button";
  doneBtn.addEventListener("click", () => {
    dropdown.hidden = true;
    onChange();
  });

  dropdown.append(searchInput, actions, list, doneBtn);
  container.append(header, dropdown);

  return {
    container,
    selected: () => Array.from(chosen),
    setSelected(values: string[]) {
      chosen.clear();
      values.forEach((v) => chosen.add(v));
      updateHeader();
    },
    setOptions(labels: string[]) {
      options = labels;
      renderList();
      updateHeader();
    },
  };
}
