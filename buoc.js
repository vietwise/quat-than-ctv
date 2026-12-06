// ========== Lớp mở từng bước (v60, 06/12/2026) ==========
// Chị Hồng thích phong cách giản dị: "mở ra từng bước, đến đâu chỉ thấy bước đó".
// Trang một nan và trang sửa Review chỉ hiện MỘT phần mỗi lúc, nút to "Tiếp" mở phần sau.
// Nội dung, dữ liệu giữ nguyên: lớp này chỉ ẩn/hiện các phần đã có. Nạp SAU mau.js.

(function () {
  var css = [
    '.bb-dau{text-align:center;margin:6px 0 14px}',
    '.bb-cham{display:flex;justify-content:center;gap:6px;margin-bottom:10px}',
    '.bb-cham i{width:26px;height:6px;border-radius:9px;background:#e6dfc8}.bb-cham i.qua{background:var(--c-xong)}.bb-cham i.nay{background:var(--c-nhan);width:40px}',
    '.bb-so{display:inline-block;font-size:12.5px;font-weight:800;letter-spacing:.05em;color:var(--mo);text-transform:uppercase}',
    '.bb-ten{display:block;font-size:24px;font-weight:800;color:var(--c-dem);line-height:1.2;margin-top:4px}',
    '.bb{animation:bbHien .28s ease-out}',
    '@keyframes bbHien{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.bb{animation:none}}',
    '.bb .mhop,.bb .guong{font-size:17px;line-height:1.6}',
    '.bb-nut{display:flex;gap:10px;margin:18px 0 8px}',
    '.bb-nut .nut{flex:1;min-height:56px;font-size:17px;display:flex;align-items:center;justify-content:center;text-align:center}',
    '.bb-nut .nut.phu{flex:0 0 auto;padding:0 18px}',
    '.bb-xem{display:block;text-align:center;margin:10px 0 0;font-size:14px;color:var(--mo)}',
    '.rv-mot .buoc-rv.dinh a.nay{background:var(--c-chinh);color:#fff}',
    // Tên bước đã hiện to ở trên: ẩn nhãn trùng bên trong
    '.bb>.mhop>.hop-nhan,.bb>h3:first-child{display:none}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'mo-buoc'; st.textContent = css; document.head.appendChild(st);
})();

// Vị trí đang xem: { khoa: 'nan-4' | 'rv-<id>', i: số phần, ca: true nếu xem cả trang }
var MB = { khoa: '', i: 0, ca: false };
function mbDat(khoa) { if (MB.khoa !== khoa) { MB.khoa = khoa; MB.i = 0; MB.ca = false; } }
function mbDi(i) { MB.i = i; render(); window.scrollTo(0, 0); }
function mbCa(v) { MB.ca = v; render(); }

// Cắt chuỗi HTML thành các phần theo các mốc có sẵn (theo thứ tự xuất hiện)
function mbCat(h, moc) {
  var vt = [];
  moc.forEach(function (m) { var j = h.indexOf(m[0]); if (j >= 0) vt.push({ j: j, ten: m[1] }); });
  vt.sort(function (a, b) { return a.j - b.j; });
  return vt;
}
function mbDau(i, n, ten) {
  var c = ''; for (var k = 0; k < n; k++) c += '<i class="' + (k < i ? 'qua' : k === i ? 'nay' : '') + '"></i>';
  return '<div class="bb-dau"><div class="bb-cham">' + c + '</div><span class="bb-so">Bước ' + (i + 1) + '/' + n + '</span><span class="bb-ten">' + esc(ten) + '</span></div>';
}

// ---- Trang một nan: Việc cần làm → Gương Thần → Lỗi hay gặp → Câu mẫu → Câu tự soát → Ví dụ ----
var _motBuoc = V.mot;
V.mot = function (n) {
  var h = _motBuoc(n); if (!NAN[n - 1] || typeof h !== 'string') return h;
  mbDat('nan-' + n);
  var cuoi = h.indexOf('<div class="di-tiep">'); if (cuoi < 0) return h;
  var vt = mbCat(h, [
    ['<div class="mhop viec">', 'Việc cần làm'], ['<div class="guong', 'Gương Thần giữ nan này'],
    ['<div class="mhop loi">', 'Lỗi hay gặp'], ['<div class="mhop mau">', 'Câu mẫu'],
    ['<div class="mhop soat">', 'Câu tự soát'], ['<div class="mhop vd">', 'Ví dụ']
  ]);
  if (vt.length < 2) return h;
  if (MB.ca) return h.slice(0, cuoi) + '<a class="bb-xem" href="javascript:void 0" onclick="mbCa(false)">Xem lại từng bước</a>' + h.slice(cuoi);
  var N = vt.length, i = Math.min(MB.i, N - 1);
  var dau = h.slice(0, vt[0].j), duoi = h.slice(cuoi);
  var phan = h.slice(vt[i].j, i + 1 < N ? vt[i + 1].j : cuoi); // phần cuối kèm hồ sơ (nan 3), nút USB (nan 7)
  var o = dau + mbDau(i, N, vt[i].ten) + '<div class="bb">' + phan + '</div>';
  if (i < N - 1) {
    o += '<div class="bb-nut">' + (i > 0 ? '<a class="nut phu" href="javascript:void 0" onclick="mbDi(' + (i - 1) + ')">‹</a>' : '') + '<a class="nut" href="javascript:void 0" onclick="mbDi(' + (i + 1) + ')">Tiếp: ' + esc(vt[i + 1].ten) + ' ›</a></div>';
  } else {
    o += '<div class="bb-nut"><a class="nut phu" href="javascript:void 0" onclick="mbDi(' + (i - 1) + ')">‹</a></div>' + duoi;
    duoi = '';
  }
  return o + '<a class="bb-xem" href="javascript:void 0" onclick="mbCa(true)">Xem cả nan trên một trang</a>';
};

// ---- Sửa Review: Phần 1 Nguồn → Phần 2 Tự đánh giá (rồi Lưu sang Phần 3) ----
var _suaRvBuoc = V.suaReview;
if (typeof _suaRvBuoc === 'function') V.suaReview = function () {
  var h = _suaRvBuoc.apply(this, arguments); if (typeof h !== 'string') return h;
  var a = h.indexOf('<h3 id="rv-p1">'), b = h.indexOf('<h3 id="rv-p2">');
  if (a < 0 || b < a) return h;
  mbDat('rv-' + (location.hash || ''));
  var i = MB.i > 0 ? 1 : 0;
  // Dải 3 phần: bấm là chuyển phần, không cuộn
  var dau = h.slice(0, a)
    .replace('onclick="cuon(\'rv-p1\')"', 'onclick="mbDi(0)"' + (i === 0 ? ' class="nay"' : ''))
    .replace(/onclick="cuon\('rv-p2'\)" class="([^"]*)"/, 'onclick="mbDi(1)" class="$1' + (i === 1 ? ' nay' : '') + '"');
  var p1 = h.slice(a, b), p2 = h.slice(b);
  var o = '<div class="rv-mot">' + dau;
  if (i === 0) {
    o += mbDau(0, 3, 'Nguồn buổi gặp') + '<div class="bb">' + p1 + '</div>';
    o += '<div class="bb-nut"><a class="nut" href="javascript:void 0" onclick="mbDi(1)">Tiếp: Tự đánh giá từng nan ›</a></div>';
  } else {
    o += mbDau(1, 3, 'Tự đánh giá từng nan') + '<div class="bb">' + p2 + '</div>';
    o += '<div class="bb-nut"><a class="nut phu" href="javascript:void 0" onclick="mbDi(0)">‹ Phần 1 · Nguồn</a></div>';
  }
  return o + '</div>';
};

// Vẽ lại sau khi lớp này nạp xong
render();
