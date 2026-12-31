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
  lastPurchaseDate: string;
  lastPurchaseVoucher: string;
  supervisorName: string;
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
    supervisor: string,
    history: [string, number, number, string][] // [date, seq, rate, voucher]
  ): StockRow => {
    const latest = history.reduce((a, b) => (b[1] > a[1] ? b : a));
    return {
      fabricId: id,
      fabricName: name,
      supplierName: supplier,
      category,
      rolls,
      yard,
      meter,
      lastPurchasePrice: latest[2],
      lastPurchaseDate: latest[0],
      lastPurchaseVoucher: latest[3],
      supervisorName: supervisor,
      priceHistory: history.map(([date, seq, rate, voucher]) => ({ date, seq, rate, voucher })),
    };
  };

  return [
    mk("F-2025-0001", "Nada Cotton Blue", "Salam Traders", "Lawn", 42, 310, 283, "SV Aslam", [["2025-11-02", 1, 25, "IN-001"], ["2025-12-01", 2, 23, "IN-004"], ["2025-12-20", 3, 28, "IN-009"]]),
    mk("F-2025-0002", "Nada Cotton White", "Salam Traders", "Lawn", 18, 120, 110, "SV Farid", [["2025-12-05", 1, 31, "IN-005"]]),
    mk("F-2025-0003", "Nida Stretch Grey", "Huzaima Fabrics", "Nida", 0, 0, 0, "SV Aslam", [["2025-10-11", 1, 45, "IN-002"]]),
    mk("F-2025-0004", "Nida Plain Black", "Huzaima Fabrics", "Nida", 65, 540, 494, "SV Aslam", [["2025-11-15", 1, 40, "IN-003"], ["2025-12-18", 2, 44, "IN-007"]]),
    mk("F-2025-0005", "Lawn Embroidered Rose", "Zainab Cloth House", "Lawn", 27, 210, 192, "SV Farid", [["2025-12-22", 1, 60, "IN-010"]]),
    mk("F-2025-0006", "Lawn Plain Summer", "Zainab Cloth House", "Lawn", 8, 60, 55, "SV Farid", [["2025-09-30", 1, 22, "IN-001"]]),
    mk("F-2025-0007", "Karandi Check Red", "Salam Traders", "Karandi", 0, 0, 0, "SV Aslam", [["2025-11-08", 1, 38, "IN-006"]]),
    mk("F-2025-0008", "Karandi Printed Teal", "Bilal Textiles", "Karandi", 33, 250, 229, "SV Farid", [["2025-12-10", 1, 41, "IN-008"], ["2025-12-25", 2, 39, "IN-011"]]),
  ];
}
