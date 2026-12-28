/* ==========================================================================
   MAIN APPLICATION & D01 CORE FLOWS — LPPM PORTAL UTBJ BANDUNG (D01 - D05)
   ========================================================================== */

const ICONS = {
  home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  fileEdit: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M10 13h4"/><path d="M10 17h4"/></svg>`,
  flask: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>`,
  clock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  lock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  checkCircle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  helpCircle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  alertTriangle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 4.8L19.53 19H4.47L12 6.8zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>`,
  alertCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  fileText: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  folderEmpty: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  upload: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  send: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------- Toast Notifications (Uniform Bottom-Right) ---------- */
function showToast(title, desc, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">${type === 'danger' ? ICONS.alertCircle : ICONS.checkCircle}</div>
    <div class="toast-content">
      <div class="toast-header-row">
        <p class="toast-title">${escapeHtml(title)}</p>
        <span class="toast-time">Baru saja</span>
      </div>
      <p class="toast-desc">${escapeHtml(desc)}</p>
    </div>
    <button class="toast-close" aria-label="Tutup">${ICONS.close}</button>
  `;
  toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
  container.appendChild(toast);
  setTimeout(() => {
    if (toast.isConnected) toast.remove();
  }, 5500);
}

/* ---------- Generic Modal Controls ---------- */
function openModal(html, maxWidth = '560px') {
  const backdrop = document.getElementById('modal-backdrop');
  const dialog = document.getElementById('modal-dialog');
  dialog.style.maxWidth = maxWidth;
  dialog.innerHTML = html;
  backdrop.classList.add('is-open');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('is-open');
}

/* ---------- Navigation ---------- */
function navigate(route) {
  AppState.route = route;
  document.getElementById('sidebar')?.classList.remove('is-open');
  updateSidebarActive();
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (TestingTracker.isHeatmapVisible) {
    setTimeout(() => TestingTracker.renderHeatmap(), 60);
  }
}

function updateSidebarActive() {
  let activeKey = AppState.route;
  if (activeKey === 'form') activeKey = 'pengajuan';
  if (activeKey === 'laporan-akhir' || activeKey === 'detail-status') activeKey = 'penelitian';
  document.querySelectorAll('.nav-item[data-route]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.route === activeKey);
  });
}

function renderCurrentView() {
  const root = document.getElementById('main-content');
  if (!root) return;

  if (AppState.route === 'beranda') {
    renderBeranda(root);
  } else if (AppState.route === 'pengajuan') {
    renderPengajuanProposal(root);
  } else if (AppState.route === 'form') {
    if (!AppState.form) AppState.createFreshForm('wave-1');
    renderProposalForm(root);
  } else if (AppState.route === 'penelitian') {
    renderPenelitianSaya(root);
  } else if (AppState.route === 'laporan-akhir') {
    renderLaporanAkhirView(root);
  } else if (AppState.route === 'detail-status') {
    renderDetailStatusView(root);
  }
}

/* ==========================================================================
   VIEW 0: BERANDA
   ========================================================================== */
function renderBeranda(root) {
  const openWaves = AppState.simFlags.emptyWaves ? 0 : WAVES.filter((w) => w.status === 'Dibuka').length;
  root.innerHTML = `
    <div class="breadcrumb"><span class="current">Beranda</span></div>

    <div class="page-header">
      <div>
        <h1 class="page-title">Selamat Datang, ${escapeHtml(CURRENT_USER.name)}</h1>
        <p class="page-subtitle">Ringkasan siklus hibah penelitian LPPM UTBJ Bandung tahun akademik 2026/2027.</p>
      </div>
      <div class="academic-year-pill">Tahun Akademik Aktif: 2026/2027</div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Gelombang Dibuka</div>
        <div class="stat-value">${openWaves}</div>
        <div class="form-helper">Batas akhir: 31 Maret 2026</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Draf Proposal Tersimpan</div>
        <div class="stat-value">${AppState.drafts.length}</div>
        <div class="form-helper">Dapat dilanjutkan kapan saja</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Penelitian Saya</div>
        <div class="stat-value">${AppState.proposals.length}</div>
        <div class="form-helper">Usulan, proyek berjalan, &amp; selesai</div>
      </div>
    </div>

    <div class="card">
      <h2 class="card-title">Aksi Cepat Portal LPPM (D01–D05)</h2>
      <p class="page-subtitle" style="margin-top:0; margin-bottom:18px;">
        Ajukan proposal baru (D01), unggah surat kesanggupan (D02), laporan kemajuan (D03), pelaporan akhir &amp; luaran wajib (D04), atau pantau detail status penelitian (D05).
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-home-pengajuan">Buka Pengajuan Proposal →</button>
        <button class="btn btn-secondary" id="btn-home-penelitian">Buka Penelitian Saya</button>
      </div>
    </div>
  `;

  document.getElementById('btn-home-pengajuan').addEventListener('click', () => navigate('pengajuan'));
  document.getElementById('btn-home-penelitian').addEventListener('click', () => navigate('penelitian'));
}

/* ==========================================================================
   VIEW 1: PENGAJUAN PROPOSAL (D01-1, D01-2, D01-2a, D01-3, D01-7)
   ========================================================================== */
function renderPengajuanProposal(root) {
  // D01-1 Empty State (when no waves are open)
  if (AppState.simFlags.emptyWaves) {
    root.innerHTML = `
      <div class="breadcrumb">
        <a data-nav="beranda">Beranda</a> <span>›</span>
        <span class="current">Pengajuan Proposal</span>
      </div>

      <div class="page-header">
        <div>
          <h1 class="page-title">Pengajuan Proposal</h1>
          <p class="page-subtitle">Pilih gelombang pengajuan yang sedang dibuka untuk mulai mengajukan proposal penelitian.</p>
        </div>
        <div class="academic-year-pill">Tahun Akademik Aktif: 2026/2027</div>
      </div>

      <div class="empty-state-card">
        <div class="empty-state-icon">${ICONS.folderEmpty}</div>
        <h2 class="empty-state-title">Belum Ada Gelombang Pengajuan Dibuka</h2>
        <p class="empty-state-desc">
          Saat ini belum terdapat periode hibah penelitian internal yang aktif pada Tahun Akademik 2026/2027. Silakan pantau pengumuman resmi LPPM UTBJ atau tinjau riwayat penelitian Anda.
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btn-empty-restore-waves">Muat Ulang Gelombang</button>
          <button type="button" class="btn btn-secondary" id="btn-empty-to-penelitian">Lihat Penelitian Saya</button>
        </div>
      </div>
    `;
    root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
    document.getElementById('btn-empty-restore-waves').addEventListener('click', () => {
      AppState.simFlags.emptyWaves = false;
      TestingTracker.updateUI();
      renderPengajuanProposal(root);
    });
    document.getElementById('btn-empty-to-penelitian').addEventListener('click', () => navigate('penelitian'));
    return;
  }

  const wavesHtml = WAVES.map((w) => {
    const isOpen = w.status === 'Dibuka';
    return `
      <div class="wave-card ${isOpen ? '' : 'is-closed'}">
        <div class="wave-card-top">
          <div class="wave-title-group">
            <h3 class="wave-title">${escapeHtml(w.name)}</h3>
            <span class="badge badge-dot ${isOpen ? 'badge-success' : 'badge-neutral'}">${escapeHtml(w.status)}</span>
          </div>
          <div class="wave-timer">${ICONS.clock} <span>${escapeHtml(w.sisaWaktu)}</span></div>
        </div>

        <div class="wave-meta-grid">
          <div class="wave-meta-box">
            <div class="wave-meta-label">TANGGAL MULAI:</div>
            <div class="wave-meta-value">${escapeHtml(w.tanggalMulai)}</div>
          </div>
          <div class="wave-meta-box">
            <div class="wave-meta-label">BATAS AKHIR:</div>
            <div class="wave-meta-value">${escapeHtml(w.batasAkhir)}</div>
          </div>
          <div class="wave-meta-box">
            <div class="wave-meta-label">SKEMA TERSEDIA:</div>
            <div class="wave-meta-value">${escapeHtml(w.skemaTersedia)}</div>
          </div>
        </div>

        <div class="wave-card-footer">
          ${isOpen ? '<span></span>' : '<span class="wave-closed-note">Periode pengajuan telah berakhir</span>'}
          <div class="wave-actions">
            <button class="btn btn-secondary btn-unduh-template" data-wave-id="${w.id}">
              ${ICONS.download} Unduh Template
            </button>
            ${
              isOpen
                ? `<button class="btn btn-primary btn-ajukan-proposal" data-wave-id="${w.id}">Ajukan Proposal →</button>`
                : `<button class="btn btn-disabled-solid" disabled>Pengajuan Ditutup</button>`
            }
          </div>
        </div>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="breadcrumb">
      <a data-nav="beranda">Beranda</a> <span>›</span>
      <span class="current">Pengajuan Proposal</span>
    </div>

    <div class="page-header">
      <div>
        <h1 class="page-title">Pengajuan Proposal</h1>
        <p class="page-subtitle">Pilih gelombang pengajuan yang sedang dibuka untuk mulai mengajukan proposal penelitian.</p>
      </div>
      <div class="academic-year-pill">Tahun Akademik Aktif: 2026/2027</div>
    </div>

    <div class="section-header">
      <div class="section-title-group">
        <h2 class="section-title">Daftar Gelombang Pengajuan</h2>
        <span class="badge badge-count">${WAVES.length} Gelombang</span>
      </div>
    </div>

    <div class="wave-list">${wavesHtml}</div>

    <div class="section-header" style="margin-top: 28px;">
      <div class="section-title-group">
        <h2 class="section-title">Draf Proposal Saya</h2>
        <span class="badge badge-count" id="draft-count-badge">${AppState.drafts.length} Draf</span>
      </div>
      <div class="input-with-icon" style="width: 260px;">
        <span class="input-icon">${ICONS.search}</span>
        <input type="text" id="draft-search-input" class="form-input" placeholder="Cari judul draf..." value="${escapeHtml(AppState.draftSearch)}" />
      </div>
    </div>

    <div class="table-wrapper" id="drafts-table-container"></div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  root.querySelectorAll('.btn-unduh-template').forEach((btn) => {
    btn.addEventListener('click', () => openTemplateModal(btn.dataset.waveId));
  });
  root.querySelectorAll('.btn-ajukan-proposal').forEach((btn) => {
    btn.addEventListener('click', () => {
      AppState.createFreshForm(btn.dataset.waveId);
      navigate('form');
    });
  });

  document.getElementById('draft-search-input').addEventListener('input', (e) => {
    AppState.draftSearch = e.target.value;
    AppState.draftPage = 1;
    renderDraftsTable();
  });

  renderDraftsTable();
}

function renderDraftsTable() {
  const container = document.getElementById('drafts-table-container');
  const countBadge = document.getElementById('draft-count-badge');
  if (!container) return;

  const q = AppState.draftSearch.trim().toLowerCase();
  const sourceDrafts = AppState.simFlags.emptyDrafts ? [] : AppState.drafts;
  const filtered = sourceDrafts.filter(
    (d) => d.judul.toLowerCase().includes(q) || d.skemaShort.toLowerCase().includes(q) || d.waveShort.toLowerCase().includes(q)
  );

  if (countBadge) countBadge.textContent = `${sourceDrafts.length} Draf`;

  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (AppState.draftPage > totalPages) AppState.draftPage = totalPages;

  const startIdx = (AppState.draftPage - 1) * perPage;
  const pageItems = filtered.slice(startIdx, startIdx + perPage);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="padding:44px 24px; text-align:center;">
        <div class="empty-state-icon" style="width:52px; height:52px; margin-bottom:12px;">${ICONS.folderEmpty}</div>
        <h3 style="margin:0 0 6px; font-size:16px; font-weight:700; color:var(--blue-800);">
          ${q ? 'Draf Tidak Ditemukan' : 'Belum Ada Draf Proposal Tersimpan'}
        </h3>
        <p style="margin:0 auto 18px; max-width:420px; font-size:13px; color:var(--blue-400);">
          ${
            q
              ? `Tidak ditemukan draf proposal yang cocok dengan kata kunci "${escapeHtml(q)}".`
              : 'Draf proposal yang Anda simpan sementara saat mengisi formulir akan muncul di sini.'
          }
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          ${
            q
              ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-reset-draft-search">Reset Pencarian</button>`
              : `<button type="button" class="btn btn-primary btn-sm" id="btn-empty-draft-new">+ Mulai Ajukan Proposal</button>`
          }
          ${
            AppState.simFlags.emptyDrafts
              ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-restore-drafts-sim">Tampilkan Data Draf Demo</button>`
              : ''
          }
        </div>
      </div>
    `;
    document.getElementById('btn-reset-draft-search')?.addEventListener('click', () => {
      AppState.draftSearch = '';
      const inp = document.getElementById('draft-search-input');
      if (inp) inp.value = '';
      renderDraftsTable();
    });
    document.getElementById('btn-empty-draft-new')?.addEventListener('click', () => {
      AppState.createFreshForm('wave-1');
      navigate('form');
    });
    document.getElementById('btn-restore-drafts-sim')?.addEventListener('click', () => {
      AppState.simFlags.emptyDrafts = false;
      TestingTracker.updateUI();
      renderDraftsTable();
    });
    return;
  }

  const rowsHtml = pageItems
    .map(
      (d) => `
      <tr>
        <td style="font-weight:700; min-width:240px; max-width:340px;">${escapeHtml(d.judul)}</td>
        <td class="cell-nowrap" style="color:var(--blue-500);">
          <div style="font-weight:600; color:var(--blue-800);">${escapeHtml(d.waveShort)}</div>
          <div style="font-size:12px; color:var(--gray-700);">Skema ${escapeHtml(d.skemaShort)}</div>
        </td>
        <td class="cell-nowrap" style="min-width:140px;"><span class="badge badge-neutral badge-rect">Langkah ${d.step} dari 3</span></td>
        <td class="cell-nowrap" style="color:var(--blue-400);">${escapeHtml(d.updatedAt)}</td>
        <td class="cell-actions">
          <div class="action-cell-group">
            <button class="btn btn-danger-ghost btn-icon btn-delete-draft" data-draft-id="${d.id}" title="Hapus Draf">${ICONS.trash}</button>
            <button class="btn btn-primary btn-sm btn-resume-draft" data-draft-id="${d.id}">Lanjutkan Isi →</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');

  let pagesHtml = '';
  for (let p = 1; p <= totalPages; p++) {
    pagesHtml += `<button class="page-btn ${p === AppState.draftPage ? 'is-active' : ''}" data-draft-page="${p}">${p}</button>`;
  }

  container.innerHTML = `
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th style="text-align:left;">Judul Proposal</th>
            <th style="text-align:left;">Gelombang &amp; Skema</th>
            <th style="text-align:left; min-width:140px;">Progres</th>
            <th style="text-align:left;">Terakhir Disimpan</th>
            <th style="text-align:right;">Aksi</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="table-footer">
      <span>Menampilkan ${startIdx + 1}–${startIdx + pageItems.length} dari ${filtered.length} draf</span>
      <div class="pagination">
        <button class="page-btn" id="draft-prev" ${AppState.draftPage === 1 ? 'disabled' : ''}>‹ Sebelumnya</button>
        ${pagesHtml}
        <button class="page-btn" id="draft-next" ${AppState.draftPage === totalPages ? 'disabled' : ''}>Berikutnya ›</button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-resume-draft').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (AppState.loadDraftIntoForm(btn.dataset.draftId)) navigate('form');
    });
  });
  container.querySelectorAll('.btn-delete-draft').forEach((btn) => {
    btn.addEventListener('click', () => openDeleteDraftModal(btn.dataset.draftId));
  });
  container.querySelectorAll('[data-draft-page]').forEach((btn) => {
    btn.addEventListener('click', () => { AppState.draftPage = Number(btn.dataset.draftPage); renderDraftsTable(); });
  });
  document.getElementById('draft-prev')?.addEventListener('click', () => { if (AppState.draftPage > 1) { AppState.draftPage--; renderDraftsTable(); } });
  document.getElementById('draft-next')?.addEventListener('click', () => { if (AppState.draftPage < totalPages) { AppState.draftPage++; renderDraftsTable(); } });
}

/* ---------- Modal D01-3: Unduh Template Proposal ---------- */
function openTemplateModal(waveId) {
  const wave = WAVES.find((w) => w.id === waveId) || WAVES[0];
  const itemsHtml = TEMPLATES.map(
    (tpl) => `
      <div class="template-item">
        <div class="template-info">
          <div class="template-icon">${ICONS.fileText}</div>
          <div>
            <div class="template-name-row">
              <span class="template-name">${escapeHtml(tpl.title)}</span>
              <span class="template-meta">${tpl.format} • ${tpl.size}</span>
            </div>
            <div class="template-luaran">Luaran Wajib: ${escapeHtml(tpl.luaran)}</div>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm btn-dl-tpl" data-tpl-id="${tpl.id}">${ICONS.download} Unduh</button>
      </div>
    `
  ).join('');

  openModal(`
    <div class="modal-header">
      <div>
        <h3 class="modal-title">Unduh Template Proposal</h3>
        <p class="modal-subtitle">${escapeHtml(wave.name)}</p>
      </div>
      <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <div class="template-list">${itemsHtml}</div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" id="modal-close-btn">Tutup</button>
    </div>
  `);

  document.getElementById('modal-close-x').addEventListener('click', closeModal);
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.querySelectorAll('.btn-dl-tpl').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = TEMPLATES.find((t) => t.id === btn.dataset.tplId);
      if (!tpl) return;
      triggerTextDownload(tpl.filename, `TEMPLATE PROPOSAL LPPM UTBJ BANDUNG\nGelombang: ${wave.name}\nSkema: ${tpl.title}\nLuaran Wajib: ${tpl.luaran}`);
      showToast('Template Berhasil Diunduh', `${tpl.filename} (${tpl.size}) siap digunakan.`);
    });
  });
}

function triggerTextDownload(filename, content) {
  const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function openDeleteDraftModal(draftId) {
  const draft = AppState.drafts.find((d) => d.id === draftId);
  if (!draft) return;

  openModal(
    `
    <div class="modal-header">
      <div>
        <h3 class="modal-title">Hapus Draf Proposal?</h3>
        <p class="modal-subtitle">Tindakan ini tidak dapat dibatalkan.</p>
      </div>
      <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p style="margin:0; color:var(--blue-500);">Anda yakin ingin menghapus draf <strong>"${escapeHtml(draft.judul)}"</strong>?</p>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" id="modal-cancel">Batal</button>
      <button class="btn btn-danger" id="modal-confirm-del">Ya, Hapus Draf</button>
    </div>
  `,
    '440px'
  );

  document.getElementById('modal-close-x').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-confirm-del').addEventListener('click', () => {
    AppState.deleteDraft(draftId);
    closeModal();
    renderDraftsTable();
    showToast('Draf Dihapus', 'Draf proposal telah dihapus dari daftar Anda.');
  });
}

/* ==========================================================================
   VIEW 2: FORMULIR PENGAJUAN PROPOSAL (D01-4 s.d. D01-12 + REVIEWER FEEDBACK)
   ========================================================================== */
function evaluateTeamCompliance(team) {
  const totalOrang = team.length;
  const dosenCount = team.filter((m) => m.role === 'Anggota Dosen').length;
  const mhsCount = team.filter((m) => m.role === 'Anggota Mahasiswa').length;
  const totalAnggota = dosenCount + mhsCount;
  const meetsMin = totalOrang >= 2; // SRS Catatan 1: minimal 2 orang (1 Ketua Dosen + min. 1 Anggota Dosen/Mahasiswa)
  return {
    totalOrang,
    dosenCount,
    mhsCount,
    totalAnggota,
    meetsMin,
    isValid: meetsMin
  };
}

function renderProposalForm(root) {
  const f = AppState.form;
  const s = f.step;

  const stepCircle = (num) => (s > num ? ICONS.check : String(num));
  const stepClass = (num) => (s === num ? 'is-active' : s > num ? 'is-completed' : '');

  root.innerHTML = `
    <div class="breadcrumb">
      <a data-nav="beranda">Beranda</a> <span>›</span>
      <a data-nav="pengajuan">Pengajuan Proposal</a> <span>›</span>
      <span class="current">Formulir Pengajuan Proposal</span>
    </div>

    <div class="page-header no-border">
      <div>
        <h1 class="page-title">Formulir Pengajuan Proposal</h1>
        <p class="page-subtitle">${escapeHtml(f.waveName)} • Dibuka hingga ${escapeHtml(f.waveDeadlineLong)}</p>
      </div>
    </div>

    <div class="stepper-card">
      <div class="step-item ${stepClass(1)}">
        <span class="step-circle">${stepCircle(1)}</span>
        <span class="step-label">1. Identitas &amp; Tim</span>
      </div>
      <div class="step-line ${s > 1 ? 'is-completed' : ''}"></div>
      <div class="step-item ${stepClass(2)}">
        <span class="step-circle">${stepCircle(2)}</span>
        <span class="step-label">2. Anggaran Dana</span>
      </div>
      <div class="step-line ${s > 2 ? 'is-completed' : ''}"></div>
      <div class="step-item ${stepClass(3)}">
        <span class="step-circle">${stepCircle(3)}</span>
        <span class="step-label">3. Luaran &amp; Berkas</span>
      </div>
    </div>

    <div id="form-step-body"></div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  root.querySelector('[data-nav="pengajuan"]').addEventListener('click', () => navigate('pengajuan'));

  const stepBody = document.getElementById('form-step-body');
  if (s === 1) renderFormStep1(stepBody);
  else if (s === 2) renderFormStep2(stepBody);
  else renderFormStep3(stepBody);
}

/* ---------- STEP 1: IDENTITAS & TIM (D01-4, D01-4a, D01-8 + REVIEWER FIXES) ---------- */
function renderFormStep1(container) {
  const f = AppState.form;
  const wordCount = countWords(f.deskripsi);
  const teamCheck = evaluateTeamCompliance(f.team);
  const errorEntries = Object.values(f.errors);

  const summaryAlertHtml =
    errorEntries.length > 0
      ? `
    <div class="alert-banner alert-banner-danger">
      <div class="alert-icon">${ICONS.alertTriangle}</div>
      <div>
        <p class="alert-title">Data Step 1 Belum Sesuai — Terdapat ${errorEntries.length} Bagian yang Perlu Diperbaiki</p>
        <ul class="alert-list">
          ${errorEntries.map((msg) => `<li>${escapeHtml(msg)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `
      : '';

  const teamRows = f.team
    .map((m, idx) => {
      const idLabel = m.role === 'Anggota Mahasiswa' ? 'NIM' : 'NIDN';
      const detail = m.jabatan && m.role !== 'Anggota Mahasiswa' ? ` • ${escapeHtml(m.jabatan)}` : '';
      return `
        <tr>
          <td style="font-weight:${m.locked ? '700' : '500'}; white-space:nowrap;">
            ${m.locked ? `<span style="display:inline-flex;align-items:center;gap:6px; color:var(--primary-700);">${ICONS.lock} ${escapeHtml(m.role)}</span>` : escapeHtml(m.role)}
          </td>
          <td>
            <strong>${escapeHtml(m.name)}</strong>${detail}
            <span style="color:var(--gray-700);">(${idLabel}: ${escapeHtml(m.id)})</span>
          </td>
          <td>${escapeHtml(m.prodi)}</td>
          <td style="text-align:center;">
            ${
              m.locked
                ? `<span style="color:var(--gray-600);" title="Ketua peneliti tidak dapat dihapus">${ICONS.lock}</span>`
                : `<button class="btn btn-danger-ghost btn-icon btn-remove-member" data-idx="${idx}" title="Hapus Anggota">${ICONS.trash}</button>`
            }
          </td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    ${summaryAlertHtml}

    <div class="form-section-stack">
      <div class="card">
        <h2 class="card-title">1. Identitas Penelitian</h2>

        <div class="form-group">
          <label class="form-label" for="input-judul">Judul Penelitian <span class="required">*</span></label>
          <input
            type="text"
            id="input-judul"
            class="form-input ${f.errors.judul ? 'is-error' : ''}"
            placeholder="Masukkan judul lengkap proposal penelitian..."
            value="${escapeHtml(f.judul)}"
          />
          <div id="err-judul">
            ${f.errors.judul ? `<div class="form-error">${ICONS.alertTriangle} ${escapeHtml(f.errors.judul)}</div>` : ''}
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="input-skema">Skema Penelitian <span class="required">*</span></label>
            <select id="input-skema" class="form-select">
              ${Object.keys(SKEMA_LUARAN)
                .map((sk) => `<option value="${sk}" ${f.skema === sk ? 'selected' : ''}>${sk}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="input-bidang">Bidang Penelitian <span class="required">*</span></label>
            <select id="input-bidang" class="form-select">
              ${BIDANG_OPTIONS.map((bd) => `<option value="${bd}" ${f.bidang === bd ? 'selected' : ''}>${bd}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="form-group" style="margin-top:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <label class="form-label" for="input-deskripsi">Deskripsi Singkat <span class="required">*</span></label>
            <span class="form-helper" id="word-counter" style="${wordCount > 300 ? 'color:var(--red-600);font-weight:700;' : ''}">${wordCount} / 300 kata</span>
          </div>
          <textarea
            id="input-deskripsi"
            class="form-textarea ${f.errors.deskripsi ? 'is-error' : ''}"
            placeholder="Tuliskan ringkasan latar belakang, tujuan, dan urgensi penelitian (maks. 300 kata)..."
          >${escapeHtml(f.deskripsi)}</textarea>
          <div id="err-deskripsi">
            ${f.errors.deskripsi ? `<div class="form-error">${ICONS.alertTriangle} ${escapeHtml(f.errors.deskripsi)}</div>` : ''}
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
          <h2 class="card-title" style="margin:0;">2. Tim Peneliti</h2>
          <span class="badge ${teamCheck.isValid ? 'badge-success' : 'badge-danger'}">
            ${teamCheck.isValid ? '✓ Komposisi Tim Sesuai Pedoman' : '▲ Komposisi Tim Belum Sesuai'}
          </span>
        </div>

        <!-- Kesesuaian Tim Peneliti (Sesuai SRS Catatan 1: minimal 2 orang, Ketua = Dosen, Anggota = Dosen atau Mahasiswa) -->
        <div class="team-compliance-bar ${teamCheck.isValid ? 'is-valid' : f.errors.team ? 'is-invalid' : ''}">
          <div>
            <div style="font-size:12px; font-weight:700; color:var(--blue-800); margin-bottom:4px;">Ketentuan Tim Peneliti (SRS):</div>
            <div class="team-rule-chips">
              <span class="badge badge-success">✓ Ketua Peneliti (Dosen)</span>
              <span class="badge ${teamCheck.meetsMin ? 'badge-success' : 'badge-danger'}">
                ${teamCheck.meetsMin ? '✓' : '✕'} Minimal 2 Orang (${teamCheck.totalOrang} orang)
              </span>
              <span class="badge badge-neutral">
                Anggota: ${teamCheck.dosenCount} Dosen • ${teamCheck.mhsCount} Mahasiswa
              </span>
            </div>
          </div>
        </div>

        <div class="table-wrapper" style="margin-bottom:14px;">
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Peran</th>
                  <th>Nama &amp; NIDN / NIM</th>
                  <th>Program Studi</th>
                  <th style="text-align:center; width:80px;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${teamRows}
                ${
                  f.team.length < 2
                    ? `<tr><td colspan="4" style="text-align:center; padding:18px; color:var(--gray-700); background:var(--gray-50); font-size:13px;">Belum ada anggota tim ditambahkan. Klik <strong>+ Tambah Anggota</strong> untuk memenuhi syarat minimal 2 orang.</td></tr>`
                    : ''
                }
              </tbody>
            </table>
          </div>
        </div>
        ${f.errors.team ? `<div class="form-error" style="margin-bottom:12px;">${ICONS.alertTriangle} ${escapeHtml(f.errors.team)}</div>` : ''}
        <button class="btn btn-secondary btn-sm" id="btn-open-add-member">+ Tambah Anggota</button>
      </div>
    </div>

    <div class="form-actions-bar">
      <button class="btn btn-secondary" id="btn-form-cancel">Batal</button>
      <div class="form-actions-right">
        <button class="btn btn-secondary" id="btn-save-draft">Simpan Draf</button>
        <button class="btn btn-primary" id="btn-step1-next" ${f.judul.trim() && f.deskripsi.trim() && wordCount <= 300 && teamCheck.isValid ? '' : 'disabled'}>Selanjutnya →</button>
      </div>
    </div>
  `;

  const judulEl = document.getElementById('input-judul');
  const descEl = document.getElementById('input-deskripsi');
  const step1NextBtn = document.getElementById('btn-step1-next');

  const syncStep1NextState = () => {
    const wc = countWords(f.deskripsi);
    const tc = evaluateTeamCompliance(f.team);
    step1NextBtn.disabled = !(f.judul.trim() && f.deskripsi.trim() && wc <= 300 && tc.isValid);
  };

  judulEl.addEventListener('input', (e) => {
    f.judul = e.target.value;
    if (f.judul.trim() && f.errors.judul) {
      delete f.errors.judul;
      judulEl.classList.remove('is-error');
      document.getElementById('err-judul').innerHTML = '';
    }
    syncStep1NextState();
  });

  document.getElementById('input-skema').addEventListener('change', (e) => { f.skema = e.target.value; });
  document.getElementById('input-bidang').addEventListener('change', (e) => { f.bidang = e.target.value; });

  descEl.addEventListener('input', (e) => {
    f.deskripsi = e.target.value;
    const wc = countWords(f.deskripsi);
    const counter = document.getElementById('word-counter');
    counter.textContent = `${wc} / 300 kata`;
    counter.style.color = wc > 300 ? 'var(--red-600)' : '';
    if (f.deskripsi.trim() && wc <= 300 && f.errors.deskripsi) {
      delete f.errors.deskripsi;
      descEl.classList.remove('is-error');
      document.getElementById('err-deskripsi').innerHTML = '';
    }
    syncStep1NextState();
  });

  document.getElementById('btn-open-add-member').addEventListener('click', openAddMemberModal);
  container.querySelectorAll('.btn-remove-member').forEach((btn) => {
    btn.addEventListener('click', () => {
      const removed = f.team.splice(Number(btn.dataset.idx), 1)[0];
      renderProposalForm(document.getElementById('main-content'));
      showToast('Anggota Dihapus', `${removed.name} dikeluarkan dari tim peneliti.`);
    });
  });

  document.getElementById('btn-form-cancel').addEventListener('click', () => {
    AppState.form = null;
    navigate('pengajuan');
  });

  document.getElementById('btn-save-draft').addEventListener('click', handleSaveDraft);

  document.getElementById('btn-step1-next').addEventListener('click', () => {
    f.errors = {};
    const wc = countWords(f.deskripsi);
    const tc = evaluateTeamCompliance(f.team);

    if (!f.judul.trim()) f.errors.judul = 'Judul penelitian wajib diisi.';
    if (!f.deskripsi.trim()) f.errors.deskripsi = 'Deskripsi Singkat wajib diisi.';
    else if (wc > 300) f.errors.deskripsi = `Deskripsi Singkat melebihi batas maksimal 300 kata (${wc} kata).`;

    if (!tc.meetsMin) {
      f.errors.team = 'Tim peneliti wajib beranggotakan minimal 2 orang (Ketua Dosen + minimal 1 Anggota Dosen atau Mahasiswa).';
    }

    if (Object.keys(f.errors).length > 0) {
      TestingTracker.logError();
      renderProposalForm(document.getElementById('main-content'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    f.step = 2;
    renderProposalForm(document.getElementById('main-content'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Modal D01-4a: Tambah Anggota Tim Peneliti ---------- */
function openAddMemberModal() {
  let selectedRole = 'Anggota Dosen';
  let foundPerson = null;
  let searchErr = '';

  const renderModalContent = () => {
    const samples = ACADEMIC_DIRECTORY.filter((p) => p.type === selectedRole);
    const idFieldLabel = selectedRole === 'Anggota Mahasiswa' ? 'NIM' : 'NIDN';

    openModal(
      `
      <div class="modal-header">
        <div><h3 class="modal-title">Tambah Anggota Tim Peneliti</h3></div>
        <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">Peran Anggota <span class="required">*</span></label>
          <div class="segmented-group">
            <button type="button" class="segmented-option ${selectedRole === 'Anggota Dosen' ? 'is-active' : ''}" data-role="Anggota Dosen">
              <span class="radio-dot"></span> Anggota Dosen
            </button>
            <button type="button" class="segmented-option ${selectedRole === 'Anggota Mahasiswa' ? 'is-active' : ''}" data-role="Anggota Mahasiswa">
              <span class="radio-dot"></span> Anggota Mahasiswa
            </button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="lookup-id-input">Cari Berdasarkan NIDN / NIM <span class="required">*</span></label>
          <div class="lookup-search-row">
            <input type="text" id="lookup-id-input" class="form-input ${searchErr ? 'is-error' : ''}" placeholder="Masukkan ${idFieldLabel}..." value="${foundPerson ? escapeHtml(foundPerson.id) : ''}" />
            <button type="button" class="btn btn-primary" id="btn-do-lookup" style="padding:0 20px;">Cari</button>
          </div>
          ${searchErr ? `<div class="form-error">${ICONS.alertTriangle} ${escapeHtml(searchErr)}</div>` : ''}
          <div class="sample-chips">
            <span class="form-helper">Contoh ${idFieldLabel}:</span>
            ${samples.map((s) => `<button type="button" class="sample-chip" data-sample-id="${s.id}">${s.id} (${s.name.split(',')[0]})</button>`).join('')}
          </div>
        </div>

        ${
          foundPerson
            ? `
          <div class="lookup-result-card">
            <div class="lookup-result-header">${ICONS.checkCircle} DATA AKADEMIK DITEMUKAN</div>
            <dl class="lookup-dl">
              <dt>Nama Lengkap</dt><dd>${escapeHtml(foundPerson.name)}</dd>
              <dt>${idFieldLabel}</dt><dd>${escapeHtml(foundPerson.id)}</dd>
              ${selectedRole === 'Anggota Dosen' ? `<dt>Jabatan Fungsional</dt><dd>${escapeHtml(foundPerson.jabatan)}</dd>` : ''}
              <dt>Program Studi</dt><dd>${escapeHtml(foundPerson.prodi)}</dd>
            </dl>
          </div>
        `
            : ''
        }
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" id="modal-cancel">Batal</button>
        <button type="button" class="btn btn-primary" id="btn-confirm-add-member" ${foundPerson ? '' : 'disabled'}>+ Tambahkan ke Tim</button>
      </div>
    `,
      '500px'
    );

    const inputEl = document.getElementById('lookup-id-input');
    const runSearch = (queryVal) => {
      const q = (queryVal ?? inputEl.value).trim();
      searchErr = '';
      if (!q) {
        foundPerson = null;
        searchErr = `Silakan masukkan ${idFieldLabel} terlebih dahulu.`;
        TestingTracker.logError();
        renderModalContent();
        return;
      }
      const match = ACADEMIC_DIRECTORY.find((p) => p.id === q && p.type === selectedRole);
      if (!match) {
        foundPerson = null;
        searchErr = `Data ${selectedRole.toLowerCase()} dengan ${idFieldLabel} "${q}" tidak ditemukan.`;
        TestingTracker.logError();
        renderModalContent();
        document.getElementById('lookup-id-input').value = q;
        return;
      }
      if (AppState.form.team.some((m) => m.id === match.id)) {
        foundPerson = null;
        searchErr = `${match.name} sudah terdaftar di dalam tim peneliti.`;
        TestingTracker.logError();
        renderModalContent();
        document.getElementById('lookup-id-input').value = q;
        return;
      }
      foundPerson = match;
      renderModalContent();
    };

    document.getElementById('modal-close-x').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('btn-do-lookup').addEventListener('click', () => runSearch());
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runSearch(); } });
    document.querySelectorAll('.segmented-option').forEach((btn) => {
      btn.addEventListener('click', () => { selectedRole = btn.dataset.role; foundPerson = null; searchErr = ''; renderModalContent(); });
    });
    document.querySelectorAll('.sample-chip').forEach((chip) => {
      chip.addEventListener('click', () => runSearch(chip.dataset.sampleId));
    });
    document.getElementById('btn-confirm-add-member').addEventListener('click', () => {
      if (!foundPerson) return;
      AppState.form.team.push({
        id: foundPerson.id,
        role: foundPerson.type,
        name: foundPerson.name,
        jabatan: foundPerson.jabatan,
        prodi: foundPerson.prodi,
        locked: false
      });
      delete AppState.form.errors.team;
      closeModal();
      renderProposalForm(document.getElementById('main-content'));
      showToast('Anggota Ditambahkan', `${foundPerson.name} berhasil masuk ke tim peneliti.`);
    });
  };

  renderModalContent();
}

/* ---------- STEP 2: ANGGARAN DANA (D01-5 & D01-9) ---------- */
function evaluateBudget(hr, nonHr) {
  const total = hr + nonHr;
  if (total <= 0) return { total: 0, hrPct: 0, nonHrPct: 0, maxHR: 0, minNonHR: 0, isValid: false, isEmpty: true };
  const hrPct = Math.round((hr / total) * 100);
  const nonHrPct = 100 - hrPct;
  const maxHR = Math.floor(total * 0.3);
  const minNonHR = Math.ceil(total * 0.7);
  const isValid = hr <= total * 0.300001 && nonHr >= total * 0.699999;
  return { total, hrPct, nonHrPct, maxHR, minNonHR, isValid, isEmpty: false };
}

function renderFormStep2(container) {
  const f = AppState.form;

  container.innerHTML = `
    <div id="step2-alert-slot"></div>

    <div class="card">
      <h2 class="card-title">Anggaran Dana Penelitian</h2>
      <hr class="card-divider" style="margin-top:0;" />

      <div class="form-row-2">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label" for="input-hr">Dana Honorarium (HR) <span class="required">*</span></label>
          <input type="text" inputmode="numeric" id="input-hr" class="form-input" placeholder="Rp 0" value="${formatRupiah(f.danaHR)}" />
          <div id="hr-feedback"></div>
        </div>

        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label" for="input-nonhr">Dana Non-HR (Operasional &amp; Bahan) <span class="required">*</span></label>
          <input type="text" inputmode="numeric" id="input-nonhr" class="form-input" placeholder="Rp 0" value="${formatRupiah(f.danaNonHR)}" />
          <div id="nonhr-feedback"></div>
        </div>
      </div>

      <div class="budget-summary-box" id="budget-summary-box">
        <div class="budget-total" id="budget-total-text">Total Usulan Anggaran: Rp 0</div>
        <div id="budget-badge-slot"></div>
      </div>
    </div>

    <div class="form-actions-bar">
      <button class="btn btn-secondary" id="btn-step2-prev">← Sebelumnya</button>
      <div class="form-actions-right">
        <button class="btn btn-secondary" id="btn-save-draft">Simpan Draf</button>
        <button class="btn btn-primary" id="btn-step2-next">Selanjutnya →</button>
      </div>
    </div>
  `;

  const hrInput = document.getElementById('input-hr');
  const nonHrInput = document.getElementById('input-nonhr');
  const nextBtn = document.getElementById('btn-step2-next');
  let lastLoggedInvalid = false;

  const updateBudgetUI = () => {
    const res = evaluateBudget(f.danaHR, f.danaNonHR);
    const alertSlot = document.getElementById('step2-alert-slot');
    const hrFb = document.getElementById('hr-feedback');
    const nonHrFb = document.getElementById('nonhr-feedback');
    const box = document.getElementById('budget-summary-box');
    const totalEl = document.getElementById('budget-total-text');
    const badgeSlot = document.getElementById('budget-badge-slot');

    totalEl.textContent = `Total Usulan Anggaran: ${formatRupiah(res.total)}`;

    if (res.isEmpty) {
      alertSlot.innerHTML = '';
      hrInput.classList.remove('is-error');
      nonHrInput.classList.remove('is-error');
      box.className = 'budget-summary-box';
      hrFb.innerHTML = `<span class="form-helper">Maksimal 30% dari total usulan</span>`;
      nonHrFb.innerHTML = `<span class="form-helper">Minimal 70% dari total usulan</span>`;
      badgeSlot.innerHTML = `<span class="badge badge-neutral">Belum Diisi</span>`;
      nextBtn.disabled = true;
      lastLoggedInvalid = false;
    } else if (res.isValid) {
      alertSlot.innerHTML = '';
      hrInput.classList.remove('is-error');
      nonHrInput.classList.remove('is-error');
      box.className = 'budget-summary-box is-valid';
      hrFb.innerHTML = `<span class="form-helper">Maksimal 30% dari total usulan</span>`;
      nonHrFb.innerHTML = `<span class="form-helper">Minimal 70% dari total usulan</span>`;
      badgeSlot.innerHTML = `<span class="badge badge-success">✓ Komposisi Valid (${res.hrPct}% HR / ${res.nonHrPct}% Non-HR)</span>`;
      nextBtn.disabled = false;
      lastLoggedInvalid = false;
    } else {
      alertSlot.innerHTML = `
        <div class="alert-banner alert-banner-danger">
          <div class="alert-icon">${ICONS.alertTriangle}</div>
          <div>
            <p class="alert-title">Komposisi Anggaran Belum Sesuai Pedoman LPPM</p>
            <div style="font-size:12px;">Dana Honorarium maksimal 30% (${formatRupiah(res.maxHR)}) dan Dana Non-HR minimal 70% (${formatRupiah(res.minNonHR)}) dari total usulan.</div>
          </div>
        </div>
      `;
      hrInput.classList.add('is-error');
      nonHrInput.classList.add('is-error');
      box.className = 'budget-summary-box is-invalid';
      hrFb.innerHTML = `<div class="form-error">${ICONS.alertTriangle} Dana Honorarium melebihi batas maksimal 30% (maks. ${formatRupiah(res.maxHR)})</div>`;
      nonHrFb.innerHTML = `<div class="form-error">${ICONS.alertTriangle} Dana Non-HR kurang dari batas minimal 70% (min. ${formatRupiah(res.minNonHR)})</div>`;
      badgeSlot.innerHTML = `<span class="badge badge-danger-solid">${ICONS.alertTriangle} Komposisi Tidak Valid (${res.hrPct}% HR / ${res.nonHrPct}% Non-HR)</span>`;
      nextBtn.disabled = true;
      if (!lastLoggedInvalid) {
        TestingTracker.logError();
        lastLoggedInvalid = true;
      }
    }
  };

  hrInput.addEventListener('focus', (e) => { if (f.danaHR === 0) e.target.select(); });
  nonHrInput.addEventListener('focus', (e) => { if (f.danaNonHR === 0) e.target.select(); });

  hrInput.addEventListener('input', (e) => {
    const val = parseRupiah(e.target.value);
    f.danaHR = val;
    e.target.value = formatRupiah(val);
    updateBudgetUI();
  });

  nonHrInput.addEventListener('input', (e) => {
    const val = parseRupiah(e.target.value);
    f.danaNonHR = val;
    e.target.value = formatRupiah(val);
    updateBudgetUI();
  });

  document.getElementById('btn-step2-prev').addEventListener('click', () => { f.step = 1; renderProposalForm(document.getElementById('main-content')); });
  document.getElementById('btn-save-draft').addEventListener('click', handleSaveDraft);
  nextBtn.addEventListener('click', () => {
    if (!evaluateBudget(f.danaHR, f.danaNonHR).isValid) return;
    f.step = 3;
    renderProposalForm(document.getElementById('main-content'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateBudgetUI();
}

/* ---------- STEP 3: LUARAN & BERKAS (D01-6, D01-10, D01-11, D01-12) ---------- */
function renderFormStep3(container) {
  const f = AppState.form;
  const luaranList = SKEMA_LUARAN[f.skema] || SKEMA_LUARAN['Penelitian Terapan'];
  const file = f.file;
  const isFileValid = Boolean(file && file.valid);

  let dropzoneInner = '';
  let dropzoneClass = 'upload-zone';
  let fileErrorHtml = '';

  if (!file) {
    dropzoneInner = `
      <div class="upload-empty" id="upload-trigger-area">
        <div style="color:var(--primary-500); margin-bottom:8px;">${ICONS.upload}</div>
        <div style="font-weight:600; color:var(--blue-800); margin-bottom:4px;">
          Tarik berkas PDF Proposal ke sini atau <span style="color:var(--primary-500); text-decoration:underline;">Pilih Berkas</span>
        </div>
        <div class="form-helper">Format .PDF, Maksimal 10 MB</div>
      </div>
    `;
  } else if (file.valid) {
    dropzoneClass += ' is-valid';
    dropzoneInner = `
      <div class="upload-file-row">
        <div class="upload-file-info">
          <div class="file-icon-box" style="color:var(--green-600); border-color:var(--green-200);">${ICONS.fileText}</div>
          <div>
            <span style="font-weight:700; color:var(--blue-800);">${escapeHtml(file.name)}</span>
            <span style="color:var(--gray-700); margin-left:4px;">(${formatFileSize(file.size)})</span>
          </div>
          <span class="badge badge-success">✓ Siap Dikirim</span>
        </div>
        <div class="upload-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-replace-file">Ganti Berkas</button>
          <button type="button" class="btn btn-danger-ghost btn-icon" id="btn-delete-file" title="Hapus Berkas">${ICONS.trash}</button>
        </div>
      </div>
    `;
  } else {
    dropzoneClass += ' is-error';
    const badgeLabel = file.errorType === 'size' ? 'Ukuran Melebihi 10 MB' : 'Format Tidak Valid';
    const errMsg =
      file.errorType === 'size'
        ? `Ukuran berkas (${formatFileSize(file.size)}) melebihi batas maksimal 10 MB. Harap kompres atau unggah ulang berkas .PDF.`
        : `Format berkas .${escapeHtml(file.ext || 'LAINNYA')} tidak didukung. Harap unggah ulang berkas dalam format .PDF (maksimal 10 MB).`;

    dropzoneInner = `
      <div class="upload-file-card is-error">
        <div class="upload-file-row">
          <div class="upload-file-info">
            <div class="file-icon-box" style="color:var(--red-600); border-color:var(--red-200);">${ICONS.fileText}</div>
            <div>
              <span style="font-weight:700; color:var(--blue-800);">${escapeHtml(file.name)}</span>
              <span style="color:var(--gray-700); margin-left:4px;">(${formatFileSize(file.size)})</span>
            </div>
            <span class="badge badge-danger-solid">${ICONS.alertTriangle} ${badgeLabel}</span>
          </div>
          <div class="upload-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-replace-file">Ganti Berkas</button>
            <button type="button" class="btn btn-danger-ghost btn-icon" id="btn-delete-file" title="Hapus Berkas">${ICONS.trash}</button>
          </div>
        </div>
      </div>
    `;
    fileErrorHtml = `<div class="form-error" style="margin-top:10px;">${ICONS.alertCircle} <span>${errMsg}</span></div>`;
  }

  container.innerHTML = `
    <div class="form-section-stack">
      <div class="card">
        <h2 class="card-title">Luaran Wajib Sesuai Skema</h2>
        <hr class="card-divider" style="margin-top:0;" />
        <p style="margin:0; color:var(--blue-400); font-size:14px;">
          Skema <strong style="color:var(--blue-800);">${escapeHtml(f.skema)}</strong> mensyaratkan luaran wajib berikut:
        </p>
        <ul class="luaran-checklist">
          ${luaranList.map((item) => `<li class="luaran-item"><span class="luaran-check">${ICONS.check}</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>

        <hr class="card-divider" />
        <div class="${f.skema === 'Penelitian Terapan' ? 'form-row-2' : ''}" style="margin-bottom:0;">
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="input-usulan-pub">Usulan Jenis Publikasi <span class="required">*</span></label>
            <select id="input-usulan-pub" class="form-select">
              ${JENIS_PUBLIKASI_OPTIONS.map((opt) => `<option value="${opt}" ${f.usulanPublikasi === opt ? 'selected' : ''}>${opt}</option>`).join('')}
            </select>
          </div>
          ${
            f.skema === 'Penelitian Terapan'
              ? `
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="input-usulan-hki">Usulan Jenis HKI <span class="required">*</span></label>
              <select id="input-usulan-hki" class="form-select">
                ${JENIS_HKI_OPTIONS.map((opt) => `<option value="${opt}" ${f.usulanHKI === opt ? 'selected' : ''}>${opt}</option>`).join('')}
              </select>
            </div>
          `
              : ''
          }
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Unggah Berkas Proposal</h2>
        <hr class="card-divider" style="margin-top:0;" />

        <input type="file" id="hidden-file-input" style="display:none;" />
        <div class="${dropzoneClass}" id="upload-dropzone">${dropzoneInner}</div>
        ${file ? `<div class="upload-zone-caption">Format .PDF, Maksimal 10 MB</div>` : ''}
        ${fileErrorHtml}

        <div class="sample-chips" style="margin-top:14px;">
          <span class="form-helper">Simulasi cepat:</span>
          <button type="button" class="sample-chip" id="btn-sim-pdf">✓ Proposal_IoT_2026.pdf (2.4 MB)</button>
          <button type="button" class="sample-chip" id="btn-sim-docx">✕ Proposal_IoT_2026.docx (2.4 MB)</button>
        </div>
      </div>
    </div>

    <div class="form-actions-bar">
      <button class="btn btn-secondary" id="btn-step3-prev">← Sebelumnya</button>
      <div class="form-actions-right">
        <button class="btn btn-secondary" id="btn-save-draft">Simpan Draf</button>
        <button class="btn btn-primary" id="btn-submit-proposal" ${isFileValid ? '' : 'disabled'}>Kirim Proposal ${ICONS.send}</button>
      </div>
    </div>
  `;

  const fileInput = document.getElementById('hidden-file-input');
  const dropzone = document.getElementById('upload-dropzone');

  const processFile = (name, size) => {
    const ext = name.includes('.') ? name.split('.').pop().toUpperCase() : 'UNKNOWN';
    if (ext !== 'PDF') {
      f.file = { name, size, valid: false, errorType: 'format', ext };
      TestingTracker.logError();
    } else if (size > 10 * 1024 * 1024) {
      f.file = { name, size, valid: false, errorType: 'size', ext };
      TestingTracker.logError();
    } else {
      f.file = { name, size, valid: true, errorType: null, ext };
    }
    renderProposalForm(document.getElementById('main-content'));
  };

  fileInput.addEventListener('change', (e) => { const picked = e.target.files?.[0]; if (picked) processFile(picked.name, picked.size); });
  document.getElementById('upload-trigger-area')?.addEventListener('click', () => fileInput.click());
  document.getElementById('btn-replace-file')?.addEventListener('click', () => fileInput.click());
  document.getElementById('btn-delete-file')?.addEventListener('click', () => { f.file = null; renderProposalForm(document.getElementById('main-content')); });
  dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('is-dragover'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
  dropzone.addEventListener('drop', (e) => { e.preventDefault(); dropzone.classList.remove('is-dragover'); const dropped = e.dataTransfer?.files?.[0]; if (dropped) processFile(dropped.name, dropped.size); });

  document.getElementById('input-usulan-pub')?.addEventListener('change', (e) => { f.usulanPublikasi = e.target.value; });
  document.getElementById('input-usulan-hki')?.addEventListener('change', (e) => { f.usulanHKI = e.target.value; });

  document.getElementById('btn-sim-pdf').addEventListener('click', () => processFile('Proposal_IoT_2026.pdf', 2516582));
  document.getElementById('btn-sim-docx').addEventListener('click', () => processFile('Proposal_IoT_2026.docx', 2516582));
  document.getElementById('btn-step3-prev').addEventListener('click', () => { f.step = 2; renderProposalForm(document.getElementById('main-content')); });
  document.getElementById('btn-save-draft').addEventListener('click', handleSaveDraft);

  // Opens D01-12 Modal Konfirmasi Pengajuan Proposal!
  document.getElementById('btn-submit-proposal').addEventListener('click', () => {
    if (!f.file || !f.file.valid) return;
    openConfirmSubmitModal();
  });
}

/* ---------- Modal D01-12: Konfirmasi Pengajuan Proposal ---------- */
function openConfirmSubmitModal() {
  const f = AppState.form;
  openModal(
    `
    <div class="modal-header">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="color:var(--primary-500);">${ICONS.helpCircle}</span>
        <h3 class="modal-title">Konfirmasi Pengajuan Proposal</h3>
      </div>
      <button class="modal-close" id="modal-close-x">${ICONS.close}</button>
    </div>
    <div class="modal-body">
      <p style="margin:0 0 8px; font-weight:700; color:var(--blue-800); font-size:15px;">
        Apakah Anda yakin seluruh data usulan proposal sudah sesuai?
      </p>
      <p style="margin:0 0 16px; color:var(--blue-400); font-size:13px;">
        Setelah dikirim, proposal akan berstatus <strong>"Diajukan"</strong> dan tidak dapat diubah kembali.
      </p>
      <div class="card-subtle">
        <dl class="lookup-dl">
          <dt>Judul Proposal</dt><dd>${escapeHtml(f.judul)}</dd>
          <dt>Skema</dt><dd>${escapeHtml(f.skema)}</dd>
          <dt>Tim Peneliti</dt><dd>${f.team.length} Orang</dd>
          <dt>Total Anggaran</dt><dd>${formatRupiah(f.danaHR + f.danaNonHR)}</dd>
          <dt>Berkas</dt><dd>${escapeHtml(f.file?.name || '-')}</dd>
        </dl>
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" id="modal-back-check">Periksa Kembali</button>
      <button type="button" class="btn btn-primary" id="modal-confirm-send">Ya, Kirim Proposal ${ICONS.send}</button>
    </div>
  `,
    '500px'
  );

  document.getElementById('modal-close-x').addEventListener('click', closeModal);
  document.getElementById('modal-back-check').addEventListener('click', closeModal);
  document.getElementById('modal-confirm-send').addEventListener('click', () => {
    closeModal();
    if (AppState.simFlags.waveClosedOnSubmit) {
      openWaveClosedErrorModal();
      return;
    }
    AppState.submitCurrentForm();
    navigate('penelitian');
    showToast(
      'Proposal Berhasil Dikirim!',
      'Usulan penelitian Anda telah masuk daftar pengajuan dan menunggu proses review.',
      'success'
    );
  });
}

/* ---------- Modal D01-11: Error Gelombang Telah Ditutup ---------- */
function openWaveClosedErrorModal() {
  const waveShort = AppState.form?.waveShort || 'Gelombang 1';
  const deadline = AppState.form?.waveDeadlineLong || '31 Maret 2026';
  TestingTracker.logError();

  openModal(
    `
    <div class="modal-body" style="text-align:center; padding:32px 28px;">
      <div class="empty-state-icon is-error" style="margin-bottom:14px;">${ICONS.lock}</div>
      <h3 class="modal-title" style="margin-bottom:8px;">Pengajuan Gagal: Gelombang Telah Ditutup</h3>
      <p style="margin:0 0 18px; color:var(--blue-400); font-size:13px; line-height:1.6;">
        Batas akhir pengajuan untuk <strong>${escapeHtml(waveShort)}</strong> telah berakhir pada ${escapeHtml(deadline)} pukul 23:59 WIB.
        Sistem telah menutup penerimaan proposal secara otomatis sehingga data pengajuan tidak dapat disimpan.
      </p>
      <div style="margin-bottom:20px;">
        <span class="badge badge-danger" style="padding:8px 16px;">${ICONS.lock} Status Gelombang: Ditutup Otomatis oleh Sistem</span>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%;" id="btn-closed-back">Kembali ke Daftar Gelombang</button>
    </div>
  `,
    '460px'
  );

  document.getElementById('btn-closed-back').addEventListener('click', () => {
    closeModal();
    AppState.form = null;
    AppState.simFlags.waveClosedOnSubmit = false;
    TestingTracker.updateUI();
    navigate('pengajuan');
  });
}

function handleSaveDraft() {
  if (AppState.simFlags.waveClosedOnSubmit) {
    openWaveClosedErrorModal();
    return;
  }
  AppState.saveCurrentFormAsDraft();
  AppState.form = null;
  navigate('pengajuan');
  showToast('Draf Proposal Disimpan', 'Anda dapat melanjutkan pengisian kapan saja sebelum batas akhir gelombang.', 'success');
}

function countWords(text) {
  const trimmed = String(text || '').trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/* ==========================================================================
   VIEW 3: PENELITIAN SAYA (D01-13, D02-1/4, D03-1/4, D04-1/10, D05-4/5)
   ========================================================================== */
function getStatusBadgeClass(status) {
  if (status === 'Diajukan' || status === 'Dalam Review') return 'badge-info';
  if (status === 'Proposal Diterima') return 'badge-success';
  if (status === 'Selesai') return 'badge-success-strong';
  if (status === 'Sedang Berjalan') return 'badge-warning';
  if (status === 'Selesai Tidak Tuntas') return 'badge-warning-strong';
  if (status === 'Proposal Ditolak' || status === 'Tidak Selesai') return 'badge-danger';
  return 'badge-neutral';
}

function renderStatusBadgeHtml(status) {
  if (status === 'Selesai Tidak Tuntas') {
    return `<span class="badge badge-warning-strong">${ICONS.alertTriangle} ${escapeHtml(status)}</span>`;
  }
  return `<span class="badge badge-dot ${getStatusBadgeClass(status)}">${escapeHtml(status)}</span>`;
}

function renderPenelitianSaya(root) {
  // D05-4 Empty State
  if (AppState.simFlags.emptyProposals) {
    root.innerHTML = `
      <div class="breadcrumb">
        <a data-nav="beranda">Beranda</a> <span>›</span>
        <span class="current">Penelitian Saya</span>
      </div>

      <div class="page-header no-border">
        <div>
          <div class="page-title-row">
            <h1 class="page-title">Penelitian Saya</h1>
            <span class="badge badge-info">● 0 Proyek Aktif</span>
          </div>
          <p class="page-subtitle">Daftar usulan dan proyek penelitian aktif dalam siklus hibah LPPM UTBJ.</p>
        </div>
      </div>

      <div class="empty-state-card">
        <div class="empty-state-icon">${ICONS.folderEmpty}</div>
        <h2 class="empty-state-title">Belum Ada Penelitian Terdaftar</h2>
        <p class="empty-state-desc">
          Anda belum memiliki usulan atau penelitian aktif pada siklus hibah Tahun 2026/2027. Mulai dengan mengajukan proposal penelitian baru.
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btn-empty-ajukan">+ Ajukan Proposal</button>
          <button type="button" class="btn btn-secondary" id="btn-empty-restore-props">Tampilkan Data Demo</button>
        </div>
      </div>
    `;

    root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
    document.getElementById('btn-empty-ajukan').addEventListener('click', () => {
      AppState.simFlags.emptyProposals = false;
      TestingTracker.updateUI();
      navigate('pengajuan');
    });
    document.getElementById('btn-empty-restore-props').addEventListener('click', () => {
      AppState.simFlags.emptyProposals = false;
      TestingTracker.updateUI();
      renderPenelitianSaya(root);
    });
    return;
  }

  root.innerHTML = `
    <div class="breadcrumb">
      <a data-nav="beranda">Beranda</a> <span>›</span>
      <span class="current">Penelitian Saya</span>
    </div>

    <div class="page-header no-border">
      <div>
        <div class="page-title-row">
          <h1 class="page-title">Penelitian Saya</h1>
          <span class="badge badge-count" id="prop-count-badge">${AppState.proposals.length} Proyek</span>
        </div>
        <p class="page-subtitle">Daftar usulan, proyek penelitian aktif, dan riwayat penelitian selesai dalam siklus hibah LPPM UTBJ.</p>
      </div>
      <button type="button" class="btn btn-primary" id="btn-top-ajukan">+ Ajukan Proposal</button>
    </div>

    <div class="filter-bar">
      <div class="input-with-icon filter-search">
        <span class="input-icon">${ICONS.search}</span>
        <input type="text" id="prop-search" class="form-input" placeholder="Cari judul penelitian..." value="${escapeHtml(AppState.propSearch)}" />
      </div>

      <select id="filter-skema" class="form-select filter-select">
        <option value="">Semua Skema</option>
        <option value="Dasar" ${AppState.propFilterSkema === 'Dasar' ? 'selected' : ''}>Dasar</option>
        <option value="Terapan" ${AppState.propFilterSkema === 'Terapan' ? 'selected' : ''}>Terapan</option>
        <option value="Pengembangan" ${AppState.propFilterSkema === 'Pengembangan' ? 'selected' : ''}>Pengembangan</option>
      </select>

      <select id="filter-tahapan" class="form-select filter-select">
        <option value="">Semua Tahapan</option>
        <option value="Pengajuan Proposal" ${AppState.propFilterTahapan === 'Pengajuan Proposal' ? 'selected' : ''}>Pengajuan Proposal</option>
        <option value="Surat Kesanggupan" ${AppState.propFilterTahapan === 'Surat Kesanggupan' ? 'selected' : ''}>Surat Kesanggupan</option>
        <option value="Laporan Kemajuan" ${AppState.propFilterTahapan === 'Laporan Kemajuan' ? 'selected' : ''}>Laporan Kemajuan</option>
        <option value="Laporan Akhir" ${AppState.propFilterTahapan === 'Laporan Akhir' ? 'selected' : ''}>Laporan Akhir</option>
        <option value="Evaluasi Akhir" ${AppState.propFilterTahapan === 'Evaluasi Akhir' ? 'selected' : ''}>Evaluasi Akhir</option>
        <option value="Selesai" ${AppState.propFilterTahapan === 'Selesai' ? 'selected' : ''}>Selesai</option>
      </select>

      <select id="filter-status" class="form-select filter-select">
        <option value="">Semua Status</option>
        <option value="Diajukan" ${AppState.propFilterStatus === 'Diajukan' ? 'selected' : ''}>Diajukan</option>
        <option value="Dalam Review" ${AppState.propFilterStatus === 'Dalam Review' ? 'selected' : ''}>Dalam Review</option>
        <option value="Proposal Diterima" ${AppState.propFilterStatus === 'Proposal Diterima' ? 'selected' : ''}>Proposal Diterima</option>
        <option value="Sedang Berjalan" ${AppState.propFilterStatus === 'Sedang Berjalan' ? 'selected' : ''}>Sedang Berjalan</option>
        <option value="Proposal Ditolak" ${AppState.propFilterStatus === 'Proposal Ditolak' ? 'selected' : ''}>Proposal Ditolak</option>
        <option value="Selesai" ${AppState.propFilterStatus === 'Selesai' ? 'selected' : ''}>Selesai</option>
        <option value="Selesai Tidak Tuntas" ${AppState.propFilterStatus === 'Selesai Tidak Tuntas' ? 'selected' : ''}>Selesai Tidak Tuntas</option>
        <option value="Tidak Selesai" ${AppState.propFilterStatus === 'Tidak Selesai' ? 'selected' : ''}>Tidak Selesai</option>
      </select>

      <select id="filter-tahun" class="form-select filter-select">
        <option value="">Semua Tahun</option>
        <option value="2026/2027" ${AppState.propFilterTahun === '2026/2027' ? 'selected' : ''}>Tahun 2026/2027</option>
        <option value="2025/2026" ${AppState.propFilterTahun === '2025/2026' ? 'selected' : ''}>Tahun 2025/2026</option>
      </select>
    </div>

    <div class="table-wrapper" id="proposals-table-container"></div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  document.getElementById('btn-top-ajukan').addEventListener('click', () => navigate('pengajuan'));

  document.getElementById('prop-search').addEventListener('input', (e) => { AppState.propSearch = e.target.value; AppState.propPage = 1; renderProposalsTable(); });
  document.getElementById('filter-skema').addEventListener('change', (e) => { AppState.propFilterSkema = e.target.value; AppState.propPage = 1; renderProposalsTable(); });
  document.getElementById('filter-tahapan').addEventListener('change', (e) => { AppState.propFilterTahapan = e.target.value; AppState.propPage = 1; renderProposalsTable(); });
  document.getElementById('filter-status').addEventListener('change', (e) => { AppState.propFilterStatus = e.target.value; AppState.propPage = 1; renderProposalsTable(); });
  document.getElementById('filter-tahun').addEventListener('change', (e) => { AppState.propFilterTahun = e.target.value; AppState.propPage = 1; renderProposalsTable(); });

  renderProposalsTable();
}

function renderProposalsTable() {
  const container = document.getElementById('proposals-table-container');
  const countBadge = document.getElementById('prop-count-badge');
  if (!container) return;

  const q = AppState.propSearch.trim().toLowerCase();
  const filtered = AppState.proposals.filter((p) => {
    if (q && !p.judul.toLowerCase().includes(q)) return false;
    if (AppState.propFilterSkema && p.skemaShort !== AppState.propFilterSkema) return false;
    if (AppState.propFilterTahapan && p.tahapan !== AppState.propFilterTahapan) return false;
    if (
      AppState.propFilterStatus &&
      p.status !== AppState.propFilterStatus &&
      p.statusProposal !== AppState.propFilterStatus &&
      p.statusPenelitian !== AppState.propFilterStatus
    )
      return false;
    if (AppState.propFilterTahun && p.tahun !== AppState.propFilterTahun) return false;
    return true;
  });

  if (countBadge) countBadge.textContent = `${filtered.length} Proyek`;

  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  if (AppState.propPage > totalPages) AppState.propPage = totalPages;

  const startIdx = (AppState.propPage - 1) * perPage;
  const pageItems = filtered.slice(startIdx, startIdx + perPage);

  if (filtered.length === 0) {
    const hasFilter = Boolean(q || AppState.propFilterSkema || AppState.propFilterTahapan || AppState.propFilterStatus);
    container.innerHTML = `
      <div style="padding:48px 24px; text-align:center;">
        <div class="empty-state-icon" style="width:56px; height:56px; margin-bottom:14px;">${ICONS.folderEmpty}</div>
        <h3 style="margin:0 0 6px; font-size:18px; font-weight:700; color:var(--blue-800);">
          ${hasFilter ? 'Data Penelitian Tidak Ditemukan' : 'Belum Ada Penelitian Terdaftar'}
        </h3>
        <p style="margin:0 auto 18px; max-width:440px; font-size:13px; color:var(--blue-400);">
          ${
            hasFilter
              ? 'Tidak ada usulan atau penelitian yang sesuai dengan kata kunci maupun filter yang Anda pilih.'
              : `Anda belum memiliki usulan atau penelitian aktif pada siklus hibah Tahun ${escapeHtml(AppState.propFilterTahun || '2026/2027')}. Mulai dengan mengajukan proposal penelitian baru.`
          }
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          ${
            hasFilter
              ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-reset-prop-filter">Reset Semua Filter</button>`
              : `<button type="button" class="btn btn-primary btn-sm" id="btn-empty-table-ajukan">+ Ajukan Proposal</button>`
          }
        </div>
      </div>
    `;
    document.getElementById('btn-reset-prop-filter')?.addEventListener('click', () => {
      AppState.propSearch = '';
      AppState.propFilterSkema = '';
      AppState.propFilterTahapan = '';
      AppState.propFilterStatus = '';
      AppState.propFilterTahun = '2026/2027';
      renderPenelitianSaya(document.getElementById('main-content'));
    });
    document.getElementById('btn-empty-table-ajukan')?.addEventListener('click', () => navigate('pengajuan'));
    return;
  }

  const rowsHtml = pageItems
    .map((p) => {
      let extraActions = '';
      if (p.tahapan === 'Surat Kesanggupan') {
        extraActions = `
          <button class="btn btn-secondary btn-sm btn-dl-stage-tpl" data-doc="Surat_Kesanggupan">${ICONS.download} Template</button>
          <button class="btn btn-primary btn-sm btn-open-d02" data-prop-id="${p.id}">Unggah Kesanggupan</button>
        `;
      } else if (p.tahapan === 'Laporan Kemajuan') {
        extraActions = `
          <button class="btn btn-secondary btn-sm btn-dl-stage-tpl" data-doc="Laporan_Kemajuan">${ICONS.download} Template</button>
          <button class="btn btn-primary btn-sm btn-open-d03" data-prop-id="${p.id}">Unggah Laporan Kemajuan</button>
        `;
      } else if (p.tahapan === 'Laporan Akhir' && p.status !== 'Selesai' && p.status !== 'Selesai Tidak Tuntas') {
        extraActions = `
          <button class="btn btn-secondary btn-sm btn-dl-stage-tpl" data-doc="Laporan_Akhir">${ICONS.download} Template</button>
          <button class="btn btn-primary btn-sm btn-open-d04" data-prop-id="${p.id}">Unggah Laporan Akhir</button>
        `;
      } else if (p.tahapan === 'Laporan Akhir' && p.status === 'Selesai') {
        extraActions = `<span class="badge-sent-outline">${ICONS.check} Laporan Akhir Terkirim</span>`;
      }

      return `
        <tr>
          <td style="font-weight:700; min-width:220px; max-width:300px;">${escapeHtml(p.judul)}</td>
          <td class="cell-nowrap"><span class="badge badge-skema">${escapeHtml(p.skemaShort)}</span></td>
          <td class="cell-nowrap" style="color:var(--blue-400);">${escapeHtml(p.tahapan)}</td>
          <td class="cell-nowrap">${renderStatusBadgeHtml(p.status)}</td>
          <td class="cell-actions">
            <div class="action-cell-group">
              ${extraActions}
              <button class="link-detail btn-open-d05" data-prop-id="${p.id}">Detail →</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  let pagesHtml = '';
  for (let p = 1; p <= totalPages; p++) {
    pagesHtml += `<button class="page-btn ${p === AppState.propPage ? 'is-active' : ''}" data-prop-page="${p}">${p}</button>`;
  }

  container.innerHTML = `
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th style="text-align:left;">Judul Penelitian</th>
            <th style="text-align:left;">Skema</th>
            <th style="text-align:left;">Tahapan</th>
            <th style="text-align:left;">Status</th>
            <th style="text-align:right;">Aksi</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="table-footer">
      <span>Menampilkan ${startIdx + 1}–${startIdx + pageItems.length} dari ${filtered.length} penelitian</span>
      <div class="pagination">
        <button class="page-btn" id="prop-prev" ${AppState.propPage === 1 ? 'disabled' : ''}>‹ Sebelumnya</button>
        ${pagesHtml}
        <button class="page-btn" id="prop-next" ${AppState.propPage === totalPages ? 'disabled' : ''}>Berikutnya ›</button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-dl-stage-tpl').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = btn.dataset.doc;
      triggerTextDownload(`Template_${doc}_UTBJ_2026.docx`, `TEMPLATE ${doc.replace('_', ' ')} — LPPM UTBJ BANDUNG`);
      showToast('Template Diunduh', `Template_${doc}_UTBJ_2026.docx berhasil diunduh.`);
    });
  });

  container.querySelectorAll('.btn-open-d02').forEach((btn) => {
    btn.addEventListener('click', () => openUploadDocModal(btn.dataset.propId, 'kesanggupan'));
  });

  container.querySelectorAll('.btn-open-d03').forEach((btn) => {
    btn.addEventListener('click', () => openUploadDocModal(btn.dataset.propId, 'kemajuan'));
  });

  container.querySelectorAll('.btn-open-d04').forEach((btn) => {
    btn.addEventListener('click', () => {
      AppState.activeLaporanPropId = btn.dataset.propId;
      LaporanAkhirDraft.initFor(btn.dataset.propId);
      navigate('laporan-akhir');
    });
  });

  container.querySelectorAll('.btn-open-d05').forEach((btn) => {
    btn.addEventListener('click', () => {
      AppState.activeDetailPropId = btn.dataset.propId;
      navigate('detail-status');
    });
  });

  container.querySelectorAll('[data-prop-page]').forEach((btn) => {
    btn.addEventListener('click', () => { AppState.propPage = Number(btn.dataset.propPage); renderProposalsTable(); });
  });
  document.getElementById('prop-prev')?.addEventListener('click', () => { if (AppState.propPage > 1) { AppState.propPage--; renderProposalsTable(); } });
  document.getElementById('prop-next')?.addEventListener('click', () => { if (AppState.propPage < totalPages) { AppState.propPage++; renderProposalsTable(); } });
}

/* ==========================================================================
   BOOTSTRAP APP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  AppState.init();
  TestingTracker.init();

  document.querySelectorAll('.nav-item[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.route));
  });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('is-open');
  });

  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('btn-toggle-testing')?.addEventListener('click', () => TestingTracker.togglePanel());
  document.getElementById('btn-reset-demo')?.addEventListener('click', () => {
    AppState.resetData();
    TestingTracker.updateUI();
    navigate('pengajuan');
    showToast('Data Demo Direset', 'Seluruh data D01–D05 kembali ke kondisi awal.');
  });

  // Testing Panel Controls
  document.getElementById('tp-close-btn')?.addEventListener('click', () => TestingTracker.togglePanel());
  document.getElementById('tp-rec-btn')?.addEventListener('click', () => TestingTracker.toggleRecording());
  document.getElementById('tp-heat-btn')?.addEventListener('click', () => TestingTracker.toggleHeatmap());
  document.getElementById('tp-reset-btn')?.addEventListener('click', () => TestingTracker.resetSession());
  document.getElementById('tp-export-btn')?.addEventListener('click', () => TestingTracker.exportSummary());

  // Scenario Simulators (D01-1, D01-7 Empty, D01-11, D05-4, D05-2)
  document.getElementById('sim-d01-empty')?.addEventListener('click', () => {
    AppState.simFlags.emptyWaves = !AppState.simFlags.emptyWaves;
    TestingTracker.updateUI();
    navigate('pengajuan');
  });
  document.getElementById('sim-d01-empty-drafts')?.addEventListener('click', () => {
    AppState.simFlags.emptyDrafts = !AppState.simFlags.emptyDrafts;
    AppState.simFlags.emptyWaves = false;
    TestingTracker.updateUI();
    navigate('pengajuan');
  });
  document.getElementById('sim-d01-closed')?.addEventListener('click', () => {
    AppState.simFlags.waveClosedOnSubmit = !AppState.simFlags.waveClosedOnSubmit;
    TestingTracker.updateUI();
    showToast(
      AppState.simFlags.waveClosedOnSubmit ? 'Simulasi D01-11 Aktif' : 'Simulasi D01-11 Nonaktif',
      AppState.simFlags.waveClosedOnSubmit
        ? 'Klik Simpan Draf / Kirim Proposal di Form untuk memicu modal Gelombang Ditutup.'
        : 'Pengajuan berjalan normal kembali.'
    );
  });
  document.getElementById('sim-d05-empty')?.addEventListener('click', () => {
    AppState.simFlags.emptyProposals = !AppState.simFlags.emptyProposals;
    TestingTracker.updateUI();
    navigate('penelitian');
  });
  document.getElementById('sim-d05-error')?.addEventListener('click', () => {
    AppState.simFlags.detailConnError = !AppState.simFlags.detailConnError;
    TestingTracker.updateUI();
    if (AppState.simFlags.detailConnError) {
      AppState.activeDetailPropId = AppState.proposals[0]?.id || null;
      navigate('detail-status');
    } else {
      renderCurrentView();
    }
  });

  navigate('pengajuan');
});
