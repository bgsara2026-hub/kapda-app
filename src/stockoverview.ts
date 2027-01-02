// Stock Overview prototype (demo data) — lives inside Fabric Register only.
// Reports: Stock Overview / Supplier-wise / Tailor-wise / Supervisor-wise / Fabric-wise.
// No IN/OUT entry forms here; production database untouched.
import { el, clear } from "./ui";
import { createMultiSelect } from "./multiselect";
import { demoStockRows, StockRow } from "./stockdata";

type SortKey = "high-low" | "low-high" | "az" | "none";
type ReportKey = "stock" | "supplier" | "tailor" | "supervisor" | "fabric";

const REPORTS: { key: ReportKey; label: string }[] = [
  { key: "stock", label: "Stock Overview" },
  { key: "supplier", label: "Supplier-wise Report" },
  { key: "tailor", label: "Tailor-wise Report" },
  { key: "supervisor", label: "Supervisor-wise Report" },
  { key: "fabric", label: "Fabric-wise Report" },
];

interface DemoParty {
  name: string;
  role: "TAILOR" | "SUPERVISOR";
  issuedRolls: number;
  pendingRolls: number;
  entries: number;
}

const demoParties: DemoParty[] = [
  { name: "Raza Tailors", role: "TAILOR", issuedRolls: 22, pendingRolls: 5, entries: 0 },
  { name: "Iqbal Stitching", role: "TAILOR", issuedRolls: 14, pendingRolls: 0, entries: 0 },
  { name: "SV Aslam", role: "SUPERVISOR", issuedRolls: 0, pendingRolls: 0, entries: 9 },
  { name: "SV Farid", role: "SUPERVISOR", issuedRolls: 0, pendingRolls: 0, entries: 4 },
];

// Similar/partial-word-first ranking shared across searches.
export function rankMatch(text: string, q: string): number {
  const t = text.toLowerCase();
  const query = q.toLowerCase();
  if (!query) return 2;
  if (t.startsWith(query)) return 0;
  if (t.split(/\s+/).some((w) => w.startsWith(query))) return 1;
  return t.includes(query) ? 2 : -1;
}

export function renderStockOverview(panel: HTMLElement): void {
  clear(panel);

  const demoNote = el("p", "demo-note", "Prototype with demo data only — production data is untouched. IN/OUT entry stays in Fabric Register; no entry forms here.");
  panel.appendChild(demoNote);

  const rows = demoStockRows();

  const reportBar = el("div", "toolbar");
  const reportWrap = el("label", "field report-picker");
  reportWrap.appendChild(el("span", "field-label", "Report"));
  const reportSelect = el("select") as HTMLSelectElement;
  for (const r of REPORTS) {
    const opt = el("option") as HTMLOptionElement;
    opt.value = r.key;
    opt.textContent = r.label;
    reportSelect.appendChild(opt);
  }
  reportWrap.appendChild(reportSelect);
  reportBar.appendChild(reportWrap);

  const searchWrap = el("label", "field report-search");
  searchWrap.appendChild(el("span", "field-label", "Search"));
  const searchInput = el("input") as HTMLInputElement;
  searchInput.type = "text";
  searchInput.placeholder = "Type any part of a fabric, supplier or category…";
  searchWrap.appendChild(searchInput);
  reportBar.appendChild(searchWrap);

  const sortWrap = el("label", "field");
  sortWrap.appendChild(el("span", "field-label", "Sort"));
  const sortSelect = el("select") as HTMLSelectElement;
  const sorts: [string, string][] = [
    ["none", "All Stock"],
    ["high-low", "Stock High to Low"],
    ["low-high", "Stock Low to High"],
    ["az", "A to Z"],
  ];
  for (const [v, t] of sorts) {
    const o = el("option") as HTMLOptionElement;
    o.value = v;
    o.textContent = t;
    sortSelect.appendChild(o);
  }
  sortWrap.appendChild(sortSelect);
  reportBar.appendChild(sortWrap);

  panel.appendChild(reportBar);

  const filterBar = el("div", "toolbar");
  const supplierSelect = createMultiSelect("Search suppliers…", "All Suppliers");
  const fabricSelect = createMultiSelect("Search fabrics…", "All Fabrics");
  const supplierWrap = el("div", "multiselect-slot");
  const fabricWrap = el("div", "multiselect-slot");
  supplierWrap.appendChild(supplierSelect.container);
  fabricWrap.appendChild(fabricSelect.container);
  filterBar.appendChild(supplierWrap);
  filterBar.appendChild(fabricWrap);
  panel.appendChild(filterBar);

  const cards = el("div", "summary-cards");
  const rollsCard = el("div", "summary-card");
  rollsCard.appendChild(el("span", "summary-label", "Available Rolls"));
  const rollsValue = el("span", "summary-value", "0");
  rollsCard.appendChild(rollsValue);
  const meterCard = el("div", "summary-card");
  meterCard.appendChild(el("span", "summary-label", "Available Meter"));
  const meterValue = el("span", "summary-value", "0");
  meterCard.appendChild(meterValue);
  cards.append(rollsCard, meterCard);
  panel.appendChild(cards);

  const tableWrap = el("div", "table-wrap");
  panel.appendChild(tableWrap);

  // Unique fabric names come from the data itself (demo); supplier list likewise.
  fabricSelect.setOptions(Array.from(new Set(rows.map((r) => r.fabricName))).sort());
  supplierSelect.setOptions(Array.from(new Set(rows.map((r) => r.supplierName))).sort());

  function fabricMatchesSelected(r: StockRow, selected: string[]): boolean {
    if (selected.length === 0) return true;
    return selected.some((s) => rankMatch(r.fabricName, s) >= 0 || r.fabricName === s);
  }

  function applyFilters(): StockRow[] {
    const q = searchInput.value.trim();
    const suppliers = supplierSelect.selected();
    const fabrics = fabricSelect.selected();
    let out = rows.filter((r) => {
      if (suppliers.length > 0 && !suppliers.includes(r.supplierName)) return false;
      if (fabrics.length > 0 && !fabricMatchesSelected(r, fabrics)) return false;
      if (!q) return true;
      return (
        rankMatch(r.fabricName, q) >= 0 ||
        rankMatch(r.supplierName, q) >= 0 ||
        rankMatch(r.category, q) >= 0 ||
        r.fabricId.toLowerCase().includes(q.toLowerCase())
      );
    });
    const sort = sortSelect.value as SortKey;
    if (sort === "high-low") out = [...out].sort((a, b) => b.rolls - a.rolls);
    else if (sort === "low-high") out = [...out].sort((a, b) => a.rolls - b.rolls);
    else if (sort === "az") out = [...out].sort((a, b) => a.fabricName.localeCompare(b.fabricName));
    else out = [...out].sort((a, b) => rankMatch(a.fabricName, q) - rankMatch(b.fabricName, q));
    return out;
  }

  function renderStockReport(): void {
    const data = applyFilters();
    rollsValue.textContent = String(data.reduce((s, r) => s + r.rolls, 0));
    meterValue.textContent = String(data.reduce((s, r) => s + r.meter, 0));

    clear(tableWrap);
    const table = el("table", "report-table") as HTMLTableElement;
    const thead = el("thead");
    const hr = el("tr");
    for (const h of ["Fabric Name", "Supplier Name", "Category", "Rolls", "Yard", "Meter", "Last Purchase Price"]) {
      hr.appendChild(el("th", undefined, h));
    }
    thead.appendChild(hr);
    table.appendChild(thead);
    const tbody = el("tbody");
    for (const r of data) {
      const tr = el("tr");
      for (const cell of [r.fabricName, r.supplierName, r.category, String(r.rolls), String(r.yard), String(r.meter), `${r.lastPurchasePrice} KD`]) {
        tr.appendChild(el("td", undefined, cell));
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    if (data.length === 0) tableWrap.appendChild(el("p", "muted", "No records match the selected filters."));
  }

  function renderPartyReport(role: "TAILOR" | "SUPERVISOR"): void {
    clear(tableWrap);
    rollsValue.textContent = "—";
    meterValue.textContent = "—";
    const table = el("table", "report-table") as HTMLTableElement;
    const thead = el("thead");
    const hr = el("tr");
    for (const h of role === "TAILOR"
      ? ["Tailor", "Issued Rolls", "Pending Rolls"]
      : ["Supervisor", "Entries", "Quantity (Rolls entered)"]) {
      hr.appendChild(el("th", undefined, h));
    }
    thead.appendChild(hr);
    table.appendChild(thead);
    const tbody = el("tbody");
    let filtered = demoParties.filter((p) => p.role === role);
    const q = searchInput.value.trim();
    if (q) filtered = filtered.filter((p) => rankMatch(p.name, q) >= 0);
    for (const p of filtered) {
      const tr = el("tr");
      const cells =
        role === "TAILOR"
          ? [p.name, String(p.issuedRolls), String(p.pendingRolls)]
          : [p.name, String(p.entries), String(p.issuedRolls)];
      for (const c of cells) tr.appendChild(el("td", undefined, c));
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    if (filtered.length === 0) tableWrap.appendChild(el("p", "muted", "No records match."));
  }

  function renderFabricWiseReport(): void {
    const data = applyFilters();
    rollsValue.textContent = String(data.reduce((s, r) => s + r.rolls, 0));
    meterValue.textContent = String(data.reduce((s, r) => s + r.meter, 0));
    clear(tableWrap);
    const table = el("table", "report-table") as HTMLTableElement;
    const thead = el("thead");
    const hr = el("tr");
    for (const h of ["Fabric ID", "Fabric Name", "Price History (latest last)"]) {
      hr.appendChild(el("th", undefined, h));
    }
    thead.appendChild(hr);
    table.appendChild(thead);
    const tbody = el("tbody");
    for (const r of data) {
      const tr = el("tr");
      tr.appendChild(el("td", undefined, r.fabricId));
      tr.appendChild(el("td", undefined, r.fabricName));
      tr.appendChild(
        el("td", undefined, r.priceHistory.map((h) => `${h.date}: ${h.rate} KD`).join(" | "))
      );
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    tableWrap.appendChild(table);
  }

  function render(): void {
    const key = reportSelect.value as ReportKey;
    [sortWrap, fabricWrap, supplierWrap].forEach((w) => (w.style.display = ""));
    if (key === "stock") renderStockReport();
    else if (key === "supplier") {
      renderStockReport();
    } else if (key === "tailor") renderPartyReport("TAILOR");
    else if (key === "supervisor") renderPartyReport("SUPERVISOR");
    else renderFabricWiseReport();
  }

  reportSelect.addEventListener("change", render);
  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  supplierSelect.container.addEventListener("change", render);
  fabricSelect.container.addEventListener("change", render);

  const exportBar = el("div", "toolbar");
  const exportBtn = el("button", "primary", "Export filtered results (CSV for Excel)");
  exportBtn.type = "button";
  exportBtn.addEventListener("click", () => exportCsv(applyFilters(), reportSelect.value));
  exportBar.appendChild(exportBtn);
  panel.appendChild(exportBar);

  render();
}

function exportCsv(data: StockRow[], report: string): void {
  if (report !== "stock" && report !== "supplier") {
    return;
  }
  const header = ["Fabric Name", "Supplier Name", "Category", "Rolls", "Yard", "Meter", "Last Purchase Price", "Supervisor Name", "Last Purchase Date", "Last Purchase Voucher Number"];
  const lines = [header.join(",")];
  for (const r of data) {
    const row = [
      r.fabricName,
      r.supplierName,
      r.category,
      String(r.rolls),
      String(r.yard),
      String(r.meter),
      String(r.lastPurchasePrice),
      r.supervisorName,
      r.lastPurchaseDate,
      r.lastPurchaseVoucher,
    ].map((c) => (c.includes(",") ? `"${c}"` : c));
    lines.push(row.join(","));
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "stock-overview-export.csv";
  a.click();
  URL.revokeObjectURL(url);
}
