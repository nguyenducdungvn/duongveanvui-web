/* Ao lắng có mũi tên: chuyện đời rơi xuống ao như hòn sỏi. Các phản ứng nổi lên thành bong bóng.
   Vớt lấy ý nghĩ tỉnh táo; vớt nhầm mũi tên thứ hai thì nước đục. Để tất cả trôi qua cũng không sao. */
const M = $('#tro');
const st = document.createElement('style');
st.textContent = `.ao{position:relative;height:min(64vh,500px);border-radius:24px;overflow:hidden;user-select:none;-webkit-user-select:none;
background:linear-gradient(180deg,#CFE6E4 0%,#8FC2C0 55%,#5E9E9A 100%)}
@media (prefers-color-scheme:dark){.ao{background:linear-gradient(180deg,#24484A 0%,#1A3A3C 60%,#112B2C 100%)}}
.bun{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 100%,#7A5B33 0%,#8C7048 45%,rgba(140,112,72,.6) 100%);pointer-events:none;transition:opacity 1.2s}
.soi{position:absolute;left:12px;right:12px;top:12px;background:rgba(255,255,255,.88);color:#23302A;border-radius:14px;padding:10px 12px;font-size:.95rem;line-height:1.4;box-shadow:0 2px 10px rgba(0,0,0,.1);animation:roi .7s ease}
@media (prefers-color-scheme:dark){.soi{background:rgba(20,32,26,.9);color:#ECEDE6}}
@keyframes roi{from{transform:translateY(-40px);opacity:0}}
.gon{position:absolute;left:50%;top:120px;width:20px;height:8px;border:2px solid rgba(255,255,255,.8);border-radius:50%;transform:translateX(-50%);animation:gon 1.6s ease-out forwards;pointer-events:none}
@keyframes gon{to{width:260px;height:70px;opacity:0;margin-top:-30px}}
.bb{position:absolute;left:0;top:0;width:min(78%,380px);padding:10px 14px;border-radius:22px;background:rgba(255,255,255,.62);border:1.5px solid rgba(255,255,255,.9);
color:#1F3A3A;font-size:.92rem;line-height:1.35;cursor:pointer;will-change:transform;transition:opacity .6s,filter .6s,background .3s}
.bb.tan{opacity:0;filter:blur(6px)}.bb.tot{background:#DDF0E0;border-color:#2F5E3F}.bb.xau{background:#F7E3EA;border-color:#C2577A}
.diem{display:flex;gap:6px;justify-content:center;margin:8px 0}.diem i{width:14px;height:14px;border-radius:50%;background:var(--vien)}.diem i.ne{background:var(--reu)}.diem i.trung{background:var(--vang)}.diem i.troi{background:var(--nuoc)}`;
document.head.append(st);
function moDau() {
  M.innerHTML = '';
  M.append(el('h1', { text: 'Ao lắng có mũi tên' }), el('div', { class: 'the', html: `<p>Mỗi chuyện đời rơi xuống ao như một hòn sỏi: đó là mũi tên thứ nhất. Rồi các ý nghĩ phản ứng nổi lên thành bong bóng.</p>
<p><b>Chạm để vớt lấy</b> ý nghĩ tỉnh táo nhất. Vớt nhầm một mũi tên thứ hai thì nước đục thêm. Nếu chưa chắc, cứ để các bong bóng trôi qua, ao vẫn lắng được.</p>
<p class="nhat">Năm hòn sỏi mỗi ván. Bong bóng nổi chậm, bạn có thời gian đọc.</p>` }),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: van }, 'Bắt đầu')),
    el('p', { class: 'nguon', html: 'Ghép từ hai trò <a href="mui-ten.html">Mũi tên thứ hai</a> và <a href="ao-lang.html">Ao lắng</a>. Dựa theo kinh Mũi Tên (SN 36.6).' }));
}
function van() {
  const ds = tron(TINH_HUONG).slice(0, 5), kq = []; let trong = 30;
  M.innerHTML = '';
  const diem = el('div', { class: 'diem' }), thanh = el('div', { class: 'tien' }, el('i'));
  const ao = el('div', { class: 'ao' }), bun = el('div', { class: 'bun' }); ao.append(bun);
  const loi = el('div', { 'aria-live': 'polite' });
  M.append(diem, el('p', { class: 'nhat', style: 'margin:0', text: 'Độ trong của nước' }), thanh, ao, loi);
  const capNhat = () => { trong = Math.max(0, Math.min(100, trong)); bun.style.opacity = (1 - trong / 100) * .85; thanh.firstChild.style.width = trong + '%';
    diem.innerHTML = ''; ds.forEach((_, k) => diem.append(el('i', { class: kq[k] || '' }))); };
  const buoc = i => {
    if (i >= ds.length) return ket();
    const h = ds[i]; loi.innerHTML = ''; ao.querySelectorAll('.soi,.bb,.gon').forEach(x => x.remove());
    ao.append(el('div', { class: 'soi', html: `<span class="nhat" style="color:inherit;opacity:.7">Hòn sỏi ${i + 1}/5</span><br>${h.t}` }), el('div', { class: 'gon' }));
    const H = ao.clientHeight, W = ao.clientWidth, tran = ao.querySelector('.soi').offsetHeight + 20; let xong = false, t0 = performance.now(), tr = t0;
    const bs = tron(h.c).map(([t, loai, tiep], k) => {
      const b = el('div', { class: 'bb', role: 'button', tabindex: '0', text: t });
      ao.append(b);
      const o = { b, loai, tiep, x: 8 + Math.random() * Math.max(0, W - b.offsetWidth - 16), y: H + 20 + k * 110, v: 30, pha: Math.random() * 6, song: true };
      const vot = () => { if (xong || !o.song) return; chon(o); };
      b.addEventListener('click', vot); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vot(); } });
      return o;
    });
    function chon(o) {
      xong = true; const ne = o.loai === 'ne';
      o.b.classList.add(ne ? 'tot' : 'xau'); bs.filter(x => x !== o).forEach(x => x.b.classList.add('tan'));
      trong += ne ? 15 : -10; kq[i] = ne ? 'ne' : 'trung'; capNhat();
      loi.append(el('div', { class: 'giai' + (ne ? '' : ' sen'), html: (ne ? '<b>Vớt được ý nghĩ tỉnh táo.</b> ' : `<b>Mũi tên thứ hai.</b> <span class="nhan sen">${o.loai}</span><span class="nhat">${DAY[o.loai]}</span><br>`) + o.tiep }), tiep());
    }
    const tiep = () => el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => buoc(i + 1) }, i < 4 ? 'Hòn sỏi tiếp' : 'Xem ao'));
    const lap = now => {
      if (xong) return;
      const dt = Math.min(.05, (now - tr) / 1000); tr = now;
      for (const o of bs) if (o.song) { o.y -= o.v * dt; o.pha += dt; o.b.style.transform = `translate(${o.x + Math.sin(o.pha) * 6}px,${o.y}px)`; if (o.y < tran) { o.song = false; o.b.classList.add('tan'); } }
      if (bs.every(o => !o.song)) {
        xong = true; trong += 5; kq[i] = 'troi'; capNhat();
        const tot = bs.find(o => o.loai === 'ne');
        loi.append(el('div', { class: 'giai', html: `<b>Bạn để mọi ý nghĩ trôi qua.</b> Ao vẫn lắng thêm một chút. Ý nghĩ tỉnh táo lúc ấy là: “${tot.b.textContent}”` }), tiep());
        return;
      }
      requestAnimationFrame(lap);
    };
    requestAnimationFrame(lap);
  };
  function ket() {
    ao.querySelectorAll('.soi,.bb').forEach(x => x.remove()); loi.innerHTML = '';
    const ne = kq.filter(x => x === 'ne').length, troi = kq.filter(x => x === 'troi').length;
    ao.insertAdjacentHTML('beforeend', `<div style="position:absolute;inset:0;display:grid;place-items:center;font-size:${trong >= 80 ? 5 : 3}rem" aria-hidden="true">${trong >= 80 ? '🪷' : trong >= 50 ? '🌿' : '🫧'}</div>`);
    loi.append(el('div', { class: 'the hien' }, el('h2', { text: `Nước trong ${Math.round(trong)}%` }),
      el('p', { text: `Vớt được ${ne} ý nghĩ tỉnh táo` + (troi ? `, để ${troi} lần trôi qua` : '') + '.' }),
      el('p', { class: 'nhat', text: 'Chuyện đời vẫn rơi xuống ao, không ai cản được. Cái mình chọn được là ý nghĩ nào mình nhặt lên.' }),
      el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: van }, 'Chơi lại'), el('a', { class: 'nut vien', href: './' }, 'Trò khác'))));
    if (trong >= 80) KHO.ghi('amt-sen', KHO.doc('amt-sen', 0) + 1);
  }
  capNhat(); buoc(0);
}
moDau();
