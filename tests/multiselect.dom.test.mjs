// DOM behavior tests for the multi-select dropdown (uses happy-dom via tsx).
// Run: npx tsx tests/multiselect.dom.test.mjs
import { Window } from "happy-dom";

const win = new Window();
const document = win.document;
if (typeof globalThis.document === "undefined") {
  Object.defineProperty(globalThis, "document", { value: document, configurable: true });
  Object.defineProperty(globalThis, "window", { value: win, configurable: true });
}

import { readFileSync } from "fs";
const css = readFileSync("src/styles.css", "utf-8");
const style = document.createElement("style");
style.textContent = css;
document.head.appendChild(style);
const { createMultiSelect } = await import("../src/multiselect.ts");

let pass = 0, fail = 0;
const check = (name, cond) => {
  if (cond) { pass++; console.log("ok - " + name); }
  else { fail++; console.error("FAIL - " + name); }
};

const ms = createMultiSelect("Search…", "All Suppliers");
document.body.appendChild(ms.container);

const header = ms.container.querySelector(".multiselect-header");
const dropdown = ms.container.querySelector(".multiselect-dropdown");
const doneBtn = ms.container.querySelector(".multiselect-done");
const checkboxes = () => ms.container.querySelectorAll('.multiselect-list input[type="checkbox"]');

ms.setOptions(["Salam Traders", "Huzaima Fabrics", "Bilal Textiles"]);

// Open
header.click();
check("dropdown opens on header click", dropdown.hidden === false);
const shown = (d) => win.getComputedStyle(d).display !== "none";
check("dropdown visibly shown (computed display)", shown(dropdown));

// Select two options — dropdown must stay open
checkboxes()[0].click();
checkboxes()[1].click();
check("dropdown stays open after selecting items", dropdown.hidden === false);
check("both selections recorded", ms.selected().length === 2);

// Select All works while open
ms.container.querySelectorAll(".linklike")[0].click();
check("Select All selects every option", ms.selected().length === 3);

// Deselect All works
ms.container.querySelectorAll(".linklike")[1].click();
check("Deselect All clears selection", ms.selected().length === 0);

// Re-select using a FRESH query (list re-renders after Deselect All; rows are
// alphabetically sorted, so index 2 = "Salam Traders"), then close with DONE
ms.container.querySelectorAll('.multiselect-list input[type="checkbox"]')[2].click();
doneBtn.click();
check("dropdown closes on DONE (hidden attr)", dropdown.hidden === true);
check("dropdown closes on DONE (computed display)", !shown(dropdown));
check("selection preserved after closing", ms.selected().length === 1 && ms.selected()[0] === "Salam Traders");

// Reopen — selections still checked
header.click();
check("reopening shows selection intact", ms.container.querySelectorAll('.multiselect-list input[type="checkbox"]')[2].checked === true && ms.selected().length === 1);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
