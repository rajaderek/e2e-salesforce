import { expect, test, type Locator, type Page } from '@playwright/test';
import { ENV, ROUTES, TIMEOUTS } from '../utils/env';
import { UI_TEXT } from '../data/testData';
import type { TargetData } from '../types/targetSales';
import { BasePage } from './base.page';

/**
 * Page Object untuk halaman Target Sales (/kpi).
 *
 * Semua interaksi target KPI (buka form, pilih organisasi/sales,
 * isi nilai target, simpan) wajib lewat method di sini.
 * Spec tidak boleh merakit locator mentah.
 */
export class TargetSalesPage extends BasePage {
  private readonly kpiUrl = `${ENV.baseUrl}${ROUTES.kpi}`;

  readonly addButton: Locator;
  readonly createDialog: Locator;
  readonly organizationCombobox: Locator;
  readonly salesCombobox: Locator;
  readonly suggestionsListbox: Locator;
  /** Tiga input kecil ber-placeholder "0" (nilai target per periode). */
  readonly periodInputs: Locator;
  readonly revenueTargetInput: Locator;
  readonly totalVisitInput: Locator;
  readonly totalActivityInput: Locator;
  readonly saveButton: Locator;
  readonly createConfirmDialog: Locator;
  readonly confirmButton: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: UI_TEXT.addTargetButton });
    this.createDialog = page.getByRole('dialog', { name: UI_TEXT.createTargetDialog });
    // Combobox pertama di dialog = organisasi (prefilled dengan organisasi default).
    this.organizationCombobox = this.createDialog.getByRole('combobox').first();
    this.salesCombobox = this.createDialog
      .getByRole('combobox')
      .filter({ hasText: 'Pilih Sales / SPV' });
    this.suggestionsListbox = page.getByRole('listbox', { name: 'Suggestions' });
    this.periodInputs = this.createDialog.getByPlaceholder('0', { exact: true });
    this.revenueTargetInput = this.createDialog.locator('input[name="revenueTarget"]');
    this.totalVisitInput = this.createDialog.getByRole('spinbutton', { name: 'Total Visit' });
    this.totalActivityInput = this.createDialog.getByRole('spinbutton', {
      name: 'Total Activity',
    });
    this.saveButton = this.createDialog.getByRole('button', { name: 'Simpan' });
    this.createConfirmDialog = page.getByRole('alertdialog', { name: UI_TEXT.createTargetConfirm });
    this.confirmButton = page.locator('[data-test="confirm-button"]');
    this.successToast = page.getByText(UI_TEXT.targetCreated);
  }

  // ---------- Locator dinamis ----------

  /** Opsi organisasi pada dropdown (listbox dirender di portal halaman). */
  organizationOption(name: string): Locator {
    return this.page.getByRole('option', { name });
  }

  /** Tab filter organisasi pada dashboard. */
  organizationTab(name: string): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${escapeRegExp(name)}$`, 'i') });
  }

  /** Opsi sales pada dropdown saran (match teks persis, mis. "Robot"). */
  salesOption(name: string): Locator {
    return this.suggestionsListbox.getByText(name, { exact: true });
  }

  /**
   * Kartu target sales di dashboard (elemen button berisi nama + email
   * + nilai target). Email dipakai sebagai kunci karena unik per sales.
   * Kartu hanya tampil pada tab organisasinya, jadi selalu klik tab
   * organisasi dulu (lihat selectOrganizationTab).
   */
  salesCard(email: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(escapeRegExp(email), 'i') });
  }

  /** Nilai target pada kartu sales, sesuai data form. */
  targetValue(data: TargetData): Locator {
    return this.salesCard(data.salesEmail).getByText(data.displayTarget);
  }

  /**
   * Pilih tab filter organisasi pada dashboard. Kartu target sales
   * hanya dirender di bawah tab organisasinya masing-masing.
   */
  async selectOrganizationTab(name: string): Promise<void> {
    await test.step(`Filter dashboard organisasi "${name}"`, async () => {
      await this.organizationTab(name).click();
      await expect(this.organizationTab(name)).toHaveClass(/selected|active/, {
        timeout: TIMEOUTS.dialog,
      });
    });
  }

  // ---------- Aksi halaman ----------

  async goto(): Promise<void> {
    await test.step('Buka halaman Target Sales', async () => {
      await this.gotoPath(this.kpiUrl);
      await this.expectLoaded();
    });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Halaman target sales termuat', async () => {
      await expect(this.addButton).toBeVisible({ timeout: TIMEOUTS.list });
    });
  }

  /**
   * Cek apakah sales tersebut sudah punya kartu target di dashboard.
   * Kartu hanya tampil pada tab organisasinya, jadi tab diklik dulu.
   * Kalau kartu tetap tidak ada berarti target belum dibuat. Ini
   * pengganti cek toast: backend menolak target ganda per periode
   * dengan error yang tidak ditampilkan aplikasi, jadi satu-satunya
   * guard yang andal adalah keberadaan kartu sales itu sendiri.
   */
  async hasTarget(data: TargetData): Promise<boolean> {
    try {
      await this.selectOrganizationTab(data.organization);
      await expect(this.salesCard(data.salesEmail)).toBeVisible({ timeout: TIMEOUTS.existence });
      return true;
    } catch {
      return false;
    }
  }

  async openCreateDialog(): Promise<void> {
    await test.step('Buka form Buat Target KPI Baru', async () => {
      await this.addButton.click();
      await expect(this.createDialog).toBeVisible({ timeout: TIMEOUTS.dialog });
    });
  }

  async fillCreateForm(data: TargetData): Promise<void> {
    await test.step(`Isi form target KPI "${data.salesName}"`, async () => {
      await this.organizationCombobox.click();
      await expect(this.organizationOption(data.organization)).toBeVisible({
        timeout: TIMEOUTS.dialog,
      });
      await this.organizationOption(data.organization).click();
      await expect(this.createDialog).toBeVisible({ timeout: TIMEOUTS.dialog });

      await this.salesCombobox.click();
      await expect(this.suggestionsListbox).toBeVisible({ timeout: TIMEOUTS.dialog });
      await this.salesOption(data.salesName).click();
      await expect(this.createDialog).toBeVisible({ timeout: TIMEOUTS.dialog });

      // Input periode pertama perlu Tab agar nilai ter-commit (sesuai form).
      await this.periodInputs.nth(0).fill(data.periodValues[0]);
      await this.periodInputs.nth(0).press('Tab');
      await this.periodInputs.nth(1).fill(data.periodValues[1]);
      await this.periodInputs.nth(2).fill(data.periodValues[2]);

      await this.revenueTargetInput.fill(data.revenueTarget);
      await this.totalVisitInput.fill(data.totalVisit);
      await this.totalActivityInput.fill(data.totalActivity);
    });
  }

  async saveAndConfirm(): Promise<void> {
    await test.step('Simpan dan konfirmasi target KPI', async () => {
      await this.saveButton.click();
      await expect(this.createConfirmDialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await this.confirmButton.click();
      // Toast kadang tidak muncul walau sukses, jadi toast tidak wajib.
      // Namun dialog WAJIB menutup sendiri saat sukses; kalau tetap
      // terbuka berarti save gagal (mis. overlap KPI) dan harus gagal
      // keras — jangan ditutup paksa karena itu menutupi kegagalan.
      await expect(this.createDialog).toBeHidden({ timeout: TIMEOUTS.list });
    });
  }

  async expectCreateSuccess(data: TargetData): Promise<void> {
    await test.step(`Target KPI "${data.salesName}" tampil di dashboard`, async () => {
      // Verifikasi lewat kartu sales pada tab organisasinya (bukan toast):
      // kartu harus muncul dan berisi nilai target yang dibuat.
      await this.selectOrganizationTab(data.organization);
      await expect(this.salesCard(data.salesEmail)).toBeVisible({ timeout: TIMEOUTS.list });
      await expect(this.targetValue(data)).toBeVisible();
    });
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
