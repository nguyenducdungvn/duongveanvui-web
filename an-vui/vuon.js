/* Vườn mỗi ngày: một hơi thở, một câu hỏi soi lòng, một việc tử tế nhỏ. Đủ ba việc thì cây lớn thêm một nấc.
   Bảy nấc thì sen nở, đưa vào vườn, gieo hạt mới. Không đếm ngày liên tiếp, không ai bị trách vì quên. */
const M = $('#tro');
const HOI = ['Hôm nay điều gì làm mình nhẹ lòng nhất?', 'Có chuyện gì hôm nay mình đã tự vẽ thêm trong đầu không?', 'Hôm nay mình nhặt về món "rác" nào? Có cần giữ nó không?',
 'Ai đã giúp mình hôm nay, dù chỉ một chút?', 'Lúc nào hôm nay mình thấy mình đang vội mà không cần vội?', 'Mình đang muốn điều gì phải theo ý mình?',
 'Một câu nói hôm nay làm mình khó chịu. Đó là sự việc, hay là bản dịch của mình?', 'Hôm nay sợi dây nào kéo mình nhiều nhất: tham, sân, si, mạn hay nghi?',
 'Thân mình lúc này thế nào: căng, mỏi, hay thả lỏng?', 'Điều gì mình đang lo mà thật ra chưa xảy ra?', 'Hôm nay mình đã nói lời nào làm ai vui?',
 'Nếu chỉ được giữ một điều tốt của hôm nay, mình giữ điều gì?', 'Mình có đang so mình với ai không? So để làm gì?', 'Hôm nay mình ăn bữa nào ngon nhất? Mình có thật sự nếm nó không?',
 'Chuyện cũ nào hôm nay lại hiện về? Mình có muốn đặt nó xuống không?', 'Có ai mình cần nói một lời xin lỗi hay cảm ơn không?', 'Lúc nào trong ngày mình thấy yên nhất?',
 'Mình đang tin chắc điều gì? Điều đó có thể sai không?', 'Hôm nay mình đã nghỉ ngơi đủ chưa?', 'Nếu người thương mình nhìn thấy mình hôm nay, họ sẽ dặn gì?',
 'Một việc nhỏ mình làm được hôm nay mà mình chưa tự khen?', 'Mình đi tu học để làm gì? Thử nói trong một câu.', 'Có điều gì hôm nay mình muốn mà không cần có?',
 'Cơn giận gần nhất của mình bắt đầu từ cánh cửa nào: mắt, tai hay ý nghĩ?', 'Hôm nay mình đã lắng nghe ai trọn vẹn chưa?', 'Điều gì đang làm mình nặng lòng mà có thể nói ra với một người tin cậy?',
 'Nếu ngày mai giống hôm nay, mình muốn đổi một điều nhỏ nào?', 'Hôm nay mình đã nhìn bầu trời chưa?', 'Điều mình sợ nhất hôm nay, soi kỹ lại thì nó là gì?', 'Mình biết ơn điều gì ở chính cơ thể mình?'];
const VIEC = ['Nhắn hỏi thăm một người lâu rồi chưa liên lạc.', 'Nói lời cảm ơn với một người hay bị quên cảm ơn: bác bảo vệ, cô lao công, người giao hàng.', 'Rửa giúp ai đó một cái bát, gấp giúp một cái áo.',
 'Nghe trọn câu chuyện của một người mà không chen ngang.', 'Khen thật lòng một điều tốt của người thân.', 'Nhường đường, nhường chỗ cho một người.', 'Gọi điện cho cha mẹ hoặc ông bà, chỉ để hỏi thăm.',
 'Không kể chuyện xấu của ai trong cả ngày.', 'Nhặt một mẩu rác trên đường.', 'Mỉm cười chào một người hàng xóm.', 'Nấu một món, hoặc pha một cốc nước, cho người khác.', 'Kiên nhẫn chờ một người chậm hơn mình.',
 'Viết một lời động viên cho một người đang khó khăn.', 'Xin lỗi một người mà mình lỡ làm buồn.', 'Tưới cây, cho chim, chăm một con vật.', 'Bỏ qua một lỗi nhỏ của người khác, không nhắc lại.',
 'Hỏi một người: "Dạo này bạn ổn không?" và thật sự lắng nghe.', 'Đọc truyện hoặc chơi cùng một đứa trẻ mười phút.', 'Cất điện thoại khi ăn cơm cùng gia đình.', 'Chia sẻ một bài viết tử tế thay vì một tin gây giận.',
 'Giúp một người lớn tuổi một việc nhỏ.', 'Trả lời nhẹ nhàng một tin nhắn khó chịu.', 'Tặng một món đồ mình không dùng tới cho người cần.', 'Để người khác nói trước trong một cuộc trò chuyện.',
 'Cảm ơn chính mình vì một việc khó đã làm xong.', 'Rót một cốc nước mời người làm việc cạnh mình.', 'Không than phiền trong cả buổi sáng.', 'Gửi một tấm ảnh đẹp cho người thân.', 'Dọn một góc nhà cho người khác đỡ việc.', 'Chúc mừng niềm vui của một người khác thật lòng.'];
const st = document.createElement('style');
st.textContent = `.chau{width:100%;max-width:300px;display:block;margin:0 auto}
.vuon{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;font-size:1.5rem;margin:6px 0}
.viec3{display:grid;gap:10px}.viec3 .the{margin:0}.viec3 h2{font-size:1.08rem;margin:0 0 4px;display:flex;gap:8px;align-items:center}
.xong-roi h2::after{content:"✓";color:var(--reu);margin-left:auto}
.cau{width:150px;height:150px;border-radius:50%;margin:12px auto;background:radial-gradient(circle at 40% 35%,var(--sen2),var(--sen));opacity:.85;transform:scale(.6);transition:transform 4s ease-in-out}
textarea{width:100%;min-height:80px;border-radius:12px;border:1.5px solid var(--vien);background:var(--nen);padding:10px;font:inherit;color:inherit;margin-top:8px}`;
document.head.append(st);
function cay(n) { // 0..6
  const la = (x, y, r, s) => `<ellipse cx="${x}" cy="${y}" rx="${18 * s}" ry="${7 * s}" fill="#5E9E62" transform="rotate(${r} ${x} ${y})"/>`;
  let g = '';
  if (n === 0) g = '<ellipse cx="150" cy="168" rx="7" ry="5" fill="#8C6A3F"/>';
  if (n >= 1) g += `<path d="M150 170 Q${n > 2 ? 146 : 150} ${170 - 18 * Math.min(n, 5)} 150 ${170 - 22 * Math.min(n, 5)}" stroke="#3E7A45" stroke-width="3" fill="none"/>`;
  if (n >= 2) g += la(140, 150, -30, 1) + la(160, 146, 30, 1);
  if (n >= 3) g += `<ellipse cx="118" cy="168" rx="34" ry="8" fill="#4F8A55"/>`;
  if (n >= 4) g += la(138, 120, -25, 1.1) + `<ellipse cx="186" cy="170" rx="28" ry="7" fill="#4F8A55"/>`;
  const dinh = 170 - 22 * Math.min(n, 5);
  if (n === 4) g += `<ellipse cx="150" cy="${dinh - 6}" rx="6" ry="10" fill="#E58FAA"/>`;
  if (n === 5) g += `<path d="M150 ${dinh + 4} C138 ${dinh - 8} 142 ${dinh - 24} 150 ${dinh - 30} C158 ${dinh - 24} 162 ${dinh - 8} 150 ${dinh + 4}Z" fill="#E58FAA" stroke="#C2577A"/>`;
  if (n >= 6) g += [-60, -30, 0, 30, 60].map((r, i) => `<path d="M150 ${dinh + 4} C138 ${dinh - 10} 142 ${dinh - 26} 150 ${dinh - 34} C158 ${dinh - 26} 162 ${dinh - 10} 150 ${dinh + 4}Z" fill="${i % 2 ? '#F4C9D6' : '#E58FAA'}" stroke="#C2577A" transform="rotate(${r} 150 ${dinh + 4})"/>`).join('') + `<circle cx="150" cy="${dinh - 6}" r="5" fill="#F2C14E"/>`;
  return `<svg viewBox="0 0 300 200" class="chau" role="img" aria-label="Chậu sen, nấc ${n + 1} trên 7"><path d="M60 160 H240 L222 196 H78Z" fill="#B9774A"/><rect x="56" y="152" width="188" height="12" rx="6" fill="#A0643C"/>
<rect x="66" y="158" width="168" height="10" fill="#8FC2C0" opacity=".7"/>${g}</svg>`;
}
const LOI_NAC = ['Hạt sen nằm yên trong bùn, chờ.', 'Hạt nứt, một mầm nhỏ nhú lên.', 'Hai lá non đầu tiên.', 'Lá sen đầu tiên nổi trên mặt nước.', 'Một nụ nhỏ đã thành hình.', 'Nụ lớn dần, sắp nở.', 'Sen nở rồi.'];
function ve() {
  const S = KHO.doc('vuon', { nac: 0, ngay: {}, so: [] });
  const h = ngayNay(), hom = S.ngay[h] || {}, idx = Math.floor(new Date(h).getTime() / 864e5);
  const doiViec = KHO.doc('vuon-doi', {})[h] || 0;
  const luu = () => KHO.ghi('vuon', S);
  M.innerHTML = '';
  const soNgay = Object.values(S.ngay).filter(x => x.tho && x.hoi && x.viec).length, sen = Math.floor(S.nac / 7);
  M.append(el('h1', { text: 'Vườn mỗi ngày' }),
    el('div', { class: 'the', style: 'text-align:center' }, el('div', { html: cay(S.nac % 7) }), el('p', { text: LOI_NAC[S.nac % 7] }),
      sen ? el('div', { class: 'vuon', 'aria-label': sen + ' bông sen trong vườn' }, '🪷'.repeat(Math.min(sen, 30))) : null,
      el('p', { class: 'nhat', text: soNgay ? `Bạn đã chăm vườn ${soNgay} ngày. Quên một hôm cũng không sao, cây chỉ chờ.` : 'Mỗi ngày làm đủ ba việc nhỏ dưới đây, cây lớn thêm một nấc. Bảy nấc thì sen nở.' })));
  const xongCa = () => { if (hom.tho && hom.hoi && hom.viec && !hom.tinh) { hom.tinh = 1; S.nac++; S.ngay[h] = hom; luu(); setTimeout(ve, 400); } else { S.ngay[h] = hom; luu(); } };
  const list = el('div', { class: 'viec3' });
  // 1. thở
  const t1 = el('div', { class: 'the' + (hom.tho ? ' xong-roi' : '') }, el('h2', { text: '1. Ba hơi thở' }));
  if (!hom.tho) {
    const cau = el('div', { class: 'cau' }), chu = el('p', { style: 'text-align:center', text: 'Thở theo quả cầu: phồng lên thì thở vào, thu lại thì thở ra.' });
    const b = el('button', { class: 'nut', type: 'button', onclick: () => {
      b.disabled = true; let k = 0;
      const vong = () => { if (k >= 3) { chu.textContent = 'Xong ba hơi thở. Lòng lắng hơn một chút.'; hom.tho = 1; xongCa(); setTimeout(ve, 1500); return; }
        chu.textContent = `Hơi thứ ${k + 1}: thở vào…`; cau.style.transition = 'transform 4s ease-in-out'; cau.style.transform = 'scale(1)';
        setTimeout(() => { chu.textContent = `Hơi thứ ${k + 1}: thở ra…`; cau.style.transition = 'transform 6s ease-in-out'; cau.style.transform = 'scale(.6)'; setTimeout(() => { k++; vong(); }, 6000); }, 4000); };
      vong(); } }, 'Bắt đầu thở');
    t1.append(cau, chu, el('div', { class: 'hang', style: 'justify-content:center' }, b));
  } else t1.append(el('p', { class: 'nhat', text: 'Đã thở hôm nay.' }));
  // 2. câu hỏi
  const cauHoi = HOI[idx % HOI.length];
  const t2 = el('div', { class: 'the' + (hom.hoi ? ' xong-roi' : '') }, el('h2', { text: '2. Một câu hỏi soi lòng' }), el('p', { style: 'font-family:var(--serif);font-size:1.1rem', text: cauHoi }));
  if (!hom.hoi) {
    const ta = el('textarea', { placeholder: 'Viết vài chữ nếu muốn. Chỉ lưu trên máy của bạn.' });
    t2.append(ta, el('div', { class: 'hang' },
      el('button', { class: 'nut', type: 'button', onclick: () => { if (ta.value.trim()) { S.so.unshift({ d: h, q: cauHoi, a: ta.value.trim().slice(0, 600) }); S.so = S.so.slice(0, 60); } hom.hoi = 1; xongCa(); ve(); } }, 'Ghi vào sổ'),
      el('button', { class: 'nut vien', type: 'button', onclick: () => { hom.hoi = 1; xongCa(); ve(); } }, 'Nghĩ trong lòng là đủ')));
  } else t2.append(el('p', { class: 'nhat', text: 'Đã soi lòng hôm nay.' }));
  // 3. việc tử tế
  const viec = VIEC[(idx * 7 + doiViec) % VIEC.length];
  const t3 = el('div', { class: 'the' + (hom.viec ? ' xong-roi' : '') }, el('h2', { text: '3. Một việc tử tế nhỏ' }), el('p', { text: hom.viec ? hom.viecTen || viec : viec }));
  if (!hom.viec) t3.append(el('div', { class: 'hang' },
    el('button', { class: 'nut', type: 'button', onclick: () => { hom.viec = 1; hom.viecTen = viec; xongCa(); ve(); } }, 'Hôm nay mình sẽ làm'),
    el('button', { class: 'nut vien', type: 'button', onclick: () => { const d = KHO.doc('vuon-doi', {}); d[h] = (d[h] || 0) + 1; KHO.ghi('vuon-doi', { [h]: d[h] }); ve(); } }, 'Đổi việc khác')));
  else t3.append(el('p', { class: 'nhat', text: 'Làm xong không cần kể công. Cây vẫn biết.' }));
  list.append(t1, t2, t3); M.append(list);
  if (hom.tho && hom.hoi && hom.viec) M.append(el('div', { class: 'the hien', style: 'text-align:center' }, el('p', { text: 'Hôm nay xong rồi. Hẹn ngày mai nhé.' })));
  if (S.so.length) {
    const d = el('details', { class: 'the' }, el('summary', { text: 'Sổ soi lòng của bạn (' + S.so.length + ')' }));
    S.so.slice(0, 14).forEach(x => d.append(el('p', {}, el('span', { class: 'nhat', text: x.d + ' · ' + x.q }), el('br'), x.a)));
    d.append(el('button', { class: 'nut vien', type: 'button', style: 'margin-top:8px', onclick: () => { if (confirm('Xoá hết sổ soi lòng trên máy này?')) { S.so = []; luu(); ve(); } } }, 'Xoá sổ'));
    M.append(d);
  }
  M.append(el('p', { class: 'nguon', html: 'Lấy từ phần "Mỗi ngày" trong bài <a href="../hoc-phap/tu-buoc.html">Tự mình bước trên con đường</a>. Muốn tập thở đầy đủ hơn, mời sang <a href="https://tho.hlvsuckhoe.com/?kt=belly" rel="noopener">ứng dụng hướng dẫn thở</a>.' }));
}
ve();
