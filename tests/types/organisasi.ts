export interface OrganisasiData {
  name: string;
  description: string;
  prefix: string;
  logoPath: string;
}

/** Data saat edit organisasi (logo & prefix tidak diubah). */
export interface OrganisasiEditData {
  name: string;
  description: string;
}
