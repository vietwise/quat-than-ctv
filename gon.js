// ========== Lớp gọn (v58, 06/12/2026) ==========
// Người dùng muốn giao diện đơn giản hơn nữa: mỗi màn hình một việc chính, ít nút, ít chữ.
// Nội dung 9 nan, dữ liệu và tính năng giữ nguyên; phần phụ thu vào dòng bấm mở.
// Nạp SAU cùng (sau dinh-vi.js, kich-hoat.js) để ghi đè các lớp trước.

// Việc làm một lần (vào nhóm Zalo, ghi tên, định vị, tải báo cáo tháng): mỗi lần chỉ hiện MỘT việc
function gonViecMotLan() {
  if (!S.me.vaoNhom && window.NHOM_ZALO) return '<a class="the phan nhe gon-1lan" href="javascript:void 0" onclick="vaoNhomZalo()"><span class="o-ic" style="--m:#c9930f">👥</span><b style="flex:1">Vào nhóm Zalo CTV Quạt Thần</b><span class="mui">›</span></a>';
  if (!S.me.ten || !S.me.ma) return '<a class="the phan nhe gon-1lan" href="#quan-ly" onclick="setTimeout(function(){var d=document.querySelector(\'details.toi\');if(d){d.open=true;d.scrollIntoView({block:\'start\'});}},60)"><span class="o-ic" style="--m:#1b2f86">👤</span><b style="flex:1">Ghi tên và mã CTV của bạn</b><span class="mui">›</span></a>';
  if (!(S.me.noiO && S.me.noiO.gui) && V['dinh-vi']) return '<a class="the phan nhe gon-1lan" href="#dinh-vi"><span class="o-ic" style="--m:#e0609c">📍</span><b style="flex:1">Định vị nơi bạn đang ở</b><span class="mui">›</span></a>';
  var nt = htmlNhacThang(); if (!nt) return '';
  // Thẻ tải báo cáo tháng: gập thành một dòng, bấm mở mới thấy cách tải và các nút
  return nt.replace(/^<div class="the nhac-thang"><b>([\s\S]*?)<\/b>/, '<details class="the nhac-thang gon-thang"><summary><b>$1</b><span class="mui">⌄</span></summary>').replace(/<\/div>$/, '</details>');
}

V.home = function () {
  var ht = canHoiTham(), dn = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), kho = LOI_NHAN.concat(AN_NGON), q = kho[dn % kho.length], gg = GUONG_NGAY[dn % GUONG_NGAY.length], nd = S.ngay[homNay()] || {}, c = tinhCL();
  var thu = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][new Date().getDay()];
  var ml = S.khach.filter(function (k) { return k.st && k.st.tiep && k.st.tiep <= congNgay(homNay(), 3); }).sort(function (a, b) { return a.st.tiep < b.st.tiep ? -1 : 1; }).slice(0, 8);
  // 1. Lời chào một dòng
  var h = '<div class="gon-chao"><span>Chào <b>' + esc(S.me.ten || 'bạn') + '</b> · ' + thu + '</span><a class="gon-cl" href="#cl">' + ART.xu() + ' ' + c.tong + ' CL · 🔥 ' + chuoiNgay() + '</a></div>';
  // 2. Việc chính: một nút to
  h += gonLamTiep();
  // 3. Việc một lần (nếu còn)
  h += gonViecMotLan();
  // 4. Khách cần chăm hôm nay (chỉ hiện khi có)
  if (ht.length) h += '<h3 id="ht">💬 Cần hỏi thăm</h3><div class="the ds" style="padding:0">' + ht.map(function (x) { return dongKhach(x.k, 'Ngày ' + x.n + ' sau mua · ' + vn(x.han)).replace('#khach/' + x.k.id + '"', '#khach/' + x.k.id + '/8"'); }).join('') + '</div>';
  if (ml.length) h += '<h3 id="ml">🛒 Sắp mua lại</h3><div class="the ds" style="padding:0">' + ml.map(function (k) { return dongKhach(k, 'Dự kiến ' + vn(k.st.tiep) + (k.st.mon ? ' · ' + esc(k.st.mon) : '')).replace('#khach/' + k.id + '"', '#khach/' + k.id + '/0"'); }).join('') + '</div>';
  // 5. Hai nút làm nhanh
  h += '<div class="gon-2nut"><a class="o" href="#khach/moi" style="--m:#1b2f86"><span class="o-ic">🤝</span><span class="o-ten">Gặp khách</span></a><a class="o" href="#review/moi" style="--m:#8e3fd1"><span class="o-ic">💎</span><span class="o-ten">Review</span></a></div>';
  // 6. Lời nhắn hôm nay + 2 việc soi, gập sẵn
  h += '<div class="the nhan gon-nhan"><small>💌 Lời nhắn hôm nay</small><div class="nhan-cau">“' + esc(q.c) + '”</div><small>' + esc(q.n) + '</small>';
  h += '<details class="soi"><summary><span class="soi-ic">' + gg.ic + '</span><span style="flex:1"><small>Soi Gương Thần</small><br><b>' + esc(gg.ten) + '</b></span>' + (nd.doc ? '<span class="xong" style="color:var(--vang)">✓</span>' : '<span class="mui">⌄</span>') + '</summary>';
  h += '<p class="soi-be">' + esc(gg.be) + '</p><p class="soi-hoi">' + esc(gg.hoi) + '</p><textarea rows="2" placeholder="Mình soi thấy…" oninput="datSoi(this.value)">' + esc(nd.soi || '') + '</textarea>';
  h += '<div class="hang">' + (nd.doc ? '' : '<button class="nut nho" style="background:var(--kim);color:var(--dem)" onclick="docLoiNhan()">✓ Đã soi</button>') + '<a class="nhan-ln" href="#nan/' + gg.nan + '">' + IC_NAN[gg.nan - 1] + ' Ôn nan ' + gg.nan + ' ›</a></div></details>';
  var w = SAU_WIN[dn % 6];
  h += '<details class="soi gon-win"><summary><span class="soi-ic">' + w.ic + '</span><span style="flex:1"><small>6 WIN hôm nay</small><br><b>Win ' + w.n + ' · ' + esc(w.ten) + '</b></span>' + (nd.winXong ? '<span class="xong" style="color:var(--vang)">✓</span>' : '<span class="mui">⌄</span>') + '</summary>' + htmlSauWin(dn) + '</details></div>';
  // Lối vào trang Người tạo app (khi có): một dòng chữ nhỏ cuối trang
  if (V['nguoi-tao']) h += '<p class="gon-nt"><a href="#nguoi-tao">👤 Người tạo app · Lê Nhất Phương Hồng ›</a></p>';
  return h;
};

// Thẻ "Làm tiếp": chỉ một nút to, chặng hiện bằng 5 chấm nhỏ
function gonLamTiep() {
  var cn = S.chungNhan || {};
  var B = [
    { t: 'Lý thuyết', h: '#nan', xong: !!cn.lt },
    { t: 'Chuẩn bị', h: '#khach', xong: S.khach.some(function (k) { return nanXong(k, 1) || (k.tinCongKhai || '').trim(); }) },
    { t: 'Gặp khách', h: '#khach/moi', xong: S.khach.some(function (k) { return k.ketQua; }) },
    { t: 'Review', h: '#review', xong: S.review.length > 0 },
    { t: 'Quản lý', h: '#quan-ly', xong: !!(S.donNhap || Object.keys(S.baoCao || {}).length) }
  ];
  var i = 0; while (i < B.length && B[i].xong) i++;
  var cur = B[i] || { t: 'Gặp khách', h: '#khach/moi' };
  var cham = B.map(function (b, j) { return '<i class="' + (b.xong ? 'gc-x' : j === i ? 'gc-n' : '') + '" title="' + esc(b.t) + '"></i>'; }).join('');
  return '<a class="gon-tiep" href="' + cur.h + '"><span class="gon-tiep-y"><small>' + (i < B.length ? 'Chặng ' + (i + 1) + '/5 · việc chính hôm nay' : 'Đã đi đủ 5 chặng · tiếp tục') + '</small><b>' + esc(cur.t) + '</b><span class="gon-cham">' + cham + '</span></span><span class="gon-di">Vào ›</span></a>';
}

// CL: Châu ngọc chuyển từ Hôm nay sang trang CL
var _clGon = V.cl;
V.cl = function (p) { return _clGon(p) + '<h3>💠 Châu ngọc</h3>' + htmlNgoc(chauNgoc()); };

// Lý thuyết: bỏ hình quạt lớn (lưới 9 nan đã đủ), luyện tập giữ nguyên
var _nanGon = V.nan;
V.nan = function (p) {
  var h = _nanGon(p); if (p[1] || typeof h !== 'string') return h;
  return h.replace(/<div class="quat-nho">[\s\S]*?<\/svg><\/div><\/div>/, '');
};

// Chuẩn bị: 4 công cụ thu vào một dòng bấm mở
var _khachGon = V.khach;
V.khach = function (p) {
  var h = _khachGon(p); if (p[1] || typeof h !== 'string') return h;
  var a = h.indexOf('<div class="luoi c4">'), b = h.indexOf('<h3>👥 Khách của bạn');
  if (a < 0 || b < a) return h;
  return h.slice(0, a) + h.slice(b) + '<details class="the gon-cc"><summary><b>🧰 Công cụ chuẩn bị</b><span class="mo">Câu CO · TFBR · Sản phẩm · Kiểm lời</span></summary>' + oLuoi([
      { h: '#cong-cu/co', ic: '🎯', t: 'Câu CO', m: '#1b2f86' },
      { h: '#cong-cu/tfbr', ic: '🔗', t: 'TFBR', m: '#8e3fd1' },
      { h: '#cong-cu/san-pham', ic: '💎', t: 'Sản phẩm', m: '#2c55c9' },
      { h: '#cong-cu/kiem', ic: '🛡️', t: 'Kiểm lời', m: '#1f8a4c' }
  ], 4) + '</details>';
};

// Quản lý: việc và khách lên đầu; báo cáo tuần gập lại; phần "Của tôi", Zalo, định vị dồn xuống cuối
var _qlGon = V['quan-ly'];
V['quan-ly'] = function (p) {
  var h = _qlGon(p); if (typeof h !== 'string') return h;
  var e = h.indexOf('</h2>') + 5, f = h.indexOf('<h3>', e); if (e < 5 || f < 0) return h;
  var dau = h.slice(0, e), caiDat = h.slice(e, f), than = h.slice(f);
  // Báo cáo tuần: gập thành một dòng
  var bc = than.indexOf('<h3>✉️ Báo cáo tuần'), ls = than.indexOf('<details', bc);
  if (bc >= 0 && ls > bc) {
    var trong = than.slice(bc, ls).replace(/^<h3>✉️ Báo cáo tuần cho mentor<\/h3>/, '');
    than = than.slice(0, bc) + '<details class="the gon-bc"><summary><b>✉️ Báo cáo tuần cho mentor</b><span class="mui">⌄</span></summary>' + trong + '</details>' + than.slice(ls);
  }
  // Lời mời Zalo dài thu thành một dòng
  caiDat = caiDat.replace(/<div class="the" style="border-color:var\(--kim\);background:#fff8e1">[\s\S]*?<\/div>(?=<details class="the toi")/, '<a class="the phan nhe" href="javascript:void 0" onclick="vaoNhomZalo()"><span class="o-ic" style="--m:#c9930f">👥</span><b style="flex:1">Vào nhóm Zalo CTV Quạt Thần</b><span class="mui">›</span></a>');
  var moToi = !S.me.ten || !S.me.ma;
  if (moToi) return dau + caiDat + than;
  // Lịch sử 8 tuần và Sao lưu đi cùng nhóm Của tôi ở cuối
  var k = than.indexOf('<details class="the gap-ls">'), duoi = '';
  if (k >= 0) { duoi = than.slice(k); than = than.slice(0, k); }
  return dau + than + '<h3>⚙️ Của tôi</h3>' + caiDat + duoi;
};

// Đầu trang: bỏ dòng khẩu hiệu dài, chỉ giữ logo và tên
(function () { var s = document.querySelector('#dau .ten-app small'); if (s) s.remove(); })();

render();
