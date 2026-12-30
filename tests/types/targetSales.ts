export interface TargetData {
  organization: string;
  salesName: string;
  /** Email sales untuk mencari kartu targetnya di dashboard. */
  salesEmail: string;
  /** Nilai input kecil ber-placeholder "0" (urutan sesuai form). */
  periodValues: [string, string, string];
  revenueTarget: string;
  totalVisit: string;
  totalActivity: string;
  /** Teks target yang tampil di kartu dashboard, mis. "Target: Rp 120 jt". */
  displayTarget: string;
}
