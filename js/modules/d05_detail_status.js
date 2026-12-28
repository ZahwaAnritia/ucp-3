/* ==========================================================================
   MODULE D05 — DETAIL STATUS PENELITIAN (ALL STATES + ERROR KONEKSI)
   Covers: D05-1, D05-2, D05-3, D05-6 (Ditolak, Selesai Tidak Tuntas, Tidak Selesai)
   ========================================================================== */

function renderDetailStatusView(root) {
  // D05-2 Simulasi Error Koneksi
  if (AppState.simFlags.detailConnError) {
    root.innerHTML = `
      <div class="breadcrumb">
        <a data-nav="beranda">Beranda</a> <span>›</span>
        <a data-nav="penelitian">Penelitian Saya</a> <span>›</span>
        <span class="current">Detail Status Penelitian</span>
      </div>

      <div class="page-header no-border">
        <div class="page-title-row">
          <h1 class="page-title">Detail Status Penelitian</h1>
          <span class="badge badge-dot badge-danger">Koneksi Terputus</span>
        </div>
        <div class="wave-timer">${ICONS.clock} Pembaruan terakhir: Hari ini, 10:42 WIB</div>
      </div>

      <div class="empty-state-card">
        <div class="empty-state-icon is-error">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
        </div>
        <div style="margin-bottom:14px;">
          <span class="badge badge-danger">● Gangguan Jaringan • Kode: ERR_CONNECTION_TIMED_OUT</span>
        </div>
        <h2 class="empty-state-title">Gagal Memuat Data Status Penelitian</h2>
        <p class="empty-state-desc">
          Terjadi kendala pada jaringan server kampus saat mengambil data status riset terbaru. Silakan coba memuat ulang halaman untuk menyinkronkan kembali.
        </p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap; margin-bottom:18px;">
          <button type="button" class="btn btn-primary" id="btn-retry-conn">↻ Coba Lagi / Muat Ulang</button>
          <button type="button" class="btn btn-secondary" id="btn-conn-home">Kembali ke Beranda</button>
        </div>
        <div class="form-helper">
          Kendala koneksi berlanjut lebih dari 5 menit?<br/>
          <strong>Hubungi Helpdesk LPPM via WhatsApp • (022) 789-UTBJ</strong>
        </div>
      </div>
    `;

    root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
    root.querySelector('[data-nav="penelitian"]').addEventListener('click', () => navigate('penelitian'));
    document.getElementById('btn-conn-home').addEventListener('click', () => navigate('beranda'));
    document.getElementById('btn-retry-conn').addEventListener('click', () => {
      AppState.simFlags.detailConnError = false;
      TestingTracker.updateUI();
      renderDetailStatusView(root);
      showToast('Koneksi Pulih', 'Data status penelitian berhasil dimuat kembali.');
    });
    return;
  }

  const p = AppState.proposals.find((item) => item.id === AppState.activeDetailPropId);
  if (!p) {
    navigate('penelitian');
    return;
  }

  const st = p.status;
  const stProp = p.statusProposal || (['Diajukan', 'Dalam Review', 'Proposal Diterima', 'Proposal Ditolak'].includes(st) ? st : 'Proposal Diterima');
  const stPen = p.statusPenelitian !== undefined ? p.statusPenelitian : (['Sedang Berjalan', 'Selesai', 'Selesai Tidak Tuntas', 'Tidak Selesai'].includes(st) ? st : null);
  const isDangerStatus = st === 'Proposal Ditolak' || st === 'Tidak Selesai' || st === 'Selesai Tidak Tuntas';
  const isSuccessStatus = st === 'Proposal Diterima' || st === 'Sedang Berjalan' || st === 'Selesai';
  const bannerClass = isDangerStatus ? 'is-danger' : isSuccessStatus ? 'is-success' : '';

  // Build 3-step timeline nodes based on exact SRS & D05 screens
  let nodes = [];
  if (st === 'Diajukan') {
    nodes = [
      { state: 'is-active', icon: ICONS.check, step: 'TAHAP 1', title: 'Diajukan', sub: p.submittedAt, badge: '<span class="badge badge-info">Menunggu Penugasan Reviewer</span>' },
      { state: '', icon: ICONS.search, step: 'TAHAP 2', title: 'Dalam Review', sub: 'Menunggu proses penilaian Reviewer LPPM', badge: '' },
      { state: '', icon: ICONS.lock, step: 'TAHAP 3', title: 'Keputusan Seleksi', sub: 'Menunggu hasil evaluasi (Proposal Diterima / Proposal Ditolak)', badge: '' }
    ];
  } else if (st === 'Dalam Review') {
    nodes = [
      { state: 'is-done', icon: ICONS.check, step: 'TAHAP 1', title: 'Diajukan', sub: p.submittedAt, badge: '' },
      { state: 'is-active', icon: ICONS.search, step: 'TAHAP 2', title: 'Dalam Review', sub: 'Proposal sedang ditinjau oleh Reviewer', badge: '<span class="badge badge-info">Sedang Berlangsung</span>' },
      { state: '', icon: ICONS.lock, step: 'TAHAP 3', title: 'Keputusan Seleksi', sub: 'Menunggu hasil evaluasi (Proposal Diterima / Proposal Ditolak)', badge: '' }
    ];
  } else if (st === 'Proposal Ditolak') {
    nodes = [
      { state: 'is-done', icon: ICONS.check, step: 'TAHAP 1', title: 'Proposal Diajukan', sub: `${p.submittedAt} • Lengkap & Memenuhi Syarat Administrasi`, badge: '' },
      { state: 'is-done', icon: ICONS.check, step: 'TAHAP 2', title: 'Dalam Review', sub: 'Selesai ditinjau Dewan Reviewer LPPM', badge: '' },
      { state: 'is-danger', icon: ICONS.close, step: 'TAHAP 3', title: '', sub: `Pengumuman: ${p.reviewerDate || '05 Okt 2026'}`, badge: '<span class="badge badge-danger-solid">● Proposal Ditolak</span>' }
    ];
  } else if (st === 'Selesai Tidak Tuntas') {
    nodes = [
      { state: 'is-done', icon: ICONS.check, step: '', title: 'Proposal Diterima', sub: 'Tahap 1 selesai', badge: '' },
      { state: 'is-done', icon: ICONS.check, step: '', title: 'Surat Kesanggupan & Laporan Kemajuan', sub: 'Tahap 2 selesai', badge: '' },
      { state: 'is-danger', icon: ICONS.alertTriangle, step: '', title: 'Evaluasi Akhir', sub: '', badge: '<span class="badge badge-warning-strong">▲ Selesai Tidak Tuntas</span>' }
    ];
  } else if (st === 'Tidak Selesai') {
    nodes = [
      { state: 'is-done', icon: ICONS.check, step: '', title: 'Proposal Diterima', sub: 'Tahap 1 selesai', badge: '' },
      { state: 'is-done', icon: ICONS.check, step: '', title: 'Laporan Kemajuan', sub: 'Tahap 2 selesai', badge: '' },
      { state: 'is-danger', icon: ICONS.alertCircle, step: '', title: 'Evaluasi Akhir', sub: '', badge: '<span class="badge badge-danger-solid">! Tidak Selesai</span>' }
    ];
  } else {
    // Proposal Diterima / Sedang Berjalan / Selesai
    nodes = [
      { state: 'is-done', icon: ICONS.check, step: 'TAHAP 1', title: 'Proposal Diajukan', sub: `${p.submittedAt} • Lengkap & Memenuhi Syarat`, badge: '' },
      { state: 'is-done', icon: ICONS.check, step: 'TAHAP 2', title: 'Dalam Review', sub: 'Selesai ditinjau Dewan Reviewer LPPM', badge: '' },
      { state: 'is-active', icon: ICONS.check, step: 'TAHAP 3', title: '', sub: `Pengumuman: ${p.reviewerDate || '05 Okt 2026'}`, badge: '<span class="badge badge-success-solid">● Proposal Diterima / Lolos Pendanaan</span>' }
    ];
  }

  // Left card: Status Penelitian OR Kelengkapan Pertanggungjawaban Akhir
  let leftCardHtml = '';
  if (st === 'Selesai Tidak Tuntas') {
    const list = p.laporanAkhir?.checklist || [
      { label: 'File Laporan Akhir', status: 'Sah / Disetujui', ok: true },
      { label: 'Luaran Wajib 1: Publikasi Ilmiah', status: 'Sah / Disetujui', ok: true },
      { label: 'Luaran Wajib 2: Hak Kekayaan Intelektual (HKI)', status: 'Belum Tersedia', ok: false }
    ];
    leftCardHtml = `
      <div class="card">
        <h2 class="card-title">Kelengkapan Pertanggungjawaban Akhir</h2>
        ${list
          .map(
            (item) => `
          <div class="checklist-row">
            <span style="font-weight:500;">${escapeHtml(item.label)}</span>
            <span class="badge ${item.ok ? 'badge-success' : 'badge-danger-solid'}">${item.ok ? '✓ ' : '▲ '}${escapeHtml(item.status)}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (st === 'Tidak Selesai') {
    leftCardHtml = `
      <div class="card">
        <h2 class="card-title">Kelengkapan Pertanggungjawaban Akhir</h2>
        <div class="checklist-row">
          <span style="font-weight:500;">File Laporan Akhir</span>
          <span class="badge badge-danger-solid">! Tidak Tersedia (Melewati Batas Waktu)</span>
        </div>
        <div class="checklist-row">
          <span style="font-weight:500;">Luaran Wajib: Publikasi Ilmiah</span>
          <span class="badge badge-neutral">— Tidak Dinilai</span>
        </div>
      </div>
    `;
  } else if (st === 'Diajukan' || st === 'Dalam Review') {
    leftCardHtml = `
      <div class="card">
        <h2 class="card-title">Status Penelitian</h2>
        <div class="card-subtle" style="margin-bottom:14px;">
          <div class="t-overline" style="color:var(--gray-700); margin-bottom:4px;">STATUS PELAKSANAAN</div>
          <div style="font-size:16px; font-weight:700; color:var(--blue-800);">Belum Dimulai ( — )</div>
        </div>
        <div class="alert-banner alert-banner-info" style="margin-bottom:0;">
          <div class="alert-icon">${ICONS.alertCircle}</div>
          <div style="font-size:12px;">Pengunggahan Surat Pernyataan Kesanggupan serta pelaporan penelitian belum tersedia karena proposal masih berada pada tahap ${escapeHtml(st)}.</div>
        </div>
      </div>
    `;
  } else if (st === 'Proposal Ditolak') {
    leftCardHtml = `
      <div class="card">
        <h2 class="card-title">Status Penelitian</h2>
        <div class="card-subtle" style="margin-bottom:14px;">
          <div class="t-overline" style="color:var(--gray-700); margin-bottom:4px;">STATUS PELAKSANAAN</div>
          <div style="font-size:16px; font-weight:700; color:var(--red-700);">Tidak Dilanjutkan ( — )</div>
        </div>
        <div class="alert-banner alert-banner-danger" style="margin-bottom:0;">
          <div class="alert-icon">${ICONS.alertCircle}</div>
          <div style="font-size:12px;">Usulan tidak lolos seleksi pendanaan. Anda dapat memperbaiki proposal sesuai catatan reviewer dan mengajukan kembali selama periode hibah masih dibuka.</div>
        </div>
      </div>
    `;
  } else {
    const pelLabel = st === 'Selesai' ? '● Selesai' : st === 'Sedang Berjalan' ? '● Sedang Berjalan' : 'Menunggu Surat Kesanggupan';
    leftCardHtml = `
      <div class="card">
        <h2 class="card-title">Status Penelitian</h2>
        <div class="card-subtle" style="margin-bottom:14px; border-color:var(--green-200); background:var(--green-50);">
          <div class="t-overline" style="color:var(--green-700); margin-bottom:4px;">STATUS PELAKSANAAN</div>
          <div style="font-size:16px; font-weight:700; color:var(--green-700);">${pelLabel}</div>
        </div>
        <div class="checklist-row">
          <span style="font-weight:600;">Surat Pernyataan Kesanggupan</span>
          <span class="badge ${p.kesanggupanFile ? 'badge-success' : 'badge-warning'}">${p.kesanggupanFile ? '✓ Sudah Diunggah' : 'Belum Diunggah'}</span>
        </div>
        <div class="checklist-row">
          <div>
            <div style="font-weight:600;">${st === 'Selesai' ? 'Tahap Saat Ini' : 'Tahap Berjalan'}: ${escapeHtml(p.tahapan)}</div>
            <div class="form-helper">Kelola dokumen melalui menu Penelitian Saya.</div>
          </div>
        </div>
      </div>
    `;
  }

  // Right card: Catatan Reviewer
  const rightCardTitle = st === 'Tidak Selesai' ? 'Catatan Evaluasi & Keputusan Akhir LPPM' : 'Catatan Reviewer';
  const rightCardHtml = p.reviewerNote
    ? `
      <div class="card">
        <h2 class="card-title">${rightCardTitle}</h2>
        <div class="reviewer-quote ${isDangerStatus ? 'is-danger' : ''}">“${escapeHtml(p.reviewerNote)}”</div>
        <div class="form-helper">👤 ${st === 'Tidak Selesai' ? 'Admin & Reviewer LPPM' : 'Reviewer'} • Diperbarui ${escapeHtml(p.reviewerDate || '05 Okt 2026')}</div>
      </div>
    `
    : `
      <div class="card">
        <h2 class="card-title">Catatan Reviewer</h2>
        <div class="card-subtle" style="text-align:center; padding:32px 18px;">
          <div style="color:var(--gray-600); margin-bottom:8px;">${ICONS.fileText}</div>
          <div style="font-weight:700; color:var(--blue-800); margin-bottom:4px;">Belum Ada Catatan Evaluasi</div>
          <div class="form-helper">Catatan dan rekomendasi dari reviewer akan ditampilkan di sini setelah proses peninjauan proposal selesai dilakukan.</div>
        </div>
      </div>
    `;

  root.innerHTML = `
    <div class="breadcrumb">
      <a data-nav="beranda">Beranda</a> <span>›</span>
      <a data-nav="penelitian">Penelitian Saya</a> <span>›</span>
      <span class="current">Detail Status Penelitian</span>
    </div>

    <div class="page-header no-border">
      <h1 class="page-title">Detail Status Penelitian</h1>
    </div>

    <div class="status-banner-card ${bannerClass}">
      <div>
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
          <span class="badge badge-skema">Skema Penelitian: ${escapeHtml(p.skemaShort)}</span>
          <span class="form-helper">• Tahun ${escapeHtml(p.tahun)}</span>
        </div>
        <h2 style="margin:0 0 6px; font-size:20px; font-weight:700; color:var(--blue-800);">${escapeHtml(p.judul)}</h2>
        <div class="form-helper">Ketua Peneliti: ${escapeHtml(CURRENT_USER.name)} • Update Terakhir: ${escapeHtml(p.updatedAt || p.submittedAt)}</div>
      </div>
      <div style="display:flex; gap:18px; align-items:flex-start; flex-wrap:wrap;">
        <div style="text-align:right;">
          <div class="t-overline" style="color:var(--gray-700); margin-bottom:6px;">STATUS PROPOSAL</div>
          ${renderStatusBadgeHtml(stProp)}
        </div>
        ${
          stProp === 'Proposal Diterima'
            ? `
          <div style="text-align:right; padding-left:18px; border-left:1px solid var(--gray-200);">
            <div class="t-overline" style="color:var(--gray-700); margin-bottom:6px;">STATUS PENELITIAN</div>
            ${
              stPen
                ? renderStatusBadgeHtml(stPen)
                : `<span class="badge badge-neutral">Menunggu Kesanggupan</span>`
            }
          </div>
        `
            : ''
        }
      </div>
    </div>

    <div class="timeline-card">
      <div class="timeline-header">
        <span>Tahapan Seleksi &amp; Pelaksanaan Proposal</span>
        <span class="form-helper">Batas Validasi: TA 2026/2027</span>
      </div>
      <div class="timeline-body">
        ${nodes
          .map(
            (n) => `
          <div class="timeline-node ${n.state}">
            <div class="timeline-icon">${n.icon}</div>
            ${n.step ? `<div class="t-overline" style="color:var(--gray-700); margin-top:4px;">${n.step}</div>` : ''}
            ${n.title ? `<div style="font-weight:700; color:var(--blue-800);">${escapeHtml(n.title)}</div>` : ''}
            ${n.badge ? `<div>${n.badge}</div>` : ''}
            ${n.sub ? `<div class="form-helper" style="max-width:220px;">${escapeHtml(n.sub)}</div>` : ''}
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <div class="detail-split-grid">
      ${leftCardHtml}
      ${rightCardHtml}
    </div>

    <div>
      <button type="button" class="btn btn-secondary" id="btn-detail-back">← Kembali</button>
    </div>
  `;

  root.querySelector('[data-nav="beranda"]').addEventListener('click', () => navigate('beranda'));
  root.querySelector('[data-nav="penelitian"]').addEventListener('click', () => navigate('penelitian'));
  document.getElementById('btn-detail-back').addEventListener('click', () => navigate('penelitian'));
}
