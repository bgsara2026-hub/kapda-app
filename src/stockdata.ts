// Demo data for the Stock Overview prototype.
// CLEARLY LABELED DEMO DATA — not production data. The production database
// is never touched by this prototype.

export interface StockRow {
  fabricId: string;
  fabricName: string;
  supplierName: string;
  category: string;
  rolls: number;
  yard: number;
  meter: number;
  lastPurchasePrice: number; // rate from the latest purchase bill
  priceHistory: { date: string; seq: number; rate: number }[];
}

export function demoStockRows(): StockRow[] {
  const mk = (
    id: string,
    name: string,
    supplier: string,
    category: string,
    rolls: number,
    yard: number,
    meter: number,
    history: [string, number, number][] // [date, seq, rate]
  ): StockRow => ({
    fabricId: id,
    fabricName: name,
    supplierName: supplier,
    category,
    rolls,
    yard,
    meter,
    lastPurchasePrice: history.reduce((a, b) => (b[1] > a[1] ? b : a))[2],
    priceHistory: history.map(([date, seq, rate]) => ({ date, seq, rate })),
  });

  return [
    mk("F-2025-0001", "Nada Cotton Blue", "Salam Traders", "Lawn", 42, 310, 283, [["2025-11-02", 1, 25], ["2025-12-01", 2, 23], ["2025-12-20", 3, 28]]),
    mk("F-2025-0002", "Nada Cotton White", "Salam Traders", "Lawn", 18, 120, 110, [["2025-12-05", 1, 31]]),
    mk("F-2025-0003", "Nida Stretch Grey", "Huzaima Fabrics", "Nida", 0, 0, 0, [["2025-10-11", 1, 45]]),
    mk("F-2025-0004", "Nida Plain Black", "Huzaima Fabrics", "Nida", 65, 540, 494, [["2025-11-15", 1, 40], ["2025-12-18", 2, 44]]),
    mk("F-2025-0005", "Lawn Embroidered Rose", "Zainab Cloth House", "Lawn", 27, 210, 192, [["2025-12-22", 1, 60]]),
    mk("F-2025-0006", "Lawn Plain Summer", "Zainab Cloth House", "Lawn", 8, 60, 55, [["2025-09-30", 1, 22]]),
    mk("F-2025-0007", "Karandi Check Red", "Salam Traders", "Karandi", 0, 0, 0, [["2025-11-08", 1, 38]]),
    mk("F-2025-0008", "Karandi Printed Teal", "Bilal Textiles", "Karandi", 33, 250, 229, [["2025-12-10", 1, 41], ["2025-12-25", 2, 39]]),
  ];
}
