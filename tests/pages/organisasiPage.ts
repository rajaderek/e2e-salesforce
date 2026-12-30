import { expect, test, type Locator, type Page } from '@playwright/test';
import { ENV, ROUTES, TIMEOUTS } from '../utils/env';
import { UI_TEXT } from '../data/testData';
import type { OrganisasiData, OrganisasiEditData } from '../types/organisasi';
import { BasePage } from './base.page';

/**
 * Page Object untuk halaman Organisasi (/organization).
 *
 * Semua interaksi organisasi (tambah, edit, nonaktif/aktifkan, hapus,
 * unggah logo, konfirmasi) wajib lewat method di sini.
 * Spec tidak boleh merakit locator mentah.
 */
export class OrganisasiPage extends BasePage {
  private readonly organizationUrl = `${ENV.baseUrl}${ROUTES.organization}`;

  readonly heading: Locator;
  readonly addButton: Locator;
  readonly createHeading: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly logoInput: Locator;
  readonly logoPreview: Locator;
  readonly prefixInput: Locator;
  readonly saveButton: Locator;
  readonly createConfirmDialog: Locator;
  readonly confirmButton: Locator;
  readonly createSuccessToast: Locator;
  readonly statusSwitch: Locator;
  readonly updateConfirmDialog: Locator;
  readonly updateSuccessToast: Locator;
  readonly deleteSuccessToast: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: UI_TEXT.manageOrganizationHeading });
    this.addButton = page.getByRole('button', { name: UI_TEXT.addOrganizationDialog });
    this.createHeading = page.getByRole('heading', { name: UI_TEXT.addOrganizationDialog });
    this.nameInput = page.getByRole('textbox', { name: 'Nama Organisasi' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Deskripsi' });
    this.logoInput = page.getByRole('button', { name: 'Logo' });
    this.logoPreview = page.getByRole('img', { name: 'Preview' });
    this.prefixInput = page.getByRole('textbox', { name: 'Penamaan Tengah Surat *' });
    this.saveButton = page.getByRole('button', { name: 'Simpan' });
    // Toast sukses berupa elemen alert (bukan dialog), jadi dicari via teks.
    this.createSuccessToast = page.getByText(UI_TEXT.completeOrganizationSuccess);
    this.createConfirmDialog = page.getByRole('alertdialog', {
      name: UI_TEXT.createOrganizationConfirm,
    });
    this.confirmButton = page.locator('[data-test="confirm-button"]');
    this.statusSwitch = page.locator('.peer.h-5');
    this.updateConfirmDialog = page.getByRole('alertdialog', {
      name: UI_TEXT.updateOrganizationConfirm,
    });
    this.updateSuccessToast = page.getByText(UI_TEXT.organizationUpdated);
    this.deleteSuccessToast = page.getByText(UI_TEXT.organizationDeleted);
  }

  // ---------- Locator dinamis ----------

  /** Judul card organisasi (exact agar tidak salah cocok dengan nama mirip). */
  organizationHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }

  /**
   * Card organisasi berdasarkan nama.
   * Container dicari dari kombinasi judul card + tombol aksi card
   * (edit & hapus selalu ada), lalu diambil yang paling dalam (last)
   * supaya scope-nya tepat satu card. Ini penting karena tiap card
   * punya tombol sendiri (anti strict-mode violation antar card).
   */
  cardFor(name: string): Locator {
    return this.page
      .locator('div')
      .filter({ has: this.organizationHeading(name) })
      .filter({ has: this.page.getByRole('button', { name: UI_TEXT.editOrganizationButton }) })
      .filter({ has: this.page.getByRole('button', { name: UI_TEXT.deleteOrganizationButton }) })
      .last();
  }

  deactivateConfirmDialog(): Locator {
    return this.page.getByRole('alertdialog', { name: UI_TEXT.deactivateOrganizationConfirm });
  }

  activateConfirmDialog(): Locator {
    return this.page.getByRole('alertdialog', { name: UI_TEXT.activateOrganizationConfirm });
  }

  deleteConfirmDialog(): Locator {
    return this.page.getByRole('alertdialog', { name: UI_TEXT.deleteOrganizationConfirm });
  }

  // ---------- Aksi halaman ----------

  async goto(): Promise<void> {
    await test.step('Buka halaman Organisasi', async () => {
      await this.gotoPath(this.organizationUrl);
      await this.expectLoaded();
    });
  }

  async expectLoaded(): Promise<void> {
    await test.step('Halaman organisasi termuat', async () => {
      await expect(this.heading).toBeVisible({ timeout: TIMEOUTS.list });
      await expect(this.addButton).toBeVisible({ timeout: TIMEOUTS.dialog });
    });
  }

  /**
   * Cek apakah organisasi dengan nama tersebut sudah ada.
   *
   * Kartu organisasi dimuat async dan bisa muncul beberapa saat setelah
   * halaman termuat (daftar kartu tidak ditunggu oleh expectLoaded),
   * jadi beri budget panjang; kalau tetap tidak ada berarti belum dibuat.
   * .first() agar duplikat nama (bisa terjadi bila run sebelumnya gagal)
   * tidak memicu strict mode violation yang membuat cek ini salah negatif.
   */
  async hasOrganization(name: string): Promise<boolean> {
    try {
      await expect(this.organizationHeading(name).first()).toBeVisible({
        timeout: TIMEOUTS.dialog,
      });
      return true;
    } catch {
      return false;
    }
  }

  async openCreateDialog(): Promise<void> {
    await test.step('Buka form Tambah Organisasi', async () => {
      await this.addButton.click();
      await expect(this.createHeading).toBeVisible({ timeout: TIMEOUTS.dialog });
    });
  }

  async fillCreateForm(data: OrganisasiData): Promise<void> {
    await test.step(`Isi form organisasi "${data.name}"`, async () => {
      await this.nameInput.fill(data.name);
      await this.descriptionInput.fill(data.description);

      await this.logoInput.click();
      await this.logoInput.setInputFiles(data.logoPath);
      await expect(this.logoPreview).toBeVisible({ timeout: TIMEOUTS.dialog });

      await this.prefixInput.fill(data.prefix);
    });
  }

  async saveAndConfirm(): Promise<void> {
    await test.step('Simpan dan konfirmasi pembuatan organisasi', async () => {
      await this.saveButton.click();
      await expect(this.createConfirmDialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await this.confirmButton.click();
      await this.expectToastAppearAndDismiss(
        this.createSuccessToast,
        UI_TEXT.completeOrganizationSuccess,
      );
    });
  }

  async expectCreateSuccess(data: OrganisasiData): Promise<void> {
    await test.step(`Organisasi "${data.name}" berhasil dibuat`, async () => {
      await expect(this.organizationHeading(data.name)).toBeVisible({ timeout: TIMEOUTS.list });
      await expect(this.page.getByText(data.description)).toBeVisible();
      await expect(this.page.getByText(`Prefix: ${data.prefix.toUpperCase()}`)).toBeVisible();
    });
  }

  async openEditFor(name: string): Promise<void> {
    await test.step(`Buka dialog Edit untuk "${name}"`, async () => {
      const card = this.cardFor(name);
      await expect(card).toBeVisible({ timeout: TIMEOUTS.list });
      await card.getByRole('button', { name: UI_TEXT.editOrganizationButton }).click();
      // Dialog edit memakai field yang sama dengan form create.
      await expect(this.nameInput).toBeVisible({ timeout: TIMEOUTS.dialog });
    });
  }

  async fillEditForm(data: OrganisasiEditData): Promise<void> {
    await test.step(`Isi form edit organisasi "${data.name}"`, async () => {
      await this.nameInput.fill(data.name);
      await this.descriptionInput.fill(data.description);
      await this.statusSwitch.click();
    });
  }

  async saveEditAndConfirm(): Promise<void> {
    await test.step('Simpan perubahan dan konfirmasi update', async () => {
      await this.saveButton.click();
      await expect(this.updateConfirmDialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await this.confirmButton.click();
      // Toast dicek di sini (segera setelah confirm) agar tidak keburu hilang.
      await this.expectToastAppearAndDismiss(this.updateSuccessToast, UI_TEXT.organizationUpdated);
    });
  }

  async expectUpdateSuccess(name: string): Promise<void> {
    await test.step(`Perubahan organisasi "${name}" tersimpan`, async () => {
      await expect(this.organizationHeading(name)).toBeVisible({ timeout: TIMEOUTS.list });
    });
  }

  async deactivate(name: string): Promise<void> {
    await test.step(`Nonaktifkan organisasi "${name}"`, async () => {
      const card = this.cardFor(name);
      await expect(card).toBeVisible({ timeout: TIMEOUTS.list });
      await card.getByRole('button', { name: UI_TEXT.deactivateOrganizationButton }).click();

      const dialog = this.deactivateConfirmDialog();
      await expect(dialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await expect(dialog.getByText(UI_TEXT.confirmDialogText)).toBeVisible();
      await expect(dialog.getByRole('button', { name: UI_TEXT.cancelConfirmButton })).toBeVisible();

      await dialog
        .getByRole('button', { name: UI_TEXT.deactivateOrganizationButton })
        .click();
      await this.expectToastAppearAndDismiss(this.updateSuccessToast, UI_TEXT.organizationUpdated);
    });
  }

  async expectInactiveStatus(name: string): Promise<void> {
    await test.step(`Status organisasi "${name}" nonaktif`, async () => {
      const card = this.cardFor(name);
      await expect(card.getByText(UI_TEXT.inactiveBadge, { exact: true })).toBeVisible({
        timeout: TIMEOUTS.list,
      });
      await expect(card.getByRole('button', { name: UI_TEXT.activateOrganizationButton })).toBeVisible();
    });
  }

  async activate(name: string): Promise<void> {
    await test.step(`Aktifkan organisasi "${name}"`, async () => {
      const card = this.cardFor(name);
      await expect(card).toBeVisible({ timeout: TIMEOUTS.list });
      await card.getByRole('button', { name: UI_TEXT.activateOrganizationButton }).click();

      const dialog = this.activateConfirmDialog();
      await expect(dialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await expect(dialog.getByText(UI_TEXT.confirmDialogText)).toBeVisible();
      await expect(dialog.getByRole('button', { name: UI_TEXT.cancelConfirmButton })).toBeVisible();

      await dialog.getByRole('button', { name: UI_TEXT.activateOrganizationButton }).click();
      await this.expectToastAppearAndDismiss(this.updateSuccessToast, UI_TEXT.organizationUpdated);
    });
  }

  async expectActiveStatus(name: string): Promise<void> {
    await test.step(`Status organisasi "${name}" aktif`, async () => {
      const card = this.cardFor(name);
      await expect(card.getByText(UI_TEXT.activeBadge, { exact: true })).toBeVisible({
        timeout: TIMEOUTS.list,
      });
      await expect(
        card.getByRole('button', { name: UI_TEXT.deactivateOrganizationButton }),
      ).toBeVisible();
    });
  }

  async deleteFor(name: string): Promise<void> {
    await test.step(`Hapus organisasi "${name}"`, async () => {
      const card = this.cardFor(name);
      await expect(card).toBeVisible({ timeout: TIMEOUTS.list });
      await card.getByRole('button', { name: UI_TEXT.deleteOrganizationButton }).click();

      const dialog = this.deleteConfirmDialog();
      await expect(dialog).toBeVisible({ timeout: TIMEOUTS.dialog });
      await expect(dialog.getByText(UI_TEXT.confirmDialogText)).toBeVisible();

      await dialog.getByRole('button', { name: UI_TEXT.deleteOrganizationButton }).click();
      await this.expectToastAppearAndDismiss(this.deleteSuccessToast, UI_TEXT.organizationDeleted);
    });
  }

  async expectDeleteSuccess(name: string): Promise<void> {
    await test.step(`Organisasi "${name}" tidak tampil lagi`, async () => {
      await expect(this.organizationHeading(name)).toBeHidden({ timeout: TIMEOUTS.list });
    });
  }
}
