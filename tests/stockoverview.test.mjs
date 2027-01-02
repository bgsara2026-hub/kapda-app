// Logic tests for Stock Overview prototype (plain JS, run via tsx).
import { rankMatch } from "../src/stockoverview";
import { demoStockRows } from "../src/stockdata";

let pass = 0, fail = 0;
function check(name, cond) {
  if (cond) { pass++; console.log("ok - " + name); }
  else { fail++; console.error("FAIL - " + name); }
}

check("prefix ranks first", rankMatch("Nada Cotton Blue", "nad") === 0);
check("word-start ranks second", rankMatch("Cotton Nada", "nad") === 1);
check("partial inside word matches", rankMatch("SuperNada", "nad") === 2);
check("no match is -1", rankMatch("Karandi Check Red", "nad") === -1);
check("empty query matches all", rankMatch("Anything", "") === 2);

const rows = demoStockRows();
check("search 'nad' finds both Nada fabrics", rows.filter(r => rankMatch(r.fabricName, "nad") >= 0).length === 2);

const f1 = rows.find(r => r.fabricName === "Nada Cotton Blue");
check("last purchase price = latest bill (28, not avg/max)", f1.lastPurchasePrice === 28);
const f8 = rows.find(r => r.fabricName === "Karandi Printed Teal");
check("price history tie-break by latest record", f8.lastPurchasePrice === 39);

const sortedHL = [...rows].sort((a, b) => b.rolls - a.rolls);
check("high-low puts Nida Plain Black (65) first", sortedHL[0].fabricName === "Nida Plain Black");
const sortedLH = [...rows].sort((a, b) => a.rolls - b.rolls);
check("low-high puts zero-stock first", sortedLH[0].rolls === 0);
const sortedAZ = [...rows].sort((a, b) => a.fabricName.localeCompare(b.fabricName));
check("A-Z alphabetical", sortedAZ[0].fabricName === "Karandi Check Red");

check("single supplier filter", rows.filter(r => r.supplierName === "Salam Traders").length === 3);
check("multi supplier filter", rows.filter(r => ["Salam Traders", "Bilal Textiles"].includes(r.supplierName)).length === 4);
check("combined supplier+fabric filter", rows.filter(r => r.supplierName === "Huzaima Fabrics" && rankMatch(r.fabricName, "nida") >= 0).length === 2);
check("zero-stock rows exist in demo data", rows.filter(r => r.rolls === 0).length === 2);

function csvLine(r) {
  return [r.fabricName, r.supplierName, r.category, r.rolls, r.yard, r.meter, r.lastPurchasePrice, r.supervisorName, r.lastPurchaseDate, r.lastPurchaseVoucher].join(",");
}
const cols = csvLine(rows[0]).split(",");
check("CSV column order: Fabric,Supplier,Category,Rolls,Yard,Meter,Price", cols[0] === "Nada Cotton Blue" && cols[3] === "42" && cols[6] === "28");
check("CSV includes Supervisor Name (col 8)", cols[7] === "SV Aslam");
check("CSV includes Last Purchase Date (col 9)", cols[8] === "2025-12-20");
check("CSV includes Last Purchase Voucher (col 10)", cols[9] === "IN-009");
check("date/voucher match latest bill, not first", rows[0].priceHistory[0].date === "2025-11-02" && cols[8] !== rows[0].priceHistory[0].date);

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail > 0 ? 1 : 0);
