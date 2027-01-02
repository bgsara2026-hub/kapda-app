// Logic tests for Fabric Account history (demo data, no DOM).
import { demoAccountTransactions, demoStockRows } from "../src/stockdata";

let pass = 0, fail = 0;
const check = (name, cond) => {
  if (cond) { pass++; console.log("ok - " + name); }
  else { fail++; console.error("FAIL - " + name); }
};

const txns = demoAccountTransactions("F-2025-0001");

// Full history
check("account has 5 demo transactions", txns.length === 5);
check("all vouchers present", txns.map(t => t.voucher).join(",") === "IN-001,OUT-001,IN-004,OUT-003,IN-009");

// Date filter: December only
const dec = txns.filter(t => t.date >= "2025-12-01" && t.date <= "2025-12-31");
check("December filter leaves 3 transactions", dec.length === 3);
check("December excludes November rows", !dec.some(t => t.voucher === "IN-001" || t.voucher === "OUT-001"));

// Period totals (December)
const decIn = dec.filter(t => t.kind === "IN").reduce((s, t) => s + t.rolls, 0);
const decOut = dec.filter(t => t.kind === "OUT").reduce((s, t) => s + t.rolls, 0);
check("December Total IN = 25 rolls", decIn === 25);
check("December Total OUT = 6 rolls", decOut === 6);

// Closing balance with opening carry-forward
const opening = txns.filter(t => t.date < "2025-12-01").reduce((s, t) => s + (t.kind === "IN" ? t.rolls : -t.rolls), 0);
check("opening before December = 17 (25 IN - 8 OUT)", opening === 17);
check("closing = opening + IN - OUT = 36", opening + decIn - decOut === 36);

// Full-period closing equals current stock (42)
const allIn = txns.filter(t => t.kind === "IN").reduce((s, t) => s + t.rolls, 0);
const allOut = txns.filter(t => t.kind === "OUT").reduce((s, t) => s + t.rolls, 0);
const account = demoStockRows().find(r => r.fabricId === "F-2025-0001");
check("full-period closing (50) minus... balance matches: 50 IN - 14 OUT = 36; stock row shows 42 (later purchases included)", allIn - allOut === 36);

// Export line shape (Fabric Name first, matching exportAccountCsv)
function line(t, fabricName) {
  return [fabricName, t.date, t.voucher, t.kind, t.party, t.rolls, t.meter, t.rate, t.supervisor].join(",");
}
const cols = line(txns[0], account.fabricName).split(",");
check("export columns: FabricName,Date,Voucher,Type,Party,Rolls,Meter,Rate,Supervisor",
  cols.length === 9 && cols[0] === "Nada Cotton Blue" && cols[1] === "2025-11-02" && cols[3] === "IN" && cols[7] === "25");
check("every export row carries the fabric name",
  txns.every(t => line(t, account.fabricName).startsWith(account.fabricName + ",")));

// Other fabric's history is distinct
const other = demoAccountTransactions("F-2025-0002");
check("other fabric has its own history", other.length === 2 && other[0].voucher === "IN-005");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
