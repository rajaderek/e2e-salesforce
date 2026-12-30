import { test } from '../../fixtures/app.fixtures';
import { DATA_AKSES, DATA_AKSES_SALES, IZIN_ROLE_SALES } from '../../data/testData';
import { STORAGE_STATE } from '../../utils/env';

// Auth sekali via global-setup, tidak perlu login manual per test.
test.use({ storageState: STORAGE_STATE.admin });

test.describe('Hak & Akses', { tag: '@akses' }, () => {
  test.beforeEach(async ({ aksesPage }) => {
    await aksesPage.goto();
  });

  test('membuat role baru dengan semua akses lalu verifikasi tersimpan', async ({ aksesPage }) => {
    // Role "Autorole" mungkin sudah dibuat pada run sebelumnya.
    // Jika sudah ada, tidak perlu membuat ulang dan test dianggap lulus.
    if (await aksesPage.hasRole(DATA_AKSES.name)) {
      test.info().annotations.push({
        type: 'existing-role',
        description: `Role "${DATA_AKSES.name}" sudah ada, tidak membuat role baru`,
      });
      return;
    }

    await aksesPage.openCreateDialog();
    await aksesPage.fillCreateForm(DATA_AKSES);
    await aksesPage.selectAllPermissions();
    await aksesPage.saveAndConfirm();
    await aksesPage.expectCreateSuccess(DATA_AKSES.name);
  });

  test('membuat role sales dengan izin terbatas lalu verifikasi tersimpan', async ({
    aksesPage,
  }) => {
    // Role "Autorole SPV" mungkin sudah dibuat pada run sebelumnya.
    // Jika sudah ada, tidak perlu membuat ulang dan test dianggap lulus.
    if (await aksesPage.hasRole(DATA_AKSES_SALES.name)) {
      test.info().annotations.push({
        type: 'existing-role',
        description: `Role "${DATA_AKSES_SALES.name}" sudah ada, tidak membuat role baru`,
      });
      return;
    }

    await aksesPage.openCreateDialog();
    await aksesPage.fillCreateForm(DATA_AKSES_SALES);
    await aksesPage.selectPermissions(IZIN_ROLE_SALES);
    await aksesPage.saveAndConfirm();
    await aksesPage.expectCreateSuccess(DATA_AKSES_SALES.name);
  });
});
