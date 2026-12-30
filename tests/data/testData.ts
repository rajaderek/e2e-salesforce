import { ENV } from '../utils/env';

/**
 * Data statis untuk test.
 * - Kredensial dinamis (env) diambil dari ENV, bukan process.env langsung.
 * - Nama produk / pesan UI dikumpulkan di sini agar spec bebas magic string.
 */

// Kompatibilitas: spec lama memakai TEST_DATA.baseUrl / emailLogin / passwordLogin.
export const TEST_DATA = {
  baseUrl: ENV.baseUrl,
  emailLogin: ENV.loginEmail,
  passwordLogin: ENV.loginPassword,
  notifLogin: 'Berhasil login',
} as const;

export const CREDENTIALS = {
  valid: () => ({
    email: ENV.loginEmail,
    password: ENV.loginPassword,
  }),
  unknownEmail: (password = ENV.loginPassword) => ({
    email: 'tahubulat@gmail.com',
    password,
  }),
  wrongPassword: (email = ENV.loginEmail) => ({
    email,
    password: 'invalidpassword',
  }),
} as const;

export const DATA_PENGGUNA = {
  penggunaTempe: 'TEMPE LONJONG',
  penggunaTempeEdit: 'TEMPE LONJONG EDIT',
} as const;

export const DATA_PERAN = {
  admin: 'auto admin',
  director: 'auto director',
  hr: 'auto hr',
  staff: 'auto staff',
} as const;

export const DATA_PRODUK = {
  autoProduct: 'auto_produk',
  autoCrane: 'Auto Crane',
  platBaja: 'Plat Baja',
} as const;

export const DATA_PRODUK_BARU = {
  category: 'DEREK',
  name: 'Derek Gantung',
  sku: 'DRK-01',
  price: '10.0000',
  // Simpan file gambar di repo bila memungkinkan, mis. 'tests/fixtures/files/derek-gantung.jpeg'.
  photoPath: '43cover mobil gendong.jpeg',
  description: 'Ini adalah derek gantung',
} as const;

export const DATA_ORGANISASI = {
  name: 'Megatron',
  description: 'organisasi untuk automation',
  prefix: 'MEg',
  logoPath: 'tests/fixtures/files/megatron.webp',
} as const;

// Catatan: file logo lama ('b8zwol.jpg') sudah tidak ada di repo,
// jadi dipakai ulang gambar fixture yang tersedia.
export const DATA_ORGANISASI_BARU = {
  name: 'autotest',
  description: 'ini adalah organisasi automation',
  prefix: 'SP/AUTO',
  logoPath: 'tests/fixtures/files/megatron.webp',
} as const;

export const DATA_ORGANISASI_EDIT = {
  name: 'autotestedit',
  description: 'ini adalah organisasi automation edit',
} as const;

export const DATA_AKSES = {
  name: 'Autorole Admin',
  description: 'role untuk automation',
} as const;

export const DATA_AKSES_SALES = {
  name: 'Autorole SPV',
  description: 'Role sales untuk automation',
} as const;

/**
 * Label izin untuk role sales (subset, bukan "pilih semua").
 * Label dicari sebagai substring di dalam item izin, jadi cukup
 * ditulis sampai bagian unik (mis. label panjang ber kurung).
 */
export const IZIN_ROLE_SALES = [
  // Dashboard & KPI
  'View dashboard',
  'View own KPI',
  // Kunjungan
  'Edit visits',
  'Delete visits',
  'View all visits',
  // Laporan
  'View reports',
  'Export reports',
  // Quotation
  'can view quotations lcc',
  'Create quotations',
  'Delete quotations',
  'View own quotations (by',
  'Submit draft quotations (',
  'View all quotations in',
  // Prospect
  'Create prospects',
  'Edit prospects',
  'Delete prospects',
  'View prospects',
  'View all prospects',
  // Produk & Offering
  'View products',
  'Create offerings',
  'Submit draft offerings (',
  'Delete draft offerings',
  'View own offerings (by',
  'Bypass offering visibility /',
  // Customer
  'Create customers',
  'Edit customers',
  'Delete customers',
  'View customers',
  // Aktivitas
  'Create activities',
  'Edit activities',
  'Delete activities',
  'View activities',
] as const;

export const DATA_USER = {
  name: 'Robot',
  email: 'robot@lcc.com',
  phone: '08271231231',
  role: 'Autorole',
  organization: 'Megatron',
  password: 'tahubulat',
  photoPath: 'tests/fixtures/files/megatron.webp',
} as const;

// Target KPI memakai data yang sudah dibuat oleh spec lain:
// organisasi "Megatron" (organisasi.spec) dan sales "Robot" (user.spec).
// displayTarget = teks pada kartu dashboard setelah diformat Rupiah.
// Catatan: backend menolak target ganda per periode ("Ada N KPI yang
// overlap...") tanpa menampilkan error di UI, makanya spec punya guard
// hasTarget — kartu sudah ada berarti test dianggap lulus.
export const DATA_TARGET_KPI = {
  organization: DATA_ORGANISASI.name,
  salesName: DATA_USER.name,
  salesEmail: DATA_USER.email,
  periodValues: ['1.000.0000', '100', '100'],
  revenueTarget: '12.000.0000',
  totalVisit: '1200',
  totalActivity: '1200',
  displayTarget: 'Target: Rp 120 jt',
} as const;

export const DATA_CUSTOMER = {
  companyName: 'PT Automation Test',
  contactName: 'Playwright',
  position: 'CEO',
  phone: '08123123123',
  email: 'playwright@test.com',
  address: 'Jl. Automation Test Saja',
} as const;

export const DATA_CUSTOMER_EDIT = {
  companyName: 'PT Automation Test Edit',
  contactName: 'Estu',
  position: 'Manager',
  phone: '082111133322',
  email: 'estu@gmail.com',
  address: 'Jl. Automation Test Saja Estu',
} as const;

export const DATA_CUSTOMER_PERSONAL = {
  contactName: 'Jamalution',
  phone: '0821236123',
  email: 'jamal@automation.com',
  address: 'Jalan automation',
} as const;

export const DATA_CUSTOMER_PERSONAL_EDIT = {
  contactName: 'Jamalution Edit',
  phone: '0821236199',
  email: 'jamaledit@automation.com',
  address: 'Jalan automation edit',
} as const;

export const DATA_KUNJUNGAN = {
  customerName: 'Crane Auto',
  location: 'PT Abc',
  purpose: 'test',
  notes: 'test catatan',
} as const;

export const DATA_KUNJUNGAN_EDIT = {
  location: 'PT Abc Edit',
  purpose: 'Edit tujuan',
  notes: 'Edit catatan',
} as const;

export const DATA_KUNJUNGAN_SELESAI = {
  result: 'test',
} as const;

export const DATA_AKTIVITAS = {
  customerName: 'Crane Auto',
  subject: 'MEETING',
  type: 'Meeting',
  status: 'Pending',
} as const;

export const DATA_AKTIVITAS_EDIT = {
  subject: 'MEETING EDIT',
  detail: 'edit',
} as const;

/**
 * Label tanggal sesuai aria-label kalender (react-day-picker),
 * mis. "Thursday, October 1st,".
 *
 * Hari (weekday) & bulan dibaca otomatis dari kalender berjalan
 * (bulan & tahun ini), sedangkan angka tanggalnya diatur manual
 * lewat argumen `day`. Jadi tiap ganti bulan tidak perlu ubah
 * testData — cukup sesuaikan angka tanggalnya saja.
 */
function calendarDateLabel(day: number, now: Date = new Date()): string {
  const date = new Date(now.getFullYear(), now.getMonth(), day);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  const month = date.toLocaleDateString('en-US', { month: 'long' });
  return `${weekday}, ${month} ${day}${ordinalSuffix(day)},`;
}

/** Contoh: 1 -> "st", 2 -> "nd", 3 -> "rd", 11/12/13 -> "th". */
function ordinalSuffix(day: number): string {
  if (day >= 11 && day <= 13) return 'th';
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

export const DATA_PROSPECT_MAP = {
  org: 'map',
  amount: '100.0000',
  title: 'AUTO PROSPECT',
  // Angka tanggal diatur manual; hari & bulan mengikuti bulan berjalan.
  startDateLabel: calendarDateLabel(1),
  endDateLabel: calendarDateLabel(4),
  dueDateLabel: calendarDateLabel(5),
} as const;

export const DATA_PROSPECT_MAP_EDIT = {
  amount: '211.1111',
  period: '7 Hari',
  title: 'AUTO PROSPECT EDIT',
  amountText: 'Rp 2.111.111',
  periodText: 'Satuan: 7 Hari',
} as const;

export const DATA_PROSPECT_MAP_DEALS = {
  receiptDateLabel: calendarDateLabel(5),
  // Nomor kwitansi digenerate otomatis per run (DDMM + 3 angka acak),
  // jadi tidak dihardcode di sini. Lihat uniqueReceiptNumber().
  // Ganti ke file fixture repo bila sudah ada, mis. 'tests/fixtures/files/kwitansi.jpg'.
  receiptFilePath: 'tests/fixtures/files/kwitansi.jpeg',
} as const;

// TODO: isi nilai katalog (kategori/produk) Crane setelah cek UI dev.
export const DATA_PROSPECT_CRANE = {
  org: 'crane',
  amount: '100.0000',
  title: 'AUTO PROSPECT CRANE',
  startDateLabel: calendarDateLabel(1),
  endDateLabel: calendarDateLabel(4),
  dueDateLabel: calendarDateLabel(5),
} as const;

export const DATA_PROSPECT_DEREK = {
  org: 'derek',
  amount: '55.0000',
  vehicle: 'ROBOT JAZZ',
  routeStart: 'KONOHA',
  routeEnd: 'INAGAKUREP',
  title: 'PENDEREKAN DESA KONOHA',
  // Form Towing hanya punya satu tanggal; angka diatur manual.
  dateLabel: calendarDateLabel(2),
} as const;

export const DATA_PROSPECT_DEREK_EDIT = {
  amount: '45.0000',
  vehicle: 'ROBOT JAZZ RS',
  title: 'PENDEREKAN DESA KONOHA EDIT',
  amountText: 'Rp 450.000',
  vehicleText: 'Kendaraan: ROBOT JAZZ RS',
} as const;

export const DATA_PROSPECT_DEREK_DEALS = {
  receiptDateLabel: calendarDateLabel(2),
  // Nomor kwitansi digenerate otomatis per run (DDMM + 3 angka acak),
  // jadi tidak dihardcode di sini. Lihat uniqueReceiptNumber().
  receiptFilePath: 'tests/fixtures/files/kwitansi.jpeg',
} as const;

/** Teks UI yang dipakai untuk assertion. Diupdate di satu tempat jika copy berubah. */
export const UI_TEXT = {
  loginFailed: 'Email atau kata sandi salah',
  productUpdated: 'Produk berhasil diperbarui',
  productInactiveBadge: 'PRODUK NONAKTIF',
  deactivateProductButton: 'Nonaktifkan Produk',
  restoreProductButton: 'Pulihkan Produk',
  addProductButton: 'Tambah Produk',
  createProductDialog: 'Tambah Produk Baru',
  createProductConfirm: 'Buat Produk Baru?',
  addCustomerDialog: 'Tambahkan Customer',
  createCustomerConfirm: 'Create Customer?',
  personalTab: 'Personal',
  personalCustomerBadge: 'Personal Customer',
  editCustomerDialog: 'Edit Customer',
  updateCustomerConfirm: 'Update Customer?',
  deleteCustomerConfirm: 'Hapus Customer?',
  deleteCustomerConfirmButton: 'Ya, Hapus',
  customerCreated: 'Menambahkan customer...',
  // Toast error generik dari backend (mis. "Terjadi kesalahan yang tidak diketahui.").
  // Dipakai untuk gagal cepat dengan pesan jelas, bukan timeout 30 detik yang buram.
  createCustomerFailed: 'Terjadi kesalahan',
  customerUpdated: 'Customer berhasil diperbarui',
  customerSuccessfullyAdded: 'Customer berhasil ditambahkan',
  customerDeleted: 'Customer berhasil dihapus',
  emptyStateHeading: 'Tidak ada data ditemukan',
  emptyStateText: 'Belum ada customer yang',
  contactDetailHeading: 'Detail Kontak',
  maleGenderLabel: 'Laki-laki',
  scheduleVisitDialog: 'Jadwalkan Kunjungan',
  saveVisitConfirm: 'SIMPAN KUNJUNGAN?',
  visitSaving: 'Menyimpan kunjungan massal...',
  editVisitDialog: 'Edit Kunjungan',
  updateVisitConfirm: 'Update Kunjungan?',
  visitUpdating: 'Mengubah kunjungan...',
  completeVisitDialog: 'Selesaikan Kunjungan',
  saveVisitResultConfirm: 'Simpan Hasil Kunjungan?',
  visitCompleted: 'Berhasil menyelesaikan',
  visitStatusDone: 'Selesai',
  deleteVisitConfirm: 'Hapus Kunjungan?',
  visitDeleted: 'Berhasil menghapus kunjungan',
  visitUpdated: 'Berhasil mengubah kunjungan',
  visitStatusPending: 'Pending',
  addActivityDialog: 'Tambah Aktivitas Baru',
  saveActivityConfirm: 'Simpan Aktivitas?',
  activitySaved: 'Aktivitas berhasil disimpan',
  editActivityDialog: 'Edit Aktivitas',
  updateActivityConfirm: 'Update Aktivitas?',
  activityUpdated: 'Aktivitas diperbarui',
  deleteActivityConfirm: 'Hapus Aktivitas?',
  deleteActivityConfirmButton: 'Ya, Hapus',
  activityDeleted: 'Aktivitas dihapus',
  addProspectDialog: 'Tambah Prospect',
  editProspectDialog: 'Edit Prospect',
  updateProspectStatusDialog: 'Update Status Prospect',
  saveProspectConfirm: 'Simpan?',
  updateProspectConfirm: 'Update?',
  prospectCreated: 'Prospect berhasil ditambahkan',
  prospectUpdated: 'Perubahan berhasil disimpan',
  receiptDetailHeading: 'Detail Kwitansi',
  deleteProspectConfirm: 'Hapus Prospect?',
  deleteProspectConfirmButton: 'Ya, Hapus',
  prospectDeleted: 'Data berhasil dihapus',
  manageOrganizationHeading: 'Manajemen Organisasi',
  addOrganizationDialog: 'Tambah Organisasi',
  createOrganizationConfirm: 'Buat Organisasi Baru?',
  completeOrganizationSuccess: 'Organization berhasil ditambahkan',
  editOrganizationButton: 'Edit Organisasi',
  updateOrganizationConfirm: 'Update Organisasi?',
  // Toast sukses update/nonaktif/aktif (teks lengkap bisa beragam, awalan ini yang stabil).
  organizationUpdated: 'Organization berhasil',
  deactivateOrganizationButton: 'Nonaktifkan',
  activateOrganizationButton: 'Aktifkan',
  deactivateOrganizationConfirm: 'Nonaktifkan Organisasi',
  activateOrganizationConfirm: 'Aktifkan Organisasi',
  deleteOrganizationButton: 'Hapus',
  deleteOrganizationConfirm: 'Hapus Organisasi',
  confirmDialogText: 'Apakah Anda yakin ingin',
  cancelConfirmButton: 'Batal',
  organizationDeleted: 'Organization berhasil dihapus',
  activeBadge: 'Aktif',
  inactiveBadge: 'Nonaktif',
  rolesHeading: 'Role & Access Control',
  addRoleButton: 'Tambah Role',
  createRoleDialog: 'Buat Role Baru',
  createRoleSuccess: 'Role berhasil dibuat',
  usersHeading: 'User Management',
  addUserButton: 'Tambah Pengguna',
  createUserDialog: 'Tambah User Baru',
  createUserConfirm: 'Tambah User Baru?',
  createUserSuccess: 'User berhasil dibuat',
  addTargetButton: 'Target Baru',
  createTargetDialog: 'Buat Target KPI Baru',
  createTargetConfirm: 'Konfirmasi Target Baru',
  targetCreated: 'Berhasil menambahkan target',
} as const;
