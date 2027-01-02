// Logic tests for Supplier Management demo data + code sequencing (no DOM).
import { demoParties, demoCategories } from "../src/partydata";

let pass = 0, fail = 0;
const check = (name, cond) => {
  if (cond) { pass++; console.log("ok - " + name); }
  else { fail++; console.error("FAIL - " + name); }
};

const parties = demoParties();
const suppliers = parties.filter(p => p.role === "Supplier");
const tailors = parties.filter(p => p.role === "Tailor");
const supervisors = parties.filter(p => p.role === "Supervisor");

check("demo has 4 suppliers, 2 tailors, 2 supervisors",
  suppliers.length === 4 && tailors.length === 2 && supervisors.length === 2);

check("codes follow SUP-001 pattern", suppliers.every(p => /^SUP-\d{3}$/.test(p.code)));
check("codes follow TLR-001 pattern", tailors.every(p => /^TLR-\d{3}$/.test(p.code)));
check("codes follow SV-001 pattern", supervisors.every(p => /^SV-\d{3}$/.test(p.code)));

// next-code logic mirrors nextPartyCode in pages.ts
function nextCode(role, prefix, list) {
  const nums = list.filter(p => p.role === role && p.code.startsWith(prefix + "-"))
    .map(p => Number(p.code.slice(prefix.length + 1)))
    .filter(n => !Number.isNaN(n));
  return (nums.length ? Math.max(...nums) : 0) + 1;
}
check("next supplier code is SUP-005", nextCode("Supplier", "SUP", parties) === 5);
check("next tailor code is TLR-003", nextCode("Tailor", "TLR", parties) === 3);
check("next supervisor code is SV-003", nextCode("Supervisor", "SV", parties) === 3);

// Search keyword coverage: name/code/phone/company/city partial match
function matches(p, q) {
  const s = [p.code, p.name, p.phone, p.company, p.city].join(" ").toLowerCase();
  return s.includes(q.toLowerCase());
}
check("search 'sal' finds Salam Traders", suppliers.some(p => matches(p, "sal")));
check("search '0301' finds Huzaima Fabrics by phone", suppliers.some(p => matches(p, "0301") && p.name === "Huzaima Fabrics"));
check("search 'karachi' finds Karachi parties across roles", parties.filter(p => matches(p, "karachi")).length >= 3);
check("search 'zzz' finds nothing", parties.filter(p => matches(p, "zzz")).length === 0);

const cats = demoCategories();
check("demo has 3 categories with name/season/remarks",
  cats.length === 3 && cats.every(c => c.name && c.season));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
