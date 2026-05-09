// ===== DATA DUMMY SITTA =====
var dataPengguna = [
  { id: 1, nama: "Rina Wulandari", email: "rina@ut.ac.id", password: "rina123", role: "UPBJJ-UT", lokasi: "UPBJJ Jakarta" },
  { id: 2, nama: "Agus Pranoto", email: "agus@ut.ac.id", password: "agus123", role: "UPBJJ-UT", lokasi: "UPBJJ Makassar" },
  { id: 3, nama: "Lutfi Dwi Prayoga", email: "lutfidwi@ut.ac.id", password: "lutfi123", role: "UPBJJ-UT", lokasi: "UPBJJ Jember" },
  { id: 4, nama: "Siti Marlina", email: "siti@ut.ac.id", password: "siti123", role: "Puslaba", lokasi: "Pusat" },
  { id: 5, nama: "Doni Setiawan", email: "doni@ut.ac.id", password: "doni123", role: "Fakultas", lokasi: "FISIP" },
  { id: 6, nama: "Admin SITTA", email: "admin@ut.ac.id", password: "admin123", role: "Administrator", lokasi: "Pusat" }
];

var dataBahanAjar = [
  { kodeLokasi: "0TMP01", kodeBarang: "ASIP4301", namaBarang: "Pengantar Ilmu Komunikasi", jenisBarang: "BMP", edisi: "2", stok: 548 },
  { kodeLokasi: "0JKT01", kodeBarang: "EKMA4216", namaBarang: "Manajemen Keuangan", jenisBarang: "BMP", edisi: "3", stok: 392 },
  { kodeLokasi: "0SBY02", kodeBarang: "EKMA4310", namaBarang: "Kepemimpinan", jenisBarang: "BMP", edisi: "1", stok: 278 },
  { kodeLokasi: "0MLG01", kodeBarang: "BIOL4211", namaBarang: "Mikrobiologi Dasar", jenisBarang: "BMP", edisi: "2", stok: 165 },
  { kodeLokasi: "0UPBJJBDG", kodeBarang: "PAUD4401", namaBarang: "Perkembangan Anak Usia Dini", jenisBarang: "BMP", edisi: "4", stok: 204 }
];

var dataTracking = {
  "2023001234": {
    nomorDO: "2023001234", nama: "Rina Wulandari", status: "Dalam Perjalanan",
    ekspedisi: "JNE", tanggalKirim: "2026-04-25", paket: "0JKT01", total: "Rp 180.000",
    perjalanan: [
      { waktu: "2026-04-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
      { waktu: "2026-04-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
      { waktu: "2026-04-25 16:30:10", keterangan: "Diteruskan ke Kantor Jakarta Selatan" },
      { waktu: "2026-04-27 16:30:10", keterangan: "Diteruskan ke Kantor Kota Bandung" },
      { waktu: "2026-04-27 12:15:33", keterangan: "Tiba di Hub: Kota BANDUNG" }
    ]
  },
  "2023001236": {
    nomorDO: "2023001236", nama: "Lutfi DWi Prayoga", status: "Dalam Perjalanan",
    ekspedisi: "JNT", tanggalKirim: "2026-05-06", paket: "0BWX01", total: "Rp 180.000",
    perjalanan: [
      { waktu: "2026-05-06 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" }
    ]
  },
  "2023005678": {
    nomorDO: "2023005678", nama: "Agus Pranoto", status: "Dikirim",
    ekspedisi: "Pos Indonesia", tanggalKirim: "2026-02-25", paket: "0UPBJJBDG", total: "Rp 220.000",
    perjalanan: [
      { waktu: "2026-02-25 10:12:20", keterangan: "Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka" },
      { waktu: "2026-02-25 14:07:56", keterangan: "Tiba di Hub: TANGERANG SELATAN" },
      { waktu: "2026-02-25 16:30:10", keterangan: "Diteruskan ke Kantor Kota Bandung" },
      { waktu: "2026-02-26 12:15:33", keterangan: "Tiba di Hub: Kota BANDUNG" },
      { waktu: "2026-02-26 15:06:12", keterangan: "Proses antar ke Cimahi" },
      { waktu: "2026-02-26 20:00:00", keterangan: "Selesai Antar. Penerima: Agus Pranoto" }
    ]
  }
};

var currentUser = null;
