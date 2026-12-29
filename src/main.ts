import "./styles.css";
import { el, clear } from "./ui";
import { createLoginPage } from "./login";
import { createShell } from "./shell";
import { renderAbout, renderFabricRegister, renderSettings, renderSupplier } from "./pages";
import { SectionId } from "./types";

const app = document.querySelector<HTMLDivElement>("#app")!;

type Render = (content: HTMLElement) => void;
const pages: Record<SectionId, Render> = {
  "fabric-register": renderFabricRegister,
  supplier: renderSupplier,
  settings: renderSettings,
  about: renderAbout,
};

let active: SectionId = "fabric-register";

function showApp(): void {
  const { content } = createShell(app, active, {
    onNavigate: (id) => {
      active = id;
      showApp();
    },
  });
  pages[active](content);
}

function boot(): void {
  clear(app);
  createLoginPage(app, { onSuccess: showApp });
}

boot();
