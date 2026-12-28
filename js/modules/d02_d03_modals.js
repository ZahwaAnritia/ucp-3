/* ==========================================================================
   MODULE D02 & D03 — UNGGAH SURAT KESANGGUPAN & LAPORAN KEMAJUAN
   Covers: D02-2, D02-3, D02-4, D03-2, D03-3, D03-4
   ========================================================================== */

function openUploadDocModal(propId, mode) {
  const prop = AppState.proposals.find((p) => p.id === propId);
  if (!prop) return;

  const isD02 = mode === 'kesanggupan';
  const maxMB = isD02 ? 5 : 10;
  const maxBytes = maxMB * 1024 * 1024;
  const modalTitle = isD02 ? 'Unggah Surat Pernyataan Kesanggupan' : 'Unggah Laporan Kemajuan Penelitian';
  const dropHint = isD02
    ? 'Tarik berkas PDF surat bertanda tangan ke sini atau'
    : 'Tarik berkas PDF Laporan Kemajuan ke sini atau';
  const submitLabel = isD02 ? 'Kirim Surat Pernyataan' : 'Kirim Laporan Kemajuan';
  const validSimName = isD02 ? 'Surat_Kesanggupan_Budi.pdf' : 'Laporan_Kemajuan_Penelitian_2026.pdf';
  const validSimSize = isD02 ? 1258291 : 2516582; // 1.2 MB / 2.4 MB
  const errorSimName = isD02 ? 'Surat_Kesanggupan_Scan.jpg' : 'Laporan_Kemajuan_Penelitian_2026.docx';
  const errorSimSize = isD02 ? 7549747 : 15204352; // 7.2 MB / 14.5 MB

  let currentFile = null;

  const validateFile = (name, size) => {
    const ext = name.includes('.') ? name.split('.').pop().toUpperCase() : 'UNKNOWN';
    const badFormat = ext !== 'PDF';
    const badSize = size > maxBytes;
    const valid = !badFormat && !badSize;
    let errorLabel = '';
    let errorDetail = '';

    if (badFormat && badSize) {
      errorLabel = 'Format & ukuran tidak sesuai';
      errorDetail = `Dokumen ditolak: Format berkas tidak didukung (.${ext}) dan melebihi batas ${maxMB} MB. Harap unggah ulang ${isD02 ? 'surat pernyataan' : 'Laporan Kemajuan'} dalam format .PDF maksimal ${maxMB} MB.`;
    } else if (badFormat) {
      errorLabel = 'Format tidak sesuai';
      errorDetail = `Dokumen ditolak: Format berkas .${ext} tidak didukung. Harap unggah ulang dalam format .PDF maksimal ${maxMB} MB.`;
    } else if (badSize) {
      errorLabel = `Melebihi batas ${maxMB} MB`;
      errorDetail = `Dokumen ditolak: Ukuran berkas (${formatFileSize(size)}) melebihi batas maksimal ${maxMB} MB. Harap kompres atau unggah ulang file .PDF.`;
    }

    if (!valid) TestingTracker.logError(`${mode} file error`);
    return { name, size, ext, valid, errorLabel, errorDetail };
  };

  const renderModal = () => {
    const isValid = Boolean(currentFile && currentFile.valid);
    const isInvalid = Boolean(currentFile && !currentFile.valid);

    let dropzoneInner = '';
    if (!currentFile) {
      dropzoneInner = `
        <div class="upload-empty" id="doc-browse-trigger">
          <div style="color:var(--primary-500); margin-bottom:8px;">${ICONS.upload}</div>
          <div style="font-size:13px; color:var(--blue-600);">
            ${dropHint} <strong style="color:var(--primary-500); text-decoration:underline;">Pilih Berkas</strong>
          </div>
          <div class="form-helper" style="margin-top:4px;">Format .PDF, Maksimal ${maxMB} MB</div>
        </div>
      `;
    } else if (isValid) {
      dropzoneInner = `
        <div class="upload-file-card is-valid">
          <div class="upload-file-row">
            <div class="upload-file-info">
              <div class="file-icon-box" style="color:var(--green-600); border-color:var(--green-200);">
                ${ICONS.fileText}
              </div>
              <div>
                <div style="font-weight:700; color:var(--blue-800); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span>${escapeHtml(currentFile.name)}</span>
                  <span class="badge badge-success">${ICONS.checkCircle} Siap Dikirim</span>
                </div>
                <div class="form-helper" style="margin-top:2px;">${formatFileSize(currentFile.size)}</div>
              </div>
            </div>
            <div class="upload-actions">
              <button type="button" class="btn btn-secondary btn-sm" id="doc-btn-replace">Ganti</button>
              <button type="button" class="btn btn-danger-ghost btn-icon" id="doc-btn-del" title="Hapus Berkas">${ICONS.trash}</button>
            </div>
          </div>
        </div>
      `;
    } else {
      dropzoneInner = `
        <div class="upload-file-card is-error">
          <div class="upload-file-row">
            <div class="upload-file-info">
              <div class="file-icon-box" style="color:var(--red-600); border-color:var(--red-200);">
                ${ICONS.fileText}
              </div>
              <div>
                <div style="font-weight:700; color:var(--blue-800);">${escapeHtml(currentFile.name)}</div>
                <div style="font-size:12px; display:flex; align-items:center; gap:6px; margin-top:2px; color:var(--red-600); font-weight:600;">
                  <span>${formatFileSize(currentFile.size)}</span> •
                  <span>${ICONS.alertTriangle} ${escapeHtml(currentFile.errorLabel)}</span>
                </div>
              </div>
            </div>
            <div class="upload-actions">
              <button type="button" class="btn btn-secondary btn-sm" id="doc-btn-replace">Ganti</button>
              <button type="button" class="btn btn-danger-ghost btn-icon" id="doc-btn-del" title="Hapus Berkas">${ICONS.trash}</button>
            </div>
          </div>
        </div>
      `;
    }

    openModal(
      `
      <div class="modal-header">
        <div>
          <h3 class="modal-title">${modalTitle}</h3>
        </div>
        <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <div class="card-subtle" style="margin-bottom:16px;">
          <div class="t-overline" style="color:var(--gray-700); margin-bottom:4px;">JUDUL PENELITIAN</div>
          <div style="font-weight:700; color:var(--blue-800); margin-bottom:8px;">${escapeHtml(prop.judul)}</div>
          <span class="badge badge-skema">Skema ${escapeHtml(prop.skemaShort)}</span>
        </div>

        <input type="file" id="doc-file-input" style="display:none;" />
        <div class="upload-zone ${isValid ? 'is-valid' : isInvalid ? 'is-error' : ''}" id="doc-dropzone">
          ${dropzoneInner}
        </div>
        ${currentFile ? `<div class="upload-zone-caption">Format .PDF, Maksimal ${maxMB} MB</div>` : ''}

        ${
          isInvalid
            ? `
          <div class="card-subtle" style="margin-top:14px;">
            <div class="t-overline" style="color:var(--blue-500); margin-bottom:6px;">KETENTUAN DOKUMEN WAJIB:</div>
            <div style="display:flex; gap:24px; flex-wrap:wrap; font-size:12px; color:var(--blue-600);">
              <span>• Ekstensi file resmi: <strong>.PDF</strong></span>
              <span>• Batas kapasitas maks. <strong>${maxMB} MB</strong></span>
            </div>
          </div>
          <div class="alert-banner alert-banner-danger" style="margin-top:12px; margin-bottom:0;">
            <div class="alert-icon">${ICONS.alertTriangle}</div>
            <div style="font-size:12px; font-weight:600;">${escapeHtml(currentFile.errorDetail)}</div>
          </div>
        `
            : ''
        }

        <div class="sample-chips" style="margin-top:14px;">
          <span class="form-helper">Simulasi cepat:</span>
          <button type="button" class="sample-chip" id="doc-sim-valid">✓ ${validSimName} (${formatFileSize(validSimSize)})</button>
          <button type="button" class="sample-chip" id="doc-sim-err">✕ ${errorSimName} (${formatFileSize(errorSimSize)})</button>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" id="modal-cancel">Batal</button>
        <button type="button" class="btn btn-primary" id="doc-btn-submit" ${isValid ? '' : 'disabled'}>
          ${submitLabel} ${ICONS.send}
        </button>
      </div>
    `,
      '560px'
    );

    const fileInput = document.getElementById('doc-file-input');
    const dropzone = document.getElementById('doc-dropzone');

    document.getElementById('modal-close-x').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('doc-browse-trigger')?.addEventListener('click', () => fileInput.click());
    document.getElementById('doc-btn-replace')?.addEventListener('click', () => fileInput.click());
    document.getElementById('doc-btn-del')?.addEventListener('click', () => {
      currentFile = null;
      renderModal();
    });

    fileInput.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) {
        currentFile = validateFile(f.name, f.size);
        renderModal();
      }
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      const f = e.dataTransfer?.files?.[0];
      if (f) {
        currentFile = validateFile(f.name, f.size);
        renderModal();
      }
    });

    document.getElementById('doc-sim-valid').addEventListener('click', () => {
      currentFile = validateFile(validSimName, validSimSize);
      renderModal();
    });

    document.getElementById('doc-sim-err').addEventListener('click', () => {
      currentFile = validateFile(errorSimName, errorSimSize);
      renderModal();
    });

    document.getElementById('doc-btn-submit').addEventListener('click', () => {
      if (!currentFile || !currentFile.valid) return;
      AppState.updateProposal(propId, (p) => {
        if (isD02) {
          p.kesanggupanFile = { name: currentFile.name, size: currentFile.size };
          p.tahapan = 'Laporan Kemajuan';
          p.statusProposal = 'Proposal Diterima';
          p.statusPenelitian = 'Sedang Berjalan';
          p.status = 'Sedang Berjalan';
        } else {
          p.kemajuanFile = { name: currentFile.name, size: currentFile.size };
          p.tahapan = 'Laporan Akhir';
          p.statusProposal = 'Proposal Diterima';
          p.statusPenelitian = 'Sedang Berjalan';
          p.status = 'Sedang Berjalan';
        }
      });
      closeModal();
      renderCurrentView();
      showToast(
        isD02 ? 'Surat Kesanggupan Berhasil Dikirim!' : 'Laporan Kemajuan Berhasil Dikirim!',
        isD02
          ? `Surat pernyataan untuk "${prop.judul}" telah tersimpan. Tahap berikutnya: Laporan Kemajuan.`
          : `Laporan kemajuan untuk "${prop.judul}" telah tersimpan. Tahap berikutnya: Laporan Akhir.`,
        'success'
      );
    });
  };

  renderModal();
}
