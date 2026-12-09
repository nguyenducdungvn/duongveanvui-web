/* Ao lắng: ý nghĩ nổi lên như bong bóng. Chạm đuổi theo thì nó đẻ thêm ý nghĩ, nước đục.
   Gọi đúng tên thì bong bóng tan nhẹ, nước trong. Để nó trôi qua cũng được. Nước trong hẳn thì sen nở. */
const M = $('#tro');
const LOAI = [['lo', 'Lo'], ['gian', 'Giận'], ['muon', 'Muốn'], ['tiec', 'Tiếc'], ['so', 'So']];
const Y = {
 lo: ['Mai mà trễ hạn thì sao?', 'Lỡ con ốm thì sao?', 'Tiền nhà tháng này…', 'Chắc mình quên khoá cửa', 'Nhỡ mình làm hỏng việc', 'Không biết kết quả khám ra sao', 'Liệu có ai giận mình không?', 'Sang năm sẽ thế nào nhỉ'],
 gian: ['Sao nó nói thế với mình!', 'Cái xe ban nãy vô duyên thật', 'Lại bắt mình làm thêm', 'Nhà hàng xóm ồn quá', 'Đã dặn rồi mà không nghe', 'Bình luận kia khó chịu ghê', 'Sao mạng chậm thế này'],
 muon: ['Ăn gì ngon ngon đi', 'Lướt điện thoại tí nữa thôi', 'Muốn cái áo kia ghê', 'Giá mà được nghỉ một tuần', 'Xem thêm một tập nữa', 'Mua thêm cái này cho đủ bộ', 'Ước gì được khen một câu'],
 tiec: ['Giá hôm ấy mình nói khác', 'Hồi trước vui hơn bây giờ', 'Đáng lẽ không nên mua', 'Lỡ mất cơ hội đó rồi', 'Câu nói hôm qua vẫn còn đó', 'Giá mình học chăm hơn'],
 so: ['Nó giỏi hơn mình', 'Nhà người ta đẹp thật', 'Mình kém cỏi quá', 'Sao ai cũng hơn mình', 'Mình làm nhiều hơn nó mà', 'Mình đúng, họ sai']
};
const st = document.createElement('style');
st.textContent = `.ao{position:relative;height:min(62vh,470px);border-radius:24px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;
background:linear-gradient(180deg,#CFE6E4 0%,#8FC2C0 55%,#5E9E9A 100%);box-shadow:inset 0 0 40px rgba(0,0,0,.12)}
@media (prefers-color-scheme:dark){.ao{background:linear-gradient(180deg,#24484A 0%,#1A3A3C 60%,#112B2C 100%)}}
.bun{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 100%,#7A5B33 0%,#8C7048 45%,rgba(140,112,72,.6) 100%);pointer-events:none;transition:opacity 1.2s ease}
.bb{position:absolute;left:0;top:0;max-width:62%;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.55);border:1.5px solid rgba(255,255,255,.85);
color:#1F3A3A;font-size:.92rem;line-height:1.3;backdrop-filter:blur(2px);box-shadow:0 2px 10px rgba(0,0,0,.08);cursor:pointer;will-change:transform;transition:opacity .6s,filter .6s}
.bb.tan{opacity:0;filter:blur(6px)}
.tho{position:absolute;left:50%;top:14px;transform:translateX(-50%);font-size:.85rem;color:#1F3A3A;background:rgba(255,255,255,.5);padding:3px 12px;border-radius:99px;pointer-events:none}
@media (prefers-color-scheme:dark){.tho{color:#E6F2F0;background:rgba(0,0,0,.3)}}
.sen-ao{position:absolute;left:50%;bottom:8px;width:120px;transform:translateX(-50%);pointer-events:none}
.sen-ao .canh{transform-origin:60px 70px;transition:transform 1.4s ease}
.la{position:absolute;width:34px;height:22px;border-radius:50%;background:#4F8A55;opacity:.85;pointer-events:none;animation:hien .8s ease}
.nhan-ao{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:12px}
.nhan-ao button{min-height:52px;border-radius:14px;border:1.5px solid var(--vien);background:var(--the);font-weight:500}
.nhan-ao button:active{transform:scale(.96)}
.dong{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.9rem;color:var(--nhat);margin-top:8px}
.rung{animation:rung .35s}@keyframes rung{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}`;
document.head.append(st);
const SEN = `<svg viewBox="0 0 120 80" class="sen-ao" aria-hidden="true"><ellipse cx="60" cy="72" rx="46" ry="7" fill="#4F8A55" opacity=".9"/>
<path d="M60 72 V50" stroke="#3E7A45" stroke-width="3"/>
${[-50, -25, 0, 25, 50].map((r, i) => `<path class="canh" data-r="${r}" d="M60 70 C50 55 52 38 60 28 C68 38 70 55 60 70Z" fill="${i % 2 ? '#F4C9D6' : '#E58FAA'}" stroke="#C2577A" stroke-width="1"/>`).join('')}</svg>`;

function moDau() {
  M.innerHTML = '';
  const n = KHO.doc('al-sen', 0);
  M.append(el('h1', { text: 'Ao lắng' }), el('div', { class: 'the', html: `<p>Tâm như một cái ao. Ý nghĩ cứ nổi lên như bong bóng: lo, giận, muốn, tiếc, so bì.</p>
<p><b>Đừng chạm vào bong bóng.</b> Chạm là đuổi theo nó, mà đuổi theo một ý nghĩ thì nó đẻ thêm ý nghĩ, nước đục thêm.</p>
<p><b>Chỉ cần gọi tên.</b> Bấm nút tên ở dưới ao (Lo, Giận, Muốn, Tiếc, So) khi thấy một bong bóng như thế, nó sẽ tan nhẹ. Để bong bóng tự trôi qua cũng được. Nước trong hẳn thì sen nở.</p>
<p class="nhat">Vừa chơi vừa thở theo dòng chữ ở mặt ao. Một ván khoảng hai phút.${n ? ` Bạn đã làm nở ${n} bông sen.` : ''}</p>` }),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: choi }, 'Bắt đầu')),
    el('p', { class: 'nguon', html: 'Gọi đúng tên sợi dây là đã bớt bị kéo. Xem bước 5 và bước 6 trong bài <a href="../hoc-phap/tu-buoc.html">Tự mình bước trên con đường</a>. Muốn tập thở dài hơn, mời sang <a href="https://tho.hlvsuckhoe.com/?kt=belly" rel="noopener">ứng dụng hướng dẫn thở</a>.' }));
}
function choi() {
  M.innerHTML = '';
  const ao = el('div', { class: 'ao', role: 'application', 'aria-label': 'Cái ao, bong bóng ý nghĩ nổi lên' });
  const bun = el('div', { class: 'bun' }), tho = el('div', { class: 'tho', 'aria-live': 'off' }, 'Thở vào…');
  ao.innerHTML = SEN; ao.prepend(bun); ao.append(tho);
  const thanh = el('div', { class: 'tien' }, el('i')), dong = el('div', { class: 'dong' }, el('span', { text: 'Độ trong của nước' }), el('span', { class: 'gio' }));
  const nut = el('div', { class: 'nhan-ao' });
  LOAI.forEach(([k, t]) => nut.append(el('button', { type: 'button', onclick: e => goiTen(k, e.currentTarget) }, t)));
  const loi = el('p', { class: 'nhat', 'aria-live': 'polite', style: 'min-height:1.6em;text-align:center' });
  M.append(dong, thanh, ao, nut, loi);
  let trong = 20, bong = [], t0 = performance.now(), sinh = 0, xong = false, goi = 0, duoi = 0, troi = 0;
  const W = () => ao.clientWidth, H = () => ao.clientHeight;
  const capNhat = () => { trong = Math.max(0, Math.min(100, trong)); bun.style.opacity = (1 - trong / 100) * .85; thanh.firstChild.style.width = trong + '%';
    ao.querySelectorAll('.canh').forEach(c => { const r = +c.dataset.r, k = Math.max(0, (trong - 30) / 70); c.style.transform = `rotate(${r * k}deg) scale(${.55 + .45 * k})`; }); };
  const tao = (loai, x, y, nho) => {
    loai = loai || LOAI[Math.floor(Math.random() * LOAI.length)][0];
    const ds = Y[loai], b = el('div', { class: 'bb', text: ds[Math.floor(Math.random() * ds.length)] });
    if (nho) b.style.fontSize = '.8rem';
    ao.append(b);
    const o = { b, loai, x: x != null ? x : ((tao.lan = ((tao.lan || 0) + 1 + Math.floor(Math.random() * 2)) % 3) * (W() - 170) / 2 + 8 + Math.random() * 20), y: y != null ? y : H() + 10, v: 22 + Math.random() * 14, pha: Math.random() * 6, song: true };
    b.addEventListener('pointerdown', ev => { ev.preventDefault(); if (!o.song || xong) return; duoi++;
      trong -= 7; loi.textContent = 'Đuổi theo một ý nghĩ thì nó đẻ thêm ý nghĩ…'; capNhat();
      tat(o, false); for (let k = 0; k < 2; k++) tao(o.loai, Math.max(0, o.x + (k ? 50 : -40)), o.y + 10, true); });
    bong.push(o); return o;
  };
  const tat = (o, dep) => { o.song = false; o.b.classList.add('tan'); setTimeout(() => o.b.remove(), 650);
    if (dep) { const la = el('div', { class: 'la' }); la.style.left = Math.min(W() - 40, Math.max(4, o.x + 20)) + 'px'; la.style.top = Math.min(H() - 120, Math.max(40, o.y)) + 'px'; ao.append(la); setTimeout(() => la.remove(), 2400); } };
  function goiTen(k, btn) {
    if (xong) return;
    const o = bong.filter(b => b.song && b.loai === k && b.y < H()).sort((a, b) => a.y - b.y)[0];
    if (o) { goi++; trong += 9; tat(o, true); loi.textContent = ['Thấy rồi. Nó tan.', 'Gọi đúng tên rồi.', 'À, ' + LOAI.find(l => l[0] === k)[1].toLowerCase() + ' đây.', 'Nhẹ hơn một chút.'][goi % 4]; capNhat(); }
    else { btn.classList.remove('rung'); void btn.offsetWidth; btn.classList.add('rung'); loi.textContent = 'Chưa thấy bong bóng nào như thế. Cứ nhìn thêm.'; }
  }
  const lap = now => {
    if (xong) return;
    const t = (now - t0) / 1000, conLai = Math.max(0, 120 - t);
    dong.lastChild.textContent = `Còn ${Math.ceil(conLai)} giây`;
    const nhip = t % 10; tho.textContent = nhip < 4 ? 'Thở vào…' : 'Thở ra…';
    if (t > sinh) { tao(); sinh = t + 2.6 + Math.random() * 1.6 - Math.min(1.2, t / 100); }
    const dt = Math.min(.05, (now - (lap.tr || now)) / 1000); lap.tr = now;
    for (const o of bong) if (o.song) {
      o.y -= o.v * dt * (giam ? .6 : 1); o.pha += dt;
      o.b.style.transform = `translate(${o.x + Math.sin(o.pha) * 8}px,${o.y}px)`;
      if (o.y < -50) { o.song = false; o.b.remove(); troi++; trong += 2; capNhat(); }
    }
    bong = bong.filter(o => o.song);
    if (trong >= 100 || conLai <= 0) return ket(trong >= 100);
    requestAnimationFrame(lap);
  };
  function ket(no) {
    xong = true; bong.forEach(o => tat(o, false));
    if (no) { trong = 100; capNhat(); KHO.ghi('al-sen', KHO.doc('al-sen', 0) + 1); }
    setTimeout(() => {
      const the = el('div', { class: 'the hien' },
        el('h2', { text: no ? 'Nước trong rồi, sen nở.' : 'Hết giờ. Nước đã trong ' + Math.round(trong) + '%.' }),
        el('p', { text: `Bạn gọi tên ${goi} ý nghĩ, để ${troi} ý nghĩ tự trôi qua` + (duoi ? `, và đuổi theo ${duoi} lần.` : ', không đuổi theo lần nào.') }),
        el('p', { text: duoi > goi ? 'Ý nghĩ không cần đuổi. Lần tới thử chỉ nhìn và gọi tên thôi.' : 'Ý nghĩ vẫn đến. Mình chỉ không chạy theo nó. Thế là đủ.' }),
        el('p', { class: 'nhat', text: 'Ngoài đời cũng vậy: khi một ý nghĩ kéo bạn đi, nói thầm "À, lo đây" hay "À, giận đây" rồi quay về hơi thở.' }),
        el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: choi }, 'Chơi lại'), el('a', { class: 'nut vien', href: './' }, 'Trò khác')));
      M.append(the); cuon(the);
    }, 900);
  }
  capNhat(); requestAnimationFrame(lap);
}
moDau();
