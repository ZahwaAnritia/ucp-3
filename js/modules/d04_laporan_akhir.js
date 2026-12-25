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
      const proof = this.hki.mode === 'file' ? Boolean(this.hki.file?.valid) : Boolean(this.hki.link.trim());
      const fields = [this.hki.jenis, this.hki.nomor, this.hki.tglMohon, this.hki.tglSertifikat].map((v) => v.trim());
      const filled = fields.filter(Boolean).length + (proof ? 1 : 0);
      if (filled === 0) return 'empty';
      if (filled === 5) return 'complete';
      return 'partial';
    }
    if (key === 'ujiIndustri') {
      const ok = this.ujiIndustri.mode === 'file' ? Boolean(this.ujiIndustri.file?.valid) : Boolean(this.ujiIndustri.link.trim());
      return ok ? 'complete' : 'empty';
    }
    if (key === 'masyarakat') {
      const ok = this.masyarakat.mode === 'file' ? Boolean(this.masyarakat.file?.valid) : Boolean(this.masyarakat.link.trim());
      return ok ? 'complete' : 'empty';
    }
    return 'empty';
  }
};

function renderLaporanAkhirView(root) {
  const prop = AppState.proposals.find((p) => p.id === AppState.activeLaporanPropId);
  if (!prop) {
    navigate('penelitian');
    return;
  }

  const d = LaporanAkhirDraft;
  const tabs = d.getTabsForSkema(prop.skemaShort);
  const file = d.fileLaporan;
  const fileValid = Boolean(file && file.valid);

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
      const badgeClass = st === 'complete' ? 'badge-success' : st === 'partial' ? 'badge-danger-solid' : 'badge-neutral';
      const badgeText = st === 'complete' ? '✓ Lengkap' : st === 'partial' ? '▲ Belum Lengkap' : 'Belum Lengkap';
      return `
        <button type="button" class="tab-btn ${d.activeTab === t.key ? 'is-active' : ''}" data-la-tab="${t.key}">
          <span>${escapeHtml(t.label)}</span>
          <span class="badge ${badgeClass}">${badgeText}</span>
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
          <span class="badge badge-info">Skema ${escapeHtml(prop.skemaShort)}</span>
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
                  <div class="form-helper">${formatFileSize(file.size)} • ${file.valid ? 'Diunggah baru saja' : 'Format & ukuran tidak sesuai pedoman'}</div>
                </div>
              </div>
              <div class="upload-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="la-main-replace">Ganti Berkas</button>
                <button type="button" class="btn btn-danger-ghost btn-icon" id="la-main-del">${ICONS.trash}</button>
              </div>
            </div>
          `
          }
        </div>
        ${file && !file.valid ? `<div class="form-error" style="margin-top:10px;">${ICONS.alertCircle} ${escapeHtml(file.errorMsg)}</div>` : ''}

        <div class="sample-chips" style="margin-top:12px;">
          <span class="form-helper">Simulasi cepat:</span>
          <button type="button" class="sample-chip" id="la-sim-pdf">✓ Laporan_Akhir_Tambak_Budi.pdf (2.4 MB)</button>
          <button type="button" class="sample-chip" id="la-sim-err">✕ Laporan_Akhir_Tambak_Budi.docx (13.8 MB)</button>
        </div>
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
        <button type="button" class="btn btn-primary" id="la-btn-submit" ${fileValid ? '' : 'disabled'}>
          Kirim Laporan Akhir ${ICONS.send}
        </button>
      </div>
    </div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  root.querySelector('[data-nav="penelitian"]').addEventListener('click', () => navigate('penelitian'));

  const handleMainFile = (name, size) => {
    const ext = name.includes('.') ? name.split('.').pop().toUpperCase() : 'UNKNOWN';
    const maxBytes = 10 * 1024 * 1024;
    if (ext !== 'PDF' && size > maxBytes) {
      d.fileLaporan = { name, size, valid: false, errorMsg: `Format berkas .${ext} tidak didukung dan melebihi 10 MB. Harap unggah ulang dalam format .PDF maksimal 10 MB.` };
      TestingTracker.logError('D04 main file invalid');
    } else if (ext !== 'PDF') {
      d.fileLaporan = { name, size, valid: false, errorMsg: `Format berkas .${ext} tidak didukung. Harap unggah ulang dalam format .PDF maksimal 10 MB.` };
      TestingTracker.logError('D04 main file invalid format');
    } else if (size > maxBytes) {
      d.fileLaporan = { name, size, valid: false, errorMsg: `Ukuran berkas melebihi batas maksimal 10 MB.` };
      TestingTracker.logError('D04 main file too large');
    } else {
      d.fileLaporan = { name, size, valid: true, errorMsg: '' };
    }
    renderLaporanAkhirView(root);
  };

  const mainInput = document.getElementById('la-main-file-input');
  mainInput.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (f) handleMainFile(f.name, f.size);
  });

  document.getElementById('la-main-trigger')?.addEventListener('click', () => mainInput.click());
  document.getElementById('la-main-replace')?.addEventListener('click', () => mainInput.click());
  document.getElementById('la-main-del')?.addEventListener('click', () => {
    d.fileLaporan = null;
    renderLaporanAkhirView(root);
  });

  document.getElementById('la-sim-pdf').addEventListener('click', () => handleMainFile('Laporan_Akhir_Tambak_Budi.pdf', 2516582));
  document.getElementById('la-sim-err').addEventListener('click', () => handleMainFile('Laporan_Akhir_Tambak_Budi.docx', 14470348));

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
        judul: `Implementasi ${prop.judul} Berbasis Energi Rendah`,
        jurnal: 'IEEE Access',
        kategori: 'Q1 Scopus',
        linkHome: 'https://ieeeaccess.ieee.org',
        linkPaper: 'https://doi.org/10.1109/ACCESS.2026.1024001'
      };
    } else if (d.activeTab === 'hki') {
      d.hki = {
        jenis: 'Paten Sederhana',
        nomor: 'S00202604567',
        tglMohon: '2026-05-15',
        tglSertifikat: '2026-09-20',
        mode: 'file',
        file: { name: 'Sertifikat_Paten_Tambak_2026.pdf', size: 1153433, valid: true },
        link: ''
      };
    } else if (d.activeTab === 'ujiIndustri') {
      d.ujiIndustri = {
        mode: 'file',
        file: { name: 'Laporan_Uji_Pabrik.pdf', size: 1887436, valid: true },
        link: ''
      };
    } else if (d.activeTab === 'masyarakat') {
      d.masyarakat = {
        mode: 'file',
        file: { name: 'Berita_Acara_Penerapan_Masyarakat.pdf', size: 1468006, valid: true },
        link: ''
      };
    }
    d.validationErrors = [];
    d.fieldErrors = {};
    renderLaporanAkhirView(root);
  });

  document.getElementById('la-btn-cancel').addEventListener('click', () => navigate('penelitian'));

  document.getElementById('la-btn-submit').addEventListener('click', () => {
    d.validationErrors = [];
    d.fieldErrors = {};

    if (!d.fileLaporan || !d.fileLaporan.valid) {
      d.validationErrors.push('<strong>File Laporan Akhir:</strong> Unggah berkas .PDF maksimal 10 MB.');
    }

    // Check partial tabs (D04-5 rule: either complete OR leave empty if unavailable)
    tabs.forEach((t) => {
      const st = d.getTabState(t.key);
      if (st === 'partial') {
        if (t.key === 'hki') {
          d.validationErrors.push('<strong>Luaran Wajib (HKI):</strong> Data HKI terisi sebagian. Lengkapi Nomor Permohonan, Tanggal, dan File/Link Sertifikat — atau kosongkan tab HKI jika belum tersedia.');
          if (!d.hki.nomor.trim()) d.fieldErrors.hkiNomor = 'Nomor permohonan HKI wajib diisi.';
        } else if (t.key === 'publikasi') {
          d.validationErrors.push('<strong>Luaran Wajib (Publikasi Ilmiah):</strong> Data publikasi terisi sebagian. Lengkapi seluruh kolom atau kosongkan tab jika belum tersedia.');
        }
      }
    });

    if (d.validationErrors.length > 0) {
      TestingTracker.logError('D04 partial/invalid validation');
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

  renderLaporanAkhirTabBody(document.getElementById('la-tab-content'), prop);
}

function renderLaporanAkhirTabBody(container, prop) {
  const d = LaporanAkhirDraft;
  const tab = d.activeTab;

  if (tab === 'publikasi') {
    const p = d.publikasi;
    const isComplete = d.getTabState('publikasi') === 'complete';
    container.innerHTML = `
      <div class="form-group">
        <label class="form-label-overline">JENIS PUBLIKASI ILMIAH <span class="required">*</span></label>
        <select class="form-select" id="pub-jenis">
          <option value="">Pilih jenis publikasi ilmiah...</option>
          ${JENIS_PUBLIKASI_OPTIONS
            .map((opt) => `<option value="${opt}" ${p.jenis === opt ? 'selected' : ''}>${opt}</option>`)
            .join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label-overline">JUDUL PAPER / ARTIKEL ILMIAH <span class="required">*</span></label>
        <input type="text" class="form-input" id="pub-judul" placeholder="Masukkan judul paper atau artikel ilmiah..." value="${escapeHtml(p.judul)}" />
      </div>
      <div class="form-row-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">NAMA JURNAL PUBLIKASI <span class="required">*</span></label>
          <input type="text" class="form-input" id="pub-jurnal" placeholder="Masukkan nama jurnal atau prosiding..." value="${escapeHtml(p.jurnal)}" />
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">TINGKAT / KATEGORI JURNAL <span class="required">*</span></label>
          <input type="text" class="form-input" id="pub-kategori" placeholder="Contoh: Q1 Scopus / Sinta 2..." value="${escapeHtml(p.kategori)}" />
        </div>
      </div>
      <div class="form-row-2" style="margin-top:16px;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">LINK HOMEPAGE JURNAL / PROSIDING <span class="required">*</span></label>
          <input type="url" class="form-input" id="pub-home" placeholder="https://..." value="${escapeHtml(p.linkHome)}" />
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">LINK PAPER <span class="required">*</span></label>
          <input type="url" class="form-input" id="pub-paper" placeholder="https://doi.org/..." value="${escapeHtml(p.linkPaper)}" />
        </div>
      </div>
      ${isComplete ? `<div class="alert-banner alert-banner-success" style="margin-top:16px; margin-bottom:0;"><div class="alert-icon">${ICONS.checkCircle}</div><div>Data luaran wajib Publikasi Ilmiah telah lengkap dan siap dikirim.</div></div>` : ''}
    `;

    const bind = (id, key) => {
      document.getElementById(id).addEventListener('input', (e) => {
        d.publikasi[key] = e.target.value;
      });
    };
    bind('pub-jenis', 'jenis');
    bind('pub-judul', 'judul');
    bind('pub-jurnal', 'jurnal');
    bind('pub-kategori', 'kategori');
    bind('pub-home', 'linkHome');
    bind('pub-paper', 'linkPaper');
    return;
  }

  if (tab === 'hki') {
    const h = d.hki;
    const isComplete = d.getTabState('hki') === 'complete';
    container.innerHTML = `
      <div class="form-row-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">JENIS HKI <span class="required">*</span></label>
          <select class="form-select" id="hki-jenis">
            <option value="">Pilih jenis HKI...</option>
            ${JENIS_HKI_OPTIONS
              .map((opt) => `<option value="${opt}" ${h.jenis === opt ? 'selected' : ''}>${opt}</option>`)
              .join('')}
          </select>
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
          <input type="date" class="form-input" id="hki-tgl-mohon" value="${escapeHtml(h.tglMohon)}" />
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label-overline">TANGGAL SERTIFIKAT <span class="required">*</span></label>
          <input type="date" class="form-input" id="hki-tgl-sertif" value="${escapeHtml(h.tglSertifikat)}" />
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
          <div class="upload-zone ${h.file ? 'is-valid' : ''}">
            ${
              h.file
                ? `<div class="upload-file-row"><div class="upload-file-info"><div class="file-icon-box" style="color:var(--green-600);">${ICONS.fileText}</div><div><strong>${escapeHtml(h.file.name)}</strong> <span class="badge badge-success">✓ Siap Dikirim</span><div class="form-helper">${formatFileSize(h.file.size)}</div></div></div><div class="upload-actions"><button type="button" class="btn btn-secondary btn-sm" id="hki-file-replace">Ganti Berkas</button><button type="button" class="btn btn-danger-ghost btn-icon" id="hki-file-del">${ICONS.trash}</button></div></div>`
                : `<div class="upload-empty" id="hki-file-trigger"><div style="color:var(--primary-500);margin-bottom:6px;">${ICONS.upload}</div><div style="font-weight:600;">Tarik berkas PDF Sertifikat HKI ke sini atau <span style="color:var(--primary-500);text-decoration:underline;">Pilih Berkas</span></div><div class="form-helper">Format .PDF, Maksimal 5 MB</div></div>`
            }
          </div>
        `
            : `<input type="url" class="form-input" id="hki-link-input" placeholder="https://pdki-indonesia.dgip.go.id/..." value="${escapeHtml(h.link)}" />`
        }
      </div>
      ${isComplete ? `<div class="alert-banner alert-banner-success" style="margin-top:16px; margin-bottom:0;"><div class="alert-icon">${ICONS.checkCircle}</div><div>Data luaran wajib HKI telah lengkap dan siap dikirim.</div></div>` : ''}
    `;

    document.getElementById('hki-jenis').addEventListener('change', (e) => { h.jenis = e.target.value; });
    document.getElementById('hki-nomor').addEventListener('input', (e) => { h.nomor = e.target.value; });
    document.getElementById('hki-tgl-mohon').addEventListener('change', (e) => { h.tglMohon = e.target.value; });
    document.getElementById('hki-tgl-sertif').addEventListener('change', (e) => { h.tglSertifikat = e.target.value; });

    container.querySelectorAll('[data-hki-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        h.mode = btn.dataset.hkiMode;
        renderLaporanAkhirView(document.getElementById('main-content'));
      });
    });

    const hkiFileInput = document.getElementById('hki-file-input');
    hkiFileInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) {
        h.file = { name: f.name, size: f.size, valid: f.name.toLowerCase().endsWith('.pdf') };
        renderLaporanAkhirView(document.getElementById('main-content'));
      }
    });
    document.getElementById('hki-file-trigger')?.addEventListener('click', () => hkiFileInput.click());
    document.getElementById('hki-file-replace')?.addEventListener('click', () => hkiFileInput.click());
    document.getElementById('hki-file-del')?.addEventListener('click', () => {
      h.file = null;
      renderLaporanAkhirView(document.getElementById('main-content'));
    });
    document.getElementById('hki-link-input')?.addEventListener('input', (e) => { h.link = e.target.value; });
    return;
  }

  // Uji Industri OR Bukti Masyarakat (D04-7 & D04-8)
  const targetObj = tab === 'ujiIndustri' ? d.ujiIndustri : d.masyarakat;
  const docLabel = tab === 'ujiIndustri' ? 'DOKUMEN UJI INDUSTRI (FILE / LINK BUKTI PENDUKUNG)' : 'BUKTI PENGGUNAAN DI MASYARAKAT (FILE / LINK)';
  const dropText = tab === 'ujiIndustri' ? 'Tarik berkas PDF Dokumen Uji Industri ke sini atau' : 'Tarik berkas PDF Bukti Penggunaan Masyarakat ke sini atau';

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
        <div class="upload-zone ${targetObj.file ? 'is-valid' : ''}">
          ${
            targetObj.file
              ? `<div class="upload-file-row"><div class="upload-file-info"><div class="file-icon-box" style="color:var(--green-600);">${ICONS.fileText}</div><div><strong>${escapeHtml(targetObj.file.name)}</strong> <span class="badge badge-success">✓ Siap Dikirim</span><div class="form-helper">${formatFileSize(targetObj.file.size)}</div></div></div><div class="upload-actions"><button type="button" class="btn btn-secondary btn-sm" id="peng-file-replace">Ganti Berkas</button><button type="button" class="btn btn-danger-ghost btn-icon" id="peng-file-del">${ICONS.trash}</button></div></div>`
              : `<div class="upload-empty" id="peng-file-trigger"><div style="color:var(--primary-500);margin-bottom:6px;">${ICONS.upload}</div><div style="font-weight:600;">${dropText} <span style="color:var(--primary-500);text-decoration:underline;">Pilih Berkas</span></div><div class="form-helper">Format .PDF, Maksimal 10 MB</div></div>`
          }
        </div>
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
      renderLaporanAkhirView(document.getElementById('main-content'));
    });
  });

  const pengInput = document.getElementById('peng-file-input');
  pengInput?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    if (f) {
      targetObj.file = { name: f.name, size: f.size, valid: f.name.toLowerCase().endsWith('.pdf') };
      renderLaporanAkhirView(document.getElementById('main-content'));
    }
  });
  document.getElementById('peng-file-trigger')?.addEventListener('click', () => pengInput.click());
  document.getElementById('peng-file-replace')?.addEventListener('click', () => pengInput.click());
  document.getElementById('peng-file-del')?.addEventListener('click', () => {
    targetObj.file = null;
    renderLaporanAkhirView(document.getElementById('main-content'));
  });
  document.getElementById('peng-link-input')?.addEventListener('input', (e) => { targetObj.link = e.target.value; });
}

/* ---------- Modal D04-9: Peringatan Luaran Wajib Belum Lengkap ---------- */
function openIncompleteLuaranModal(prop, tabs) {
  const rowsHtml = tabs
    .map((t) => {
      const ok = LaporanAkhirDraft.getTabState(t.key) === 'complete';
      return `
        <div class="checklist-row">
          <span style="display:inline-flex; align-items:center; gap:8px; font-weight:600; color:${ok ? 'var(--blue-800)' : 'var(--red-700)'};">
            <span style="color:${ok ? 'var(--green-500)' : 'var(--red-500)'};">${ok ? ICONS.checkCircle : ICONS.alertTriangle}</span>
            ${escapeHtml(t.label)}
          </span>
          <span class="badge ${ok ? 'badge-success' : 'badge-danger-solid'}">${ok ? 'Lengkap' : 'Belum Lengkap'}</span>
        </div>
      `;
    })
    .join('');

  openModal(
    `
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="color:var(--red-500);">${ICONS.alertTriangle}</span>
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
          <span class="badge badge-success">Siap Dikirim</span>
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
    p.statusProposal = 'Diterima';
    p.statusPenelitian = isAllComplete ? 'Selesai Tuntas' : 'Selesai Tidak Tuntas';
    p.status = isAllComplete ? 'Selesai Tuntas' : 'Selesai Tidak Tuntas';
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
      ? `Berkas laporan akhir & luaran wajib untuk "${prop.judul}" telah tersimpan dan berstatus selesai.`
      : `Laporan akhir untuk "${prop.judul}" tersimpan dengan status Selesai Tidak Tuntas (luaran belum lengkap).`,
    'success'
  );
}
