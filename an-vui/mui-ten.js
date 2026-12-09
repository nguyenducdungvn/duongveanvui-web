/* Mũi tên thứ hai: mỗi ván 5 tình huống. Mũi tên thứ nhất là chuyện xảy đến; phản ứng của mình có thể thành mũi tên thứ hai. */
const M = $('#tro');
const SVG = (ne, ban) => `<svg viewBox="0 0 220 90" class="bia" aria-hidden="true">
<circle cx="150" cy="45" r="30" fill="var(--sen2)" stroke="var(--sen)" stroke-width="2"/><circle cx="150" cy="45" r="12" fill="var(--sen)" opacity=".5"/>
<g><line x1="96" y1="30" x2="135" y2="38" stroke="var(--muc)" stroke-width="2.5"/><path d="M135 38l-8-5 1 8z" fill="var(--muc)"/></g>
${ban ? `<g class="ten2 ${ne ? 'truot' : 'trung'}"><line x1="40" y1="70" x2="80" y2="58" stroke="var(--vang)" stroke-width="2.5"/><path d="M80 58l-9 0 5 6z" fill="var(--vang)"/></g>` : ''}</svg>`;
const st = document.createElement('style');
st.textContent = `.bia{width:100%;max-width:260px;display:block;margin:0 auto}
.ten2{transform-box:view-box}
.ten2.trung{animation:trung .7s ease forwards}.ten2.truot{animation:truot .9s ease forwards}
@keyframes trung{to{transform:translate(70px,-18px)}}
@keyframes truot{60%{transform:translate(90px,-10px);opacity:1}to{transform:translate(190px,-60px);opacity:0}}
.diem{display:flex;gap:6px;justify-content:center;margin:6px 0}.diem i{width:14px;height:14px;border-radius:50%;background:var(--vien)}
.diem i.ne{background:var(--reu)}.diem i.trung{background:var(--vang)}`;
document.head.append(st);

function moDau() {
  M.innerHTML = '';
  const best = KHO.doc('mt-best', null);
  M.append(el('h1', { text: 'Mũi tên thứ hai' }),
    el('div', { class: 'the', html: SVG(false, false) + `<p>Đức Phật kể: khi gặp chuyện đau, người thường trúng hai mũi tên. Mũi thứ nhất là chuyện xảy đến, nhiều khi không tránh được. Mũi thứ hai là nỗi giận, nỗi lo, nỗi oán mà chính mình bắn thêm vào mình.</p>
<p>Mỗi ván có 5 tình huống đời thường. Mũi tên thứ nhất đã bay tới rồi. Bạn chọn cách phản ứng, rồi xem mũi tên thứ hai có trúng không.</p>` + (best != null ? `<p class="nhat">Ván tốt nhất của bạn: né được ${best}/5.</p>` : '') }),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: van }, 'Bắt đầu ván mới')),
    el('p', { class: 'nguon', html: 'Dựa theo kinh Mũi Tên (Tương Ưng Bộ, SN 36.6), kể lại bằng lời đời thường. Đọc thêm ở bài <a href="../hoc-phap/cuoc-doi-duc-phat.html">Cuộc đời Đức Phật</a>, chặng 10.' }));
}
function van() {
  const ds = tron(TINH_HUONG).slice(0, 5), kq = [];
  const buoc = i => {
    if (i >= ds.length) return ket(kq);
    const h = ds[i]; M.innerHTML = '';
    const diem = el('div', { class: 'diem' }, ds.map((_, k) => el('i', { class: k < i ? kq[k] : '' })));
    const hinh = el('div', { html: SVG(false, false) });
    const the = el('div', { class: 'the hien' }, el('p', { class: 'nhat', text: `Tình huống ${i + 1}/5 · Mũi tên thứ nhất` }), el('h2', { text: h.t }), el('p', { text: 'Bạn sẽ làm gì?' }));
    const box = el('div', { class: 'chon' }), sau = el('div');
    tron(h.c).forEach(([t, loai, tiep]) => box.append(el('button', { type: 'button', onclick: e => {
      box.querySelectorAll('button').forEach(b => b.disabled = true); e.currentTarget.classList.add(loai === 'ne' ? 'dung' : 'sai');
      const ne = loai === 'ne'; kq.push(ne ? 'ne' : 'trung');
      hinh.innerHTML = SVG(ne, true);
      sau.append(el('div', { class: 'giai' + (ne ? '' : ' sen'), html: (ne ? '<b>Né được mũi tên thứ hai.</b> ' : `<b>Mũi tên thứ hai trúng rồi.</b> <span class="nhan sen">${loai}</span><span class="nhat">${DAY[loai]}</span><br>`) + tiep }),
        el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => buoc(i + 1) }, i < 4 ? 'Tình huống tiếp' : 'Xem kết quả')));
      setTimeout(() => cuon(sau), 300);
    } }, t)));
    the.append(box, sau); M.append(diem, hinh, the);
  };
  buoc(0);
}
function ket(kq) {
  const n = kq.filter(x => x === 'ne').length, best = KHO.doc('mt-best', -1);
  if (n > best) KHO.ghi('mt-best', n);
  KHO.ghi('mt-luot', KHO.doc('mt-luot', 0) + 1);
  const loi = n === 5 ? 'Cả năm lần bạn đều không tự bắn thêm. Đời thật khó hơn trò chơi một chút, nhưng bạn đã biết mũi tên thứ hai trông ra sao rồi.'
    : n >= 3 ? 'Phần lớn mũi tên thứ hai đã trượt. Lần tới gặp chuyện thật, thử dừng một hơi thở trước khi phản ứng.'
    : 'Không sao cả. Thấy được mũi tên thứ hai là đã bắt đầu né được nó. Ai cũng trúng nhiều lần trước khi quen.';
  M.innerHTML = '';
  M.append(el('h1', { text: `Bạn né được ${n}/5` }), el('div', { class: 'diem' }, kq.map(k => el('i', { class: k }))),
    el('div', { class: 'the hien' }, el('p', { text: loi }),
      el('p', { class: 'nhat', text: 'Mũi tên thứ nhất ai cũng gặp. Người tỉnh thức vẫn đau, nhưng không tự bắn mũi tên thứ hai.' })),
    el('div', { class: 'the' }, el('b', { text: 'Mang theo hôm nay' }), el('p', { text: 'Khi có chuyện, hỏi nhỏ: đây là mũi tên thứ nhất, hay mình đang tự bắn mũi thứ hai?' })),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: van }, 'Chơi ván khác'), el('a', { class: 'nut vien', href: './' }, 'Trò khác')));
  cuon(M);
}
moDau();
