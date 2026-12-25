/* ==========================================================================
   UCP 3 USER TESTING ANALYTICS, HEATMAP & SCENARIO SIMULATOR
   Shortcut: Ctrl + Shift + T
   ========================================================================== */

const TestingTracker = {
  isPanelOpen: false,
  isRecording: false,
  isHeatmapVisible: false,
  startTime: null,
  elapsedMs: 0,
  timerInterval: null,
  totalClicks: 0,
  errorCount: 0,
  clicks: [],

  init() {
    document.addEventListener('click', (e) => {
      if (!this.isRecording) return;
      if (e.target.closest('#testing-panel')) return;

      this.totalClicks++;
      const step = AppState.route === 'form' && AppState.form ? AppState.form.step : 0;
      this.clicks.push({
        x: e.clientX,
        y: e.clientY,
        w: window.innerWidth,
        h: window.innerHeight,
        route: AppState.route,
        step,
        ts: Date.now()
      });

      this.updateUI();
      if (this.isHeatmapVisible) this.renderHeatmap();
    });

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        this.togglePanel();
      }
    });

    window.addEventListener('resize', () => {
      if (this.isHeatmapVisible) this.renderHeatmap();
    });
  },

  togglePanel() {
    this.isPanelOpen = !this.isPanelOpen;
    document.getElementById('testing-panel')?.classList.toggle('is-open', this.isPanelOpen);
    this.updateUI();
  },

  toggleRecording() {
    if (this.isRecording) {
      this.isRecording = false;
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    } else {
      this.isRecording = true;
      this.startTime = Date.now() - this.elapsedMs;
      this.timerInterval = setInterval(() => {
        this.elapsedMs = Date.now() - this.startTime;
        this.updateUI();
      }, 250);
    }
    this.updateUI();
  },

  logError() {
    if (!this.isRecording) return;
    this.errorCount++;
    this.updateUI();
  },

  resetSession() {
    this.isRecording = false;
    clearInterval(this.timerInterval);
    this.timerInterval = null;
    this.elapsedMs = 0;
    this.totalClicks = 0;
    this.errorCount = 0;
    this.clicks = [];
    this.updateUI();
    this.renderHeatmap();
  },

  toggleHeatmap() {
    this.isHeatmapVisible = !this.isHeatmapVisible;
    document.getElementById('heatmap-canvas')?.classList.toggle('is-visible', this.isHeatmapVisible);
    if (this.isHeatmapVisible) this.renderHeatmap();
    this.updateUI();
  },

  renderHeatmap() {
    const canvas = document.getElementById('heatmap-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const currentStep = AppState.route === 'form' && AppState.form ? AppState.form.step : 0;
    const points = this.clicks.filter((c) => c.route === AppState.route && c.step === currentStep);

    points.forEach((pt) => {
      const grad = ctx.createRadialGradient(pt.x, pt.y, 4, pt.x, pt.y, 38);
      grad.addColorStop(0, 'rgba(240, 0, 60, 0.72)');
      grad.addColorStop(0.45, 'rgba(245, 158, 11, 0.42)');
      grad.addColorStop(1, 'rgba(29, 78, 216, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 38, 0, Math.PI * 2);
      ctx.fill();
    });
  },

  exportSummary() {
    const secs = (this.elapsedMs / 1000).toFixed(1);
    const errRate = this.totalClicks > 0 ? ((this.errorCount / this.totalClicks) * 100).toFixed(1) : '0.0';
    const report = {
      module: 'LPPM Portal UTBJ (D01-D05)',
      exportedAt: new Date().toISOString(),
      timeSuccessSeconds: Number(secs),
      totalClicks: this.totalClicks,
      errorCount: this.errorCount,
      errorRatePercent: Number(errRate),
      clickPoints: this.clicks
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `UCP3_Testing_LPPM_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  updateUI() {
    const sec = Math.floor(this.elapsedMs / 1000);
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    const errRate = this.totalClicks > 0 ? Math.round((this.errorCount / this.totalClicks) * 100) : 0;

    const elTime = document.getElementById('tp-time');
    const elClicks = document.getElementById('tp-clicks');
    const elErr = document.getElementById('tp-errors');
    const btnRec = document.getElementById('tp-rec-btn');
    const btnHeat = document.getElementById('tp-heat-btn');

    if (elTime) elTime.textContent = `${mm}:${ss}`;
    if (elClicks) elClicks.textContent = String(this.totalClicks);
    if (elErr) elErr.textContent = `${this.errorCount} (${errRate}%)`;
    if (btnRec) {
      btnRec.textContent = this.isRecording ? '⏸ Pause Rekam' : '▶ Mulai Task';
      btnRec.classList.toggle('is-active', this.isRecording);
    }
    if (btnHeat) {
      btnHeat.textContent = this.isHeatmapVisible ? '🔥 Sembunyikan' : '🔥 Heatmap';
      btnHeat.classList.toggle('is-active', this.isHeatmapVisible);
    }

    document.getElementById('sim-d01-empty')?.classList.toggle('is-active', AppState.simFlags.emptyWaves);
    document.getElementById('sim-d01-empty-drafts')?.classList.toggle('is-active', AppState.simFlags.emptyDrafts);
    document.getElementById('sim-d01-closed')?.classList.toggle('is-active', AppState.simFlags.waveClosedOnSubmit);
    document.getElementById('sim-d05-empty')?.classList.toggle('is-active', AppState.simFlags.emptyProposals);
    document.getElementById('sim-d05-error')?.classList.toggle('is-active', AppState.simFlags.detailConnError);
  }
};
