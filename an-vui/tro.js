/* Góc trò chơi nhỏ: phần dùng chung */
const $ = s => document.querySelector(s);
function el(tag, a, ...kids) {
  const e = document.createElement(tag);
  if (a) for (const k in a) {
    if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), a[k]); else if (a[k] != null) e.setAttribute(k, a[k]);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
}
const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KHO = {
  doc(k, md) { try { const v = JSON.parse(localStorage.getItem('dva-tro') || '{}'); return k in v ? v[k] : md; } catch (e) { return md; } },
  ghi(k, x) { try { const v = JSON.parse(localStorage.getItem('dva-tro') || '{}'); v[k] = x; localStorage.setItem('dva-tro', JSON.stringify(v)); } catch (e) {} }
};
function ngayNay(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function cuon(e) { if (e) e.scrollIntoView({ behavior: giam ? 'auto' : 'smooth', block: 'start' }); }
/* Câu hỏi nhiều lựa chọn: mỗi lựa chọn [chữ, đúng?, lời giải]. Chọn sai thì nghe giải thích rồi chọn lại. */
function hoi(noi, q, xong) {
  const box = el('div', { class: 'chon' }), giai = el('div');
  let lanDau = true;
  tron(q.chon).forEach(([t, ok, g]) => {
    const b = el('button', { type: 'button', onclick: () => {
      giai.innerHTML = '';
      if (ok) {
        box.querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('dung');
        giai.append(el('div', { class: 'giai', html: (g || '') + (q.giai ? ' ' + q.giai : '') }));
        xong && xong(lanDau);
      } else { lanDau = false; b.classList.add('sai'); b.disabled = true; giai.append(el('div', { class: 'giai sen', html: g || 'Chưa đúng, thử lựa chọn khác nhé.' })); }
    } }, t);
    box.append(b);
  });
  noi.append(box, giai);
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
