// ========== Lớp mã màu và tô nổi bật (v59, 06/12/2026) ==========
// Chị Hồng: "cần duyệt UX/UI kỹ hơn nữa, code màu, code cách highlight rõ hơn nữa".
// Quy tắc: MỖI MÀU MỘT NGHĨA, cả app dùng chung. Chi tiết và lý do: quat-than-web/MA-MAU.md
//   Navy   #1b2f86  chính: nút chính, tiêu đề, điều hướng
//   Vàng   #f2c230  "bạn đang ở đây / việc tiếp theo" + bút dạ từ khoá cần nhớ
//   Tím    #8e3fd1  CHỈ cho nan đỏ 4, 7, 9 (nan khó, tập kỹ)
//   Hồng   #e0609c  khách và việc chờ (số đếm, nhắc hỏi thăm)
//   Xanh lá #1f8a4c đã xong, làm đúng, "Tốt"
//   Cam    #c76a12  cần sửa: lỗi hay gặp, "Chưa tốt"
//   Xanh dương #2c55c9 thông tin, câu mẫu, đường link
// Nội dung 9 nan, dữ liệu, tính năng giữ nguyên. Nạp SAU gon.js.

(function () {
  var css = [
    ':root{--c-chinh:#1b2f86;--c-dem:#0f1c5c;--c-nhan:#f2c230;--c-nhan-nhat:#fff4c4;--c-kho:#8e3fd1;--c-kho-nhat:#f4ebfc;--c-khach:#e0609c;--c-khach-nhat:#fdeef5;--c-xong:#1f8a4c;--c-xong-nhat:#e9f6ee;--c-sua:#c76a12;--c-sua-nhat:#fff1e3;--c-tin:#2c55c9;--c-tin-nhat:#eaf0fd}',
    // 1. Hộp nội dung có mã: vạch màu bên trái + nhãn nhỏ cùng màu
    '.mhop{position:relative;background:#fff;border-radius:14px;border-left:5px solid var(--hm);padding:12px 14px 12px 14px;margin:12px 0;box-shadow:var(--bong)}',
    '.mhop>.hop-nhan{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--hm);background:var(--hn);border-radius:99px;padding:3px 10px;margin-bottom:6px}',
    '.mhop ul{margin:4px 0 0;padding-left:20px}.mhop li{margin:5px 0}',
    '.mhop.viec{--hm:var(--c-chinh);--hn:#e8ebfa}',
    '.mhop.loi{--hm:var(--c-sua);--hn:var(--c-sua-nhat)}',
    '.mhop.mau{--hm:var(--c-tin);--hn:var(--c-tin-nhat)}',
    '.mhop.soat{--hm:var(--c-xong);--hn:var(--c-xong-nhat)}',
    '.mhop.vd{--hm:var(--c-khach);--hn:var(--c-khach-nhat)}',
    '.mhop.hs{--hm:var(--c-chinh);--hn:#e8ebfa}',
    // Gương Thần: vàng; nan đỏ thì tím
    '.guong{border-left:5px solid var(--c-nhan)!important;background:var(--c-nhan-nhat)!important;border-radius:0 14px 14px 0!important}',
    '.guong.do{border-left-color:var(--c-kho)!important;background:var(--c-kho-nhat)!important}',
    '.guong.do>b:first-child{color:var(--c-kho)}',
    // 2. Bút dạ từ khoá: rõ hơn, đọc vẫn dễ
    '.the mark.tk-dam,.mhop mark.tk-dam{background:var(--c-nhan-nhat);box-shadow:inset 0 -3px 0 var(--c-nhan);color:var(--c-dem);font-weight:800;padding:0 3px;border-radius:3px}',
    // 3. Nan đỏ 4, 7, 9: tím ở mọi chỗ có số nan
    '.o.kho{background:var(--c-kho-nhat);box-shadow:0 0 0 1.5px #dcc2f2,var(--bong)}',
    '.o.kho .o-stt{background:var(--c-kho);color:#fff;border-radius:99px;min-width:18px;height:18px;line-height:18px;text-align:center;top:6px;left:8px;font-size:11px}',
    '.o.kho .o-ten{color:#5b1f8f}',
    '.o.da-doc:not(.kho){box-shadow:0 0 0 1.5px #bfe3cc,var(--bong)}',
    '.mm-chu{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--mo);margin:2px 2px 10px}.mm-chu span{display:inline-flex;align-items:center;gap:5px}.mm-chu i{display:inline-block;width:12px;height:12px;border-radius:4px}',
    '.nan9 a.do{box-shadow:inset 0 0 0 2px var(--c-kho);color:var(--c-kho)}',
    '.nan9 a.xong{background:var(--c-xong-nhat);color:var(--c-xong);box-shadow:inset 0 0 0 2px #9fd3b3}',
    '.nan9 a.xong.do{background:var(--c-kho-nhat);color:var(--c-kho);box-shadow:inset 0 0 0 2px var(--c-kho)}',
    '.nan9 a.nay{background:var(--c-nhan)!important;color:var(--c-dem)!important;box-shadow:0 0 0 3px #fff,0 0 0 5px var(--c-nhan)!important}',
    '.nan9 a.nay.do{background:var(--c-kho)!important;color:#fff!important;box-shadow:0 0 0 3px #fff,0 0 0 5px var(--c-nhan)!important}',
    '.so.do,.nan-ic.do{background:var(--c-kho)!important}',
    // 4. Đánh giá: Tốt = xanh lá, Chưa tốt = cam
    '.chip.tot.on{background:var(--c-xong)!important;border-color:var(--c-xong)!important;color:#fff!important}',
    '.chip.chua.on{background:var(--c-sua)!important;border-color:var(--c-sua)!important;color:#fff!important}',
    // 5. Thanh tiến độ: rãnh rõ, đang làm = vàng, đủ = xanh lá
    '.td-bar{background:#f1ecdd;box-shadow:inset 0 0 0 1px #e4dabb}.td-bar i{background:var(--c-nhan)}.td-bar.du i{background:var(--c-xong)}',
    // 6. Việc tiếp theo: viền vàng sáng, chỉ một chỗ mỗi màn hình
    '.di-tiep .nut:not(.phu),.td-nut,.gon-lam-tiep .nut{box-shadow:0 3px 0 var(--c-nhan),0 0 0 3px rgba(242,194,48,.28)!important}',
    // 7. Mentor: trung tính, không dùng tím (tím chỉ cho nan đỏ)
    '.mentor{background:#f6f7fd!important;border:1px solid #d9def3!important}.mentor input{border-color:#d9def3!important;color:var(--chu)!important}',
    // 8. Số đếm việc chờ: hồng
    '.o-so{background:var(--c-khach)}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'ma-mau'; st.textContent = css; document.head.appendChild(st);
})();

// Lưới ô: nan đỏ (màu tím) gắn class kho; nan đã đọc gắn class da-doc
var _oLuoiMau = oLuoi;
oLuoi = function (ds, cot) {
  // Tím chỉ dành cho nan đỏ: ô khác đang tím (TFBR, Review...) chuyển về navy
  ds = ds.map(function (x) { return x.m === '#8e3fd1' && !x.stt ? Object.assign({}, x, { m: '#1b2f86' }) : x; });
  var h = _oLuoiMau(ds, cot), i = 0;
  return h.replace(/<a class="o" /g, function (m) {
    var x = ds[i++] || {}, c = 'o';
    if (x.stt && x.m === '#8e3fd1') c += ' kho';
    if (x.stt && x.xong) c += ' da-doc';
    return '<a class="' + c + '" ';
  });
};

// Trang 9 nan: thêm chú giải màu ngay trên lưới
var _nanMau = V.nan;
V.nan = function (p) {
  var h = _nanMau(p); if (p && p[1]) return h;
  var chu = '<div class="mm-chu"><span><i style="background:var(--c-kho)"></i>Nan đỏ 4, 7, 9: khó, tập kỹ</span><span><i style="background:var(--c-xong)"></i>Đã đọc</span><span><i style="background:var(--c-nhan)"></i>Đọc tiếp</span></div>';
  var j = h.indexOf('<div class="luoi');
  return j < 0 ? h : h.slice(0, j) + chu + h.slice(j);
};

// Trang một nan: mỗi loại hộp một màu, một nhãn
var _motMau = V.mot;
V.mot = function (n) {
  var h = _motMau(n);
  var doi = [
    ['<div class="the"><b>Việc cần làm</b>', '<div class="mhop viec"><b class="hop-nhan">🎯 Việc cần làm</b>'],
    ['<div class="the"><b>Lỗi hay gặp</b>', '<div class="mhop loi"><b class="hop-nhan">⚠️ Lỗi hay gặp</b>'],
    ['<div class="the"><b>Câu mẫu</b>', '<div class="mhop mau"><b class="hop-nhan">💬 Câu mẫu</b>'],
    ['<div class="the" style="background:#fff3cf"><b>Câu tự soát</b><br>', '<div class="mhop soat"><b class="hop-nhan">✅ Câu tự soát</b><br>'],
    ['<div class="the" style="border-color:var(--kim)"><b>Ví dụ</b>', '<div class="mhop vd"><b class="hop-nhan">📖 Ví dụ</b>'],
    ['<div class="the"><b>9 câu hồ sơ gia đình</b>', '<div class="mhop hs"><b class="hop-nhan">🏡 9 câu hồ sơ gia đình</b>']
  ];
  doi.forEach(function (d) { h = h.replace(d[0], d[1]); });
  return h;
};

// Thanh tiến độ đủ thì chuyển xanh lá
if (typeof theTienDo === 'function') {
  var _tdMau = theTienDo;
  theTienDo = function (tieuDe, xong, tong) {
    var h = _tdMau.apply(this, arguments);
    return xong >= tong ? h.replace('class="td-bar"', 'class="td-bar du"') : h;
  };
}

// Hôm nay: nút Review không dùng tím (tím chỉ cho nan đỏ)
var _homeMau = V.home;
V.home = function () { var h = _homeMau.apply(this, arguments); return typeof h === 'string' ? h.replace(/--m:#8e3fd1/g, '--m:#1b2f86') : h; };

// Vẽ lại sau khi lớp này nạp xong (gon.js đã vẽ trước khi lớp này có mặt)
render();
