// Định vị CTV (02/12/2026): CTV tự khai nơi ở để Cố vấn có bản đồ CTV đúng.
// Bản đồ chỉ có SỐ CTV theo tỉnh (tổng hợp ngày 24/11/2026), không tên, không số điện thoại, không địa chỉ ai.
// Tỉnh xếp theo tên 63 tỉnh cũ cho dễ hình dung tuyến đường.
var DV_NGAY = '24/11/2026';
var DV_TINH = [["Lào Cai",73.1,48,2],["Lạng Sơn",183,70,1],["Thái Nguyên",148,80.4,4],["Sơn La",73.4,90.8,2],["Phú Thọ",130.7,91.2,6],["Quảng Ninh",195.3,106,3],["Hòa Bình",128.4,111.2,2],["Vĩnh Phúc",138.4,91.6,2],["Bắc Giang",161.1,93.2,1],["Bắc Ninh",156.7,96.6,15],["Hà Nội",148.2,102.9,60],["Hải Dương",166.5,106.4,4],["Hải Phòng",180.3,110.2,12],["Hưng Yên",153.8,114,3],["Thái Bình",166.9,126,2],["Nam Định",160.3,127.2,4],["Ninh Bình",152.8,134,5],["Thanh Hóa",145.3,151.6,9],["Nghệ An",141.5,196.8,8],["Hà Tĩnh",150,210.4,1],["Quảng Trị",199.6,274,2],["Huế",214.9,285.5,8],["Đà Nẵng",238.5,301.8,24],["Quảng Nam",242.2,308.8,6],["Quảng Ngãi",261.5,339.2,7],["Bình Định",277.6,392.8,3],["Phú Yên",280.7,420.4,5],["Khánh Hòa",276.5,454.4,6],["Ninh Thuận",268.8,481.6,1],["Bình Thuận",234.5,506.8,6],["Kon Tum",230.7,370,1],["Gia Lai",230.7,384.8,7],["Đắk Lắk",232.2,437.2,3],["Lâm Đồng",247.6,466.4,8],["Bình Phước",187.6,482.8,6],["Tây Ninh",157.6,491.6,5],["Bình Dương",178.8,504.8,13],["Đồng Nai",185.3,506,18],["TP HCM",180.7,513,107],["Bà Rịa - Vũng Tàu",198,528,22],["Long An",169.6,522.4,2],["Đồng Tháp",139.6,525.6,4],["An Giang",132.3,528.4,1],["Tiền Giang",167.6,529.6,2],["Vĩnh Long",152.6,534,1],["Bến Tre",168.4,534.4,3],["Kiên Giang",118.4,543.6,1],["Hậu Giang",133.4,552.8,1],["Bạc Liêu",143,572.4,1]];
var DV_LAND = 'M79.2,528.4 L80.0,530.4 L80.0,534.8 L78.4,539.6 L78.8,541.6 L77.7,542.8 L75.0,534.4 L71.9,530.4 L71.1,529.2 L73.1,529.2 L76.5,526.8 L78.1,526.8 L79.2,528.4Z M229.5,83.6 L223.4,84.0 L216.9,89.2 L208.0,92.8 L206.5,98.8 L198.4,106.0 L194.9,104.0 L191.5,105.2 L188.0,106.0 L183.0,104.4 L179.9,104.0 L182.3,111.6 L174.9,122.8 L173.8,132.4 L160.3,144.4 L153.0,146.4 L146.5,165.2 L145.7,172.4 L140.0,181.6 L143.4,192.8 L146.5,198.0 L149.6,204.0 L159.6,213.6 L169.6,222.0 L171.5,229.2 L167.3,233.2 L173.8,237.6 L189.6,255.2 L199.2,268.0 L213.4,278.4 L214.9,281.2 L223.0,288.0 L226.1,291.6 L230.3,290.4 L234.2,294.4 L238.8,300.4 L241.1,300.4 L241.9,304.4 L248.0,313.6 L256.5,324.8 L262.2,328.8 L266.8,344.0 L272.6,355.2 L274.5,368.8 L277.2,378.0 L278.4,382.0 L280.3,393.2 L278.8,400.4 L279.5,412.8 L283.8,422.8 L285.3,435.2 L283.8,437.2 L279.5,435.6 L281.1,448.4 L277.6,461.2 L279.2,466.0 L277.6,465.6 L276.8,464.0 L275.7,467.6 L276.5,473.2 L275.7,477.6 L270.7,480.4 L268.8,490.4 L257.6,496.0 L246.9,502.4 L237.6,507.2 L230.7,515.2 L213.8,521.6 L206.9,525.6 L201.5,527.2 L195.7,524.0 L193.0,518.8 L191.5,519.2 L190.3,528.0 L184.9,526.8 L177.3,525.2 L180.7,525.6 L183.8,528.8 L183.0,532.0 L172.6,532.0 L176.9,534.8 L184.2,538.0 L181.1,541.6 L179.2,546.0 L176.9,549.6 L171.1,546.4 L160.7,538.4 L175.3,555.2 L174.6,560.0 L168.4,561.6 L151.1,545.6 L158.0,557.2 L161.9,564.0 L160.3,568.0 L130.7,585.6 L122.7,595.6 L111.1,600.8 L111.5,594.0 L108.0,576.4 L111.5,551.2 L118.8,548.0 L118.4,544.0 L113.8,540.0 L107.7,536.0 L102.3,537.2 L99.6,533.2 L93.4,527.6 L96.5,525.6 L103.4,523.2 L109.6,522.8 L114.6,517.6 L117.7,514.8 L116.1,508.4 L121.5,508.0 L127.3,510.0 L131.1,506.0 L137.7,505.2 L144.6,504.4 L148.0,509.6 L151.5,508.4 L157.6,512.0 L158.8,507.2 L160.0,502.4 L149.6,494.4 L148.4,489.2 L147.6,481.6 L148.0,478.4 L151.1,478.0 L153.8,473.6 L163.0,475.6 L169.2,476.4 L169.6,474.4 L170.0,466.0 L178.0,465.2 L183.0,462.0 L194.2,456.8 L200.3,452.0 L204.9,451.2 L209.2,452.0 L213.0,446.8 L213.0,435.6 L210.7,426.8 L213.4,414.8 L214.9,403.2 L209.9,391.2 L206.1,383.2 L204.9,378.8 L206.5,369.2 L211.1,362.0 L212.2,356.0 L212.2,349.2 L210.7,344.8 L213.8,341.6 L216.5,336.4 L216.1,331.6 L209.9,325.2 L203.0,319.2 L199.6,314.0 L199.6,310.4 L207.2,306.0 L207.6,302.4 L203.8,300.8 L194.9,292.8 L189.6,290.0 L186.5,283.2 L184.2,284.4 L180.7,285.6 L178.4,282.4 L174.6,278.0 L174.2,268.8 L171.9,264.8 L166.5,258.4 L153.8,247.6 L150.0,242.8 L141.9,234.4 L138.4,227.2 L135.3,220.8 L130.7,216.8 L125.7,214.4 L120.0,207.6 L118.8,204.0 L120.7,199.2 L120.0,196.8 L104.6,192.0 L96.9,186.8 L81.1,176.0 L73.8,173.2 L73.1,170.4 L78.1,167.2 L78.8,161.6 L78.1,157.2 L81.9,156.8 L98.0,159.6 L105.4,154.0 L108.4,148.0 L112.7,143.2 L111.1,137.2 L108.0,135.2 L103.0,134.8 L101.9,130.8 L96.1,127.6 L91.1,126.4 L95.4,122.8 L99.2,120.0 L97.3,116.4 L90.4,111.2 L80.7,106.0 L72.3,109.6 L66.1,115.2 L59.6,114.4 L46.5,110.4 L33.8,96.0 L33.5,90.4 L35.0,83.6 L36.9,78.8 L35.4,75.6 L32.3,74.4 L30.8,72.0 L28.5,76.8 L25.4,76.8 L24.2,73.2 L22.3,68.0 L16.9,62.8 L6.9,52.8 L6.5,47.6 L11.5,42.0 L15.4,35.6 L18.1,34.0 L23.1,36.0 L31.9,40.4 L35.8,45.2 L38.8,46.0 L43.8,42.4 L45.8,38.4 L50.0,33.6 L52.3,34.0 L57.3,40.4 L60.4,34.8 L63.1,33.2 L74.6,42.4 L76.5,40.4 L78.8,34.0 L85.0,31.6 L88.4,35.6 L97.3,32.0 L101.1,31.2 L105.4,29.6 L108.0,23.6 L110.0,18.4 L115.4,16.4 L124.6,11.2 L128.8,11.6 L134.2,16.8 L136.5,21.2 L145.3,25.2 L150.0,27.2 L153.8,25.2 L159.6,25.2 L163.4,29.2 L166.9,29.6 L174.6,27.6 L183.8,32.8 L180.7,38.4 L176.1,41.2 L174.6,48.0 L176.5,51.2 L178.8,54.4 L179.2,63.2 L180.7,64.4 L184.2,64.8 L189.6,67.2 L192.6,68.4 L194.6,72.4 L202.6,75.6 L208.8,78.4 L216.9,79.6 L223.0,78.0 L229.5,83.6Z M177.6,596.8 L176.5,596.8 L175.7,596.0 L179.2,593.2 L178.8,595.2 L178.8,596.0 L177.6,596.8Z M198.8,528.0 L195.3,530.4 L195.3,528.4 L198.0,527.2 L198.8,526.0 L199.9,526.0 L198.8,528.0Z M187.3,111.2 L186.5,112.0 L184.6,110.4 L183.4,109.6 L184.6,106.8 L186.5,109.6 L187.3,111.2Z M215.3,95.2 L209.9,100.4 L208.0,100.4 L209.6,94.4 L210.7,93.2 L213.8,95.2 L215.3,95.2Z M212.2,106.8 L210.3,108.0 L207.6,108.0 L210.7,106.0 L212.2,103.6 L213.4,102.8 L213.4,104.8 L212.2,106.8Z M193.4,114.0 L191.9,114.4 L188.8,111.2 L190.3,109.2 L194.2,110.4 L194.6,111.2 L194.6,112.0 L193.8,113.6 L193.4,114.0Z';
var DV_63 = ['Hà Giang','Cao Bằng','Lào Cai','Lai Châu','Điện Biên','Sơn La','Yên Bái','Tuyên Quang','Bắc Kạn','Lạng Sơn','Thái Nguyên','Phú Thọ','Vĩnh Phúc','Bắc Giang','Quảng Ninh','Hòa Bình','Hà Nội','Bắc Ninh','Hưng Yên','Hải Dương','Hải Phòng','Hà Nam','Nam Định','Thái Bình','Ninh Bình','Thanh Hóa','Nghệ An','Hà Tĩnh','Quảng Bình','Quảng Trị','Huế','Đà Nẵng','Quảng Nam','Quảng Ngãi','Bình Định','Phú Yên','Khánh Hòa','Ninh Thuận','Bình Thuận','Kon Tum','Gia Lai','Đắk Lắk','Đắk Nông','Lâm Đồng','Bình Phước','Tây Ninh','Bình Dương','Đồng Nai','Bà Rịa - Vũng Tàu','TP HCM','Long An','Tiền Giang','Bến Tre','Trà Vinh','Vĩnh Long','Đồng Tháp','An Giang','Kiên Giang','Cần Thơ','Hậu Giang','Sóc Trăng','Bạc Liêu','Cà Mau'];
var DV_CHON = '';
function dvSo(t) { var x = DV_TINH.filter(function (p) { return p[0] === t; })[0]; return x ? x[3] : 0; }
function dvBanDo(cua) {
  var h = '<svg class="dv-map" viewBox="0 0 500 620" role="img" aria-label="Bản đồ số CTV theo tỉnh"><path class="dv-land" d="' + DV_LAND + '"/>';
  h += '<g class="dv-dao"><circle cx="380.7" cy="284" r="2.5"/><circle cx="386" cy="288" r="2"/><circle cx="376" cy="290" r="2"/><text x="380.7" y="272">Hoàng Sa (Việt Nam)</text><circle cx="469.1" cy="548" r="2.5"/><circle cx="462" cy="556" r="2"/><circle cx="474" cy="560" r="2"/><text x="440" y="536">Trường Sa (Việt Nam)</text></g>';
  DV_TINH.slice().sort(function (a, b) { return b[3] - a[3]; }).forEach(function (p) {
    var r = 3.5 + Math.sqrt(p[3]) * 2.4, on = p[0] === cua, sel = p[0] === DV_CHON;
    h += '<circle class="dv-bt' + (on ? ' toi' : '') + (sel ? ' chon' : '') + '" cx="' + p[1] + '" cy="' + p[2] + '" r="' + r.toFixed(1) + '" tabindex="0" onclick="dvChon(\'' + p[0] + '\')"><title>' + p[0] + ': ' + p[3] + ' CTV</title></circle>';
    if (p[3] >= 10 || on) h += '<text class="dv-so" x="' + p[1] + '" y="' + p[2] + '">' + p[3] + '</text>';
  });
  return h + '</svg>';
}
function dvChon(t) { DV_CHON = t; render(); }
V['dinh-vi'] = function () {
  var m = S.me, no = m.noiO || {}, tong = DV_TINH.reduce(function (a, p) { return a + p[3]; }, 0);
  var h = '<p><a href="#quan-ly">‹ Quản lý</a></p><h2 class="dau"><span class="dau-ic qt-emo">📍</span><span>Định vị CTV</span></h2>';
  h += '<p class="mo" style="margin-top:-6px">Mỗi CTV tự khai mình đang ở đâu, để Cố vấn biết đội mình ở những vùng nào mà ghé gặp, gửi hàng, nối các bạn gần nhau. Bản đồ chỉ đếm số CTV, không hiện tên hay số điện thoại của ai.</p>';
  h += '<div class="the dv-toi"><b>🏠 Nơi bạn đang ở</b>' + (no.gui ? '<span class="xong">✓ đã gửi ' + vn(no.gui) + '</span>' : '');
  h += '<label for="dv-tinh">Tỉnh, thành (tên cũ)</label><select id="dv-tinh"><option value="">Chọn tỉnh, thành…</option>' + DV_63.map(function (t) { return '<option' + (no.tinh === t ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select>';
  h += '<label for="dv-khu">Phường/xã, quận/huyện</label><input id="dv-khu" value="' + esc(no.khu || '') + '" placeholder="Ví dụ: Phường Tân Định, Quận 1" autocomplete="address-level2">';
  h += '<p class="mo" style="margin:6px 0 0">Không cần số nhà. Ghi nơi bạn đang sống, không phải quê trên CCCD nếu đã chuyển đi.</p>';
  h += '<button class="nut rong" onclick="dvGui()">📍 Gửi nơi ở cho Cố vấn</button>';
  if (no.tinh) h += '<div class="on-ok" style="margin:4px 0 0">Ở ' + esc(no.tinh) + ' có khoảng <b>' + dvSo(no.tinh) + '</b> CTV (số ngày ' + DV_NGAY + ').</div>';
  h += '</div>';
  h += '<h3>🗺️ CTV Siêu thị Vietwise khắp Việt Nam</h3><div class="the dv-hop">' + dvBanDo(no.tinh);
  h += '<div class="dv-info">' + (DV_CHON ? '<b>' + esc(DV_CHON) + '</b>: ' + dvSo(DV_CHON) + ' CTV' : 'Chạm một vòng tròn để xem số CTV của tỉnh đó.') + '</div>';
  h += '<p class="mo" style="margin:6px 0 0">' + tong + ' CTV đã định vị được, số ngày ' + DV_NGAY + '. Vòng vàng là tỉnh của bạn. Còn nhiều bạn chưa có nơi ở, mỗi bạn gửi định vị là bản đồ đúng thêm một chấm.</p></div>';
  h += '<h3>Tỉnh đông CTV</h3><div class="the ds" style="padding:0">' + DV_TINH.slice().sort(function (a, b) { return b[3] - a[3]; }).slice(0, 8).map(function (p) { return '<div class="muc"><div class="y"><div>' + esc(p[0]) + '</div></div><b>' + p[3] + '</b></div>'; }).join('') + '</div>';
  return h;
};
function dvGui() {
  var t = (document.getElementById('dv-tinh') || {}).value || '', k = ((document.getElementById('dv-khu') || {}).value || '').trim();
  if (!t) { toast('Chọn tỉnh, thành nơi bạn đang ở nhé'); return; }
  if (!S.me.ma || !S.me.ten) { toast('Ghi tên và mã CTV ở Quản lý · Của tôi trước nhé'); return; }
  S.me.noiO = { tinh: t, khu: k, gui: homNay() }; save();
  var tin = 'Em cập nhật nơi ở cho Bản đồ CTV\nMã CTV: ' + S.me.ma + '\nHọ tên: ' + S.me.ten + '\nNơi ở: ' + (k ? k + ', ' : '') + t;
  if (window.BAO_CAO_URL) try { fetch(BAO_CAO_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ loai: 'noi-o', ma: S.me.ma, ten: S.me.ten, tinh: t, khu: k, ngay: homNay() }) }); } catch (e) {}
  try { navigator.clipboard.writeText(tin).catch(function () {}); } catch (e) {}
  toast('Đã chép tin. Dán vào Zalo Siêu thị để gửi nhé'); render();
  if (window.KH_ZALO) window.open(KH_ZALO, '_blank', 'noopener');
}
// Lối vào: thẻ nhắc ở Hôm nay (tới khi đã gửi) và một dòng ở đầu Quản lý
(function () {
  var _home = V.home;
  V.home = function (p) {
    var h = _home(p); if (typeof h !== 'string' || (S.me.noiO && S.me.noiO.gui)) return h;
    var the = '<a class="the phan nhe" href="#dinh-vi"><span class="o-ic" style="--m:#e0609c">📍</span><span style="flex:1"><b>Định vị nơi bạn đang ở</b><span class="mo" style="display:block">Giúp Cố vấn biết đội mình ở đâu</span></span><span class="mui">›</span></a>';
    var i = h.indexOf('<h3>⚡ Làm nhanh</h3>'); return i < 0 ? h + the : h.slice(0, i) + the + h.slice(i);
  };
  var _ql = V['quan-ly'];
  V['quan-ly'] = function (p) {
    var h = _ql(p); if (typeof h !== 'string') return h;
    var no = S.me.noiO || {};
    var the = '<a class="the phan nhe" href="#dinh-vi"><span class="o-ic" style="--m:#e0609c">📍</span><span style="flex:1"><b>Định vị CTV</b><span class="mo" style="display:block">' + (no.gui ? 'Bạn ở ' + esc((no.khu ? no.khu + ', ' : '') + no.tinh) + ' · xem bản đồ' : 'Chưa gửi nơi ở · gửi trong 1 phút') + '</span></span><span class="mui">›</span></a>';
    var i = h.indexOf('</h2>'); return i < 0 ? the + h : h.slice(0, i + 5) + the + h.slice(i + 5);
  };
})();
