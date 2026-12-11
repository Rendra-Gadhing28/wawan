/* ==========================================================================
   KONSTANTA & DATA CONTOH CADANGAN (FALLBACK JIKA DIBUKA TANPA SERVER)
   ========================================================================== */
const STORAGE_KEY = "gm_surat_undangan_v1";
const THEME_KEY = "gm_dashboard_theme_v1";
const BATCH_SIZE = 10;

const NAMA_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const BULAN_SINGKAT = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
];

const NAMA_HARI = [
  "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"
];

// 36 data realistis instansi Jawa Tengah (Oktober 2026 - Januari 2027)
const FALLBACK_DATA = [
  {
    id: "srt-01",
    nomor_surat: "012/DISPORAPAR/X/2026",
    tanggal_surat: "2026-10-02",
    instansi_pengundang: "Dinas Kepemudaan, Olahraga dan Pariwisata Prov. Jateng",
    perihal_kegiatan: "Rapat Koordinasi Kalender Event Wisata Jawa Tengah 2027",
    tanggal_kegiatan: "2026-10-08",
    waktu: "09.00 - 12.00 WIB",
    tempat: "Aula Gedung C Disporapar Jateng, Semarang",
    peran_gm: "Narasumber",
    biaya: 450000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Membawa paparan okupansi hotel triwulan III"
  },
  {
    id: "srt-02",
    nomor_surat: "108/PHRI-JTG/X/2026",
    tanggal_surat: "2026-10-05",
    instansi_pengundang: "BPD PHRI Jawa Tengah",
    perihal_kegiatan: "Musyawarah Kerja Daerah dan Evaluasi Tarif Kamar",
    tanggal_kegiatan: "2026-10-12",
    waktu: "13.00 - 16.30 WIB",
    tempat: "Hotel Gumaya Tower, Semarang",
    peran_gm: "Pengurus Bidang Perhotelan",
    biaya: 1250000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Kontribusi kepesertaan penuh"
  },
  {
    id: "srt-03",
    nomor_surat: "451/KPwBI-SMG/X/2026",
    tanggal_surat: "2026-10-09",
    instansi_pengundang: "Kantor Perwakilan Bank Indonesia Provinsi Jawa Tengah",
    perihal_kegiatan: "Forum Konsultasi Ekonomi dan Inflasi Daerah",
    tanggal_kegiatan: "2026-10-15",
    waktu: "08.30 - 11.30 WIB",
    tempat: "Gedung Bank Indonesia Jl. Imam Bardjo, Semarang",
    peran_gm: "Tamu Undangan",
    biaya: 0,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Dresscode batik lengan panjang"
  },
  {
    id: "srt-04",
    nomor_surat: "214/KADIN-JTG/X/2026",
    tanggal_surat: "2026-10-13",
    instansi_pengundang: "Kadin Provinsi Jawa Tengah",
    perihal_kegiatan: "Temu Bisnis Pelaku Usaha Pariwisata dan UMKM",
    tanggal_kegiatan: "2026-10-20",
    waktu: "10.00 - 14.00 WIB",
    tempat: "Menara Suara Merdeka Lt. 12, Semarang",
    peran_gm: "Panelis",
    biaya: 350000,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Rina Kusumawardani (Director of Sales & Marketing)",
    keterangan: "GM mendampingi kunjungan audit pusat"
  },
  {
    id: "srt-05",
    nomor_surat: "089/UNNES-FEB/X/2026",
    tanggal_surat: "2026-10-16",
    instansi_pengundang: "Fakultas Ekonomika dan Bisnis Universitas Negeri Semarang",
    perihal_kegiatan: "Kuliah Umum Praktisi Industri Hospitality",
    tanggal_kegiatan: "2026-10-23",
    waktu: "09.00 - 11.00 WIB",
    tempat: "Auditorium FEB UNNES Sekaran, Gunungpati",
    peran_gm: "Pembicara Utama",
    biaya: 250000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Penandatanganan kerja sama magang mahasiswa"
  },
  {
    id: "srt-06",
    nomor_surat: "302/PEMPROV-JTG/X/2026",
    tanggal_surat: "2026-10-21",
    instansi_pengundang: "Sekretariat Daerah Provinsi Jawa Tengah",
    perihal_kegiatan: "Rapat Persiapan Malam Apresiasi Investasi Jateng",
    tanggal_kegiatan: "2026-10-27",
    waktu: "10.00 - 12.00 WIB",
    tempat: "Gedung Gradhika Bhakti Praja, Semarang",
    peran_gm: "Mitra Akomodasi",
    biaya: 0,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Bambang Sutrisno (Executive Assistant Manager)",
    keterangan: "Koordinasi blok kamar tamu VVIP"
  },
  {
    id: "srt-07",
    nomor_surat: "054/ASITA-JTG/X/2026",
    tanggal_surat: "2026-10-24",
    instansi_pengundang: "DPD ASITA Jawa Tengah",
    perihal_kegiatan: "Table Top Travel Mart Semarang - Solo - Jogja",
    tanggal_kegiatan: "2026-10-30",
    waktu: "09.00 - 17.00 WIB",
    tempat: "PO Hotel Semarang",
    peran_gm: "Peserta Booth",
    biaya: 2750000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Biaya sewa meja pameran dan brosur promosi"
  },
  {
    id: "srt-08",
    nomor_surat: "177/DISBUDPAR-SMG/XI/2026",
    tanggal_surat: "2026-11-01",
    instansi_pengundang: "Dinas Kebudayaan dan Pariwisata Kota Semarang",
    perihal_kegiatan: "Kurasi Paket Wisata Kota Lama dan Kuliner Malam",
    tanggal_kegiatan: "2026-11-05",
    waktu: "14.00 - 16.00 WIB",
    tempat: "Gedung Oudetrap Kota Lama, Semarang",
    peran_gm: "Narasumber",
    biaya: 150000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Usulan bundling paket menginap akhir pekan"
  },
  {
    id: "srt-09",
    nomor_surat: "612/UNDIP-SV/XI/2026",
    tanggal_surat: "2026-11-03",
    instansi_pengundang: "Sekolah Vokasi Universitas Diponegoro",
    perihal_kegiatan: "Sidang Kurikulum Berbasis Industri Pariwisata",
    tanggal_kegiatan: "2026-11-09",
    waktu: "09.30 - 12.00 WIB",
    tempat: "Kampus Sekolah Vokasi UNDIP Tembalang",
    peran_gm: "Dewan Penasihat Industri",
    biaya: 200000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Review modul front office dan housekeeping"
  },
  {
    id: "srt-10",
    nomor_surat: "091/BPJS-TK-SMG/XI/2026",
    tanggal_surat: "2026-11-06",
    instansi_pengundang: "BPJS Ketenagakerjaan Cabang Semarang Pemuda",
    perihal_kegiatan: "Sosialisasi Perlindungan Pekerja Harian Lepas Hotel",
    tanggal_kegiatan: "2026-11-11",
    waktu: "10.00 - 12.00 WIB",
    tempat: "Kantor BPJS Ketenagakerjaan Jl. Pemuda, Semarang",
    peran_gm: "Pimpinan Perusahaan",
    biaya: 0,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Dian Maharani (Human Resources Manager)",
    keterangan: "Pendaftaran tenaga harian banquet"
  },
  {
    id: "srt-11",
    nomor_surat: "334/APINDO-JTG/XI/2026",
    tanggal_surat: "2026-11-09",
    instansi_pengundang: "DPP APINDO Jawa Tengah",
    perihal_kegiatan: "Dialog Ketahanan Usaha Sektor Jasa dan Perhotelan",
    tanggal_kegiatan: "2026-11-14",
    waktu: "13.00 - 15.30 WIB",
    tempat: "Hotel Padma Semarang",
    peran_gm: "Peserta",
    biaya: 600000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Pembahasan proyeksi UMK 2027"
  },
  {
    id: "srt-12",
    nomor_surat: "145/IHGMA-JTG/XI/2026",
    tanggal_surat: "2026-11-12",
    instansi_pengundang: "IHGMA DPD Jawa Tengah",
    perihal_kegiatan: "Gathering General Manager dan Benchmarking Energi Hijau",
    tanggal_kegiatan: "2026-11-18",
    waktu: "16.00 - 20.00 WIB",
    tempat: "Hotel Tentrem Semarang",
    peran_gm: "Anggota Aktif",
    biaya: 850000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Iuran kegiatan dan jamuan makan malam"
  },
  {
    id: "srt-13",
    nomor_surat: "205/DLHK-JTG/XI/2026",
    tanggal_surat: "2026-11-15",
    instansi_pengundang: "Dinas Lingkungan Hidup dan Kehutanan Prov. Jateng",
    perihal_kegiatan: "Bimbingan Teknis Pelaporan PROPER dan Limbah Cair",
    tanggal_kegiatan: "2026-11-20",
    waktu: "08.30 - 12.30 WIB",
    tempat: "Aula DLHK Jateng Jl. Setiabudi, Srondol",
    peran_gm: "Penanggung Jawab Usaha",
    biaya: 150000,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Agus Prasetyo (Chief Engineer)",
    keterangan: "Membawa hasil uji laboratorium IPAL"
  },
  {
    id: "srt-14",
    nomor_surat: "418/POLINES/XI/2026",
    tanggal_surat: "2026-11-18",
    instansi_pengundang: "Politeknik Negeri Semarang",
    perihal_kegiatan: "Pameran Tugas Akhir dan Rekrutmen Lulusan Vokasi",
    tanggal_kegiatan: "2026-11-24",
    waktu: "09.00 - 15.00 WIB",
    tempat: "Gedung Serba Guna Polines, Tembalang",
    peran_gm: "Tamu VIP",
    biaya: 500000,
    status_kehadiran: "Tidak hadir",
    diwakili_oleh: "",
    keterangan: "Bentrok jadwal rapat direksi di Jakarta"
  },
  {
    id: "srt-15",
    nomor_surat: "512/DISPERINDAG-JTG/XI/2026",
    tanggal_surat: "2026-11-21",
    instansi_pengundang: "Dinas Perindustrian dan Perdagangan Prov. Jateng",
    perihal_kegiatan: "Kurasi Produk Kerajinan Lokal untuk Amenitas Hotel",
    tanggal_kegiatan: "2026-11-26",
    waktu: "10.00 - 13.00 WIB",
    tempat: "Gedung Dekranasda Jawa Tengah, Semarang",
    peran_gm: "Pembeli Mitra",
    biaya: 1100000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Pembelian sampel suvenir batik dan keramik"
  },
  {
    id: "srt-16",
    nomor_surat: "076/BPPD-SMG/XI/2026",
    tanggal_surat: "2026-11-24",
    instansi_pengundang: "Badan Promosi Pariwisata Kota Semarang",
    perihal_kegiatan: "Penyusunan Kampanye Libur Akhir Tahun Semarang",
    tanggal_kegiatan: "2026-11-29",
    waktu: "13.30 - 16.00 WIB",
    tempat: "Balai Kota Semarang Ruang Lokakrida",
    peran_gm: "Anggota Unsur Perhotelan",
    biaya: 0,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Finalisasi diskon tiket masuk objek wisata"
  },
  {
    id: "srt-17",
    nomor_surat: "623/DPMPTSP-JTG/XII/2026",
    tanggal_surat: "2026-12-01",
    instansi_pengundang: "DPMPTSP Provinsi Jawa Tengah",
    perihal_kegiatan: "Central Java Investment Business Forum (CJIBF)",
    tanggal_kegiatan: "2026-12-04",
    waktu: "08.30 - 15.00 WIB",
    tempat: "Padma Hotel Semarang",
    peran_gm: "Mitra Pendukung",
    biaya: 3500000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Paket sponsorship hospitality delegasi investor"
  },
  {
    id: "srt-18",
    nomor_surat: "190/DISKOMINFO-JTG/XII/2026",
    tanggal_surat: "2026-12-03",
    instansi_pengundang: "Dinas Komunikasi dan Informatika Prov. Jateng",
    perihal_kegiatan: "Workshop Keamanan Data Pelanggan dan Transaksi Digital",
    tanggal_kegiatan: "2026-12-07",
    waktu: "09.00 - 12.00 WIB",
    tempat: "Grhadhika Bhakti Praja Lt. 2, Semarang",
    peran_gm: "Peserta",
    biaya: 0,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Rendra Pratama (IT Supervisor)",
    keterangan: "Audit sistem reservasi daring"
  },
  {
    id: "srt-19",
    nomor_surat: "281/PHRI-JTG/XII/2026",
    tanggal_surat: "2026-12-05",
    instansi_pengundang: "BPD PHRI Jawa Tengah",
    perihal_kegiatan: "Rapat Koordinasi Kesiapan Nataru 2026/2027",
    tanggal_kegiatan: "2026-12-10",
    waktu: "10.00 - 13.00 WIB",
    tempat: "Hotel Grand Candi, Semarang",
    peran_gm: "Narasumber",
    biaya: 400000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Koordinasi keamanan parkir dan rekayasa lalu lintas"
  },
  {
    id: "srt-20",
    nomor_surat: "309/POLRESTABES-SMG/XII/2026",
    tanggal_surat: "2026-12-08",
    instansi_pengundang: "Polrestabes Semarang",
    perihal_kegiatan: "Koordinasi Pengamanan Malam Tahun Baru di Kawasan Pusat Kota",
    tanggal_kegiatan: "2026-12-14",
    waktu: "09.30 - 11.30 WIB",
    tempat: "Aula Mapolrestabes Semarang Jl. Dr. Sutomo",
    peran_gm: "Pimpinan Pengelola Gedung",
    biaya: 0,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Didampingi Chief Security"
  },
  {
    id: "srt-21",
    nomor_surat: "114/UDINUS-FIK/XII/2026",
    tanggal_surat: "2026-12-09",
    instansi_pengundang: "Universitas Dian Nuswantoro Semarang",
    perihal_kegiatan: "Seminar Transformasi Digital Industri Pariwisata",
    tanggal_kegiatan: "2026-12-16",
    waktu: "09.00 - 12.00 WIB",
    tempat: "Aula Gedung E UDINUS Jl. Imam Bonjol",
    peran_gm: "Pembicara Tamu",
    biaya: 300000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Materi pemanfaatan AI dalam layanan tamu"
  },
  {
    id: "srt-22",
    nomor_surat: "412/DISPORAPAR/XII/2026",
    tanggal_surat: "2026-12-10",
    instansi_pengundang: "Dinas Kepemudaan, Olahraga dan Pariwisata Prov. Jateng",
    perihal_kegiatan: "Penyerahan Penghargaan Hotel Ramah Keluarga Jateng",
    tanggal_kegiatan: "2026-12-18",
    waktu: "18.30 - 21.00 WIB",
    tempat: "PRPP Jawa Tengah Balairung Utama, Semarang",
    peran_gm: "Penerima Penghargaan",
    biaya: 1500000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Biaya publikasi media dan dokumentasi resmi"
  },
  {
    id: "srt-23",
    nomor_surat: "502/KADIN-SMG/XII/2026",
    tanggal_surat: "2026-12-11",
    instansi_pengundang: "Kadin Kota Semarang",
    perihal_kegiatan: "Bincang Ekonomi Akhir Tahun dan Proyeksi Wisata 2027",
    tanggal_kegiatan: "2026-12-21",
    waktu: "14.00 - 16.30 WIB",
    tempat: "Hotel Quest Simpang Lima, Semarang",
    peran_gm: "Panelis",
    biaya: 500000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Siapkan data perbandingan okupansi 2025 vs 2026"
  },
  {
    id: "srt-24",
    nomor_surat: "067/DINKES-SMG/XII/2026",
    tanggal_surat: "2026-12-12",
    instansi_pengundang: "Dinas Kesehatan Kota Semarang",
    perihal_kegiatan: "Inspeksi dan Sertifikasi Laik Sehat Jasa Boga Hotel",
    tanggal_kegiatan: "2026-12-23",
    waktu: "09.00 - 11.30 WIB",
    tempat: "Restoran Utama & Dapur Hotel",
    peran_gm: "Penanggung Jawab",
    biaya: 750000,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Chef Hendra Wijaya (Executive Chef)",
    keterangan: "Biaya uji sampel air dan usap alat makan"
  },
  {
    id: "srt-25",
    nomor_surat: "339/BAPENDA-SMG/XII/2026",
    tanggal_surat: "2026-12-15",
    instansi_pengundang: "Badan Pendapatan Daerah Kota Semarang",
    perihal_kegiatan: "Apresiasi Wajib Pajak Daerah Sektor Perhotelan",
    tanggal_kegiatan: "2026-12-28",
    waktu: "10.00 - 12.00 WIB",
    tempat: "Gedung Moch. Ichsan Lt. 8 Balai Kota Semarang",
    peran_gm: "Tamu Kehormatan",
    biaya: 0,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Didampingi Financial Controller"
  },
  {
    id: "srt-26",
    nomor_surat: "718/ANGKASAPURA-SRG/XII/2026",
    tanggal_surat: "2026-12-18",
    instansi_pengundang: "PT Angkasa Pura Indonesia Bandara Jenderal Ahmad Yani",
    perihal_kegiatan: "Sinergi Promosi Penerbangan Domestik dan Akomodasi",
    tanggal_kegiatan: "2026-12-30",
    waktu: "10.00 - 12.00 WIB",
    tempat: "Kantor Administrasi Bandara Ahmad Yani, Semarang",
    peran_gm: "Mitra Strategis",
    biaya: 900000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Pemasangan materi promosi di area kedatangan"
  },
  {
    id: "srt-27",
    nomor_surat: "004/PEMPROV-JTG/I/2027",
    tanggal_surat: "2027-01-02",
    instansi_pengundang: "Pemerintah Provinsi Jawa Tengah",
    perihal_kegiatan: "Silaturahmi Awal Tahun Dunia Usaha dan Pemerintah Daerah",
    tanggal_kegiatan: "2027-01-06",
    waktu: "09.00 - 11.30 WIB",
    tempat: "Wisma Perdamaian, Semarang",
    peran_gm: "Tamu Undangan",
    biaya: 0,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Konfirmasi kehadiran H-2"
  },
  {
    id: "srt-28",
    nomor_surat: "019/DISPORAPAR/I/2027",
    tanggal_surat: "2027-01-04",
    instansi_pengundang: "Dinas Kepemudaan, Olahraga dan Pariwisata Prov. Jateng",
    perihal_kegiatan: "Kick-off Meeting Borobudur & Karimunjawa Travel Fair 2027",
    tanggal_kegiatan: "2027-01-09",
    waktu: "09.30 - 12.30 WIB",
    tempat: "Hotel Grand Arkenso Parkview, Semarang",
    peran_gm: "Panitia Pengarah",
    biaya: 650000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Penentuan kuota buyer internasional"
  },
  {
    id: "srt-29",
    nomor_surat: "028/KPwBI-SMG/I/2027",
    tanggal_surat: "2027-01-07",
    instansi_pengundang: "Kantor Perwakilan Bank Indonesia Provinsi Jawa Tengah",
    perihal_kegiatan: "Diseminasi Laporan Perekonomian Jawa Tengah Awal Tahun",
    tanggal_kegiatan: "2027-01-12",
    waktu: "09.00 - 12.00 WIB",
    tempat: "Auditorium KPwBI Jawa Tengah, Semarang",
    peran_gm: "Peserta",
    biaya: 0,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Siti Nurhaliza (Financial Controller)",
    keterangan: "GM menghadiri pembukaan pameran UMKM"
  },
  {
    id: "srt-30",
    nomor_surat: "041/ASITA-JTG/I/2027",
    tanggal_surat: "2027-01-09",
    instansi_pengundang: "DPD ASITA Jawa Tengah",
    perihal_kegiatan: "Rapat Kerja Penyusunan Paket Wisata MICE 2027",
    tanggal_kegiatan: "2027-01-15",
    waktu: "13.00 - 16.00 WIB",
    tempat: "Hotel Chanti, Semarang",
    peran_gm: "Narasumber",
    biaya: 450000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Presentasi kapasitas ballroom baru"
  },
  {
    id: "srt-31",
    nomor_surat: "055/UNIKA-FEB/I/2027",
    tanggal_surat: "2027-01-11",
    instansi_pengundang: "Universitas Katolik Soegijapranata",
    perihal_kegiatan: "Penandatanganan MoU Riset Kepuasan Wisatawan",
    tanggal_kegiatan: "2027-01-18",
    waktu: "10.00 - 12.00 WIB",
    tempat: "Gedung Mikael Unika Soegijapranata, Bendan Duwur",
    peran_gm: "Penandatangan MoU",
    biaya: 350000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Cenderamata plakat perusahaan"
  },
  {
    id: "srt-32",
    nomor_surat: "063/DISNAKER-SMG/I/2027",
    tanggal_surat: "2027-01-13",
    instansi_pengundang: "Dinas Tenaga Kerja Kota Semarang",
    perihal_kegiatan: "Bursa Kerja Khusus Sektor Perhotelan dan Restoran",
    tanggal_kegiatan: "2027-01-20",
    waktu: "08.30 - 15.00 WIB",
    tempat: "Gedung UTC Jl. Kelud Raya, Semarang",
    peran_gm: "Perusahaan Rekruter",
    biaya: 1200000,
    status_kehadiran: "Diwakilkan",
    diwakili_oleh: "Dian Maharani (Human Resources Manager)",
    keterangan: "Membuka 14 lowongan operasional"
  },
  {
    id: "srt-33",
    nomor_surat: "079/PHRI-JTG/I/2027",
    tanggal_surat: "2027-01-15",
    instansi_pengundang: "BPD PHRI Jawa Tengah",
    perihal_kegiatan: "Pelatihan Sertifikasi Kompetensi Profesi Perhotelan",
    tanggal_kegiatan: "2027-01-22",
    waktu: "09.00 - 16.00 WIB",
    tempat: "Balai Latihan Kerja Industri, Semarang",
    peran_gm: "Asesor Tamu",
    biaya: 1800000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Biaya pengiriman 3 staf supervisor"
  },
  {
    id: "srt-34",
    nomor_surat: "088/KADIN-JTG/I/2027",
    tanggal_surat: "2027-01-18",
    instansi_pengundang: "Kadin Provinsi Jawa Tengah",
    perihal_kegiatan: "Forum Kemitraan Rantai Pasok Pangan Lokal ke Hotel",
    tanggal_kegiatan: "2027-01-25",
    waktu: "09.30 - 12.30 WIB",
    tempat: "Hotel Metro Park View Kota Lama, Semarang",
    peran_gm: "Mitra Offtaker",
    biaya: 250000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Kontrak pasokan sayur organik Bandungan"
  },
  {
    id: "srt-35",
    nomor_surat: "094/DAMKAR-SMG/I/2027",
    tanggal_surat: "2027-01-20",
    instansi_pengundang: "Dinas Pemadam Kebakaran Kota Semarang",
    perihal_kegiatan: "Simulasi Tanggap Darurat Kebakaran Gedung Bertingkat",
    tanggal_kegiatan: "2027-01-27",
    waktu: "08.00 - 11.00 WIB",
    tempat: "Area Parkir & Gedung Utama Hotel",
    peran_gm: "Komandan Insiden",
    biaya: 950000,
    status_kehadiran: "Hadir",
    diwakili_oleh: "",
    keterangan: "Pengisian ulang tabung APAR latihan"
  },
  {
    id: "srt-36",
    nomor_surat: "105/OJK-JTG/I/2027",
    tanggal_surat: "2027-01-22",
    instansi_pengundang: "Otoritas Jasa Keuangan Regional 3 Jateng dan DIY",
    perihal_kegiatan: "Edukasi Literasi Keuangan Digital bagi Karyawan Jasa",
    tanggal_kegiatan: "2027-01-29",
    waktu: "13.30 - 15.30 WIB",
    tempat: "Kantor OJK Jl. Kyai Saleh, Semarang",
    peran_gm: "Tamu Undangan",
    biaya: 0,
    status_kehadiran: "Tidak hadir",
    diwakili_oleh: "",
    keterangan: "Bertepatan dengan audit internal bulanan"
  }
];

/* ==========================================================================
   STATE APLIKASI
   ========================================================================== */
let daftarSurat = [];
let filteredSurat = [];
let renderedCount = 0;
let isLoadingMore = false;
let pendingDeleteId = null;

// State filter
let searchQuery = "";
let statusFilter = "semua";
let selectedDateFilter = ""; // Format YYYY-MM-DD

// State kalender (mulai di Desember 2026 sesuai bulan berjalan)
let calYear = 2026;
let calMonth = 11; // 0-indexed (11 = Desember)

/* ==========================================================================
   UTILITAS PEMFORMATAN & KEAMANAN HTML
   ========================================================================== */
function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return "Rp" + nilai.toLocaleString("id-ID");
}

function formatTanggalIndo(isoDate) {
  if (!isoDate) return "-";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const tahun = Number(parts[0]);
  const bulan = Number(parts[1]) - 1;
  const tanggal = Number(parts[2]);
  return `${tanggal} ${NAMA_BULAN[bulan]} ${tahun}`;
}

function formatHariTanggal(isoDate) {
  if (!isoDate) return "-";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const hari = NAMA_HARI[dateObj.getDay()];
  return `${hari}, ${formatTanggalIndo(isoDate)}`;
}

function tampilkanToast(pesan, tipe = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${tipe === "error" ? "toast-error" : ""}`;
  toast.textContent = pesan;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(24px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

/* ==========================================================================
   PENYIMPANAN DATA (LOCALSTORAGE + FETCH DATA.JSON + FALLBACK)
   ========================================================================== */
function simpanKeLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarSurat));
  } catch (err) {
    tampilkanToast("Gagal menyimpan perubahan ke localStorage.", "error");
  }
}

function urutkanDataTerbaru(data) {
  return [...data].sort((a, b) => {
    const cmp = (b.tanggal_surat || "").localeCompare(a.tanggal_surat || "");
    if (cmp !== 0) return cmp;
    return (b.nomor_surat || "").localeCompare(a.nomor_surat || "");
  });
}

async function muatDataAwal() {
  const tersimpan = localStorage.getItem(STORAGE_KEY);
  if (tersimpan) {
    try {
      const parsed = JSON.parse(tersimpan);
      if (Array.isArray(parsed) && parsed.length > 0) {
        daftarSurat = urutkanDataTerbaru(parsed);
        segarkanSemuaTampilan();
        return;
      }
    } catch (_) {
      // Lanjut muat dari data.json jika JSON di localStorage rusak
    }
  }

  await muatDariFileJson(false);
}

async function muatDariFileJson(tampilkanNotif = true) {
  try {
    const response = await fetch("data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Gagal mengambil data.json");
    const json = await response.json();
    if (!Array.isArray(json)) throw new Error("Format data.json tidak valid");

    daftarSurat = urutkanDataTerbaru(json);
    simpanKeLocalStorage();
    segarkanSemuaTampilan();
    if (tampilkanNotif) {
      tampilkanToast(`Berhasil memuat ${daftarSurat.length} data contoh dari data.json.`);
    }
  } catch (_) {
    // Fallback jika file HTML dibuka langsung via file:// tanpa server lokal
    daftarSurat = urutkanDataTerbaru(FALLBACK_DATA);
    simpanKeLocalStorage();
    segarkanSemuaTampilan();
    if (tampilkanNotif) {
      tampilkanToast(`Berhasil memuat ${daftarSurat.length} data contoh bawaan.`);
    }
  }
}

/* ==========================================================================
   PERHITUNGAN RINGKASAN, AGENDA TERDEKAT, & GRAFIK CSS
   ========================================================================== */
function renderAgendaTerdekat() {
  const dayEl = document.getElementById("agenda-day");
  const monthEl = document.getElementById("agenda-month");
  const titleEl = document.getElementById("judul-agenda-terdekat");
  const metaEl = document.getElementById("agenda-meta");
  const badgeEl = document.getElementById("agenda-status-badge");
  const instansiEl = document.getElementById("agenda-instansi");

  if (daftarSurat.length === 0) {
    dayEl.textContent = "--";
    monthEl.textContent = "---";
    titleEl.textContent = "Belum ada agenda kegiatan tercatat";
    metaEl.textContent = "Klik tombol Tambah surat untuk mulai mencatat undangan GM.";
    badgeEl.textContent = "Kosong";
    instansiEl.textContent = "-";
    return;
  }

  // Cari kegiatan terdekat dari tanggal hari ini (atau kegiatan paling awal berikutnya)
  const hariIni = new Date();
  const isoHariIni = `${hariIni.getFullYear()}-${String(hariIni.getMonth() + 1).padStart(2, "0")}-${String(hariIni.getDate()).padStart(2, "0")}`;

  const urutKegiatan = [...daftarSurat].sort((a, b) =>
    (a.tanggal_kegiatan || "").localeCompare(b.tanggal_kegiatan || "")
  );

  const mendatang = urutKegiatan.find((item) => item.tanggal_kegiatan >= isoHariIni) || urutKegiatan[urutKegiatan.length - 1];

  const parts = mendatang.tanggal_kegiatan.split("-");
  const tgl = parts[2] || "--";
  const blnIdx = Math.max(0, (Number(parts[1]) || 1) - 1);
  const thnShort = (parts[0] || "").slice(-2);

  dayEl.textContent = tgl;
  monthEl.textContent = `${BULAN_SINGKAT[blnIdx]} ${thnShort}`;
  titleEl.textContent = mendatang.perihal_kegiatan;
  metaEl.textContent = `${formatHariTanggal(mendatang.tanggal_kegiatan)} • ${mendatang.waktu} • ${mendatang.tempat} • Peran: ${mendatang.peran_gm}`;
  badgeEl.textContent = mendatang.status_kehadiran === "Diwakilkan"
    ? `Diwakilkan: ${mendatang.diwakili_oleh || "-"}`
    : `Status: ${mendatang.status_kehadiran}`;
  instansiEl.textContent = mendatang.instansi_pengundang;
}

function renderKartuStatistik() {
  const totalBiaya = daftarSurat.reduce((sum, item) => sum + (Number(item.biaya) || 0), 0);
  const totalSurat = daftarSurat.length;

  const sekarang = new Date();
  const prefixBulanIni = `${sekarang.getFullYear()}-${String(sekarang.getMonth() + 1).padStart(2, "0")}`;
  const kegiatanBulanIni = daftarSurat.filter((item) =>
    (item.tanggal_kegiatan || "").startsWith(prefixBulanIni)
  ).length;

  const jumlahHadir = daftarSurat.filter((item) => item.status_kehadiran === "Hadir").length;
  const jumlahWakil = daftarSurat.filter((item) => item.status_kehadiran === "Diwakilkan").length;
  const persenHadir = totalSurat > 0 ? Math.round((jumlahHadir / totalSurat) * 100) : 0;

  document.getElementById("stat-total-biaya").textContent = formatRupiah(totalBiaya);
  document.getElementById("stat-biaya-note").textContent = `Rata-rata ${formatRupiah(totalSurat ? Math.round(totalBiaya / totalSurat) : 0)} per kegiatan`;
  document.getElementById("stat-total-surat").textContent = String(totalSurat);
  document.getElementById("stat-bulan-ini").textContent = String(kegiatanBulanIni);
  document.getElementById("stat-bulan-label").textContent = `${NAMA_BULAN[sekarang.getMonth()]} ${sekarang.getFullYear()}`;
  document.getElementById("stat-kehadiran").textContent = `${persenHadir}%`;
  document.getElementById("stat-kehadiran-detail").textContent = `${jumlahHadir} hadir, ${jumlahWakil} diwakilkan`;
}

function renderGrafikBulanan() {
  const container = document.getElementById("chart-monthly");
  const mapBulan = new Map();

  daftarSurat.forEach((item) => {
    if (!item.tanggal_kegiatan) return;
    const ym = item.tanggal_kegiatan.slice(0, 7); // YYYY-MM
    mapBulan.set(ym, (mapBulan.get(ym) || 0) + 1);
  });

  const sortedKeys = Array.from(mapBulan.keys()).sort();
  if (sortedKeys.length === 0) {
    container.innerHTML = `<p class="empty-state">Belum ada data kegiatan.</p>`;
    return;
  }

  const maxVal = Math.max(...mapBulan.values(), 1);
  container.innerHTML = sortedKeys.map((ym) => {
    const count = mapBulan.get(ym);
    const pct = Math.round((count / maxVal) * 100);
    const [yr, mo] = ym.split("-");
    const label = `${BULAN_SINGKAT[Number(mo) - 1]} '${yr.slice(-2)}`;
    return `
      <div class="v-bar-item">
        <span class="v-bar-value">${count}</span>
        <div class="v-bar-track">
          <div class="v-bar-fill" style="--target-h: ${pct}%;" title="${label}: ${count} kegiatan"></div>
        </div>
        <span class="v-bar-label">${escapeHTML(label)}</span>
      </div>
    `;
  }).join("");
}

function renderGrafikInstansi() {
  const container = document.getElementById("chart-instansi");
  const mapBiaya = new Map();

  daftarSurat.forEach((item) => {
    const nama = item.instansi_pengundang || "Lainnya";
    mapBiaya.set(nama, (mapBiaya.get(nama) || 0) + (Number(item.biaya) || 0));
  });

  const top5 = Array.from(mapBiaya.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (top5.length === 0) {
    container.innerHTML = `<p class="empty-state">Belum ada data biaya instansi.</p>`;
    return;
  }

  const maxBiaya = Math.max(...top5.map((d) => d[1]), 1);
  container.innerHTML = top5.map(([instansi, total]) => {
    const pct = Math.round((total / maxBiaya) * 100);
    return `
      <div class="h-bar-item">
        <div class="h-bar-meta">
          <span class="h-bar-name" title="${escapeHTML(instansi)}">${escapeHTML(instansi)}</span>
          <span class="h-bar-amount">${formatRupiah(total)}</span>
        </div>
        <div class="h-bar-track">
          <div class="h-bar-fill" style="--target-w: ${pct}%;"></div>
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   KALENDER BULANAN INTERAKTIF
   ========================================================================== */
function renderKalender() {
  const titleEl = document.getElementById("calendar-month-title");
  const gridEl = document.getElementById("calendar-days");
  const resetBtn = document.getElementById("btn-clear-date-filter");

  titleEl.textContent = `${NAMA_BULAN[calMonth]} ${calYear}`;
  resetBtn.classList.toggle("hidden", !selectedDateFilter);

  // Kumpulkan tanggal yang memiliki kegiatan pada bulan aktif
  const prefixBulan = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
  const eventDates = new Set(
    daftarSurat
      .filter((item) => (item.tanggal_kegiatan || "").startsWith(prefixBulan))
      .map((item) => item.tanggal_kegiatan)
  );

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += `<button type="button" class="cal-day" disabled aria-hidden="true"></button>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const hasEvent = eventDates.has(iso);
    const isSelected = selectedDateFilter === iso;
    const classes = ["cal-day"];
    if (hasEvent) classes.push("has-event");
    if (isSelected) classes.push("is-selected");

    html += `
      <button
        type="button"
        class="${classes.join(" ")}"
        data-date="${iso}"
        aria-label="${formatTanggalIndo(iso)}${hasEvent ? ", ada kegiatan" : ""}"
        aria-pressed="${isSelected ? "true" : "false"}"
      >${day}</button>
    `;
  }

  gridEl.innerHTML = html;
}

/* ==========================================================================
   FILTER TABEL & INFINITE SCROLL (INTERSECTION OBSERVER)
   ========================================================================== */
function terapkanFilterTabel() {
  const q = searchQuery.trim().toLowerCase();

  filteredSurat = daftarSurat.filter((item) => {
    const cocokStatus = statusFilter === "semua" || item.status_kehadiran === statusFilter;
    const cocokTanggal = !selectedDateFilter || item.tanggal_kegiatan === selectedDateFilter;
    const cocokCari = !q || [
      item.nomor_surat,
      item.instansi_pengundang,
      item.perihal_kegiatan,
      item.tempat,
      item.peran_gm,
      item.diwakili_oleh,
      item.keterangan
    ].some((field) => (field || "").toLowerCase().includes(q));

    return cocokStatus && cocokTanggal && cocokCari;
  });

  // Perbarui chip filter tanggal
  const activeBar = document.getElementById("active-filter-bar");
  const activeLabel = document.getElementById("active-date-label");
  if (selectedDateFilter) {
    activeBar.classList.remove("hidden");
    activeLabel.textContent = `Menampilkan kegiatan tanggal: ${formatHariTanggal(selectedDateFilter)}`;
  } else {
    activeBar.classList.add("hidden");
  }

  // Reset batch infinite scroll
  renderedCount = 0;
  document.getElementById("table-body").innerHTML = "";
  document.getElementById("table-scroll-container").scrollTop = 0;
  muatBatchBerikutnya(false);
}

function perbaruiCounterTabel() {
  const counterEl = document.getElementById("table-counter");
  counterEl.textContent = `Menampilkan ${renderedCount} dari ${filteredSurat.length} surat`;
}

function getStatusBadgeClass(status) {
  if (status === "Hadir") return "status-hadir";
  if (status === "Diwakilkan") return "status-diwakilkan";
  return "status-tidak-hadir";
}

function muatBatchBerikutnya(denganJeda = true) {
  if (isLoadingMore) return;

  const tbody = document.getElementById("table-body");
  const loader = document.getElementById("scroll-loader");

  if (filteredSurat.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="14" class="empty-state">
          Tidak ada data surat undangan yang sesuai dengan filter pencarian.
        </td>
      </tr>
    `;
    perbaruiCounterTabel();
    return;
  }

  if (renderedCount >= filteredSurat.length) {
    perbaruiCounterTabel();
    return;
  }

  const prosesRender = () => {
    const nextSlice = filteredSurat.slice(renderedCount, renderedCount + BATCH_SIZE);
    const fragment = document.createDocumentFragment();

    nextSlice.forEach((item, idx) => {
      const nomorUrut = renderedCount + idx + 1;
      const tr = document.createElement("tr");
      tr.className = "row-enter";

      tr.innerHTML = `
        <td class="col-no">${nomorUrut}</td>
        <td><strong>${escapeHTML(item.nomor_surat)}</strong></td>
        <td>${escapeHTML(formatTanggalIndo(item.tanggal_surat))}</td>
        <td>${escapeHTML(item.instansi_pengundang)}</td>
        <td>${escapeHTML(item.perihal_kegiatan)}</td>
        <td>${escapeHTML(formatHariTanggal(item.tanggal_kegiatan))}</td>
        <td>${escapeHTML(item.waktu)}</td>
        <td>${escapeHTML(item.tempat)}</td>
        <td>${escapeHTML(item.peran_gm)}</td>
        <td class="col-biaya">${formatRupiah(item.biaya)}</td>
        <td><span class="status-pill ${getStatusBadgeClass(item.status_kehadiran)}">${escapeHTML(item.status_kehadiran)}</span></td>
        <td>${escapeHTML(item.diwakili_oleh || "-")}</td>
        <td>${escapeHTML(item.keterangan || "-")}</td>
        <td class="col-aksi">
          <div class="action-group">
            <button type="button" class="btn-table" data-action="edit" data-id="${escapeHTML(item.id)}">Ubah</button>
            <button type="button" class="btn-table btn-table-del" data-action="delete" data-id="${escapeHTML(item.id)}">Hapus</button>
          </div>
        </td>
      `;
      fragment.appendChild(tr);
    });

    tbody.appendChild(fragment);
    renderedCount += nextSlice.length;
    perbaruiCounterTabel();
    isLoadingMore = false;
    loader.classList.add("hidden");
  };

  if (denganJeda) {
    isLoadingMore = true;
    loader.classList.remove("hidden");
    setTimeout(prosesRender, 280);
  } else {
    prosesRender();
  }
}

function inisialisasiInfiniteScroll() {
  const scrollContainer = document.getElementById("table-scroll-container");
  const sentinel = document.getElementById("scroll-sentinel");

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && renderedCount < filteredSurat.length) {
        muatBatchBerikutnya(true);
      }
    },
    {
      root: scrollContainer,
      rootMargin: "80px",
      threshold: 0.1
    }
  );

  observer.observe(sentinel);
}

/* ==========================================================================
   CRUD MODAL (<dialog>) & VALIDASI FORMULIR
   ========================================================================== */
function sinkronStatusDiwakili() {
  const statusVal = document.getElementById("field-status").value;
  const inputDiwakili = document.getElementById("field-diwakili");
  const isDiwakilkan = statusVal === "Diwakilkan";

  inputDiwakili.disabled = !isDiwakilkan;
  inputDiwakili.required = isDiwakilkan;
  if (!isDiwakilkan) {
    inputDiwakili.value = "";
    document.getElementById("err-diwakili_oleh").textContent = "";
  }
}

function bersihkanPesanError() {
  document.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

function bukaModalTambah() {
  bersihkanPesanError();
  const form = document.getElementById("surat-form");
  form.reset();
  document.getElementById("field-id").value = "";
  document.getElementById("dialog-title").textContent = "Tambah surat undangan";

  const hariIni = new Date().toISOString().slice(0, 10);
  document.getElementById("field-tanggal-surat").value = hariIni;
  document.getElementById("field-tanggal-kegiatan").value = hariIni;
  document.getElementById("field-biaya").value = "0";
  document.getElementById("field-status").value = "Hadir";
  sinkronStatusDiwakili();

  const dialog = document.getElementById("surat-dialog");
  dialog.showModal();
  document.getElementById("field-nomor-surat").focus();
}

function bukaModalUbah(id) {
  const item = daftarSurat.find((s) => s.id === id);
  if (!item) return;

  bersihkanPesanError();
  document.getElementById("dialog-title").textContent = "Ubah data surat undangan";
  document.getElementById("field-id").value = item.id;
  document.getElementById("field-nomor-surat").value = item.nomor_surat;
  document.getElementById("field-tanggal-surat").value = item.tanggal_surat;
  document.getElementById("field-instansi").value = item.instansi_pengundang;
  document.getElementById("field-perihal").value = item.perihal_kegiatan;
  document.getElementById("field-tanggal-kegiatan").value = item.tanggal_kegiatan;
  document.getElementById("field-waktu").value = item.waktu;
  document.getElementById("field-tempat").value = item.tempat;
  document.getElementById("field-peran").value = item.peran_gm;
  document.getElementById("field-biaya").value = item.biaya;
  document.getElementById("field-status").value = item.status_kehadiran;
  document.getElementById("field-diwakili").value = item.diwakili_oleh || "";
  document.getElementById("field-keterangan").value = item.keterangan || "";
  sinkronStatusDiwakili();

  const dialog = document.getElementById("surat-dialog");
  dialog.showModal();
  document.getElementById("field-nomor-surat").focus();
}

function validasiFormSurat() {
  bersihkanPesanError();
  let valid = true;

  const wajib = [
    { id: "field-nomor-surat", err: "err-nomor_surat", label: "Nomor surat wajib diisi." },
    { id: "field-tanggal-surat", err: "err-tanggal_surat", label: "Tanggal surat wajib diisi." },
    { id: "field-instansi", err: "err-instansi_pengundang", label: "Instansi pengundang wajib diisi." },
    { id: "field-perihal", err: "err-perihal_kegiatan", label: "Perihal atau kegiatan wajib diisi." },
    { id: "field-tanggal-kegiatan", err: "err-tanggal_kegiatan", label: "Tanggal kegiatan wajib diisi." },
    { id: "field-waktu", err: "err-waktu", label: "Waktu kegiatan wajib diisi." },
    { id: "field-tempat", err: "err-tempat", label: "Tempat kegiatan wajib diisi." },
    { id: "field-peran", err: "err-peran_gm", label: "Peran GM wajib diisi." }
  ];

  wajib.forEach((field) => {
    const el = document.getElementById(field.id);
    if (!el.value.trim()) {
      document.getElementById(field.err).textContent = field.label;
      valid = false;
    }
  });

  const biayaEl = document.getElementById("field-biaya");
  if (biayaEl.value === "" || Number(biayaEl.value) < 0) {
    document.getElementById("err-biaya").textContent = "Biaya tidak boleh kosong atau negatif.";
    valid = false;
  }

  const statusVal = document.getElementById("field-status").value;
  const diwakiliEl = document.getElementById("field-diwakili");
  if (statusVal === "Diwakilkan" && !diwakiliEl.value.trim()) {
    document.getElementById("err-diwakili_oleh").textContent = "Nama perwakilan wajib diisi jika status Diwakilkan.";
    valid = false;
  }

  return valid;
}

function simpanFormSurat(event) {
  event.preventDefault();
  if (!validasiFormSurat()) {
    tampilkanToast("Periksa kembali kolom yang wajib diisi.", "error");
    return;
  }

  const editId = document.getElementById("field-id").value;
  const statusVal = document.getElementById("field-status").value;

  const dataBaru = {
    id: editId || `srt-${Date.now()}`,
    nomor_surat: document.getElementById("field-nomor-surat").value.trim(),
    tanggal_surat: document.getElementById("field-tanggal-surat").value,
    instansi_pengundang: document.getElementById("field-instansi").value.trim(),
    perihal_kegiatan: document.getElementById("field-perihal").value.trim(),
    tanggal_kegiatan: document.getElementById("field-tanggal-kegiatan").value,
    waktu: document.getElementById("field-waktu").value.trim(),
    tempat: document.getElementById("field-tempat").value.trim(),
    peran_gm: document.getElementById("field-peran").value.trim(),
    biaya: Math.max(0, Number(document.getElementById("field-biaya").value) || 0),
    status_kehadiran: statusVal,
    diwakili_oleh: statusVal === "Diwakilkan" ? document.getElementById("field-diwakili").value.trim() : "",
    keterangan: document.getElementById("field-keterangan").value.trim()
  };

  if (editId) {
    const idx = daftarSurat.findIndex((s) => s.id === editId);
    if (idx !== -1) daftarSurat[idx] = dataBaru;
    tampilkanToast("Data surat undangan berhasil diperbarui.");
  } else {
    daftarSurat.push(dataBaru);
    tampilkanToast("Surat undangan baru berhasil ditambahkan.");
  }

  daftarSurat = urutkanDataTerbaru(daftarSurat);
  simpanKeLocalStorage();
  document.getElementById("surat-dialog").close();
  segarkanSemuaTampilan();
}

function bukaKonfirmasiHapus(id) {
  const item = daftarSurat.find((s) => s.id === id);
  if (!item) return;

  pendingDeleteId = id;
  document.getElementById("confirm-message").textContent =
    `Hapus surat nomor "${item.nomor_surat}" dari ${item.instansi_pengundang}? Tindakan ini tidak dapat dibatalkan.`;
  document.getElementById("confirm-dialog").showModal();
}

function eksekusiHapusSurat() {
  if (!pendingDeleteId) return;
  daftarSurat = daftarSurat.filter((s) => s.id !== pendingDeleteId);
  pendingDeleteId = null;
  simpanKeLocalStorage();
  document.getElementById("confirm-dialog").close();
  segarkanSemuaTampilan();
  tampilkanToast("Surat undangan telah dihapus.");
}

/* ==========================================================================
   EXPORT & IMPORT JSON
   ========================================================================== */
function exportJson() {
  const blob = new Blob([JSON.stringify(daftarSurat, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rekap-surat-gm-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  tampilkanToast("File JSON berhasil diekspor.");
}

function importJson(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!Array.isArray(parsed)) throw new Error("Struktur file harus berupa array JSON.");

      const tervalidasi = parsed.map((item, idx) => ({
        id: item.id || `imp-${Date.now()}-${idx}`,
        nomor_surat: String(item.nomor_surat || "-"),
        tanggal_surat: String(item.tanggal_surat || ""),
        instansi_pengundang: String(item.instansi_pengundang || "-"),
        perihal_kegiatan: String(item.perihal_kegiatan || "-"),
        tanggal_kegiatan: String(item.tanggal_kegiatan || ""),
        waktu: String(item.waktu || "-"),
        tempat: String(item.tempat || "-"),
        peran_gm: String(item.peran_gm || "-"),
        biaya: Math.max(0, Number(item.biaya) || 0),
        status_kehadiran: ["Hadir", "Diwakilkan", "Tidak hadir"].includes(item.status_kehadiran)
          ? item.status_kehadiran
          : "Hadir",
        diwakili_oleh: String(item.diwakili_oleh || ""),
        keterangan: String(item.keterangan || "")
      }));

      daftarSurat = urutkanDataTerbaru(tervalidasi);
      simpanKeLocalStorage();
      segarkanSemuaTampilan();
      tampilkanToast(`Berhasil mengimpor ${daftarSurat.length} data surat dari JSON.`);
    } catch (err) {
      tampilkanToast("File JSON tidak valid atau rusak.", "error");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

/* ==========================================================================
   EXPORT EXCEL (.XLSX) DENGAN EXCELJS (KOMPATIBEL GOOGLE SHEETS)
   ========================================================================== */
async function exportExcel() {
  if (typeof ExcelJS === "undefined") {
    tampilkanToast("Library ExcelJS belum termuat. Periksa koneksi internet Anda.", "error");
    return;
  }

  try {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "Sekretariat General Manager";
    workbook.created = new Date();

    const sheet = workbook.addWorksheet("Rekap Surat GM", {
      pageSetup: {
        orientation: "landscape",
        paperSize: 9, // A4
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0
      },
      views: [{ state: "frozen", ySplit: 3 }] // Bekukan judul + baris header (baris ke-3)
    });

    // Baris 1: Judul Utama (Times New Roman 16 pt tebal)
    sheet.mergeCells("A1:M1");
    const titleCell = sheet.getCell("A1");
    titleCell.value = "REKAPITULASI SURAT UNDANGAN & AGENDA GENERAL MANAGER";
    titleCell.font = { name: "Times New Roman", size: 16, bold: true, color: { argb: "FF1F2E4A" } };
    titleCell.alignment = { vertical: "middle", horizontal: "left" };
    sheet.getRow(1).height = 28;

    // Baris 2: Sub-keterangan tanggal cetak
    sheet.mergeCells("A2:M2");
    const subCell = sheet.getCell("A2");
    subCell.value = `Dicetak pada: ${formatTanggalIndo(new Date().toISOString().slice(0, 10))} • Total data: ${daftarSurat.length} surat`;
    subCell.font = { name: "Times New Roman", size: 12, italic: true, color: { argb: "FF4A5873" } };
    sheet.getRow(2).height = 20;

    // Definisi kolom sesuai urutan field yang diminta
    const headers = [
      "No",
      "Nomor Surat",
      "Tanggal Surat",
      "Instansi Pengundang",
      "Perihal / Kegiatan",
      "Hari / Tanggal Kegiatan",
      "Waktu",
      "Tempat",
      "Peran GM",
      "Biaya yang Dikeluarkan",
      "Status Kehadiran",
      "Diwakili Oleh",
      "Keterangan"
    ];

    const colWidths = [6, 24, 18, 32, 36, 24, 18, 28, 22, 22, 18, 26, 30];
    colWidths.forEach((w, i) => {
      sheet.getColumn(i + 1).width = w;
    });

    const thinBorder = {
      top: { style: "thin", color: { argb: "FFCBD5E1" } },
      left: { style: "thin", color: { argb: "FFCBD5E1" } },
      bottom: { style: "thin", color: { argb: "FFCBD5E1" } },
      right: { style: "thin", color: { argb: "FFCBD5E1" } }
    };

    // Baris 3: Header Tabel (Navy #1F2E4A, teks putih tebal, rata tengah)
    const headerRow = sheet.getRow(3);
    headerRow.height = 28;
    headers.forEach((text, index) => {
      const cell = headerRow.getCell(index + 1);
      cell.value = text;
      cell.font = { name: "Times New Roman", size: 12, bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF1F2E4A" }
      };
      cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
      cell.border = thinBorder;
    });

    // Baris Data (mulai baris 4)
    daftarSurat.forEach((item, idx) => {
      const rowNum = idx + 4;
      const row = sheet.getRow(rowNum);
      const isEven = idx % 2 === 1;

      const values = [
        idx + 1,
        item.nomor_surat,
        formatTanggalIndo(item.tanggal_surat),
        item.instansi_pengundang,
        item.perihal_kegiatan,
        formatHariTanggal(item.tanggal_kegiatan),
        item.waktu,
        item.tempat,
        item.peran_gm,
        Number(item.biaya) || 0,
        item.status_kehadiran,
        item.diwakili_oleh || "-",
        item.keterangan || "-"
      ];

      values.forEach((val, colIdx) => {
        const cell = row.getCell(colIdx + 1);
        cell.value = val;
        cell.font = { name: "Times New Roman", size: 12, color: { argb: "FF141D30" } };
        cell.border = thinBorder;
        cell.alignment = {
          vertical: "top",
          horizontal: colIdx === 0 || colIdx === 10 ? "center" : colIdx === 9 ? "right" : "left",
          wrapText: true
        };

        if (colIdx === 9) {
          cell.numFmt = '"Rp" #,##0';
        }

        if (isEven) {
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FFF4F6FA" }
          };
        }
      });
    });

    // Baris Total Biaya dengan rumus SUM
    const startDataRow = 4;
    const endDataRow = daftarSurat.length + 3;
    const totalRowNum = endDataRow + 1;
    const totalRow = sheet.getRow(totalRowNum);
    totalRow.height = 24;

    sheet.mergeCells(`A${totalRowNum}:I${totalRowNum}`);
    const totalLabelCell = totalRow.getCell(1);
    totalLabelCell.value = "TOTAL BIAYA YANG DIKELUARKAN";
    totalLabelCell.font = { name: "Times New Roman", size: 12, bold: true, color: { argb: "FF1F2E4A" } };
    totalLabelCell.alignment = { vertical: "middle", horizontal: "right" };

    const totalSumCell = totalRow.getCell(10);
    totalSumCell.value = daftarSurat.length > 0
      ? { formula: `SUM(J${startDataRow}:J${endDataRow})` }
      : 0;
    totalSumCell.font = { name: "Times New Roman", size: 12, bold: true, color: { argb: "FF1F2E4A" } };
    totalSumCell.numFmt = '"Rp" #,##0';
    totalSumCell.alignment = { vertical: "middle", horizontal: "right" };

    for (let c = 1; c <= 13; c++) {
      const cell = totalRow.getCell(c);
      cell.border = thinBorder;
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFEAEFF7" }
      };
      if (!cell.font) {
        cell.font = { name: "Times New Roman", size: 12, bold: true };
      }
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Rekap-Surat-Agenda-GM-${new Date().toISOString().slice(0, 10)}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);

    tampilkanToast("File Excel (.xlsx) berhasil diunduh.");
  } catch (err) {
    tampilkanToast("Terjadi kesalahan saat membuat file Excel.", "error");
  }
}

/* ==========================================================================
   TEMA TERANG / GELAP & ANIMASI REVEAL SAAT SCROLL
   ========================================================================== */
function terapkanTema(theme) {
  const html = document.documentElement;
  html.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);

  const btn = document.getElementById("btn-theme-toggle");
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  const isDark = theme === "dark";

  btn.setAttribute("aria-pressed", String(isDark));
  icon.textContent = isDark ? "☀" : "☾";
  label.textContent = isDark ? "Mode terang" : "Mode gelap";
}

function inisialisasiTema() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") {
    terapkanTema(saved);
  } else {
    terapkanTema("light");
  }
}

function inisialisasiRevealScroll() {
  const elemenReveal = Array.from(document.querySelectorAll(".reveal"));

  // Arah masuk otomatis mengikuti wilayah elemen bila tidak ditentukan:
  // elemen di sisi kiri masuk dari kiri, sisi kanan dari kanan,
  // elemen penuh/lebar masuk dari bawah.
  const lebarLayar = window.innerWidth;
  elemenReveal.forEach((el) => {
    if (el.hasAttribute("data-reveal")) return;
    const rect = el.getBoundingClientRect();
    const pusatElemen = rect.left + rect.width / 2;
    if (rect.width >= lebarLayar * 0.9) {
      el.setAttribute("data-reveal", "bottom");
    } else if (pusatElemen < lebarLayar / 2) {
      el.setAttribute("data-reveal", "left");
    } else {
      el.setAttribute("data-reveal", "right");
    }
  });

  /* ------------------------------------------------------------------
     KELAS PEMBENTUK LANGKAH (PER BARIS, BUKAN PER DIV)
     - Div luar (sidebar, page-header, stats-grid, analytics-grid, dst.)
       berfungsi sebagai "wadah" dan cukup fade.
     - Isi di dalamnya (kartu, panel, teks) yang bergerak.
     - Semua elemen dalam SATU BARIS tumpang tindih vertikal dalam satu
       wadah yang sama -> muncul BERSAMAAN sebagai satu langkah.
     - Jeda antar langkah: 500ms (cepat, tidak satu-satu panjang).
     - Langkah pertama WAJIB: sidebar + judul atas (page-header).
  ------------------------------------------------------------------ */
  const JEDA_LANGKAH = 500; // ms — sesuai variabel --stagger di CSS

  const petaElemenKeLangkah = new Map();
  const petaWadah = new Map(); // wadah (div luar) -> daftar baris di dalamnya
  const daftarLangkah = []; // urut sesuai dokumen

  elemenReveal.forEach((el) => {
    const indukReveal = el.parentElement
      ? el.parentElement.closest(".reveal")
      : null;
    const wadah = indukReveal || el;
    const rect = el.getBoundingClientRect();

    let langkahWadah = petaWadah.get(wadah);
    if (!langkahWadah) {
      langkahWadah = [];
      petaWadah.set(wadah, langkahWadah);
    }

    // Cari baris dalam wadah yang tumpang tindih vertikal
    let baris = langkahWadah.find(
      (b) => rect.top < b.bottom && rect.bottom > b.top
    );
    if (!baris) {
      baris = { top: rect.top, bottom: rect.bottom, anggota: [] };
      langkahWadah.push(baris);
      daftarLangkah.push(baris);
    } else {
      baris.top = Math.min(baris.top, rect.top);
      baris.bottom = Math.max(baris.bottom, rect.bottom);
    }

    baris.anggota.push(el);
    petaElemenKeLangkah.set(el, baris);
  });

  // Langkah pertama: gabungkan sidebar + judul atas agar muncul bersamaan
  const isLangkahAwal = (baris) =>
    baris.anggota.some((e) => e.matches(".sidebar, .page-header"));
  const langkahAwal = daftarLangkah.filter(isLangkahAwal);
  if (langkahAwal.length > 1) {
    const gabungan = {
      top: Math.min(...langkahAwal.map((b) => b.top)),
      bottom: Math.max(...langkahAwal.map((b) => b.bottom)),
      anggota: langkahAwal.flatMap((b) => b.anggota),
    };
    langkahAwal.forEach((b) => {
      const i = daftarLangkah.indexOf(b);
      if (i > -1) daftarLangkah.splice(i, 1);
      // Semua anggota menunjuk ke langkah gabungan agar muncul bersamaan
      b.anggota.forEach((e) => petaElemenKeLangkah.set(e, gabungan));
    });
    daftarLangkah.unshift(gabungan);
  }

  /* ------------------------------------------------------------------
     ANTREAN: proses langkah satu per satu (per baris), jeda 500ms,
     dan hanya berjalan ketika barisnya sudah masuk viewport.
  ------------------------------------------------------------------ */
  const antrean = [];
  const sudahDiantre = new Set();
  let sedangMemproses = false;

  function prosesAntrean() {
    if (sedangMemproses || antrean.length === 0) return;
    sedangMemproses = true;

    const baris = antrean.shift();
    baris.anggota.forEach((el) => el.classList.add("is-visible"));

    setTimeout(() => {
      sedangMemproses = false;
      prosesAntrean();
    }, JEDA_LANGKAH);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const baris = petaElemenKeLangkah.get(entry.target);
        if (baris && !sudahDiantre.has(baris)) {
          sudahDiantre.add(baris);
          antrean.push(baris);
        }
        obs.unobserve(entry.target); // Animasi berjalan sekali per elemen
      });
      prosesAntrean();
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
  );

  elemenReveal.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   SINKRONISASI SEMUA KOMPONEN & EVENT LISTENERS
   ========================================================================== */
function segarkanSemuaTampilan() {
  renderAgendaTerdekat();
  renderKartuStatistik();
  renderGrafikBulanan();
  renderGrafikInstansi();
  renderKalender();
  terapkanFilterTabel();
}

document.addEventListener("DOMContentLoaded", () => {
  inisialisasiTema();
  inisialisasiRevealScroll();
  inisialisasiInfiniteScroll();
  muatDataAwal();

  // Toggle tema terang / gelap
  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    terapkanTema(current === "dark" ? "light" : "dark");
  });

  // Tombol sidebar: Export Excel, Export JSON, Import JSON, Muat Data Contoh
  document.getElementById("btn-export-excel").addEventListener("click", exportExcel);
  document.getElementById("btn-export-json").addEventListener("click", exportJson);
  document.getElementById("input-import-json").addEventListener("change", importJson);
  document.getElementById("btn-load-sample").addEventListener("click", () => {
    selectedDateFilter = "";
    searchQuery = "";
    statusFilter = "semua";
    document.getElementById("search-input").value = "";
    document.getElementById("status-filter").value = "semua";
    muatDariFileJson(true);
  });

  // Navigasi kalender & klik tanggal
  document.getElementById("cal-prev").addEventListener("click", () => {
    calMonth -= 1;
    if (calMonth < 0) {
      calMonth = 11;
      calYear -= 1;
    }
    renderKalender();
  });

  document.getElementById("cal-next").addEventListener("click", () => {
    calMonth += 1;
    if (calMonth > 11) {
      calMonth = 0;
      calYear += 1;
    }
    renderKalender();
  });

  document.getElementById("calendar-days").addEventListener("click", (e) => {
    const btn = e.target.closest(".cal-day[data-date]");
    if (!btn) return;
    const clickedDate = btn.getAttribute("data-date");
    selectedDateFilter = selectedDateFilter === clickedDate ? "" : clickedDate;
    renderKalender();
    terapkanFilterTabel();
  });

  const resetTanggal = () => {
    selectedDateFilter = "";
    renderKalender();
    terapkanFilterTabel();
  };
  document.getElementById("btn-clear-date-filter").addEventListener("click", resetTanggal);
  document.getElementById("btn-remove-date-chip").addEventListener("click", resetTanggal);

  // Pencarian & filter status tabel
  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    terapkanFilterTabel();
  });

  document.getElementById("status-filter").addEventListener("change", (e) => {
    statusFilter = e.target.value;
    terapkanFilterTabel();
  });

  // Modal Tambah / Ubah Surat
  document.getElementById("btn-add-surat").addEventListener("click", bukaModalTambah);
  document.getElementById("btn-close-dialog").addEventListener("click", () => {
    document.getElementById("surat-dialog").close();
  });
  document.getElementById("btn-cancel-dialog").addEventListener("click", () => {
    document.getElementById("surat-dialog").close();
  });
  document.getElementById("field-status").addEventListener("change", sinkronStatusDiwakili);
  document.getElementById("surat-form").addEventListener("submit", simpanFormSurat);

  // Delegasi klik Ubah & Hapus di dalam tabel
  document.getElementById("table-body").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const id = btn.getAttribute("data-id");

    if (action === "edit") bukaModalUbah(id);
    if (action === "delete") bukaKonfirmasiHapus(id);
  });

  // Modal konfirmasi hapus
  document.getElementById("btn-confirm-cancel").addEventListener("click", () => {
    pendingDeleteId = null;
    document.getElementById("confirm-dialog").close();
  });
  document.getElementById("btn-confirm-yes").addEventListener("click", eksekusiHapusSurat);

  // Menandai link navigasi sidebar saat diklik
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});