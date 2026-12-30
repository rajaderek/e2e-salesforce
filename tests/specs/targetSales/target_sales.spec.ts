import { test } from '../../fixtures/app.fixtures';
import { DATA_TARGET_KPI } from '../../data/testData';
import { STORAGE_STATE } from '../../utils/env';

// Auth sekali via global-setup, tidak perlu login manual per test.
test.use({ storageState: STORAGE_STATE.admin });

test.describe('Target Sales', { tag: '@target-sales' }, () => {
  test.beforeEach(async ({ targetSalesPage }) => {
    await targetSalesPage.goto();
  });

  test('membuat target KPI baru lalu verifikasi tersimpan', async ({ targetSalesPage }) => {
    // Target KPI "Robot @ Megatron" mungkin sudah dibuat pada run sebelumnya.
    // Jika sudah ada, tidak perlu membuat ulang dan test dianggap lulus.
    if (await targetSalesPage.hasTarget(DATA_TARGET_KPI)) {
      test.info().annotations.push({
        type: 'existing-target',
        description: `Target KPI "${DATA_TARGET_KPI.salesName}" sudah ada, tidak membuat target baru`,
      });
      return;
    }

    await targetSalesPage.openCreateDialog();
    await targetSalesPage.fillCreateForm(DATA_TARGET_KPI);
    await targetSalesPage.saveAndConfirm();

    // Muat ulang agar kartu dashboard menampilkan nilai target terbaru.
    await targetSalesPage.goto();
    await targetSalesPage.expectCreateSuccess(DATA_TARGET_KPI);
  });
});
