export type SectionId = "fabric-register" | "supplier" | "settings" | "about";

export interface Section {
  id: SectionId;
  title: string;
}

export const SECTIONS: Section[] = [
  { id: "fabric-register", title: "Fabric Register" },
  { id: "supplier", title: "Supplier" },
  { id: "settings", title: "Settings" },
  { id: "about", title: "About" },
];
