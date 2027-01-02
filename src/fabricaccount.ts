// Fabric Account detail (demo data): full history, date filters, period totals,
// history export. Lives inside Fabric Register → Fabric Accounts only.
import { el, clear } from "./ui";
import { AccountTxn, demoAccountTransactions, demoStockRows } from "./stockdata";

export function renderFabricAccountDetail(panel: HTMLElement, fabricId?: string): void {
  clear(panel);

  const demoNote = el("p", "demo-note", "Fabric Account detail — demo data only. Production data is untouched. Real accounts arrive with the database phase.");
  panel.appendChild(demoNote);

  const rows = demoStockRows();
  const account = rows.find((r) => r.fabricId === (fabricId ?? "F-2025-0001"))!;

  const head = el("div", "account-head");
  head.appendChild(el("h2", undefined, `${account.fabricName} (${account.fabricId})`));
  head.appendChild(el("p", "muted", `Supplier: ${account.supplierName} — Category: ${account.category} — Current stock: ${account.rolls} rolls / ${account.meter} meter`));
  panel.appendChild(head);

  // Filters
  const filterBar = el("div", "toolbar account-filter");
  const fromWrap = el("label", "field");
  fromWrap.appendChild(el("span", "field-label", "From Date"));
  const fromInput = el("input") as HTMLInputElement;
  fromInput.type = "date";
  fromWrap.appendChild(fromInput);
  const toWrap = el("label", "field");
  toWrap.appendChild(el("span", "field-label", "To Date"));
  const toInput = el("input") as HTMLInputElement;
  toInput.type = "date";
  toWrap.appendChild(toInput);
  const applyBtn = el("button", "primary", "Apply dates");
  applyBtn.type = "button";
  const clearBtn = el("button", undefined, "Clear dates");
  clearBtn.type = "button";
  filterBar.append(fromWrap, toWrap, applyBtn, clearBtn);
  panel.appendChild(filterBar);

  // Period totals
  const totals = el("div", "summary-cards");
  const mkCard = (label: string, value: string): HTMLElement => {
    const c = el("div", "summary-card");
    c.appendChild(el("span", "summary-label", label));
    c.appendChild(el("span", "summary-value", value));
    return c;
  };
  const totalIn = mkCard("Total IN (rolls)", "0");
  const totalOut = mkCard("Total OUT (rolls)", "0");
  const closing = mkCard("Closing Balance (rolls)", "0");
  totals.append(totalIn, totalOut, closing);
  panel.appendChild(totals);

  const tableWrap = el("div", "table-wrap");
  panel.appendChild(tableWrap);

  const allTxns = demoAccountTransactions(account.fabricId);

  function filtered(): AccountTxn[] {
    const from = fromInput.value;
    const to = toInput.value;
    return allTxns.filter((t) => (!from || t.date >= from) && (!to || t.date <= to));
  }

  function render(): void {
    const txns = filtered();
    const inRolls = txns.filter((t) => t.kind === "IN").reduce((s, t) => s + t.rolls, 0);
    const outRolls = txns.filter((t) => t.kind === "OUT").reduce((s, t) => s + t.rolls, 0);
    const opening = allTxns
      .filter((t) => !fromInput.value || t.date < fromInput.value)
      .reduce((s, t) => s + (t.kind === "IN" ? t.rolls : -t.rolls), 0);
    (totalIn.querySelector(".summary-value") as HTMLElement).textContent = String(inRolls);
    (totalOut.querySelector(".summary-value") as HTMLElement).textContent = String(outRolls);
    (closing.querySelector(".summary-value") as HTMLElement).textContent = String(opening + inRolls - outRolls);

    clear(tableWrap);
    const table = el("table", "report-table") as HTMLTableElement;
    const thead = el("thead");
    const hr = el("tr");
    for (const h of ["Date", "Voucher", "Type", "Party", "Rolls", "Meter", "Rate", "Supervisor"]) {
      hr.appendChild(el("th", undefined, h));
    }
    thead.appendChild(hr);
    table.appendChild(thead);
    const tbody = el("tbody");
    for (const t of txns) {
      const tr = el("tr");
      for (const c of [t.date, t.voucher, t.kind, t.party, String(t.rolls), String(t.meter), t.kind === "IN" ? `${t.rate} KD` : "—", t.supervisor]) {
        tr.appendChild(el("td", undefined, c));
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    tableWrap.appendChild(table);
    if (txns.length === 0) tableWrap.appendChild(el("p", "muted", "No transactions in the selected period."));
  }

  applyBtn.addEventListener("click", render);
  clearBtn.addEventListener("click", () => {
    fromInput.value = "";
    toInput.value = "";
    render();
  });

  const exportBar = el("div", "toolbar");
  const exportAllBtn = el("button", "primary", "Export Complete History (CSV)");
  exportAllBtn.type = "button";
  exportAllBtn.addEventListener("click", () => exportAccountCsv(allTxns, account, "complete"));
  const exportFilteredBtn = el("button", undefined, "Export Filtered History (CSV)");
  exportFilteredBtn.type = "button";
  exportFilteredBtn.addEventListener("click", () => {
    const from = fromInput.value;
    const to = toInput.value;
    exportAccountCsv(filtered(), account, from || to ? `period-${from || "start"}-to-${to || "end"}` : "all");
  });
  exportBar.append(exportAllBtn, exportFilteredBtn);
  panel.appendChild(exportBar);

  render();
}

function accountCsvLine(t: AccountTxn, fabricName: string): string {
  return [fabricName, t.date, t.voucher, t.kind, t.party, t.rolls, t.meter, t.rate, t.supervisor]
    .map((c) => (String(c).includes(",") ? `"${c}"` : String(c)))
    .join(",");
}

function exportAccountCsv(txns: AccountTxn[], account: { fabricName: string; fabricId: string }, label: string): void {
  const header = ["Fabric Name", "Date", "Voucher", "Type", "Party", "Rolls", "Meter", "Rate", "Supervisor"];
  const lines = [header.join(",")];
  for (const t of txns) lines.push(accountCsvLine(t, account.fabricName));
  if (txns.length > 0) {
    const inRolls = txns.filter((t) => t.kind === "IN").reduce((s, t) => s + t.rolls, 0);
    const outRolls = txns.filter((t) => t.kind === "OUT").reduce((s, t) => s + t.rolls, 0);
    lines.push("");
    lines.push(`Total IN (rolls),${inRolls}`);
    lines.push(`Total OUT (rolls),${outRolls}`);
    lines.push(`Closing Balance (rolls),${inRolls - outRolls}`);
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `fabric-account-${account.fabricId}-${label}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
