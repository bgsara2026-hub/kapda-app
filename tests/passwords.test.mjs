// Logic tests for demo password management (no DOM).
import { changePassword, resetDemoPasswords, demoHash, DEMO_CREDENTIAL_NOTE } from "../src/passwords";

let pass = 0, fail = 0;
const check = (name, cond) => {
  if (cond) { pass++; console.log("ok - " + name); }
  else { fail++; console.error("FAIL - " + name); }
};

resetDemoPasswords();

// Empty-field validation
check("empty current password rejected", !changePassword("login", "", "newpass1", "newpass1").ok);
check("empty new password rejected", !changePassword("login", "demo123", "", "newpass1").ok);

// Mismatch validation
const mm = changePassword("login", "demo123", "newpass1", "different");
check("mismatch rejected", !mm.ok && mm.error === "New passwords do not match.");

// Wrong current password
const wc = changePassword("login", "wrongpass", "newpass1", "newpass1");
check("wrong current password rejected with clear message", !wc.ok && wc.error === "Current password is incorrect.");

// Too short
const sh = changePassword("login", "demo123", "abc", "abc");
check("short password rejected", !sh.ok && sh.error === "New password must be at least 4 characters.");

// Same-as-current rejected
const same = changePassword("login", "demo123", "demo123", "demo123");
check("same-as-current rejected", !same.ok && same.error === "New password must differ from the current password.");

// Successful change
const okChange = changePassword("login", "demo123", "newpass1", "newpass1");
check("valid change succeeds", okChange.ok);

// Old password no longer works; new one does
const oldFails = changePassword("login", "demo123", "another22", "another22");
check("old password no longer verifies", !oldFails.ok && oldFails.error === "Current password is incorrect.");
const newWorks = changePassword("login", "newpass1", "another22", "another22");
check("new password verifies for next change", newWorks.ok);

// Independence of the two password kinds
check("editing password independent of login", changePassword("editing", "demo123", "editpass9", "editpass9").ok);
const indep = changePassword("editing", "newpass1", "whatever1", "whatever1");
check("editing change does not accept login password as current", !indep.ok && indep.error === "Current password is incorrect.");

// Hashes are not plain text
check("hash differs from plain value", demoHash("demo123") !== "demo123" && demoHash("demo123").startsWith("demo:"));

// Note text exists and reset restores both
resetDemoPasswords();
check("reset restores demo credential", changePassword("login", "demo123", "temp999", "temp999").ok && changePassword("editing", "demo123", "temp888", "temp888").ok);
check("demo note mentions the demo password", DEMO_CREDENTIAL_NOTE.includes("demo123"));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
