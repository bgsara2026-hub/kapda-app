import { el, clear } from "./ui";

export interface SearchItem {
  id: string;
  label: string;
  keywords?: string;
}

export interface SearchResult {
  id: string;
  label: string;
}

export function filterItems(items: SearchItem[], query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return items.map(({ id, label }) => ({ id, label }));
  return items
    .filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        (item.keywords ? item.keywords.toLowerCase().includes(q) : false)
    )
    .map(({ id, label }) => ({ id, label }));
}

export function createSearchList(options: {
  placeholder: string;
  emptyText: string;
  onSelect: (id: string) => void;
}): { container: HTMLElement; setItems: (items: SearchItem[]) => void } {
  let items: SearchItem[] = [];

  const container = el("div", "search-list");
  const input = el("input") as HTMLInputElement;
  input.type = "text";
  input.placeholder = options.placeholder;
  input.autocomplete = "off";

  const list = el("ul", "search-list-results");
  const clearBtn = el("button", "search-clear", "Clear");
  clearBtn.type = "button";
  clearBtn.hidden = true;

  const empty = el("div", "search-empty", options.emptyText);

  const render = (): void => {
    clear(list);
    const results = filterItems(items, input.value);
    clearBtn.hidden = input.value.length === 0;
    if (results.length === 0) {
      const li = el("li", "search-no-match", "No matches");
      list.appendChild(li);
      return;
    }
    let activeIndex = -1;
    for (const r of results) {
      const li = el("li");
      li.tabIndex = 0;
      li.textContent = r.label;
      li.addEventListener("click", () => options.onSelect(r.id));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          options.onSelect(r.id);
        }
      });
      list.appendChild(li);
    }
    const keyNav = (e: KeyboardEvent): void => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const lis = Array.from(list.querySelectorAll<HTMLLIElement>("li[tabindex]"));
        if (lis.length === 0) return;
        activeIndex =
          e.key === "ArrowDown"
            ? (activeIndex + 1) % lis.length
            : (activeIndex - 1 + lis.length) % lis.length;
        lis.forEach((x, i) => x.classList.toggle("active", i === activeIndex));
        lis[activeIndex].focus();
      }
    };
    input.onkeydown = keyNav;
  };

  input.addEventListener("input", render);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    render();
    input.focus();
  });

  container.appendChild(input);
  container.appendChild(clearBtn);
  container.appendChild(empty);
  container.appendChild(list);

  return {
    container,
    setItems(next: SearchItem[]) {
      items = next;
      render();
    },
  };
}
