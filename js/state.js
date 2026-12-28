/* ==========================================================================
   STATE MANAGEMENT & LOCALSTORAGE PERSISTENCE — LPPM PORTAL (D01 - D05)
   ========================================================================== */

const STORAGE_KEY = 'lppm_ucp3_hifi_v5';

const AppState = {
  route: 'pengajuan', // 'beranda' | 'pengajuan' | 'form' | 'penelitian' | 'laporan-akhir' | 'detail-status'
  drafts: [],
  proposals: [],
  draftSearch: '',
  draftPage: 1,
  propSearch: '',
  propFilterSkema: '',
  propFilterTahapan: '',
  propFilterStatus: '',
  propFilterTahun: '2026/2027',
  propPage: 1,
  form: null,
  activeLaporanPropId: null,
  activeDetailPropId: null,

  // Testing Scenario Flags (for demonstrating edge-case screens in UCP 3)
  simFlags: {
    emptyWaves: false,         // D01-1 Empty State Gelombang
    emptyDrafts: false,        // D01-7 Empty State Draf Proposal
    waveClosedOnSubmit: false, // D01-11 Modal Error Gelombang Ditutup
    emptyProposals: false,     // D05-4 Penelitian Saya Empty
    detailConnError: false     // D05-2 Detail Status Error Koneksi
  },

  init() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') {
      localStorage.removeItem(STORAGE_KEY);
      this.resetData();
      if (window.history && window.history.replaceState) {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, document.title, cleanUrl);
      }
      return;
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.drafts = Array.isArray(parsed.drafts) ? parsed.drafts : structuredClone(INITIAL_DRAFTS);
        this.proposals = Array.isArray(parsed.proposals) ? parsed.proposals : structuredClone(INITIAL_PROPOSALS);
      } catch (err) {
        this.resetData();
      }
    } else {
      this.drafts = structuredClone(INITIAL_DRAFTS);
      this.proposals = structuredClone(INITIAL_PROPOSALS);
      this.persist();
    }
  },

  persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        drafts: this.drafts,
        proposals: this.proposals
      })
    );
  },

  resetData() {
    this.drafts = structuredClone(INITIAL_DRAFTS);
    this.proposals = structuredClone(INITIAL_PROPOSALS);
    this.draftSearch = '';
    this.draftPage = 1;
    this.propSearch = '';
    this.propFilterSkema = '';
    this.propFilterTahapan = '';
    this.propFilterStatus = '';
    this.propFilterTahun = '2026/2027';
    this.propPage = 1;
    this.form = null;
    this.simFlags = {
      emptyWaves: false,
      emptyDrafts: false,
      waveClosedOnSubmit: false,
      emptyProposals: false,
      detailConnError: false
    };
    this.persist();
  },

  createFreshForm(waveId) {
    const wave = WAVES.find((w) => w.id === waveId) || WAVES[0];
    this.form = {
      draftId: null,
      waveId: wave.id,
      waveName: wave.name,
      waveShort: wave.shortName,
      waveDeadlineLong: wave.batasAkhirLong,
      step: 1,
      judul: '',
      skema: 'Penelitian Terapan',
      bidang: 'Teknologi Informasi',
      deskripsi: '',
      team: [{ ...CURRENT_USER }],
      danaHR: 0,
      danaNonHR: 0,
      usulanPublikasi: 'Jurnal Ilmiah Nasional',
      usulanHKI: 'Hak Cipta',
      file: null,
      errors: {}
    };
  },

  loadDraftIntoForm(draftId) {
    const draft = this.drafts.find((d) => d.id === draftId);
    if (!draft) return false;
    const wave = WAVES.find((w) => w.id === draft.waveId) || WAVES[0];
    this.form = {
      draftId: draft.id,
      waveId: wave.id,
      waveName: wave.name,
      waveShort: wave.shortName,
      waveDeadlineLong: wave.batasAkhirLong,
      step: draft.step || 1,
      judul: draft.judul || '',
      skema: draft.skema || 'Penelitian Terapan',
      bidang: draft.bidang || 'Teknologi Informasi',
      deskripsi: draft.deskripsi || '',
      team: structuredClone(draft.team || [{ ...CURRENT_USER }]),
      danaHR: Number(draft.danaHR) || 0,
      danaNonHR: Number(draft.danaNonHR) || 0,
      usulanPublikasi: draft.usulanPublikasi || 'Jurnal Ilmiah Nasional',
      usulanHKI: draft.usulanHKI || 'Hak Cipta',
      file: draft.file ? structuredClone(draft.file) : null,
      errors: {}
    };
    return true;
  },

  saveCurrentFormAsDraft() {
    if (!this.form) return null;
    const now = formatWIBDate(new Date());
    const skemaShort = this.form.skema.replace('Penelitian ', '');
    const draftPayload = {
      id: this.form.draftId || 'draft-' + Date.now(),
      waveId: this.form.waveId,
      waveShort: this.form.waveShort,
      judul: this.form.judul.trim() || '(Tanpa Judul — Draf Proposal)',
      skema: this.form.skema,
      skemaShort,
      bidang: this.form.bidang,
      deskripsi: this.form.deskripsi,
      team: structuredClone(this.form.team),
      danaHR: this.form.danaHR,
      danaNonHR: this.form.danaNonHR,
      usulanPublikasi: this.form.usulanPublikasi,
      usulanHKI: this.form.usulanHKI,
      file: this.form.file ? structuredClone(this.form.file) : null,
      step: this.form.step,
      updatedAt: now
    };

    const existingIdx = this.drafts.findIndex((d) => d.id === draftPayload.id);
    if (existingIdx >= 0) this.drafts.splice(existingIdx, 1);
    this.drafts.unshift(draftPayload);
    this.draftPage = 1;
    this.persist();
    return draftPayload;
  },

  deleteDraft(draftId) {
    this.drafts = this.drafts.filter((d) => d.id !== draftId);
    this.persist();
  },

  submitCurrentForm() {
    if (!this.form) return null;
    const now = formatWIBDate(new Date());
    const skemaShort = this.form.skema.replace('Penelitian ', '');
    const newProp = {
      id: 'prop-' + Date.now(),
      judul: this.form.judul.trim(),
      skema: this.form.skema,
      skemaShort,
      bidang: this.form.bidang,
      tahapan: 'Pengajuan Proposal',
      statusProposal: 'Diajukan',
      statusPenelitian: null,
      status: 'Diajukan',
      tahun: '2026/2027',
      waveName: this.form.waveName,
      deskripsi: this.form.deskripsi.trim(),
      team: structuredClone(this.form.team),
      danaHR: this.form.danaHR,
      danaNonHR: this.form.danaNonHR,
      usulanPublikasi: this.form.usulanPublikasi,
      usulanHKI: this.form.skema === 'Penelitian Terapan' ? this.form.usulanHKI : null,
      file: this.form.file ? { name: this.form.file.name, size: this.form.file.size } : null,
      submittedAt: now,
      updatedAt: now,
      reviewerNote: null,
      kesanggupanFile: null,
      kemajuanFile: null,
      laporanAkhir: null
    };

    this.proposals.unshift(newProp);
    if (this.form.draftId) {
      this.drafts = this.drafts.filter((d) => d.id !== this.form.draftId);
    }
    this.propFilterSkema = '';
    this.propFilterTahapan = '';
    this.propFilterStatus = '';
    this.propFilterTahun = '2026/2027';
    this.propSearch = '';
    this.propPage = 1;
    this.form = null;
    this.persist();
    return newProp;
  },

  updateProposal(propId, updater) {
    const prop = this.proposals.find((p) => p.id === propId);
    if (!prop) return null;
    updater(prop);
    prop.updatedAt = formatWIBDate(new Date());
    this.persist();
    return prop;
  }
};

function formatWIBDate(date) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const dd = String(date.getDate()).padStart(2, '0');
  const mmm = months[date.getMonth()];
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${dd} ${mmm} ${yyyy}, ${hh}:${min} WIB`;
}

function formatRupiah(num) {
  const clean = Math.max(0, Math.round(Number(num) || 0));
  return 'Rp ' + clean.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function parseRupiah(str) {
  const digits = String(str || '').replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

function formatFileSize(bytes) {
  if (!bytes) return '0 KB';
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  return Math.round(bytes / 1024) + ' KB';
}
