/* ==========================================================================
   MODULE D04 — PELAPORAN AKHIR & LUARAN WAJIB
   Covers: D04-2, D04-3, D04-4, D04-5, D04-6, D04-7, D04-8, D04-9, D04-10
   ========================================================================== */

const LaporanAkhirDraft = {
  propId: null,
  activeTab: 'publikasi', // 'publikasi' | 'hki' | 'ujiIndustri' | 'masyarakat'
  fileLaporan: null, // { name, size, valid, errorMsg }
  publikasi: { jenis: '', judul: '', jurnal: '', kategori: '', linkHome: '', linkPaper: '' },
  hki: { jenis: '', nomor: '', tglMohon: '', tglSertifikat: '', mode: 'file', file: null, link: '' },
  ujiIndustri: { mode: 'file', file: null, link: '' },
  masyarakat: { mode: 'file', file: null, link: '' },
  validationErrors: [],
  fieldErrors: {},

  initFor(propId) {
    this.propId = propId;
    this.activeTab = 'publikasi';
    this.fileLaporan = null;
    this.publikasi = { jenis: '', judul: '', jurnal: '', kategori: '', linkHome: '', linkPaper: '' };
    this.hki = { jenis: '', nomor: '', tglMohon: '', tglSertifikat: '', mode: 'file', file: null, link: '' };
    this.ujiIndustri = { mode: 'file', file: null, link: '' };
    this.masyarakat = { mode: 'file', file: null, link: '' };
    this.validationErrors = [];
    this.fieldErrors = {};
  },

  getTabsForSkema(skemaShort) {
    if (skemaShort === 'Dasar') {
      return [{ key: 'publikasi', label: 'Publikasi Ilmiah' }];
    }
    if (skemaShort === 'Terapan') {
      return [
        { key: 'publikasi', label: 'Publikasi Ilmiah' },
        { key: 'hki', label: 'Hak Kekayaan Intelektual (HKI)' }
      ];
    }
    return [
      { key: 'publikasi', label: 'Publikasi Ilmiah' },
      { key: 'ujiIndustri', label: 'Hasil Uji Industri' },
      { key: 'masyarakat', label: 'Bukti Penggunaan di Masyarakat' }
    ];
  },

  getTabState(key) {
    if (key === 'publikasi') {
      const vals = Object.values(this.publikasi).map((v) => v.trim());
      const filled = vals.filter(Boolean).length;
      if (filled === 0) return 'empty';
      if (filled === vals.length) return 'complete';
      return 'partial';
    }
    if (key === 'hki') {
      const hasValidProof = this.hki.mode === 'file' ? Boolean(this.hki.file?.valid) : Boolean(this.hki.link.trim());
      const hasInvalidFile = this.hki.mode === 'file' && Boolean(this.hki.file && !this.hki.file.valid);
      const fields = [this.hki.jenis, this.hki.nomor, this.hki.tglMohon, this.hki.tglSertifikat].map((v) => v.trim());
      const filled = fields.filter(Boolean).length + (hasValidProof ? 1 : 0);
      if (filled === 0 && !hasInvalidFile) return 'empty';
      if (filled === 5 && !hasInvalidFile) return 'complete';
      return 'partial';
    }
    if (key === 'ujiIndustri') {
      if (this.ujiIndustri.mode === 'file' && this.ujiIndustri.file && !this.ujiIndustri.file.valid) return 'partial';
      const ok = this.ujiIndustri.mode === 'file' ? Boolean(this.ujiIndustri.file?.valid) : Boolean(this.ujiIndustri.link.trim());
      return ok ? 'complete' : 'empty';
    }
    if (key === 'masyarakat') {
      if (this.masyarakat.mode === 'file' && this.masyarakat.file && !this.masyarakat.file.valid) return 'partial';
      const ok = this.masyarakat.mode === 'file' ? Boolean(this.masyarakat.file?.valid) : Boolean(this.masyarakat.link.trim());
      return ok ? 'complete' : 'empty';
    }
    return 'empty';
  }
};

function isValidHttpUrl(val) {
  const s = String(val || '').trim();
  return /^https?:\/\/.+\..+/i.test(s);
}

function validatePdfAttachment(name, size, maxMB) {
  const ext = name.includes('.') ? name.split('.').pop().toUpperCase() : 'UNKNOWN';
  const maxBytes = maxMB * 1024 * 1024;
  if (ext !== 'PDF' && size > maxBytes) {
    return {
      name,
      size,
      valid: false,
      errorSubtext: `Format tidak didukung (.PDF) & melebihi batas maksimal ${maxMB} MB`,
      errorMsg: `Format berkas .${ext} tidak didukung dan melebihi ${maxMB} MB. Harap unggah ulang dalam format .PDF maksimal ${maxMB} MB.`
    };
  }
  if (ext !== 'PDF') {
    return {
      name,
      size,
      valid: false,
      errorSubtext: `Format tidak didukung (wajib .PDF)`,
      errorMsg: `Format berkas .${ext} tidak didukung. Harap unggah ulang dalam format .PDF maksimal ${maxMB} MB.`
    };
  }
  if (size > maxBytes) {
    return {
      name,
      size,
      valid: false,
      errorSubtext: `Melebihi batas maksimal ${maxMB} MB`,
      errorMsg: `Ukuran berkas (${formatFileSize(size)}) melebihi batas maksimal ${maxMB} MB. Harap kompres atau unggah ulang file .PDF.`
    };
  }
  return { name, size, valid: true, errorSubtext: '', errorMsg: '' };
}

function syncLaporanAkhirTabBadges(tabs) {
  const d = LaporanAkhirDraft;
  tabs.forEach((t) => {
    const badgeEl = document.querySelector(`[data-la-tab="${t.key}"] .la-tab-badge`);
    if (!badgeEl) return;
    const st = d.getTabState(t.key);
    badgeEl.className = `badge la-tab-badge ${st === 'complete' ? 'badge-success' : st === 'partial' ? 'badge-danger-solid' : 'badge-warning'}`;
    badgeEl.textContent = st === 'complete' ? '✓ Lengkap' : st === 'partial' ? '▲ Belum Lengkap' : 'Belum Lengkap';
  });
  const submitBtn = document.getElementById('la-btn-submit');
  if (submitBtn) {
    const fileValid = Boolean(d.fileLaporan && d.fileLaporan.valid);
    submitBtn.disabled = !(fileValid && d.validationErrors.length === 0);
  }
}

function renderLaporanAkhirView(root) {
  const prop = AppState.proposals.find((p) => p.id === AppState.activeLaporanPropId);
  if (!prop) {
    navigate('penelitian');
    return;
  }

  const d = LaporanAkhirDraft;
  const tabs = d.getTabsForSkema(prop.skemaShort);
  if (!tabs.some((t) => t.key === d.activeTab)) {
    d.activeTab = tabs[0].key;
  }
  const file = d.fileLaporan;
  const fileValid = Boolean(file && file.valid);
  const canSubmit = fileValid && d.validationErrors.length === 0;

  const errorBannerHtml =
    d.validationErrors.length > 0
      ? `
    <div class="alert-banner alert-banner-danger">
      <div class="alert-icon">${ICONS.alertTriangle}</div>
      <div>
        <p class="alert-title">Pelaporan Akhir Belum Dapat Dikirim — Terdapat ${d.validationErrors.length} Data yang Perlu Diperbaiki</p>
        <ul class="alert-list">
          ${d.validationErrors.map((err) => `<li>${err}</li>`).join('')}
        </ul>
      </div>
    </div>
  `
      : '';

  const tabsHtml = tabs
    .map((t) => {
      const st = d.getTabState(t.key);
      const badgeClass = st === 'complete' ? 'badge-success' : st === 'partial' ? 'badge-danger-solid' : 'badge-warning';
      const badgeText = st === 'complete' ? '✓ Lengkap' : st === 'partial' ? '▲ Belum Lengkap' : 'Belum Lengkap';
      return `
        <button type="button" class="tab-btn ${d.activeTab === t.key ? 'is-active' : ''}" data-la-tab="${t.key}">
          <span>${escapeHtml(t.label)}</span>
          <span class="badge la-tab-badge ${badgeClass}">${badgeText}</span>
        </button>
      `;
    })
    .join('');

  root.innerHTML = `
    <div class="breadcrumb">
      <a data-nav="beranda">Beranda</a>
      <span>›</span>
      <a data-nav="penelitian">Penelitian Saya</a>
      <span>›</span>
      <span class="current">Pelaporan Akhir &amp; Luaran Wajib</span>
    </div>

    <div class="page-header no-border">
      <div>
        <h1 class="page-title">Pelaporan Akhir &amp; Luaran Wajib</h1>
        <p class="page-subtitle" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span>Proyek: <strong style="color:var(--blue-800);">${escapeHtml(prop.judul)}</strong></span>
          <span class="badge badge-skema">Skema ${escapeHtml(prop.skemaShort)}</span>
        </p>
      </div>
      <div class="academic-year-pill">${ICONS.clock} Batas Akhir Unggah: 30 April 2026 • 23:59 WIB</div>
    </div>

    ${errorBannerHtml}

    <div class="form-section-stack">
      <!-- Card 1: File Laporan Akhir -->
      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <h2 class="card-title" style="margin:0; display:flex; align-items:center; gap:8px;">${ICONS.fileText} File Laporan Akhir</h2>
          <span class="form-helper">Format .PDF • Maks. 10 MB</span>
        </div>

        <input type="file" id="la-main-file-input" style="display:none;" />
        <div class="upload-zone ${file ? (file.valid ? 'is-valid' : 'is-error') : ''}" id="la-main-dropzone">
          ${
            !file
              ? `
            <div class="upload-empty" id="la-main-trigger">
              <div style="color:var(--primary-500); margin-bottom:8px;">${ICONS.upload}</div>
              <div style="font-weight:700; color:var(--blue-800);">Tarik berkas PDF Laporan Akhir ke sini atau <span style="color:var(--primary-500); text-decoration:underline;">Pilih Berkas</span></div>
              <div class="form-helper" style="margin-top:4px;">Format .PDF, Maksimal 10 MB</div>
            </div>
          `
              : `
            <div class="upload-file-row">
              <div class="upload-file-info">
                <div class="file-icon-box" style="${file.valid ? 'color:var(--green-600); border-color:var(--green-200);' : 'color:var(--red-600); border-color:var(--red-200);'}">${ICONS.fileText}</div>
                <div>
                  <div style="font-weight:700; color:var(--blue-800); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span>${escapeHtml(file.name)}</span>
                    ${
                      file.valid
                        ? `<span class="badge badge-success">✓ Siap Dikirim</span>`
                        : `<span class="badge badge-danger-solid">${ICONS.alertTriangle} Dokumen Ditolak</span>`
                    }
                  </div>
                  <div class="form-helper">${formatFileSize(file.size)} • ${file.valid ? 'Diunggah 24 Apr 2026' : escapeHtml(file.errorSubtext || 'Format & ukuran tidak sesuai pedoman')}</div>
                </div>
              </div>
              <div class="upload-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="la-main-replace">Ganti Berkas</button>
                <button type="button" class="btn btn-danger-ghost btn-icon" id="la-main-del" title="Hapus Berkas">${ICONS.trash}</button>
              </div>
            </div>
          `
          }
        </div>
        ${file ? `<div class="upload-zone-caption">Format .PDF, Maksimal 10 MB</div>` : ''}
        ${file && !file.valid ? `<div class="form-error" style="margin-top:8px;">${ICONS.alertCircle} <span>${escapeHtml(file.errorMsg)}</span></div>` : ''}
      </div>

      <!-- Card 2: Kelengkapan Luaran Wajib -->
      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <h2 class="card-title" style="margin:0;">Kelengkapan Luaran Wajib</h2>
          <button type="button" class="sample-chip" id="la-btn-autofill">✨ Isi Contoh Data Tab Ini</button>
        </div>
        <div class="tabs-header">${tabsHtml}</div>
        <div id="la-tab-content"></div>
      </div>
    </div>

    <div class="form-actions-bar">
      <span></span>
      <div class="form-actions-right">
        <button type="button" class="btn btn-secondary" id="la-btn-cancel">Batal</button>
        <button type="button" class="btn btn-primary" id="la-btn-submit" ${canSubmit ? '' : 'disabled'}>
          Kirim Laporan Akhir ${ICONS.send}
        </button>
      </div>
    </div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  root.querySelector('[data-nav="penelitian"]').addEventListener('click', () => navigate('penelitian'));

  const handleMainFile = (name, size) => {
    const res = validatePdfAttachment(name, size, 10);
    d.fileLaporan = res;
    if (!res.valid) {
      TestingTracker.logError('D04 main file invalid');
      d.validationErrors = [
        `<strong>File Laporan Akhir:</strong> ${escapeHtml(res.errorMsg)}`
      ];
    } else {
      // Remove stale main-file banner error once valid file is uploaded
      d.validationErrors = d.validationErrors.filter((e) => !e.includes('File Laporan Akhir'));
    }
    renderLaporanAkhirView(root);
  };

  const mainInput = document.getElementById('la-main-file-input');
  const mainDropzone = document.getElementById('la-main-dropzone');

  mainInput.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (f) handleMainFile(f.name, f.size);
  });

  mainDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    mainDropzone.classList.add('is-dragover');
  });
  mainDropzone.addEventListener('dragleave', () => mainDropzone.classList.remove('is-dragover'));
  mainDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    mainDropzone.classList.remove('is-dragover');
    const f = e.dataTransfer?.files?.[0];
    if (f) handleMainFile(f.name, f.size);
  });

  document.getElementById('la-main-trigger')?.addEventListener('click', () => mainInput.click());
  document.getElementById('la-main-replace')?.addEventListener('click', () => mainInput.click());
  document.getElementById('la-main-del')?.addEventListener('click', () => {
    d.fileLaporan = null;
    d.validationErrors = d.validationErrors.filter((e) => !e.includes('File Laporan Akhir'));
    renderLaporanAkhirView(root);
  });

  root.querySelectorAll('[data-la-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      d.activeTab = btn.dataset.laTab;
      renderLaporanAkhirView(root);
    });
  });

  document.getElementById('la-btn-autofill').addEventListener('click', () => {
    if (d.activeTab === 'publikasi') {
      d.publikasi = {
        jenis: 'Jurnal Ilmiah Internasional',
        judul: `Studi dan Evaluasi ${prop.judul}`,
        jurnal: 'IEEE Access',
        kategori: 'Q1 Scopus',
        linkHome: 'https://ieeeaccess.ieee.org',
        linkPaper: 'https://doi.org/10.1109/ACCESS.2026.1024001'
      };
    } else if (d.activeTab === 'hki') {
      d.hki = {
        jenis: 'Paten Sederhana',
        nomor: 'S00202604567',
        tglMohon: '2026-01-15',
        tglSertifikat: '2026-03-20',
        mode: 'file',
        file: { name: 'Sertifikat_HKI_Penelitian_2026.pdf', size: 1153433, valid: true, errorSubtext: '', errorMsg: '' },
        link: ''
      };
    } else if (d.activeTab === 'ujiIndustri') {
      d.ujiIndustri = {
        mode: 'file',
        file: { name: 'Laporan_Uji_Pabrik.pdf', size: 1887436, valid: true, errorMsg: '' },
        link: ''
      };
    } else if (d.activeTab === 'masyarakat') {
      d.masyarakat = {
        mode: 'file',
        file: { name: 'Berita_Acara_Penerapan_Masyarakat.pdf', size: 1468006, valid: true, errorMsg: '' },
        link: ''
      };
    }
    d.validationErrors = d.fileLaporan && !d.fileLaporan.valid
      ? [`<strong>File Laporan Akhir:</strong> ${escapeHtml(d.fileLaporan.errorMsg)}`]
      : [];
    d.fieldErrors = {};
    renderLaporanAkhirView(root);
  });

  document.getElementById('la-btn-cancel').addEventListener('click', () => navigate('penelitian'));

  document.getElementById('la-btn-submit').addEventListener('click', () => {
    d.validationErrors = [];
    d.fieldErrors = {};
    let firstErrorTab = null;

    if (!d.fileLaporan || !d.fileLaporan.valid) {
      d.validationErrors.push(
        d.fileLaporan?.errorMsg
          ? `<strong>File Laporan Akhir:</strong> ${escapeHtml(d.fileLaporan.errorMsg)}`
          : '<strong>File Laporan Akhir:</strong> Unggah berkas .PDF maksimal 10 MB.'
      );
    }

    // Check partial tabs (D04-5 rule: either complete OR leave empty if unavailable)
    tabs.forEach((t) => {
      const st = d.getTabState(t.key);
      if (st === 'partial') {
        if (!firstErrorTab) firstErrorTab = t.key;
        if (t.key === 'hki') {
          d.validationErrors.push(
            '<strong>Luaran Wajib (HKI):</strong> Data HKI terisi sebagian. Lengkapi seluruh kolom wajib (Jenis HKI, Nomor Permohonan, Tanggal Permohonan, Tanggal Sertifikat, dan File/Link Sertifikat) — atau kosongkan tab HKI jika belum tersedia.'
          );
          if (!d.hki.jenis.trim()) d.fieldErrors.hkiJenis = 'Jenis HKI wajib dipilih.';
          if (!d.hki.nomor.trim()) d.fieldErrors.hkiNomor = 'Nomor permohonan HKI wajib diisi.';
          if (!d.hki.tglMohon.trim()) d.fieldErrors.hkiTglMohon = 'Tanggal permohonan wajib diisi.';
          if (!d.hki.tglSertifikat.trim()) d.fieldErrors.hkiTglSertifikat = 'Tanggal sertifikat wajib diisi.';
          if (d.hki.mode === 'file') {
            if (!d.hki.file) {
              d.fieldErrors.hkiProof = 'File sertifikat HKI (.PDF maks. 5 MB) wajib diunggah.';
            } else if (!d.hki.file.valid) {
              d.fieldErrors.hkiProof = d.hki.file.errorMsg;
            }
          } else if (!d.hki.link.trim()) {
            d.fieldErrors.hkiProof = 'Tautan sertifikat HKI wajib diisi.';
          }
        } else if (t.key === 'publikasi') {
          d.validationErrors.push(
            '<strong>Luaran Wajib (Publikasi Ilmiah):</strong> Data publikasi terisi sebagian. Lengkapi seluruh kolom atau kosongkan tab jika belum tersedia.'
          );
          if (!d.publikasi.jenis.trim()) d.fieldErrors.pubJenis = 'Jenis publikasi wajib dipilih.';
          if (!d.publikasi.judul.trim()) d.fieldErrors.pubJudul = 'Judul paper/artikel wajib diisi.';
          if (!d.publikasi.jurnal.trim()) d.fieldErrors.pubJurnal = 'Nama jurnal wajib diisi.';
          if (!d.publikasi.kategori.trim()) d.fieldErrors.pubKategori = 'Tingkat/kategori jurnal wajib diisi.';
          if (!d.publikasi.linkHome.trim()) d.fieldErrors.pubHome = 'Link homepage jurnal wajib diisi.';
          if (!d.publikasi.linkPaper.trim()) d.fieldErrors.pubPaper = 'Link paper wajib diisi.';
        } else if (t.key === 'ujiIndustri') {
          d.validationErrors.push('<strong>Hasil Uji Industri:</strong> Berkas tidak valid. Unggah ulang file .PDF maksimal 10 MB.');
        } else if (t.key === 'masyarakat') {
          d.validationErrors.push('<strong>Bukti Penggunaan di Masyarakat:</strong> Berkas tidak valid. Unggah ulang file .PDF maksimal 10 MB.');
        }
      }
    });

    if (d.validationErrors.length > 0) {
      TestingTracker.logError('D04 partial/invalid validation');
      if (firstErrorTab) {
        d.activeTab = firstErrorTab;
      }
      renderLaporanAkhirView(root);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const incompleteTabs = tabs.filter((t) => d.getTabState(t.key) !== 'complete');
    if (incompleteTabs.length > 0) {
      openIncompleteLuaranModal(prop, tabs);
    } else {
      finalizeLaporanAkhir(prop, tabs, true);
    }
  });

  renderLaporanAkhirTabBody(document.getElementById('la-tab-content'), prop, tabs);
}

function renderLaporanAkhirTabBody(container, prop, tabs) {
  const d = LaporanAkhirDraft;
  const tab = d.activeTab;

  const clearTabValidationIfEdited = () => {
    if (d.validationErrors.length > 0 && d.fileLaporan?.valid) {
      d.validationErrors = [];
    }
    syncLaporanAkhirTabBadges(tabs);
  };

  if (tab === 'publikasi') {
    const p = d.publikasi;
    const isComplete = d.getTabState('publikasi') === 'complete';
    const hasHomeUrl = isValidHttpUrl(p.linkHome);
    const hasPaperUrl = isValidHttpUrl(p.linkPaper);

    container.innerHTML = `
      <div class="form-group">
        <label class="form-label-overline">JENIS PUBLIKASI ILMIAH <span class="required">*</span></label>
        <select class="form-select ${d.fieldErrors.pubJenis ? 'is-error' : ''}" id="pub-jenis">
          <option value="">Pilih jenis publikasi ilmiah...</option>
          ${JENIS_PUBLIKASI_OPTIONS
            .map((opt) => `<option value="${opt}" ${p.jenis === opt ? 'selected' : ''}>${opt}</option>`)
            .join('')}
        </select>
        ${d.fieldErrors.pubJenis ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubJenis)}</div>` : ''}
      </div>
      <div class="form-group">
        <label class="form-label-overline">JUDUL PAPER / ARTIKEL ILMIAH <span class="required">*</span></label>
        <input type="text" class="form-input ${d.fieldErrors.pubJudul ? 'is-error' : ''}" id="pub-judul" placeholder="Masukkan judul paper atau artikel ilmiah..." value="${escapeHtml(p.judul)}" />
        ${d.fieldErrors.pubJudul ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubJudul)}</div>` : ''}
      </div>
      <div class="form-row-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">NAMA JURNAL PUBLIKASI <span class="required">*</span></label>
          <div class="input-inline-wrap has-icon-only">
            <input type="text" class="form-input ${d.fieldErrors.pubJurnal ? 'is-error' : ''}" id="pub-jurnal" placeholder="Masukkan nama jurnal atau prosiding..." value="${escapeHtml(p.jurnal)}" />
            <span class="input-inline-check" id="pub-jurnal-check" style="${p.jurnal.trim() ? '' : 'display:none;'}">${ICONS.checkCircle}</span>
          </div>
          ${d.fieldErrors.pubJurnal ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubJurnal)}</div>` : ''}
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">TINGKAT / KATEGORI JURNAL <span class="required">*</span></label>
          <input type="text" class="form-input ${d.fieldErrors.pubKategori ? 'is-error' : ''}" id="pub-kategori" placeholder="Contoh: Q1 Scopus / Sinta 2..." value="${escapeHtml(p.kategori)}" />
          ${d.fieldErrors.pubKategori ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubKategori)}</div>` : ''}
        </div>
      </div>
      <div class="form-row-2" style="margin-top:16px;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">LINK HOMEPAGE JURNAL / PROSIDING <span class="required">*</span></label>
          <div class="input-inline-wrap has-icon-only">
            <input type="url" class="form-input ${d.fieldErrors.pubHome ? 'is-error' : ''}" id="pub-home" placeholder="https://..." value="${escapeHtml(p.linkHome)}" />
            <a class="input-inline-icon ${hasHomeUrl ? 'is-clickable' : ''}" id="pub-home-icon" href="${hasHomeUrl ? escapeHtml(p.linkHome.trim()) : '#'}" target="_blank" rel="noopener noreferrer" title="${hasHomeUrl ? 'Buka tautan' : 'Masukkan URL valid'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            </a>
          </div>
          ${d.fieldErrors.pubHome ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubHome)}</div>` : ''}
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <div class="form-label-row">
            <label class="form-label-overline">LINK PAPER <span class="required">*</span></label>
            <a class="label-external-link" id="pub-paper-visit" href="${hasPaperUrl ? escapeHtml(p.linkPaper.trim()) : '#'}" target="_blank" rel="noopener noreferrer" style="${hasPaperUrl ? '' : 'display:none;'}">
              <span>Kunjungi</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
          <div class="input-inline-wrap has-icon-only">
            <input type="url" class="form-input ${d.fieldErrors.pubPaper ? 'is-error' : ''}" id="pub-paper" placeholder="https://doi.org/..." value="${escapeHtml(p.linkPaper)}" />
            <a class="input-inline-icon ${hasPaperUrl ? 'is-clickable' : ''}" id="pub-paper-icon" href="${hasPaperUrl ? escapeHtml(p.linkPaper.trim()) : '#'}" target="_blank" rel="noopener noreferrer" title="${hasPaperUrl ? 'Buka tautan' : 'Masukkan URL valid'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            </a>
          </div>
          ${d.fieldErrors.pubPaper ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.pubPaper)}</div>` : ''}
        </div>
      </div>
      ${isComplete ? `<div class="alert-banner alert-banner-success" style="margin-top:16px; margin-bottom:0;"><div class="alert-icon">${ICONS.checkCircle}</div><div>Data luaran wajib Publikasi Ilmiah telah lengkap dan siap dikirim.</div></div>` : ''}
    `;

    const bind = (id, key, errKey) => {
      const el = document.getElementById(id);
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, (e) => {
        d.publikasi[key] = e.target.value;
        if (errKey && d.fieldErrors[errKey]) {
          delete d.fieldErrors[errKey];
          el.classList.remove('is-error');
        }
        if (key === 'jurnal') {
          const chk = document.getElementById('pub-jurnal-check');
          if (chk) chk.style.display = e.target.value.trim() ? '' : 'none';
        }
        if (key === 'linkHome') {
          const iconLink = document.getElementById('pub-home-icon');
          const ok = isValidHttpUrl(e.target.value);
          if (iconLink) {
            iconLink.classList.toggle('is-clickable', ok);
            iconLink.href = ok ? e.target.value.trim() : '#';
            iconLink.title = ok ? 'Buka tautan' : 'Masukkan URL valid';
          }
        }
        if (key === 'linkPaper') {
          const a = document.getElementById('pub-paper-visit');
          const iconLink = document.getElementById('pub-paper-icon');
          const ok = isValidHttpUrl(e.target.value);
          if (a) {
            a.style.display = ok ? '' : 'none';
            if (ok) a.href = e.target.value.trim();
          }
          if (iconLink) {
            iconLink.classList.toggle('is-clickable', ok);
            iconLink.href = ok ? e.target.value.trim() : '#';
            iconLink.title = ok ? 'Buka tautan' : 'Masukkan URL valid';
          }
        }
        clearTabValidationIfEdited();
      });
    };
    bind('pub-jenis', 'jenis', 'pubJenis');
    bind('pub-judul', 'judul', 'pubJudul');
    bind('pub-jurnal', 'jurnal', 'pubJurnal');
    bind('pub-kategori', 'kategori', 'pubKategori');
    bind('pub-home', 'linkHome', 'pubHome');
    bind('pub-paper', 'linkPaper', 'pubPaper');

    const dummyPaperUrl = 'https://doi.org/10.1109/ACCESS.2026.1024001';
    const attachSafeExternalLink = (elId, getter) => {
      document.getElementById(elId)?.addEventListener('click', (e) => {
        const targetUrl = (getter() || '').trim();
        if (!isValidHttpUrl(targetUrl)) {
          e.preventDefault();
          return;
        }
        if (targetUrl === dummyPaperUrl || /example\.(com|org|ac\.id)|placeholder/i.test(targetUrl)) {
          e.preventDefault();
          showToast('Simulasi Tautan Eksternal (Mode Demo)', `Tautan demo: ${targetUrl}`, 'success');
        }
      });
    };
    attachSafeExternalLink('pub-home-icon', () => d.publikasi.linkHome);
    attachSafeExternalLink('pub-paper-visit', () => d.publikasi.linkPaper);
    attachSafeExternalLink('pub-paper-icon', () => d.publikasi.linkPaper);
    return;
  }

  if (tab === 'hki') {
    const h = d.hki;
    const isComplete = d.getTabState('hki') === 'complete';
    const hkiFile = h.file;
    const hkiFileValid = Boolean(hkiFile && hkiFile.valid);
    const hkiFileError = Boolean(hkiFile && !hkiFile.valid);
    const hkiZoneClass = hkiFileValid
      ? 'is-valid'
      : hkiFileError || d.fieldErrors.hkiProof
        ? 'is-error'
        : '';

    container.innerHTML = `
      <div class="form-row-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">JENIS HKI <span class="required">*</span></label>
          <select class="form-select ${d.fieldErrors.hkiJenis ? 'is-error' : ''}" id="hki-jenis">
            <option value="">Pilih jenis HKI...</option>
            ${JENIS_HKI_OPTIONS
              .map((opt) => `<option value="${opt}" ${h.jenis === opt ? 'selected' : ''}>${opt}</option>`)
              .join('')}
          </select>
          ${d.fieldErrors.hkiJenis ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.hkiJenis)}</div>` : ''}
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">NOMOR PERMOHONAN <span class="required">*</span></label>
          <input type="text" class="form-input ${d.fieldErrors.hkiNomor ? 'is-error' : ''}" id="hki-nomor" placeholder="Masukkan nomor permohonan..." value="${escapeHtml(h.nomor)}" />
          ${d.fieldErrors.hkiNomor ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.hkiNomor)}</div>` : ''}
        </div>
      </div>
      <div class="form-row-2" style="margin-top:16px;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">TANGGAL PERMOHONAN <span class="required">*</span></label>
          <input type="date" class="form-input ${d.fieldErrors.hkiTglMohon ? 'is-error' : ''}" id="hki-tgl-mohon" value="${escapeHtml(h.tglMohon)}" />
          ${d.fieldErrors.hkiTglMohon ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.hkiTglMohon)}</div>` : ''}
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">TANGGAL SERTIFIKAT <span class="required">*</span></label>
          <input type="date" class="form-input ${d.fieldErrors.hkiTglSertifikat ? 'is-error' : ''}" id="hki-tgl-sertif" value="${escapeHtml(h.tglSertifikat)}" />
          ${d.fieldErrors.hkiTglSertifikat ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.hkiTglSertifikat)}</div>` : ''}
        </div>
      </div>
      <div class="form-group" style="margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <label class="form-label-overline">FILE / LINK SERTIFIKAT <span class="required">*</span></label>
          <span class="form-helper">Format .PDF (Maks. 5 MB) atau Tautan Resmi DJKI</span>
        </div>
        <div class="segmented-pill-group">
          <button type="button" class="pill-toggle ${h.mode === 'file' ? 'is-active' : ''}" data-hki-mode="file">Unggah File (.PDF)</button>
          <button type="button" class="pill-toggle ${h.mode === 'link' ? 'is-active' : ''}" data-hki-mode="link">Tautan / Link URL</button>
        </div>
        ${
          h.mode === 'file'
            ? `
          <input type="file" id="hki-file-input" style="display:none;" />
          <div class="upload-zone ${hkiZoneClass}" id="hki-dropzone">
            ${
              hkiFile
                ? `
              <div class="upload-file-row">
                <div class="upload-file-info">
                  <div class="file-icon-box" style="${hkiFileValid ? 'color:var(--green-600); border-color:var(--green-200);' : 'color:var(--red-600); border-color:var(--red-200);'}">${ICONS.fileText}</div>
                  <div>
                    <div style="font-weight:700; color:var(--blue-800); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                      <span>${escapeHtml(hkiFile.name)}</span>
                      ${
                        hkiFileValid
                          ? `<span class="badge badge-success">✓ Siap Dikirim</span>`
                          : `<span class="badge badge-danger-solid">${ICONS.alertTriangle} Dokumen Ditolak</span>`
                      }
                    </div>
                    <div class="form-helper">${formatFileSize(hkiFile.size)}${!hkiFileValid && hkiFile.errorSubtext ? ` • ${escapeHtml(hkiFile.errorSubtext)}` : ''}</div>
                  </div>
                </div>
                <div class="upload-actions">
                  <button type="button" class="btn btn-secondary btn-sm" id="hki-file-replace">Ganti Berkas</button>
                  <button type="button" class="btn btn-danger-ghost btn-icon" id="hki-file-del" title="Hapus Berkas">${ICONS.trash}</button>
                </div>
              </div>
            `
                : `
              <div class="upload-empty" id="hki-file-trigger">
                <div style="color:var(--primary-500);margin-bottom:6px;">${ICONS.upload}</div>
                <div style="font-weight:600; color:var(--blue-800);">Tarik berkas PDF Sertifikat HKI ke sini atau <span style="color:var(--primary-500);text-decoration:underline;">Pilih Berkas</span></div>
                <div class="form-helper">Format .PDF, Maksimal 5 MB</div>
              </div>
            `
            }
          </div>
          ${hkiFile ? `<div class="upload-zone-caption">Format .PDF, Maksimal 5 MB</div>` : ''}
          ${
            hkiFileError
              ? `<div class="form-error" style="margin-top:6px;">${ICONS.alertCircle} <span>${escapeHtml(hkiFile.errorMsg)}</span></div>`
              : d.fieldErrors.hkiProof
                ? `<div class="form-error" style="margin-top:6px;">${ICONS.alertCircle} <span>${escapeHtml(d.fieldErrors.hkiProof)}</span></div>`
                : ''
          }
        `
            : `
          <input type="url" class="form-input ${d.fieldErrors.hkiProof ? 'is-error' : ''}" id="hki-link-input" placeholder="https://pdki-indonesia.dgip.go.id/..." value="${escapeHtml(h.link)}" />
          ${d.fieldErrors.hkiProof ? `<div class="form-error">${ICONS.alertCircle} ${escapeHtml(d.fieldErrors.hkiProof)}</div>` : ''}
        `
        }
      </div>
      ${isComplete ? `<div class="alert-banner alert-banner-success" style="margin-top:16px; margin-bottom:0;"><div class="alert-icon">${ICONS.checkCircle}</div><div>Data luaran wajib HKI telah lengkap dan siap dikirim.</div></div>` : ''}
    `;

    document.getElementById('hki-jenis').addEventListener('change', (e) => {
      h.jenis = e.target.value;
      delete d.fieldErrors.hkiJenis;
      e.target.classList.remove('is-error');
      clearTabValidationIfEdited();
    });
    document.getElementById('hki-nomor').addEventListener('input', (e) => {
      h.nomor = e.target.value;
      delete d.fieldErrors.hkiNomor;
      e.target.classList.remove('is-error');
      clearTabValidationIfEdited();
    });
    document.getElementById('hki-tgl-mohon').addEventListener('change', (e) => {
      h.tglMohon = e.target.value;
      delete d.fieldErrors.hkiTglMohon;
      e.target.classList.remove('is-error');
      clearTabValidationIfEdited();
    });
    document.getElementById('hki-tgl-sertif').addEventListener('change', (e) => {
      h.tglSertifikat = e.target.value;
      delete d.fieldErrors.hkiTglSertifikat;
      e.target.classList.remove('is-error');
      clearTabValidationIfEdited();
    });

    container.querySelectorAll('[data-hki-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        h.mode = btn.dataset.hkiMode;
        delete d.fieldErrors.hkiProof;
        clearTabValidationIfEdited();
        renderLaporanAkhirView(document.getElementById('main-content'));
      });
    });

    const handleHkiFile = (name, size) => {
      h.file = validatePdfAttachment(name, size, 5);
      delete d.fieldErrors.hkiProof;
      if (!h.file.valid) {
        TestingTracker.logError('D04 HKI file invalid');
      } else {
        clearTabValidationIfEdited();
      }
      renderLaporanAkhirView(document.getElementById('main-content'));
    };

    const hkiFileInput = document.getElementById('hki-file-input');
    const hkiDropzone = document.getElementById('hki-dropzone');

    hkiFileInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) handleHkiFile(f.name, f.size);
    });
    hkiDropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      hkiDropzone.classList.add('is-dragover');
    });
    hkiDropzone?.addEventListener('dragleave', () => hkiDropzone.classList.remove('is-dragover'));
    hkiDropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      hkiDropzone.classList.remove('is-dragover');
      const f = e.dataTransfer?.files?.[0];
      if (f) handleHkiFile(f.name, f.size);
    });

    document.getElementById('hki-file-trigger')?.addEventListener('click', () => hkiFileInput.click());
    document.getElementById('hki-file-replace')?.addEventListener('click', () => hkiFileInput.click());
    document.getElementById('hki-file-del')?.addEventListener('click', () => {
      h.file = null;
      delete d.fieldErrors.hkiProof;
      clearTabValidationIfEdited();
      renderLaporanAkhirView(document.getElementById('main-content'));
    });
    document.getElementById('hki-link-input')?.addEventListener('input', (e) => {
      h.link = e.target.value;
      delete d.fieldErrors.hkiProof;
      e.target.classList.remove('is-error');
      clearTabValidationIfEdited();
    });
    return;
  }

  // Uji Industri OR Bukti Masyarakat (D04-7 & D04-8)
  const targetObj = tab === 'ujiIndustri' ? d.ujiIndustri : d.masyarakat;
  const docLabel = tab === 'ujiIndustri' ? 'DOKUMEN UJI INDUSTRI (FILE / LINK BUKTI PENDUKUNG)' : 'BUKTI PENGGUNAAN DI MASYARAKAT (FILE / LINK)';
  const dropText = tab === 'ujiIndustri' ? 'Tarik berkas PDF Dokumen Uji Industri ke sini atau' : 'Tarik berkas PDF Bukti Penggunaan Masyarakat ke sini atau';
  const pengFile = targetObj.file;
  const pengValid = Boolean(pengFile && pengFile.valid);
  const pengError = Boolean(pengFile && !pengFile.valid);

  container.innerHTML = `
    <div class="form-group">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
        <label class="form-label-overline">${docLabel} <span class="required">*</span></label>
        <span class="form-helper">Format .PDF (Maks. 10 MB) atau Tautan URL</span>
      </div>
      <div class="segmented-pill-group">
        <button type="button" class="pill-toggle ${targetObj.mode === 'file' ? 'is-active' : ''}" data-peng-mode="file">Unggah File (.PDF)</button>
        <button type="button" class="pill-toggle ${targetObj.mode === 'link' ? 'is-active' : ''}" data-peng-mode="link">Tautan / Link URL</button>
      </div>
      ${
        targetObj.mode === 'file'
          ? `
        <input type="file" id="peng-file-input" style="display:none;" />
        <div class="upload-zone ${pengValid ? 'is-valid' : pengError ? 'is-error' : ''}" id="peng-dropzone">
          ${
            pengFile
              ? `
            <div class="upload-file-row">
              <div class="upload-file-info">
                <div class="file-icon-box" style="${pengValid ? 'color:var(--green-600); border-color:var(--green-200);' : 'color:var(--red-600); border-color:var(--red-200);'}">${ICONS.fileText}</div>
                <div>
                  <div style="font-weight:700; color:var(--blue-800); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span>${escapeHtml(pengFile.name)}</span>
                    ${
                      pengValid
                        ? `<span class="badge badge-success">✓ Siap Dikirim</span>`
                        : `<span class="badge badge-danger-solid">${ICONS.alertTriangle} Dokumen Ditolak</span>`
                    }
                  </div>
                  <div class="form-helper">${formatFileSize(pengFile.size)}${!pengValid && pengFile.errorSubtext ? ` • ${escapeHtml(pengFile.errorSubtext)}` : ''}</div>
                </div>
              </div>
              <div class="upload-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="peng-file-replace">Ganti Berkas</button>
                <button type="button" class="btn btn-danger-ghost btn-icon" id="peng-file-del" title="Hapus Berkas">${ICONS.trash}</button>
              </div>
            </div>
          `
              : `
            <div class="upload-empty" id="peng-file-trigger">
              <div style="color:var(--primary-500);margin-bottom:6px;">${ICONS.upload}</div>
              <div style="font-weight:600; color:var(--blue-800);">${dropText} <span style="color:var(--primary-500);text-decoration:underline;">Pilih Berkas</span></div>
              <div class="form-helper">Format .PDF, Maksimal 10 MB</div>
            </div>
          `
          }
        </div>
        ${pengFile ? `<div class="upload-zone-caption">Format .PDF, Maksimal 10 MB</div>` : ''}
        ${pengError ? `<div class="form-error" style="margin-top:6px;">${ICONS.alertCircle} <span>${escapeHtml(pengFile.errorMsg)}</span></div>` : ''}
      `
          : `<input type="url" class="form-input" id="peng-link-input" placeholder="https://drive.google.com/..." value="${escapeHtml(targetObj.link)}" />`
      }
    </div>
    <div class="alert-banner alert-banner-info" style="margin-top:14px; margin-bottom:0;">
      <div class="alert-icon">${ICONS.alertCircle}</div>
      <div style="font-size:12px;">Jika memilih metode Tautan / Link URL, masukkan tautan penyimpanan dokumen (Google Drive / Repositori Mitra) yang bersifat publik dan dapat diakses reviewer.</div>
    </div>
  `;

  container.querySelectorAll('[data-peng-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      targetObj.mode = btn.dataset.pengMode;
      clearTabValidationIfEdited();
      renderLaporanAkhirView(document.getElementById('main-content'));
    });
  });

  const handlePengFile = (name, size) => {
    targetObj.file = validatePdfAttachment(name, size, 10);
    if (!targetObj.file.valid) {
      TestingTracker.logError(`D04 ${tab} file invalid`);
    } else {
      clearTabValidationIfEdited();
    }
    renderLaporanAkhirView(document.getElementById('main-content'));
  };

  const pengInput = document.getElementById('peng-file-input');
  const pengDropzone = document.getElementById('peng-dropzone');
  pengInput?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (f) handlePengFile(f.name, f.size);
  });
  pengDropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    pengDropzone.classList.add('is-dragover');
  });
  pengDropzone?.addEventListener('dragleave', () => pengDropzone.classList.remove('is-dragover'));
  pengDropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    pengDropzone.classList.remove('is-dragover');
    const f = e.dataTransfer?.files?.[0];
    if (f) handlePengFile(f.name, f.size);
  });
  document.getElementById('peng-file-trigger')?.addEventListener('click', () => pengInput.click());
  document.getElementById('peng-file-replace')?.addEventListener('click', () => pengInput.click());
  document.getElementById('peng-file-del')?.addEventListener('click', () => {
    targetObj.file = null;
    clearTabValidationIfEdited();
    renderLaporanAkhirView(document.getElementById('main-content'));
  });
  document.getElementById('peng-link-input')?.addEventListener('input', (e) => {
    targetObj.link = e.target.value;
    clearTabValidationIfEdited();
  });
}

/* ---------- Modal D04-9: Peringatan Luaran Wajib Belum Lengkap ---------- */
function openIncompleteLuaranModal(prop, tabs) {
  const rowsHtml = tabs
    .map((t) => {
      const ok = LaporanAkhirDraft.getTabState(t.key) === 'complete';
      return `
        <div class="checklist-row">
          <span style="display:inline-flex; align-items:center; gap:8px; font-weight:600; color:${ok ? 'var(--blue-800)' : 'var(--warning-900)'};">
            <span style="color:${ok ? 'var(--green-500)' : 'var(--warning-600)'};">${ok ? ICONS.checkCircle : ICONS.alertTriangle}</span>
            ${escapeHtml(t.label)}
          </span>
          <span class="badge ${ok ? 'badge-success' : 'badge-warning-strong'}">${ok ? '✓ Lengkap' : '▲ Belum Lengkap'}</span>
        </div>
      `;
    })
    .join('');

  openModal(
    `
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="color:var(--warning-600);">${ICONS.alertTriangle}</span>
        <h3 class="modal-title">Luaran Wajib Belum Lengkap</h3>
      </div>
      <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p style="margin:0 0 16px; color:var(--blue-600); font-size:13px;">
        Anda belum melengkapi seluruh data luaran wajib untuk <strong>Skema ${escapeHtml(prop.skemaShort)}</strong>.
        Laporan Akhir tetap dapat dikirim sekarang, namun ketidaklengkapan luaran dapat memengaruhi status ketuntasan penelitian menjadi <strong>“Selesai Tidak Tuntas”</strong>.
      </p>

      <div class="card-subtle" style="margin-bottom:14px;">
        <div class="t-overline" style="color:var(--gray-700); margin-bottom:6px;">STATUS KOMPONEN PELAPORAN</div>
        <div class="checklist-row">
          <span style="display:inline-flex; align-items:center; gap:8px; font-weight:600;">
            <span style="color:var(--green-500);">${ICONS.checkCircle}</span> File Laporan Akhir
          </span>
          <span class="badge badge-success">✓ Siap Dikirim</span>
        </div>
        ${rowsHtml}
      </div>

      <div class="alert-banner alert-banner-info" style="margin-bottom:0;">
        <div class="alert-icon">${ICONS.alertCircle}</div>
        <div style="font-size:12px;"><strong>Catatan:</strong> Anda masih dapat memperbarui berkas luaran hingga batas akhir <strong>30 April 2026 pukul 23:59 WIB</strong>.</div>
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" id="modal-back-fill">Kembali &amp; Lengkapi</button>
      <button type="button" class="btn btn-primary" id="modal-force-submit">Tetap Kirim Laporan Akhir →</button>
    </div>
  `,
    '540px'
  );

  document.getElementById('modal-close-x').addEventListener('click', closeModal);
  document.getElementById('modal-back-fill').addEventListener('click', closeModal);
  document.getElementById('modal-force-submit').addEventListener('click', () => {
    closeModal();
    finalizeLaporanAkhir(prop, tabs, false);
  });
}

function finalizeLaporanAkhir(prop, tabs, isAllComplete) {
  const checklist = [
    { label: 'File Laporan Akhir', status: 'Sah / Disetujui', ok: true },
    ...tabs.map((t, i) => {
      const ok = LaporanAkhirDraft.getTabState(t.key) === 'complete';
      return {
        label: `Luaran Wajib ${i + 1}: ${t.label}`,
        status: ok ? 'Sah / Disetujui' : 'Belum Tersedia',
        ok
      };
    })
  ];

  AppState.updateProposal(prop.id, (p) => {
    p.tahapan = isAllComplete ? 'Laporan Akhir' : 'Evaluasi Akhir';
    p.statusProposal = 'Proposal Diterima';
    p.statusPenelitian = isAllComplete ? 'Selesai' : 'Selesai Tidak Tuntas';
    p.status = isAllComplete ? 'Selesai' : 'Selesai Tidak Tuntas';
    p.laporanAkhir = {
      file: { name: LaporanAkhirDraft.fileLaporan.name, size: LaporanAkhirDraft.fileLaporan.size },
      luaranLengkap: isAllComplete,
      checklist
    };
    if (!isAllComplete) {
      p.reviewerNote = `Laporan akhir telah diterima, namun sebagian luaran wajib Skema ${p.skemaShort} belum dilengkapi sehingga status sementara adalah Selesai Tidak Tuntas.`;
      p.reviewerDate = 'Hari ini';
    }
  });

  navigate('penelitian');
  showToast(
    'Laporan Akhir Berhasil Dikirim!',
    isAllComplete
      ? `Berkas laporan akhir & luaran wajib untuk "${prop.judul}" telah tersimpan dan berstatus Selesai.`
      : `Laporan akhir untuk "${prop.judul}" tersimpan dengan status Selesai Tidak Tuntas (luaran belum lengkap).`,
    'success'
  );
}
