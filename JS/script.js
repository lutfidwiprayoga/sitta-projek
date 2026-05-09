// ===== SITTA – script.js =====

/* ---- UTILS ---- */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Tutup modal jika klik di luar area modal-box
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.modal-overlay').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) m.classList.remove('open'); });
  });
});


function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = '✅ ' + msg;
  t.style.display = 'block';
  setTimeout(function () { t.style.display = 'none'; }, 3000);
}

/* ---- AUTH GUARD (halaman selain login) ---- */
function authGuard() {
  var raw = sessionStorage.getItem('currentUser');
  if (!raw) { window.location.href = 'index.html'; return null; }
  return JSON.parse(raw);
}

/* ---- LOGIN (index.html) ---- */
function fillDemo(email, pass) {
  document.getElementById('login-email').value = email;
  document.getElementById('login-password').value = pass;
}

function doLogin() {
  var email = document.getElementById('login-email').value.trim();
  var pass = document.getElementById('login-password').value.trim();
  var user = dataPengguna.find(function (u) { return u.email === email && u.password === pass; });
  if (!user) { openModal('modal-alert-login'); return; }
  sessionStorage.setItem('currentUser', JSON.stringify(user));
  window.location.href = 'dashboard.html';
}

/* ---- LOGOUT (semua halaman) ---- */
function doLogout() {
  sessionStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

/* ---- INIT NAVBAR (dashboard, tracking, stok) ---- */
function initNavbar() {
  var user = authGuard();
  if (!user) return;
  currentUser = user;
  document.getElementById('nav-nama').textContent = user.nama;
  document.getElementById('nav-role').textContent = user.role + ' · ' + user.lokasi;
}

/* ---- GREETING ---- */
function setGreeting() {
  var now = new Date();
  var h = now.getHours();
  var sapa = h < 11 ? '🌅 Selamat Pagi' : h < 15 ? '☀️ Selamat Siang' : h < 18 ? '🌤️ Selamat Sore' : '🌙 Selamat Malam';
  var days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  document.getElementById('greeting-text').textContent = sapa + ', ' + currentUser.nama + '!';
  document.getElementById('greeting-sub').textContent = 'Role: ' + currentUser.role + ' · ' + currentUser.lokasi;
  document.getElementById('greeting-time').textContent =
    days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear() +
    '  ·  ' + String(h).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ' WIB';
}

/* ---- STATS (dashboard) ---- */
function updateStats() {
  var totalStok = dataBahanAjar.reduce(function (a, b) { return a + b.stok; }, 0);
  document.getElementById('stat-total-stok').textContent = totalStok.toLocaleString();
  document.getElementById('stat-total-item').textContent = dataBahanAjar.length;
}

/* ---- BAHAN AJAR (stok.html) ---- */
function stokBadge(stok) {
  if (stok >= 300) return '<span class="badge badge-green">Aman</span>';
  if (stok >= 150) return '<span class="badge badge-yellow">Cukup</span>';
  return '<span class="badge badge-red">Kritis ⚠</span>';
}

function renderBahanAjar() {
  var tbody = document.getElementById('tbody-bahan-ajar');
  tbody.innerHTML = '';
  dataBahanAjar.forEach(function (b) {
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td class="mono" style="font-size:12px">' + b.kodeLokasi + '</td>' +
      '<td class="mono" style="font-size:12px;font-weight:600;color:var(--primary)">' + b.kodeBarang + '</td>' +
      '<td style="font-weight:500">' + b.namaBarang + '</td>' +
      '<td><span class="badge badge-blue">' + b.jenisBarang + '</span></td>' +
      '<td style="text-align:center">' + b.edisi + '</td>' +
      '<td class="mono" style="font-weight:700">' + b.stok.toLocaleString() + '</td>' +
      '<td>' + stokBadge(b.stok) + '</td>';
    tbody.appendChild(tr);
  });
}

function tambahBahanAjar() {
  var kl = document.getElementById('tb-kode-lokasi').value.trim();
  var kb = document.getElementById('tb-kode-barang').value.trim();
  var nb = document.getElementById('tb-nama-barang').value.trim();
  var jn = document.getElementById('tb-jenis').value;
  var ed = document.getElementById('tb-edisi').value.trim() || '1';
  var st = parseInt(document.getElementById('tb-stok').value) || 0;
  if (!kl || !kb || !nb) { alert('Harap lengkapi semua field yang wajib diisi!'); return; }
  dataBahanAjar.push({ kodeLokasi: kl, kodeBarang: kb, namaBarang: nb, jenisBarang: jn, edisi: ed, stok: st });
  renderBahanAjar();
  renderRekap();
  updateStats();
  closeModal('modal-tambah-bahan');
  ['tb-kode-lokasi', 'tb-kode-barang', 'tb-nama-barang', 'tb-edisi', 'tb-stok'].forEach(function (id) {
    document.getElementById(id).value = '';
  });
  showToast('Bahan ajar "' + nb + '" berhasil ditambahkan!');
}

/* ---- REKAP ---- */
function renderRekap() {
  var totalStok = dataBahanAjar.reduce(function (a, b) { return a + b.stok; }, 0);
  document.getElementById('rekap-jml-item').textContent = dataBahanAjar.length;
  document.getElementById('rekap-jml-stok').textContent = totalStok.toLocaleString();
  document.getElementById('rekap-stok-kritis').textContent = dataBahanAjar.filter(function (b) { return b.stok < 200; }).length;
  var tbody = document.getElementById('tbody-rekap');
  tbody.innerHTML = '';
  dataBahanAjar.forEach(function (b) {
    var pct = totalStok > 0 ? ((b.stok / totalStok) * 100).toFixed(1) : 0;
    var tr = document.createElement('tr');
    tr.innerHTML =
      '<td class="mono" style="font-size:12px">' + b.kodeBarang + '</td>' +
      '<td>' + b.namaBarang + '</td>' +
      '<td class="mono" style="font-weight:600">' + b.stok.toLocaleString() + '</td>' +
      '<td style="min-width:160px">' +
      '<div class="progress-track" style="margin-bottom:4px"><div class="progress-fill" style="width:' + pct + '%;background:linear-gradient(90deg,var(--primary),#3b82f6)"></div></div>' +
      '<span style="font-size:11px;color:var(--muted)">' + pct + '%</span>' +
      '</td>';
    tbody.appendChild(tr);
  });
}

/* ---- TRACKING (tracking.html) ---- */
function cariTracking() {
  var no = document.getElementById('input-do').value.trim();
  var el = document.getElementById('hasil-tracking');
  if (!no) { el.innerHTML = '<p style="color:var(--muted);font-size:14px">Masukkan nomor DO terlebih dahulu.</p>'; return; }
  var t = dataTracking[no];
  if (!t) {
    el.innerHTML =
      '<div class="card" style="padding:40px;text-align:center">' +
      '<div style="font-size:48px;margin-bottom:12px">🔍</div>' +
      '<p style="font-weight:600;margin:0">Data tidak ditemukan</p>' +
      '<p style="font-size:13px;color:var(--muted);margin:6px 0 0">Nomor DO <span class="mono">' + no + '</span> tidak terdaftar dalam sistem.</p>' +
      '</div>';
    return;
  }

  var isDone = t.status === 'Dikirim';
  var total = t.perjalanan.length;
  var maxStep = isDone ? total : total + 2;
  var pct = Math.round((total / maxStep) * 100);
  var progColor = isDone ? '#10b981' : '#f59e0b';
  var statusCls = isDone ? 'badge-green' : 'badge-yellow';

  var tlHTML = t.perjalanan.map(function (p, i) {
    var isLast = i === total - 1;
    var dotCls = isDone ? 'done' : (isLast ? 'last' : '');
    return '<div class="tl-item">' +
      '<div class="tl-dot ' + dotCls + '"></div>' +
      '<p class="mono" style="font-size:11px;color:var(--muted);margin:0 0 3px">' + p.waktu + '</p>' +
      '<p style="font-size:13.5px;margin:0;font-weight:' + (isLast ? '600' : '400') + '">' + p.keterangan + '</p>' +
      '</div>';
  }).join('');

  el.innerHTML =
    '<div class="card" style="padding:24px">' +
    '<div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px">' +
    '<div>' +
    '<p style="font-size:11px;color:var(--muted);margin:0 0 4px;text-transform:uppercase;letter-spacing:.06em">Nomor DO</p>' +
    '<p class="mono" style="font-size:22px;font-weight:800;color:var(--primary);margin:0">#' + t.nomorDO + '</p>' +
    '</div>' +
    '<span class="badge ' + statusCls + '" style="font-size:13px;padding:6px 16px">' + t.status + '</span>' +
    '</div>' +

    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px">' +
    '<div style="padding:12px;border-radius:10px;background:#f8fafc">' +
    '<p style="font-size:11px;color:var(--muted);margin:0 0 4px">Nama Penerima</p>' +
    '<p style="font-size:13.5px;font-weight:600;margin:0">' + t.nama + '</p>' +
    '</div>' +
    '<div style="padding:12px;border-radius:10px;background:#f8fafc">' +
    '<p style="font-size:11px;color:var(--muted);margin:0 0 4px">Ekspedisi</p>' +
    '<p style="font-size:13.5px;font-weight:600;margin:0">' + t.ekspedisi + '</p>' +
    '</div>' +
    '<div style="padding:12px;border-radius:10px;background:#f8fafc">' +
    '<p style="font-size:11px;color:var(--muted);margin:0 0 4px">Tanggal Kirim</p>' +
    '<p class="mono" style="font-size:13px;font-weight:600;margin:0">' + t.tanggalKirim + '</p>' +
    '</div>' +
    '<div style="padding:12px;border-radius:10px;background:#f8fafc">' +
    '<p style="font-size:11px;color:var(--muted);margin:0 0 4px">Total Pembayaran</p>' +
    '<p style="font-size:14px;font-weight:700;color:#059669;margin:0">' + t.total + '</p>' +
    '</div>' +
    '</div>' +

    '<div style="margin-bottom:24px">' +
    '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px">' +
    '<span style="color:var(--muted);font-weight:500">Progress Pengiriman</span>' +
    '<span style="color:' + progColor + ';font-weight:700">' + pct + '% · ' + t.status + '</span>' +
    '</div>' +
    '<div class="progress-track" style="height:14px"><div class="progress-fill" style="width:' + pct + '%;background:linear-gradient(90deg,' + progColor + ',' + progColor + 'bb)"></div></div>' +
    '</div>' +

    '<h4 style="font-size:13px;font-weight:700;margin:0 0 16px;padding-top:16px;border-top:1px solid var(--border)">📍 Riwayat Perjalanan</h4>' +
    '<div class="timeline">' + tlHTML + '</div>' +
    '</div>';
}
