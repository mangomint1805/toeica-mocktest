/* Khoá bài Mock test theo lịch học của từng lớp.
   Bài của buổi nào mở từ 0h ngày học buổi đó, và mở luôn từ đó về sau.
   Lịch này giống SN_CLASSES trong summary-new/docs/classes.js: lớp đổi lịch hoặc thêm lớp thì sửa cả hai nơi.
     thu: thứ học (2 = Thứ 2 … 7 = Thứ 7, 8 = CN) · nghi: ngày nghỉ, buổi đó tự dời sang buổi kế tiếp
     hocToi: (không bắt buộc) ép mở tới buổi số mấy dù chưa tới ngày
   Giáo viên xem hết: thêm ?gv vào link (mở một lần là máy đó nhớ luôn, ?gv=0 để tắt).
   Đây là khoá trên trình duyệt, không phải bảo mật thật. */
var LICH = (function () {
  'use strict';
  var LOP = {
    TOA117110: { ten: '2-4-6, 17h45', khaiGiang: '2026-10-26', thu: [2, 4, 6], nghi: [] },
    TOA120023: { ten: '3-5-7, 17h45', khaiGiang: '2026-11-19', thu: [3, 5, 7], nghi: ['2026-11-24', '2027-01-02'] },
    TOA122624: { ten: '2-4-6, 19h45', khaiGiang: '2026-11-30', thu: [2, 4, 6], nghi: ['2026-12-25', '2027-01-01'] }
  };
  /* mã đề → buổi học */
  var BUOI = {
    'TOEIC-A-MOCK1-P1': 3,
    'TOEIC-A-MOCK2-P2': 6,
    'TOEIC-A-MOCK3-P56': 10,
    'TOEIC-A-MOCK4-P3': 15,
    'TOEIC-A-MOCK5-P4': 19,
    'TOEIC-A-MOCK6-P7': 22
  };
  var KEY = 'mock.lop', GV = 'mock.gv';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  var g = location.search.match(/[?&]gv(?:=([^&]*))?(?:&|$)/);
  if (g) set(GV, g[1] === '0' ? null : '1');
  function ma(s) { var m = String(s || '').toUpperCase().match(/[A-Z]+\d+/); return m && LOP[m[0]] ? m[0] : ''; }
  function p2(n) { return ('0' + n).slice(-2); }
  function ngay(lop, buoi) { // ngày học của buổi (Date lúc 0h)
    var c = LOP[lop]; if (!c) return null;
    var a = c.khaiGiang.split('-'), d = new Date(+a[0], a[1] - 1, +a[2]), n = 0;
    for (var i = 0; i < 400; i++, d.setDate(d.getDate() + 1)) {
      var t = d.getDay() === 0 ? 8 : d.getDay() + 1, k = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
      if (c.thu.indexOf(t) >= 0 && c.nghi.indexOf(k) < 0 && ++n === buoi) return new Date(d);
    }
    return null;
  }
  function gv() { return get(GV) === '1'; }
  function mo(lop, buoi) {
    if (gv()) return true;
    var c = LOP[lop]; if (!c) return false;
    if (c.hocToi && buoi <= c.hocToi) return true;
    var d = ngay(lop, buoi); return !!d && new Date() >= d;
  }
  function chu(d) { return d ? ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][d.getDay()] + ', ' + p2(d.getDate()) + '/' + p2(d.getMonth() + 1) : ''; }

  /* trang làm bài: chọn lớp chưa tới buổi thì không bắt đầu được */
  function khoaBai(id) {
    var buoi = BUOI[id], sel = document.getElementById('inClass'), btn = document.getElementById('btnStart'), err = document.getElementById('startErr');
    if (!buoi || !sel || !btn) return;
    var cu = get(KEY); // lớp đã chọn ở trang chủ thì chọn sẵn
    if (cu && !sel.value) for (var i = 0; i < sel.options.length; i++) if (ma(sel.options[i].value) === cu) sel.selectedIndex = i;
    function chan() {
      var l = ma(sel.value); if (!l || mo(l, buoi)) return '';
      return '🔒 Bài này của buổi ' + buoi + ', lớp mình học vào ' + chu(ngay(l, buoi)) + '. Tới ngày đó bài sẽ tự mở nha.';
    }
    function ve() { var m = chan(); if (err) err.textContent = m; btn.disabled = !!m; if (ma(sel.value)) set(KEY, ma(sel.value)); }
    sel.addEventListener('change', ve); ve();
    document.addEventListener('click', function (e) {
      if (e.target === btn && chan()) { e.preventDefault(); e.stopImmediatePropagation(); ve(); }
    }, true);
  }
  return { LOP: LOP, get: function () { return get(KEY) || ''; }, chon: function (l) { set(KEY, l || null); }, gv: gv, mo: mo, ngay: ngay, chu: chu, khoaBai: khoaBai };
})();
