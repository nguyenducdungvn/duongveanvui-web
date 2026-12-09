// Chạy TRƯỚC script của trang. Nhận tiến độ người dùng chuyển từ dinhtamduong.com (trò chơi, lộ trình học) qua #chuyen=..., ghi vào máy rồi xoá dấu vết trên địa chỉ.
(function () {
  var m = location.hash.match(/[#&]chuyen=([^&]+)/); if (!m) return;
  try {
    var d = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))));
    var OK = ['duong-ve-an-vui-v3', 'dtd-ke-hoach'];
    Object.keys(d).forEach(function (k) { if (OK.indexOf(k) >= 0 && !localStorage.getItem(k)) localStorage.setItem(k, d[k]); });
  } catch (e) {}
  history.replaceState(null, '', location.pathname + location.search + location.hash.replace(/[#&]?chuyen=[^&]+/, '').replace(/^#?$/, ''));
})();
