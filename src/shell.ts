import { el, clear } from "./ui";
import { SECTIONS, SectionId } from "./types";

export interface ShellCallbacks {
  onNavigate: (section: SectionId) => void;
}

export function createShell(
  root: HTMLElement,
  active: SectionId,
  callbacks: ShellCallbacks
): { content: HTMLElement } {
  clear(root);
  const layout = el("div", "layout");
  const sidebar = el("aside", "sidebar");

  const brand = el("div", "brand");
  const logo = el("div", "logo-placeholder", "LOGO");
  logo.title = "Replace with owner's logo";
  const copy = el("div", "brand-copy");
  copy.appendChild(el("strong", undefined, "Kapda App"));
  copy.appendChild(el("small", undefined, "Created by Murtaza"));
  brand.appendChild(copy);
  brand.appendChild(logo);

  const nav = el("nav");
  for (const s of SECTIONS) {
    const btn = el("button", `nav-item${s.id === active ? " active" : ""}`, s.title);
    btn.type = "button";
    btn.addEventListener("click", () => callbacks.onNavigate(s.id));
    nav.appendChild(btn);
  }

  sidebar.appendChild(brand);
  sidebar.appendChild(nav);

  const main = el("main", "main");
  const topbar = el("header", "topbar");
  topbar.appendChild(el("h1", undefined, SECTIONS.find((s) => s.id === active)!.title));
  const content = el("section", "content");

  main.appendChild(topbar);
  main.appendChild(content);
  layout.appendChild(sidebar);
  layout.appendChild(main);
  root.appendChild(layout);

  return { content };
}
