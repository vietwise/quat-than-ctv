// Giao diện Quạt Thần Vietwise CTV: lớp hiển thị nhiều icon, ít chữ.
// Nạp SAU script chính, ghi đè các trang danh sách. Tính năng và dữ liệu giữ nguyên.
var IC_NAN = ['🎯', '🤝', '❓', '💞', '🏷️', '💎', '✍️', '🌱', '🪞'];
var TEN_NGAN = ['Mục tiêu cam kết', 'Kết nối', 'Câu hỏi hay', 'Nhu cầu', 'Thương hiệu', 'Sản phẩm', 'Cam kết', 'Sau mua', 'Review'];

// Lưới ô icon: [{h|on, ic, t, so, xong, stt, m}]
function oLuoi(ds, cot) {
  return '<div class="luoi' + (cot ? ' c' + cot : '') + '">' + ds.map(function (x) {
    var dau = x.on ? 'href="javascript:void 0" onclick="' + x.on + '"' : 'href="' + x.h + '"';
    return '<a class="o" ' + dau + ' style="--m:' + (x.m || '#1b2f86') + '">' + (x.stt ? '<i class="o-stt">' + x.stt + '</i>' : '') + '<span class="o-ic">' + x.ic + (x.so ? '<i class="o-so">' + x.so + '</i>' : '') + (x.xong ? '<i class="o-xong">✓</i>' : '') + '</span><span class="o-ten">' + esc(x.t) + '</span></a>';
  }).join('') + '</div>';
}
function cuon(id) { var e = document.getElementById(id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function tenTat(t) { var w = String(t || '?').trim().split(/\s+/); return (w[w.length - 1] || '?').charAt(0).toUpperCase(); }
function cham9(k) { var s = '<span class="cham9">'; for (var i = 1; i <= 9; i++) s += '<i' + (nanXong(k, i) ? ' class="on"' : '') + '></i>'; return s + '</span>'; }
function dongKhach(k, phu) {
  var nh = nhomKhach(k);
  return '<a class="kh" href="#khach/' + k.id + '"><span class="av ' + nh + '">' + esc(tenTat(k.ten)) + '</span><div class="y"><div class="kh-ten">' + esc(k.ten || 'Khách chưa đặt tên') + '</div><div class="mo">' + phu + '</div>' + cham9(k) + '</div><span class="mui">›</span></a>';
}

// ---------- Hôm nay ----------
V.home = function () {
  var g = chauNgoc(), ht = canHoiTham(), dn = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), kho = LOI_NHAN.concat(AN_NGON), q = kho[dn % kho.length], gg = GUONG_NGAY[dn % GUONG_NGAY.length], nd = S.ngay[homNay()] || {}, c = tinhCL();
  var thu = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date().getDay()];
  var ml = S.khach.filter(function (k) { return k.st && k.st.tiep && k.st.tiep <= congNgay(homNay(), 3); }).sort(function (a, b) { return a.st.tiep < b.st.tiep ? -1 : 1; }).slice(0, 8);
  var gyh = goiYKetNoi();
  var h = '<div class="hero">' + ART.hero() + '<div class="hero-chu"><small>Chào ' + esc(S.me.ten || 'bạn') + ' · ' + thu + '</small><b>Quạt ra tiền<br>chân chính</b><a class="hero-cl" href="#cl">' + ART.xu() + ' ' + c.tong + ' CL<span>🔥 ' + chuoiNgay() + '</span></a></div></div>';
  h += htmlQuyTrinh();
  if (!S.me.vaoNhom && window.NHOM_ZALO) h += '<a class="the phan nhe" href="#quan-ly"><span class="o-ic" style="--m:#c9930f">👥</span><b style="flex:1">Vào nhóm Zalo CTV Quạt Thần</b><span class="mui">›</span></a>';
  if (!S.me.ten) h += '<a class="the phan nhe" href="#quan-ly"><span class="o-ic" style="--m:#1b2f86">👤</span><b style="flex:1">Ghi tên của bạn</b><span class="mui">›</span></a>';
  h += htmlNhacThang();
  if (ml.length) h += '<h3 id="ml">🛒 Sắp mua lại</h3><div class="the ds" style="padding:0">' + ml.map(function (k) { return dongKhach(k, 'Dự kiến ' + vn(k.st.tiep) + (k.st.mon ? ' · ' + esc(k.st.mon) : '')).replace('#khach/' + k.id + '"', '#khach/' + k.id + '/0"'); }).join('') + '</div><p class="mo">Hỏi thăm trước, đừng chào hàng.</p>';
  if (ht.length) h += '<h3 id="ht">💬 Cần hỏi thăm</h3><div class="the ds" style="padding:0">' + ht.map(function (x) { return dongKhach(x.k, 'Ngày ' + x.n + ' sau mua · ' + vn(x.han)).replace('#khach/' + x.k.id + '"', '#khach/' + x.k.id + '/8"'); }).join('') + '</div>';
  h += '<h3>⚡ Làm nhanh</h3>';
  h += oLuoi([
    { h: '#khach/moi', ic: '🤝', t: 'Gặp khách', m: '#1b2f86' },
    { h: '#review/moi', ic: '💎', t: 'Review', m: '#8e3fd1' },
    { on: ht.length ? "cuon('ht')" : '', h: '#khach', ic: '💬', t: 'Hỏi thăm', so: ht.length, m: '#e0609c' },
    { on: ml.length ? "cuon('ml')" : '', h: '#khach', ic: '🛒', t: 'Mua lại', so: ml.length, m: '#2c55c9' },
    { h: '#quan-ly', ic: '🪞', t: 'Kết nối', so: gyh.length, m: '#c9930f' },
    { h: '#don', ic: '📥', t: 'Tải khách', m: '#0f1c5c' }
  ]);
  h += '<div class="the nhan"><small>💌 Lời nhắn hôm nay</small><div class="nhan-cau">“' + esc(q.c) + '”</div><small>' + esc(q.n) + '</small>';
  h += '<details class="soi"' + (nd.doc ? '' : ' open') + '><summary><span class="soi-ic">' + gg.ic + '</span><span style="flex:1"><small>Soi Gương Thần</small><br><b>' + esc(gg.ten) + '</b></span>' + (nd.doc ? '<span class="xong" style="color:var(--vang)">✓</span>' : '<span class="mui">⌄</span>') + '</summary>';
  h += '<p class="soi-be">' + esc(gg.be) + '</p><p class="soi-hoi">' + esc(gg.hoi) + '</p><textarea rows="2" placeholder="Mình soi thấy…" oninput="datSoi(this.value)">' + esc(nd.soi || '') + '</textarea>';
  h += '<div class="hang">' + (nd.doc ? '' : '<button class="nut nho" style="background:var(--kim);color:var(--dem)" onclick="docLoiNhan()">✓ Đã soi</button>') + '<a class="nhan-ln" href="#nan/' + gg.nan + '">' + IC_NAN[gg.nan - 1] + ' Ôn nan ' + gg.nan + ' ›</a></div></details></div>';
  h += htmlSauWin(dn);
  h += '<h3>💠 Châu ngọc</h3>' + htmlNgoc(g);
  return h;
};

// Mô hình quy trình: 5 bước ngang, sáng bước đang ở
function htmlQuyTrinh() {
  var cn = S.chungNhan || {}, lt = dieuKienLT(), tc = dieuKienTC();
  function dem(dk) { return dk.reduce(function (a, x) { return a + Math.min(x[1], x[2]); }, 0) + '/' + dk.reduce(function (a, x) { return a + x[2]; }, 0); }
  var B = [
    { ic: ART.icon(1), t: 'Lý thuyết', h: '#nan', xong: !!cn.lt, cn: cn.lt ? '' : '🏅 ' + dem(lt) },
    { ic: ART.icon(2), t: 'Chuẩn bị', h: '#khach', xong: S.khach.some(function (k) { return nanXong(k, 1) || (k.tinCongKhai || '').trim(); }) },
    { ic: '🤝', t: 'Gặp khách', h: '#khach', xong: S.khach.some(function (k) { return k.ketQua; }) },
    { ic: ART.icon(3), t: 'Review', h: '#review', xong: S.review.length > 0, cn: cn.tc ? '' : '🏅 ' + dem(tc) },
    { ic: '📊', t: 'Quản lý', h: '#quan-ly', xong: !!(S.donNhap || Object.keys(S.baoCao || {}).length) }
  ];
  var cur = B.filter(function (b) { return !b.xong; })[0] || B[1];
  var h = '<div class="the qt2"><div class="qt2-hang">' + B.map(function (b) { return '<a class="qt2-b' + (b.xong ? ' xong' : '') + (b === cur ? ' nay' : '') + '" href="' + b.h + '"><span>' + b.ic + (b.xong ? '<i>✓</i>' : '') + '</span><small>' + esc(b.t) + '</small></a>'; }).join('') + '</div>';
  var soXong = B.filter(function (b) { return b.xong; }).length, cn = cur.cn ? cur.cn.replace('🏅 ', '').split('/') : null;
  h = h.replace('<div class="the qt2">', '<div class="the qt2"><div class="qt2-dau"><b>🧭 Hành trình Quạt Thần</b><span>' + soXong + '/5 chặng</span></div>');
  return h + '<a class="qt2-tiep" href="' + cur.h + '"><span class="qt2-y"><small>Làm tiếp</small><b>' + esc(cur.t) + '</b>' + (cn ? '<em>Huy hiệu: ' + cn[0] + '/' + cn[1] + ' việc</em><i class="qt2-bar"><i style="width:' + Math.round(cn[0] / cn[1] * 100) + '%"></i></i>' : '') + '</span><span class="qt2-di">Vào ›</span></a></div>';
}

// ---------- Lý thuyết ----------
var _nanCu = V.nan;
V.nan = function (p) {
  if (p[1]) return _nanCu(p);
  S.daHoc = S.daHoc || {};
  var dung = QUIZ.filter(function (q, i) { return S.quiz[i] === q.dung; }).length;
  var h = '<h2 class="dau"><span class="dau-ic">' + ART.icon(1) + '</span><span>Lý thuyết Quạt Thần</span></h2>';
  var doc = NAN.filter(function (b) { return S.daHoc[b.n]; }).length, ke = NAN.filter(function (b) { return !S.daHoc[b.n]; })[0];
  var tiep = ke ? ['#nan/' + ke.n, 'Đọc tiếp: Nan ' + ke.n + ' · ' + TEN_NGAN[ke.n - 1]] : !S.daHoc.vd ? ['#nan/vi-du', 'Đọc tiếp: Ví dụ trọn vẹn 9 nan'] : dung < 7 ? ['#nan/tap', 'Làm tiếp: Tập nhanh'] : ['#khach', 'Sang bước 2 · Chuẩn bị'];
  h += theTienDo('Đã đọc ' + doc + '/9 nan', doc, 9, tiep);
  h += '<div class="quat-nho">' + quatSvg() + '</div>';
  h += oLuoi(NAN.map(function (b, i) { return { h: '#nan/' + b.n, ic: IC_NAN[i], t: TEN_NGAN[i], stt: b.n, xong: !!S.daHoc[b.n], m: b.guong.do ? '#8e3fd1' : '#1b2f86' }; }));
  h += '<h3>Luyện tập</h3>' + oLuoi([
    { h: '#nan/vi-du', ic: '📖', t: 'Ví dụ 9 nan', xong: !!S.daHoc.vd, m: '#2c55c9' },
    { h: '#nan/tap', ic: '✅', t: 'Tập nhanh', so: dung ? dung + '/' + QUIZ.length : '', m: '#1f8a4c' },
    { h: '#cong-cu/ca-kho', ic: '🧩', t: 'Ca khó', m: '#e0609c' },
    { h: '#cong-cu/usb', ic: '🔌', t: 'USB', m: '#c9930f' }
  ], 4);
  return h + cuoiBuoc1();
};

// ---------- Chuẩn bị ----------
var _khachCu = V.khach;
V.khach = function (p) {
  if (p[1]) return _khachCu(p);
  var h = '<h2 class="dau"><span class="dau-ic">' + ART.icon(2) + '</span><span>Chuẩn bị Quạt Thần</span></h2><a class="nut rong lon" href="#khach/moi">＋ Gặp khách mới</a>';
  h += oLuoi([
    { h: '#cong-cu/co', ic: '🎯', t: 'Câu CO', m: '#1b2f86' },
    { h: '#cong-cu/tfbr', ic: '🔗', t: 'TFBR', m: '#8e3fd1' },
    { h: '#cong-cu/san-pham', ic: '💎', t: 'Sản phẩm', m: '#2c55c9' },
    { h: '#cong-cu/kiem', ic: '🛡️', t: 'Kiểm lời', m: '#1f8a4c' }
  ], 4);
  h += '<h3>👥 Khách của bạn <a class="h3-nut" href="#don">📥 Tải</a></h3>';
  if (!S.khach.length) h += '<div class="the rong-tron"><div>🌱</div>Chưa có khách nào<br><span class="mo">Dữ liệu chỉ nằm trên máy bạn</span></div>';
  else {
    var nhan = { mua: '🛒 Đã mua', hen: '📅 Hẹn lại', dung: '✋ Dừng đúng lúc' };
    h += '<div class="the ds" style="padding:0">' + S.khach.map(function (k) { return dongKhach(k, nhan[k.ketQua] || (nhomKhach(k) === 'cu' ? '↗ Khách cũ' + (k.st && k.st.soDon ? ' · ' + k.st.soDon + ' đơn' : '') : '✦ Khách mới')); }).join('') + '</div>';
  }
  return h + cuoiBuoc2();
};

// ---------- Review ----------
var _reviewCu = V.review;
V.review = function (p) {
  if (p[1]) return _reviewCu(p);
  var h = '<h2 class="dau"><span class="dau-ic">' + ART.icon(3) + '</span><span>Review điêu luyện</span></h2><a class="nut rong lon" href="#review/moi">＋ Review một buổi gặp</a>';
  var dem = {}; S.review.forEach(function (r) { for (var i = 1; i <= 8; i++) if (r.buoc[i] === 'chua' || r.buoc[i] === 'bo') dem[i] = (dem[i] || 0) + 1; });
  var top = Object.keys(dem).sort(function (a, b) { return dem[b] - dem[a]; })[0];
  var luyen = S.review.reduce(function (a, r) { return a + (r.luyen || []).length; }, 0);
  h += oLuoi([
    { h: top ? '#nan/' + top : '#nan', ic: top ? IC_NAN[top - 1] : '📖', t: top ? 'Hay hụt: nan ' + top : 'Ôn 9 nan', so: top ? dem[top] : '', m: '#e0609c' },
    { h: S.review.length ? '#review/xem/' + S.review[0].id : '#review/moi', ic: '🎭', t: 'Luyện kịch bản', so: luyen, m: '#8e3fd1' },
    { h: '#cong-cu/soat', ic: '🔍', t: 'Soát Quạt Thần', m: '#1b2f86' }
  ]);
  h += '<h3>📚 Các buổi đã review</h3>';
  if (!S.review.length) return h + '<div class="the rong-tron"><div>💎</div>Chưa có buổi nào<br><span class="mo">Soi cả cuộc thành lẫn chưa thành</span></div>';
  var ic = { mua: '🛒', hen: '📅', dung: '✋' };
  return h + '<div class="the ds" style="padding:0">' + S.review.map(function (r) {
    var k = khach(r.khach), tot = 0; for (var i = 1; i <= 9; i++) if (r.buoc[i] === 'tot') tot++;
    return '<a class="kh" href="#review/xem/' + r.id + '"><span class="av rv">' + (ic[r.ketQua] || '🌧') + '</span><div class="y"><div class="kh-ten">' + esc(k ? k.ten : (r.ten || 'Buổi gặp')) + '</div><div class="mo">' + vn(r.ngay) + ' · ' + ({ mua: 'Đã mua', hen: 'Hẹn lại', dung: 'Dừng đúng lúc' }[r.ketQua] || 'Chưa thành') + ((r.luyen || []).length ? ' · 🎭 ' + r.luyen.length : '') + '</div></div><span class="diem">' + tot + '<small>/9</small></span></a>';
  }).join('') + '</div>';
};

// ========== Lớp dễ dùng (01/12/2026) ==========
// Thanh điều hướng dưới, thẻ tiến độ, nút sang bước kế, phiếu khách mở từng nan một.
function theTienDo(tieu, xong, tong, tiep, phu) {
  var pt = tong ? Math.round(xong / tong * 100) : 0;
  return '<div class="the td"><div class="td-dau"><b>' + esc(tieu) + '</b><span>' + pt + '%</span></div><div class="td-bar"><i style="width:' + pt + '%"></i></div>' + (phu ? '<p class="mo" style="margin:6px 0 0">' + phu + '</p>' : '') + (tiep ? '<a class="nut rong td-nut" href="' + tiep[0] + '"' + (tiep[2] ? ' onclick="' + tiep[2] + ';return false"' : '') + '>' + esc(tiep[1]) + ' ›</a>' : '') + '</div>';
}

// Thanh điều hướng chuyển xuống đáy màn hình, vừa tầm ngón cái
(function () {
  var nav = document.getElementById('nav'); if (!nav) return;
  nav.innerHTML = [['#', 'home', '☀️', 'Hôm nay'], ['#nan', 'nan', '🪭', 'Lý thuyết', 1], ['#khach', 'khach', '📝', 'Chuẩn bị', 2], ['#review', 'review', '💎', 'Review', 3], ['#quan-ly', 'quan-ly', '📊', 'Quản lý']].map(function (x) {
    return '<a href="' + x[0] + '" data-t="' + x[1] + '"><b>' + x[2] + '</b><span>' + (x[4] ? '<i>' + x[4] + '</i>' : '') + x[3] + '</span></a>';
  }).join('');
  document.body.appendChild(nav); document.body.classList.add('nav-duoi');
  // Đang gõ chữ thì ẩn thanh dưới cho rộng chỗ (Android đẩy thanh lên trên bàn phím)
  function laO(e) { return e && (e.tagName === 'TEXTAREA' || e.tagName === 'SELECT' || (e.tagName === 'INPUT' && !/checkbox|radio|range|button|file|submit/.test(e.type))); }
  document.addEventListener('focusin', function (e) { if (laO(e.target)) document.body.classList.add('dang-go'); });
  document.addEventListener('focusout', function () { setTimeout(function () { if (!laO(document.activeElement)) document.body.classList.remove('dang-go'); }, 120); });
})();

// Nan lý thuyết: chấm tiến độ 9 nan ở đầu, nút trước/sau to ở cuối
var _motCu = V.mot;
V.mot = function (n) {
  var h = _motCu(n); if (!NAN[n - 1]) return h;
  var cham = '<div class="nan9" aria-label="Tiến độ 9 nan">' + NAN.map(function (b) { return '<a href="#nan/' + b.n + '" class="' + (b.n === n ? 'nay' : S.daHoc[b.n] ? 'xong' : '') + (b.guong.do ? ' do' : '') + '">' + b.n + '</a>'; }).join('') + '</div>';
  h = h.replace('<h2>', cham + '<h2>');
  var i = h.lastIndexOf('<div class="hang">');
  var sau = n < 9 ? '<a class="nut" href="#nan/' + (n + 1) + '">Nan ' + (n + 1) + ' · ' + esc(TEN_NGAN[n]) + ' ›</a>' : '<a class="nut" href="#nan/vi-du">Xem ví dụ trọn 9 nan ›</a>';
  return h.slice(0, i) + '<div class="di-tiep">' + (n > 1 ? '<a class="nut phu" href="#nan/' + (n - 1) + '">‹ Nan ' + (n - 1) + '</a>' : '<a class="nut phu" href="#nan">‹ 9 nan</a>') + sau + '</div>';
};

// Phiếu khách: thẻ tiến độ 9 nan + nút ghi tiếp nan còn thiếu
var _phieuCu = V.phieu;
V.phieu = function (id, mo) {
  var h = _phieuCu(id, mo), k = khach(id); if (!k) return h;
  var xong = daXong(k), ke = 0; for (var i = 1; i <= 9; i++) if (!nanXong(k, i)) { ke = i; break; }
  var tiep = ke ? ['javascript:void 0', 'Ghi tiếp: Nan ' + ke + ' · ' + TEN_NGAN[ke - 1], 'moNan(' + ke + ')'] : null;
  return h.replace('<div class="quat-nho">', theTienDo('Phiếu đã ghi ' + xong + '/9 nan', xong, 9, tiep, ke ? '' : '✓ Đủ 9 nan. Gặp khách xong thì sang Review ca này ở cuối phiếu.') + '<div class="quat-nho">');
};
// Mở đúng một nan, ghi nhớ nan đang mở vào địa chỉ để vẽ lại không bị nhảy về nan khác
function moNan(i) {
  var d = document.getElementById('n' + i); if (!d) return;
  d.open = true; setTimeout(function () { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
}
document.addEventListener('toggle', function (e) {
  var d = e.target, m = /^n(\d)$/.exec(d.id || ''), p = (location.hash || '').split('/');
  if (!m || p[0] !== '#khach' || !p[1] || !d.open) return;
  [].forEach.call(document.querySelectorAll('main details[id^="n"]'), function (x) { if (x !== d && /^n\d$/.test(x.id)) x.open = false; });
  try { history.replaceState(null, '', '#khach/' + p[1] + '/' + m[1]); } catch (er) {}
}, true);

var _xemRvCu = V.xemReview;
V.xemReview = function (id) {
  var h = _xemRvCu(id), r = S.review.filter(function (x) { return x.id === id; })[0];
  if (!r || !(r.win || []).length) return h;
  return h.replace('<h3>Phần 2 · Bạn tự đánh giá</h3><div class="the">', '<h3>Phần 2 · Bạn tự đánh giá</h3><div class="the"><div style="margin-bottom:6px"><b>6 WIN:</b> ' + SAU_WIN.filter(function (x) { return r.win.indexOf(x.n) >= 0; }).map(function (x) { return x.ic + ' ' + esc(x.ten); }).join(' · ') + '</div>');
};

// Cuối mỗi nan đang mở có nút sang nan kế, khỏi phải cuộn tìm
var _renderDD = render;
render = function () {
  _renderDD();
  var p = (location.hash || '').split('/');
  if (p[0] !== '#khach' || !p[1] || p[1] === 'moi' || p[1] === 'nhap') return;
  for (var i = 0; i <= 8; i++) {
    var t = document.querySelector('main details#n' + i + ' > .trong'); if (!t || !NAN[i]) continue;
    var a = document.createElement('button'); a.className = 'nut phu rong sang-nan'; a.setAttribute('onclick', 'moNan(' + (i + 1) + ')');
    a.textContent = (i ? 'Xong nan ' + i + ', sang ' : 'Sang ') + 'nan ' + (i + 1) + ' · ' + TEN_NGAN[i] + ' ›'; t.appendChild(a);
  }
};

// ---------- 6 WIN: mỗi ngày gieo một Win (lời vần nguyên văn bộ 6 WINS Siêu thị Vietwise) ----------
var SAU_WIN = [
  { n: 1, ic: '🌾', ten: 'Người trồng', van: 'Gìn giữ nghề cha ông, từng hạt giống nguyên bản. Tấm lòng người gieo trồng, được cộng đồng trân trọng.', hoi: 'Hôm nay mình kể cho khách nghe một câu chuyện thật về người trồng nào?' },
  { n: 2, ic: '🏭', ten: 'Nhà sản xuất', van: 'Tạo đứa con tinh thần, gửi tâm tư xa gần. Vừa sinh thêm thành quả, vừa dồi dào tình thân.', hoi: 'Mình đã hiểu đủ về người làm ra sản phẩm mình sắp giới thiệu chưa?' },
  { n: 3, ic: '🤝', ten: 'Đội bán hàng', van: 'Không vốn vẫn bộn hàng, trang web riêng đàng hoàng. Đơn về, kho chung gửi, truyền thông chung rộn ràng.', hoi: 'Hôm nay mình giúp một bạn CTV nào cùng tiến một bước?' },
  { n: 4, ic: '🏡', ten: 'Người dùng', van: 'Dùng sản phẩm tỉnh thức, lợi cả Trí – Tâm – Thân. Năng lượng tăng cao dần, thông thương trao và nhận.', hoi: 'Khách của mình nhận được lợi ích thật nào cho Trí, Tâm, Thân?' },
  { n: 5, ic: '💗', ten: 'Cộng đồng yếu thế', van: 'Quỹ thiện nguyện trích ra, lo trẻ nhỏ, người già. Giúp mồ côi, yếu thế, tạo công đức gần xa.', hoi: 'Mình có kể cho khách biết đơn hàng của họ góp phần giúp người yếu thế không?' },
  { n: 6, ic: '🌳', ten: 'Môi trường', van: 'Tư duy xanh bừng sáng, hiện thực thật vững vàng. Cộng hưởng thật mạnh mẽ, bền vững mãi tỏa lan.', hoi: 'Hôm nay mình bớt được một túi nhựa hay một lần lãng phí nào?' }
];
function htmlSauWin(dn) {
  var w = SAU_WIN[dn % 6], t = homNay(), nd = S.ngay[t] || {}, da = {};
  for (var i = 0; i < 7; i++) { var x = S.ngay[congNgay(t, -i)]; if (x && x.winXong) da[x.winXong] = 1; }
  var h = '<div class="the win6"><div class="win6-dau"><small>🤝 6 WIN hôm nay</small><span class="win6-cham">' + SAU_WIN.map(function (x) { return '<i class="' + (x === w ? 'nay' : '') + (da[x.n] ? ' xong' : '') + '" title="Win ' + x.n + ' · ' + esc(x.ten) + '">' + x.ic + '</i>'; }).join('') + '</span></div>';
  h += '<b class="win6-ten">Win ' + w.n + ' · ' + esc(w.ten) + '</b><p class="win6-van">' + esc(w.van) + '</p><p class="soi-hoi">' + esc(w.hoi) + '</p>';
  h += '<textarea rows="2" placeholder="Hôm nay mình đã gieo…" oninput="datWin(this.value)">' + esc(nd.win || '') + '</textarea>';
  h += nd.winXong ? '<div class="win6-ok">✓ Đã gieo Win ' + nd.winXong + ' hôm nay · tuần này ' + Object.keys(da).length + '/6 Win</div>' : '<button class="nut nho" onclick="gieoWin(' + w.n + ')">✓ Đã gieo</button> <span class="mo">Tuần này ' + Object.keys(da).length + '/6 Win</span>';
  return h + '</div>';
}
function datWin(v) { var t = homNay(); S.ngay[t] = S.ngay[t] || {}; S.ngay[t].win = v; save(); }
function gieoWin(n) { var t = homNay(); S.ngay[t] = S.ngay[t] || {}; S.ngay[t].winXong = n; save(); toast('Đã gieo Win ' + n + '. Cảm ơn bạn!'); render(); }
function chonWinRv(n) { R.win = R.win || []; var i = R.win.indexOf(n); if (i < 0) R.win.push(n); else R.win.splice(i, 1); render(); }

// Review: các phần bấm được để nhảy tới, đếm số nan đã tự đánh giá
var _suaCu = V.suaReview;
V.suaReview = function () {
  var h = _suaCu(); if (!R) return h;
  var dem = 0; for (var i = 1; i <= 9; i++) if (R.buoc[i]) dem++;
  h = h.replace(/<div class="buoc-rv">[\s\S]*?<\/div>/, '<div class="buoc-rv dinh"><a href="javascript:void 0" onclick="cuon(\'rv-p1\')">1 · Nguồn</a><a href="javascript:void 0" onclick="cuon(\'rv-p2\')" class="' + (dem >= 5 ? 'du' : '') + '">2 · Tự đánh giá <b>' + dem + '/9</b></a><a href="javascript:void 0" onclick="cuon(\'rv-luu\')">3 · App chấm</a></div>');
  h = h.replace('<h3>Phần 1 · Nguồn buổi gặp</h3>', '<h3 id="rv-p1">Phần 1 · Nguồn buổi gặp</h3>');
  h = h.replace('<h3>Phần 2 · Tự đánh giá từng nan</h3>', '<h3 id="rv-p2">Phần 2 · Tự đánh giá từng nan</h3><p class="mo" style="margin-top:-4px">Chấm ít nhất 5 nan (đang có ' + dem + '/9), ghi một điều phát huy và một điều khắc phục, rồi bấm Lưu.</p>');
  var w = R.win || [];
  h = h.replace('<label>Điều cần phát huy', '<label>Buổi gặp này mang lợi cho Win nào trong 6 WIN?</label><div>' + SAU_WIN.map(function (x) { return '<button class="chip' + (w.indexOf(x.n) >= 0 ? ' on' : '') + '" onclick="chonWinRv(' + x.n + ')">' + x.ic + ' ' + esc(x.ten) + '</button>'; }).join('') + '</div><label>Điều cần phát huy');
  return h.replace('<button class="nut rong" onclick="luuReview()">', '<button id="rv-luu" class="nut rong" onclick="luuReview()">');
};

render();
