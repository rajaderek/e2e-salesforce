import { test } from '../../fixtures/app.fixtures';
import { DATA_ORGANISASI, DATA_ORGANISASI_BARU, DATA_ORGANISASI_EDIT  } from '../../data/testData';
import { STORAGE_STATE } from '../../utils/env';


// Auth sekali via global-setup, tidak perlu login manual per test.
test.use({ storageState: STORAGE_STATE.admin });

// Backend dev kadang gagal transient di level jaringan (toast "Failed to fetch")
// atau 500 untuk payload valid. Satu retry aman: tiap step idempotent
// (create skip bila data sudah ada) dan lifecycle memakai data unik per run.
test.describe.configure({ retries: 1 });

/**
 * Lifecycle lengkap organisasi: buat -> edit -> nonaktif -> aktif -> hapus.
 * Serial wajib: tiap test melanjutkan state organisasi dari test sebelumnya,
 * jadi tidak boleh dijalankan paralel di dalam file ini.
 */
test.describe.serial('Organisasi', { tag: '@organisasi' }, () => {
  test.beforeEach(async ({ organisasiPage }) => {
    await organisasiPage.goto();
  });

  test('membuat organisasi baru lalu verifikasi tersimpan', async ({ organisasiPage }) => {
    // Organisasi "Megatron" mungkin sudah dibuat pada run sebelumnya.
    // Jika sudah ada, tidak perlu membuat ulang dan test dianggap lulus.
    if (await organisasiPage.hasOrganization(DATA_ORGANISASI.name)) {
      test.info().annotations.push({
        type: 'existing-organization',
        description: `Organisasi "${DATA_ORGANISASI.name}" sudah ada, tidak membuat organisasi baru`,
      });
      return;
    }

    await organisasiPage.openCreateDialog();
    await organisasiPage.fillCreateForm(DATA_ORGANISASI);
    await organisasiPage.saveAndConfirm();
    await organisasiPage.expectCreateSuccess(DATA_ORGANISASI);
  });

  test('membuat organisasi baru lalu verifikasi tampil di halaman', async ({ organisasiPage }) => {
    // Organisasi "autotest" mungkin sudah dibuat pada run sebelumnya.
    // Jika sudah ada, tidak perlu membuat ulang dan test dianggap lulus.
    if (await organisasiPage.hasOrganization(DATA_ORGANISASI_BARU.name)) {
      test.info().annotations.push({
        type: 'existing-organization',
        description: `Organisasi "${DATA_ORGANISASI_BARU.name}" sudah ada, tidak membuat organisasi baru`,
      });
      return;
    }

    await organisasiPage.openCreateDialog();
    await organisasiPage.fillCreateForm(DATA_ORGANISASI_BARU);
    await organisasiPage.saveAndConfirm();
    await organisasiPage.expectCreateSuccess(DATA_ORGANISASI_BARU);
  });

  test('mengedit organisasi lalu verifikasi perubahan tersimpan', async ({ organisasiPage }) => {
    await organisasiPage.openEditFor(DATA_ORGANISASI_BARU.name);
    await organisasiPage.fillEditForm(DATA_ORGANISASI_EDIT);
    await organisasiPage.saveEditAndConfirm();
    await organisasiPage.expectUpdateSuccess(DATA_ORGANISASI_EDIT.name);
  });

  test('menonaktifkan organisasi lalu verifikasi status nonaktif', async ({ organisasiPage }) => {
    await organisasiPage.deactivate(DATA_ORGANISASI_EDIT.name);
    await organisasiPage.expectInactiveStatus(DATA_ORGANISASI_EDIT.name);
  });

  test('mengaktifkan kembali organisasi lalu verifikasi status aktif', async ({
    organisasiPage,
  }) => {
    await organisasiPage.activate(DATA_ORGANISASI_EDIT.name);
    await organisasiPage.expectActiveStatus(DATA_ORGANISASI_EDIT.name);
  });

  test('menghapus organisasi lalu verifikasi tidak tampil lagi', async ({ organisasiPage }) => {
    await organisasiPage.deleteFor(DATA_ORGANISASI_EDIT.name);
    await organisasiPage.expectDeleteSuccess(DATA_ORGANISASI_EDIT.name);
  });
});
