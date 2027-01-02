// Demo/local password management for the Settings screen.
// Demo-only: passwords are kept ONLY as simple demo hashes in memory.
// Real hashed storage (Argon2id in SQLite) arrives with the database phase.
// The seeded demo credential is intentionally visible to the owner for testing.

export type PasswordKind = "login" | "editing";

// djb2-style demo hash — NOT cryptographic; replaced by Argon2id in the DB phase.
export function demoHash(value: string): string {
  let h = 5381;
  for (let i = 0; i < value.length; i++) {
    h = ((h << 5) + h + value.charCodeAt(i)) | 0;
  }
  return `demo:${(h >>> 0).toString(16)}`;
}

const DEMO_PASSWORD = "demo123";
const store = new Map<PasswordKind, string>([
  ["login", demoHash(DEMO_PASSWORD)],
  ["editing", demoHash(DEMO_PASSWORD)],
]);

export type PasswordResult = { ok: true } | { ok: false; error: string };

export function changePassword(
  kind: PasswordKind,
  current: string,
  newPw: string,
  confirm: string
): PasswordResult {
  if (!current) return { ok: false, error: "Fill in the current password field." };
  if (!newPw) return { ok: false, error: "Fill in the new password fields." };
  if (newPw !== confirm) return { ok: false, error: "New passwords do not match." };
  if (newPw.length < 4) return { ok: false, error: "New password must be at least 4 characters." };
  if (store.get(kind) !== demoHash(current)) {
    return { ok: false, error: "Current password is incorrect." };
  }
  if (demoHash(newPw) === store.get(kind)) {
    return { ok: false, error: "New password must differ from the current password." };
  }
  store.set(kind, demoHash(newPw));
  return { ok: true };
}

// Test/demo helper: restore the seeded demo credential.
export function resetDemoPasswords(): void {
  store.set("login", demoHash(DEMO_PASSWORD));
  store.set("editing", demoHash(DEMO_PASSWORD));
}

export const DEMO_CREDENTIAL_NOTE = `Demo mode: the current password for both forms is "${DEMO_PASSWORD}".`;
