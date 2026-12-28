/* ==========================================================================
   MOCK DATA — LPPM PORTAL UTBJ BANDUNG (COMPLETE D01 - D05, HI-FI SYNCED)
   ========================================================================== */

const CURRENT_USER = {
  id: '0415088001',
  role: 'Ketua',
  name: 'Dr. Ir. Budi Santoso',
  jabatan: 'Lektor Kepala',
  prodi: 'Teknologi Informasi',
  title: 'Ketua Peneliti',
  locked: true
};

const WAVES = [
  {
    id: 'wave-1',
    name: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    shortName: 'Gelombang 1',
    status: 'Dibuka',
    tanggalMulai: '01/03/2026',
    batasAkhir: '31/03/2026',
    batasAkhirLong: '31 Maret 2026',
    sisaWaktu: 'Sisa Waktu: 24 Hari lagi',
    skemaTersedia: 'Dasar, Terapan, Pengembangan'
  }
];

const TEMPLATES = [
  {
    id: 'tpl-dasar',
    skema: 'Penelitian Dasar',
    title: 'Skema Penelitian Dasar',
    format: 'DOCX',
    size: '450 KB',
    luaran: 'Publikasi',
    filename: 'Template_Proposal_Penelitian_Dasar_UTBJ_2026.docx'
  },
  {
    id: 'tpl-terapan',
    skema: 'Penelitian Terapan',
    title: 'Skema Penelitian Terapan',
    format: 'DOCX',
    size: '520 KB',
    luaran: 'Publikasi dan HKI',
    filename: 'Template_Proposal_Penelitian_Terapan_UTBJ_2026.docx'
  },
  {
    id: 'tpl-pengembangan',
    skema: 'Penelitian Pengembangan',
    title: 'Skema Penelitian Pengembangan',
    format: 'DOCX',
    size: '580 KB',
    luaran: 'Publikasi, Uji Industri & Masyarakat',
    filename: 'Template_Proposal_Penelitian_Pengembangan_UTBJ_2026.docx'
  }
];

const SKEMA_LUARAN = {
  'Penelitian Dasar': [
    'Publikasi Ilmiah Bereputasi'
  ],
  'Penelitian Terapan': [
    'Publikasi Ilmiah Bereputasi',
    'HKI (Hak Cipta / Paten Sederhana)'
  ],
  'Penelitian Pengembangan': [
    'Publikasi Ilmiah Bereputasi',
    'Hasil Uji Industri',
    'Bukti Penggunaan di Masyarakat'
  ]
};

const JENIS_PUBLIKASI_OPTIONS = [
  'Jurnal Ilmiah Nasional',
  'Jurnal Ilmiah Internasional',
  'Proceeding Seminar Nasional',
  'Proceeding Seminar Internasional',
  'Buku Referensi / Buku Ajar',
  'Poster Ilmiah'
];

const JENIS_HKI_OPTIONS = [
  'Hak Cipta',
  'Paten',
  'Paten Sederhana',
  'Merek',
  'Desain Industri'
];

const BIDANG_OPTIONS = [
  'Teknologi Informasi',
  'Sistem Informasi',
  'Teknik Elektro',
  'Agroteknologi',
  'Rekayasa Industri',
  'Manajemen & Bisnis'
];

const ACADEMIC_DIRECTORY = [
  { id: '0422118502', type: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
  { id: '0418099103', type: 'Anggota Dosen', name: 'Dr. Hendra Wijaya, M.T.', jabatan: 'Lektor Kepala', prodi: 'Teknik Elektro' },
  { id: '0411058804', type: 'Anggota Dosen', name: 'Rina Kusuma, M.Kom.', jabatan: 'Asisten Ahli', prodi: 'Teknologi Informasi' },
  { id: '20230140099', type: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' },
  { id: '20230140112', type: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' },
  { id: '20220140045', type: 'Anggota Mahasiswa', name: 'Rizky Pratama', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
];

const INITIAL_DRAFTS = [
  {
    id: 'draft-1',
    waveId: 'wave-1',
    waveShort: 'Gelombang 1',
    judul: 'Sistem Pemantauan Kelembaban Greenhouse Berbasis IoT',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Teknologi Informasi',
    deskripsi: 'Penelitian ini merancang sistem pemantauan kelembaban udara dan suhu mikro greenhouse berbasis sensor IoT berdaya rendah untuk meningkatkan produktivitas tanaman hortikultura.',
    team: [
      { ...CURRENT_USER },
      { id: '0422118502', role: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 12000000,
    danaNonHR: 28000000,
    usulanPublikasi: 'Jurnal Ilmiah Nasional',
    usulanHKI: 'Paten Sederhana',
    file: null,
    step: 2,
    updatedAt: '12 Mar 2026, 14:20 WIB'
  },
  {
    id: 'draft-2',
    waveId: 'wave-1',
    waveShort: 'Gelombang 1',
    judul: 'Optimasi Klasifikasi Citra Daun Kopi Berbasis CNN',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Teknologi Informasi',
    deskripsi: 'Pengembangan arsitektur Convolutional Neural Network ringan untuk deteksi dini penyakit karat daun pada tanaman kopi arabika.',
    team: [{ ...CURRENT_USER }],
    danaHR: 0,
    danaNonHR: 0,
    usulanPublikasi: 'Jurnal Ilmiah Nasional',
    usulanHKI: null,
    file: null,
    step: 1,
    updatedAt: '10 Mar 2026, 09:15 WIB'
  },
  {
    id: 'draft-3',
    waveId: 'wave-1',
    waveShort: 'Gelombang 1',
    judul: 'Prototipe Pengering Gabah Otomatis Tenaga Surya',
    skema: 'Penelitian Pengembangan',
    skemaShort: 'Pengembangan',
    bidang: 'Teknik Elektro',
    deskripsi: 'Pembuatan alat pengering gabah hibrida tenaga surya dengan kendali suhu otomatis untuk kelompok tani skala menengah.',
    team: [
      { ...CURRENT_USER },
      { id: '0418099103', role: 'Anggota Dosen', name: 'Dr. Hendra Wijaya, M.T.', jabatan: 'Lektor Kepala', prodi: 'Teknik Elektro' },
      { id: '20230140112', role: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' }
    ],
    danaHR: 10000000,
    danaNonHR: 30000000,
    usulanPublikasi: 'Jurnal Ilmiah Internasional',
    usulanHKI: null,
    file: { name: 'Proposal_Pengering_Gabah_2026.pdf', size: 2516582, valid: true },
    step: 3,
    updatedAt: '08 Mar 2026, 16:40 WIB'
  },
  {
    id: 'draft-4',
    waveId: 'wave-1',
    waveShort: 'Gelombang 1',
    judul: 'Analisis Sentimen Layanan Akademik Berbasis IndoBERT',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Sistem Informasi',
    deskripsi: 'Pemodelan klasifikasi umpan balik mahasiswa terhadap layanan akademik menggunakan fine-tuning IndoBERT.',
    team: [{ ...CURRENT_USER }],
    danaHR: 0,
    danaNonHR: 0,
    usulanPublikasi: 'Proceeding Seminar Nasional',
    usulanHKI: null,
    file: null,
    step: 1,
    updatedAt: '05 Mar 2026, 11:05 WIB'
  },
  {
    id: 'draft-5',
    waveId: 'wave-1',
    waveShort: 'Gelombang 1',
    judul: 'Sistem Deteksi Dini Kualitas Air Sungai Berbasis LoRaWAN',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Teknologi Informasi',
    deskripsi: 'Monitoring kadar pH, kekeruhan, dan oksigen terlarut secara real-time menggunakan jaringan LoRaWAN untuk kawasan DAS.',
    team: [
      { ...CURRENT_USER },
      { id: '0411058804', role: 'Anggota Dosen', name: 'Rina Kusuma, M.Kom.', jabatan: 'Asisten Ahli', prodi: 'Teknologi Informasi' },
      { id: '20230140112', role: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' }
    ],
    danaHR: 9000000,
    danaNonHR: 21000000,
    usulanPublikasi: 'Jurnal Ilmiah Nasional',
    usulanHKI: 'Hak Cipta',
    file: null,
    step: 2,
    updatedAt: '03 Mar 2026, 15:30 WIB'
  }
];

const INITIAL_PROPOSALS = [
  {
    id: 'prop-0',
    judul: 'Pengembangan Sistem Prediksi Cuaca Mikro',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Teknologi Informasi',
    tahapan: 'Pengajuan Proposal',
    statusProposal: 'Diajukan',
    statusPenelitian: null,
    status: 'Diajukan',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Sistem prediksi cuaca mikro jangka pendek berbasis machine learning untuk mendukung penjadwalan tanam.',
    team: [
      { ...CURRENT_USER },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 7500000,
    danaNonHR: 17500000,
    file: { name: 'Proposal_Cuaca_Mikro_2026.pdf', size: 1992294 },
    submittedAt: '14 Mar 2026, 10:15 WIB',
    updatedAt: '14 Mar 2026, 10:15 WIB',
    reviewerNote: null,
    kesanggupanFile: null,
    kemajuanFile: null,
    laporanAkhir: null
  },
  {
    id: 'prop-2',
    judul: 'Rancang Bangun Sistem Sensor IoT Pertanian',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Teknologi Informasi',
    tahapan: 'Surat Kesanggupan',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: null,
    status: 'Proposal Diterima',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Implementasi perangkat sensor kelembaban dan penyiraman otomatis berbasis IoT di kebun percobaan.',
    team: [
      { ...CURRENT_USER },
      { id: '0422118502', role: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 12000000,
    danaNonHR: 28000000,
    file: { name: 'Proposal_IoT_Pertanian_2026.pdf', size: 2516582 },
    submittedAt: '24 Agu 2026, 09:15 WIB',
    updatedAt: '18 Okt 2026, 14:30 WIB',
    reviewerNote: 'Proposal sangat baik, metodologi sensor IoT terstruktur dan aplikatif. Pertahankan jadwal pelaksanaan pada tahap implementasi.',
    reviewerDate: '05 Okt 2026',
    kesanggupanFile: null,
    kemajuanFile: null,
    laporanAkhir: null
  },
  {
    id: 'prop-3',
    judul: 'Penerapan Deep Learning Multi-Spectral Kopi',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Agroteknologi',
    tahapan: 'Laporan Kemajuan',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Sedang Berjalan',
    status: 'Sedang Berjalan',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Klasifikasi tingkat kematangan buah kopi menggunakan citra multi-spektral dan arsitektur deep learning.',
    team: [
      { ...CURRENT_USER },
      { id: '0418099103', role: 'Anggota Dosen', name: 'Dr. Hendra Wijaya, M.T.', jabatan: 'Lektor Kepala', prodi: 'Teknik Elektro' },
      { id: '20230140112', role: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' }
    ],
    danaHR: 9000000,
    danaNonHR: 21000000,
    file: { name: 'Proposal_Kopi_Multispectral.pdf', size: 3145728 },
    submittedAt: '10 Jan 2026, 09:00 WIB',
    updatedAt: '14 Mar 2026, 11:20 WIB',
    reviewerNote: 'Metodologi akuisisi citra multi-spektral solid dan layak didanai penuh.',
    reviewerDate: '02 Feb 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_Budi.pdf', size: 1258291 },
    kemajuanFile: null,
    laporanAkhir: null
  },
  {
    id: 'prop-4',
    judul: 'Sistem Monitoring Air Tambak Berdaya Rendah',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Teknologi Informasi',
    tahapan: 'Laporan Akhir',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Sedang Berjalan',
    status: 'Sedang Berjalan',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Perancangan node sensor kualitas air tambak berdaya rendah dengan integrasi dashboard pemantauan.',
    team: [
      { ...CURRENT_USER },
      { id: '0422118502', role: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 11000000,
    danaNonHR: 29000000,
    file: { name: 'Proposal_Air_Tambak_2026.pdf', size: 2350000 },
    submittedAt: '05 Jan 2026, 10:00 WIB',
    updatedAt: '24 Apr 2026, 14:22 WIB',
    reviewerNote: 'Progres lapangan sangat baik. Pastikan publikasi ilmiah dan sertifikat HKI dilengkapi pada pelaporan akhir.',
    reviewerDate: '15 Mar 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_Tambak.pdf', size: 1180000 },
    kemajuanFile: { name: 'Laporan_Kemajuan_Tambak.pdf', size: 2450000 },
    laporanAkhir: null
  },
  {
    id: 'prop-5',
    judul: 'Pengembangan Sistem Irigasi Otomatis Tenaga Surya',
    skema: 'Penelitian Pengembangan',
    skemaShort: 'Pengembangan',
    bidang: 'Teknik Elektro',
    tahapan: 'Laporan Akhir',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Sedang Berjalan',
    status: 'Sedang Berjalan',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Pengembangan dan pengujian lapangan sistem irigasi tetes otomatis tenaga surya bersama mitra industri.',
    team: [
      { ...CURRENT_USER },
      { id: '0418099103', role: 'Anggota Dosen', name: 'Dr. Hendra Wijaya, M.T.', jabatan: 'Lektor Kepala', prodi: 'Teknik Elektro' },
      { id: '20220140045', role: 'Anggota Mahasiswa', name: 'Rizky Pratama', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 12000000,
    danaNonHR: 33000000,
    file: { name: 'Proposal_Irigasi_Surya_2026.pdf', size: 2800000 },
    submittedAt: '04 Jan 2026, 08:30 WIB',
    updatedAt: '20 Apr 2026, 10:15 WIB',
    reviewerNote: 'Produk prototipe memenuhi standar uji awal. Lengkapi bukti uji industri dan penggunaan di masyarakat.',
    reviewerDate: '12 Mar 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_Irigasi.pdf', size: 1120000 },
    kemajuanFile: { name: 'Laporan_Kemajuan_Irigasi.pdf', size: 2300000 },
    laporanAkhir: null
  },
  {
    id: 'prop-7',
    judul: 'Optimasi Rute Distribusi Logistik Pangan',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Rekayasa Industri',
    tahapan: 'Selesai',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Selesai',
    status: 'Selesai',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Algoritma optimasi rute kendaraan untuk menekan biaya distribusi komoditas pangan segar antar daerah.',
    team: [
      { ...CURRENT_USER },
      { id: '0422118502', role: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
      { id: '20230140112', role: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' }
    ],
    danaHR: 10500000,
    danaNonHR: 24500000,
    file: { name: 'Proposal_Logistik_Pangan.pdf', size: 2202009 },
    submittedAt: '18 Okt 2025, 13:20 WIB',
    updatedAt: '10 Mei 2026, 16:00 WIB',
    reviewerNote: 'Seluruh luaran wajib telah diverifikasi dan dinyatakan tuntas.',
    reviewerDate: '10 Mei 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_Logistik.pdf', size: 1100000 },
    kemajuanFile: { name: 'Laporan_Kemajuan_Logistik.pdf', size: 2100000 },
    laporanAkhir: { file: { name: 'Laporan_Akhir_Logistik.pdf', size: 2600000 }, luaranLengkap: true }
  },
  {
    id: 'prop-1',
    judul: 'Kajian Big Data Analisis Sentimen Energi',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Teknologi Informasi',
    tahapan: 'Pengajuan Proposal',
    statusProposal: 'Dalam Review',
    statusPenelitian: null,
    status: 'Dalam Review',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Analisis opini publik terhadap transisi energi terbarukan berbasis pemrosesan bahasa alami skala besar.',
    team: [
      { ...CURRENT_USER },
      { id: '0411058804', role: 'Anggota Dosen', name: 'Rina Kusuma, M.Kom.', jabatan: 'Asisten Ahli', prodi: 'Teknologi Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 7500000,
    danaNonHR: 17500000,
    file: { name: 'Proposal_Sentimen_Energi_2026.pdf', size: 1992294 },
    submittedAt: '24 Agu 2026, 09:15 WIB',
    updatedAt: '18 Okt 2026, 14:30 WIB',
    reviewerNote: null,
    kesanggupanFile: null,
    kemajuanFile: null,
    laporanAkhir: null
  },
  {
    id: 'prop-6',
    judul: 'Analisis Pola Mobilitas Perkotaan Berbasis GPS',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Sistem Informasi',
    tahapan: 'Pengajuan Proposal',
    statusProposal: 'Proposal Ditolak',
    statusPenelitian: null,
    status: 'Proposal Ditolak',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Studi pola pergerakan komuter harian menggunakan data lintasan GPS anonim.',
    team: [
      { ...CURRENT_USER },
      { id: '0411058804', role: 'Anggota Dosen', name: 'Rina Kusuma, M.Kom.', jabatan: 'Asisten Ahli', prodi: 'Teknologi Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 10000000,
    danaNonHR: 25000000,
    file: { name: 'Proposal_Mobilitas_GPS.pdf', size: 2100000 },
    submittedAt: '24 Agu 2026, 09:15 WIB',
    updatedAt: '18 Okt 2026, 14:30 WIB',
    reviewerNote: 'Metodologi penelitian belum menjelaskan instrumen validasi data secara terukur dan rincian anggaran (RAB) melebihi pagu maksimal skema Penelitian Dasar.',
    reviewerDate: '05 Okt 2026',
    kesanggupanFile: null,
    kemajuanFile: null,
    laporanAkhir: null
  },
  {
    id: 'prop-8',
    judul: 'Deteksi Kualitas Air Irigasi Berbasis Sensor pH',
    skema: 'Penelitian Terapan',
    skemaShort: 'Terapan',
    bidang: 'Teknologi Informasi',
    tahapan: 'Evaluasi Akhir',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Selesai Tidak Tuntas',
    status: 'Selesai Tidak Tuntas',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Pengukuran pH dan kekeruhan air irigasi otomatis berbasis mikrokontroler.',
    team: [
      { ...CURRENT_USER },
      { id: '0422118502', role: 'Anggota Dosen', name: 'Siti Aminah, M.Cs.', jabatan: 'Lektor', prodi: 'Sistem Informasi' },
      { id: '20230140099', role: 'Anggota Mahasiswa', name: 'Ahmad Fauzi', jabatan: 'Mahasiswa S1', prodi: 'Teknologi Informasi' }
    ],
    danaHR: 9000000,
    danaNonHR: 21000000,
    file: { name: 'Proposal_Sensor_pH.pdf', size: 1850000 },
    submittedAt: '15 Jan 2026, 09:00 WIB',
    updatedAt: '15 Mei 2026, 10:00 WIB',
    reviewerNote: 'Laporan akhir telah dinyatakan sah, namun sertifikat HKI sebagai luaran wajib Skema Terapan belum diunggah hingga batas akhir periode pelaporan sehingga status ditetapkan Selesai Tidak Tuntas.',
    reviewerDate: '15 Mei 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_pH.pdf', size: 1100000 },
    kemajuanFile: { name: 'Laporan_Kemajuan_pH.pdf', size: 2050000 },
    laporanAkhir: {
      file: { name: 'Laporan_Akhir_Sensor_pH.pdf', size: 2400000 },
      luaranLengkap: false,
      checklist: [
        { label: 'File Laporan Akhir', status: 'Sah / Disetujui', ok: true },
        { label: 'Luaran Wajib 1: Publikasi Ilmiah', status: 'Sah / Disetujui', ok: true },
        { label: 'Luaran Wajib 2: Hak Kekayaan Intelektual (HKI)', status: 'Belum Tersedia', ok: false }
      ]
    }
  },
  {
    id: 'prop-9',
    judul: 'Analisis Sentimen Kebijakan Energi Terbarukan',
    skema: 'Penelitian Dasar',
    skemaShort: 'Dasar',
    bidang: 'Sistem Informasi',
    tahapan: 'Evaluasi Akhir',
    statusProposal: 'Proposal Diterima',
    statusPenelitian: 'Tidak Selesai',
    status: 'Tidak Selesai',
    tahun: '2026/2027',
    waveName: 'Gelombang 1 - Hibah Penelitian Internal 2026',
    deskripsi: 'Klasifikasi sentimen masyarakat terhadap kebijakan subsidi energi terbarukan di media sosial.',
    team: [
      { ...CURRENT_USER },
      { id: '0411058804', role: 'Anggota Dosen', name: 'Rina Kusuma, M.Kom.', jabatan: 'Asisten Ahli', prodi: 'Teknologi Informasi' },
      { id: '20230140112', role: 'Anggota Mahasiswa', name: 'Nadia Putri Rahmawati', jabatan: 'Mahasiswa S1', prodi: 'Sistem Informasi' }
    ],
    danaHR: 6000000,
    danaNonHR: 14000000,
    file: { name: 'Proposal_Kebijakan_Energi.pdf', size: 1750000 },
    submittedAt: '12 Jan 2026, 11:00 WIB',
    updatedAt: '15 Mei 2026, 10:00 WIB',
    reviewerNote: 'Penelitian dinyatakan Tidak Selesai karena berkas Laporan Akhir tidak diunggah hingga batas akhir periode pelaporan yang ditetapkan LPPM.',
    reviewerDate: '15 Mei 2026',
    kesanggupanFile: { name: 'Surat_Kesanggupan_Energi.pdf', size: 1050000 },
    kemajuanFile: { name: 'Laporan_Kemajuan_Energi.pdf', size: 1900000 },
    laporanAkhir: null
  }
];
