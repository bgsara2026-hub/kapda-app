import { el, clear } from "./ui";

export interface LoginResult {
  onSuccess: () => void;
}

export function createLoginPage(root: HTMLElement, result: LoginResult): void {
  clear(root);
  const wrap = el("div", "login-wrap");
  const card = el("div", "login-card");

  const brand = el("div", "brand login-brand");
  const logo = el("div", "logo-placeholder", "LOGO");
  logo.title = "Replace with owner's logo";
  const copy = el("div", "brand-copy");
  const name = el("strong", undefined, "Kapda App");
  const by = el("small", undefined, "Created by Murtaza");
  copy.appendChild(name);
  copy.appendChild(by);
  brand.appendChild(copy);
  brand.appendChild(logo);

  const title = el("h1", "login-title", "Sign in");
  const form = el("form", "login-form") as HTMLFormElement;

  const label = el("label", "field");
  label.appendChild(el("span", "field-label", "Login password"));
  const input = el("input") as HTMLInputElement;
  input.type = "password";
  input.autocomplete = "current-password";
  label.appendChild(input);

  const error = el("p", "form-error");
  error.hidden = true;

  const submit = el("button", "primary login-submit", "Sign in");
  submit.type = "submit";

  form.appendChild(label);
  form.appendChild(error);
  form.appendChild(submit);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Login credential check is wired to the backend in a later phase.
    // Placeholder gate: any non-empty password opens the shell in preview.
    if (input.value.trim().length === 0) {
      error.textContent = "Enter your login password.";
      error.hidden = false;
      input.focus();
      return;
    }
    error.hidden = true;
    result.onSuccess();
  });

  card.appendChild(brand);
  card.appendChild(title);
  card.appendChild(form);
  wrap.appendChild(card);
  root.appendChild(wrap);
  input.focus();
}
