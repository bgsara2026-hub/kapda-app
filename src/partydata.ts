// Demo data for Supplier Management (Supplier / Tailor / Supervisor / Categories).
// CLEARLY LABELED DEMO DATA — not production data. The production database
// is never touched by this prototype (same policy as Stock Overview demo data).

export type PartyRole = "Supplier" | "Tailor" | "Supervisor";

export interface Party {
  id: string;
  role: PartyRole;
  code: string;
  name: string;
  phone: string;
  company: string;
  city: string;
  remarks: string;
}

export interface Category {
  id: string;
  name: string;
  season: string;
  remarks: string;
}

function mkParty(
  id: string,
  role: PartyRole,
  code: string,
  name: string,
  phone: string,
  company: string,
  city: string,
  remarks: string
): Party {
  return { id, role, code, name, phone, company, city, remarks };
}

export function demoParties(): Party[] {
  return [
    mkParty("sup-1", "Supplier", "SUP-001", "Salam Traders", "0300-1122334", "Salam Textile Mills", "Faisalabad", "Lawn and karandi wholesale"),
    mkParty("sup-2", "Supplier", "SUP-002", "Huzaima Fabrics", "0301-2233445", "Huzaima Cloth House", "Karachi", "Nida stretch specialist"),
    mkParty("sup-3", "Supplier", "SUP-003", "Zainab Cloth House", "0302-3344556", "Zainab Traders", "Lahore", "Embroidered lawn"),
    mkParty("sup-4", "Supplier", "SUP-004", "Bilal Textiles", "0313-4455667", "Bilal Weaving Co", "Faisalabad", "Karandi prints"),
    mkParty("tlr-1", "Tailor", "TLR-001", "Raza Tailors", "0321-5566778", "", "Karachi", "Stitching only"),
    mkParty("tlr-2", "Tailor", "TLR-002", "Iqbal Stitching", "0345-6677889", "Iqbal Garments", "Karachi", "Bulk stitching"),
    mkParty("sv-1", "Supervisor", "SV-001", "SV Aslam", "0311-7788990", "", "Faisalabad", "Morning shift"),
    mkParty("sv-2", "Supervisor", "SV-002", "SV Farid", "0333-8899001", "", "Karachi", "Evening shift"),
  ];
}

export function demoCategories(): Category[] {
  return [
    { id: "cat-1", name: "Lawn", season: "Summer", remarks: "Printed and embroidered" },
    { id: "cat-2", name: "Nida", season: "All", remarks: "Stretch and plain" },
    { id: "cat-3", name: "Karandi", season: "Winter", remarks: "Checks and prints" },
  ];
}
