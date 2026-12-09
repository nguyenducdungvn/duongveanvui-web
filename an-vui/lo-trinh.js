/* Bảy hòn đá qua suối: ôn bảy bước của bài Tự mình bước trên con đường. Mỗi hòn đá hai câu: một tình huống đời thường,
   một câu về ý chính, dấu hiệu hay cạm bẫy. Qua hết suối thì xếp lại "Bảy điều mang theo" cho đúng thứ tự. */
const M = $('#tro');
const BUOC = [
 { ten: 'Biết mình đi về đâu', q: [
  { h: 'Một người quen rủ bạn vào khoá tu hứa "mở con mắt thứ ba". Theo bước này, nên tự hỏi gì trước?', chon: [
   ['Việc này có làm mình và người quanh mình nhẹ hơn, bớt tham, giận, mê không?', 1, 'Biết rõ đích đến (sống bình an, rồi giúp người được như vậy) giúp ta không lạc vào những thứ hấp dẫn dọc đường: thần thông, cảm giác lâng lâng, danh hiệu, hội nhóm.'],
   ['Khoá nào đông người theo nhất?', 0, 'Đông người chưa chắc là đúng đường. Như anh Bờm chạy theo đám đông, học ba năm ra tấm bằng cắt tóc.'],
   ['Mất bao lâu thì có thần thông?', 0, 'Thần thông là một trong những cạm bẫy dọc đường. Mục tiêu là sống nhẹ nhàng, an vui.']] },
  { h: 'Dấu hiệu nào cho thấy bạn đang tiến ở bước này?', chon: [
   ['Nói được bằng lời của mình, trong một câu, mình tu học để làm gì', 1, 'Rất giản dị, mà không phải ai cũng nói được.'],
   ['Thuộc thật nhiều thuật ngữ khó', 0, 'Ôm những khái niệm mơ hồ mà không có cách thực hành là một cạm bẫy của bước này.'],
   ['Có danh hiệu trong một hội nhóm', 0, 'Danh hiệu là thứ hấp dẫn dọc đường, không phải đích đến.']] }] },
 { ten: 'Đặt cái bị rác xuống', q: [
  { h: 'Trên mạng có đoạn clip hai người cãi nhau làm bạn sôi máu. Làm theo bước này là:', chon: [
   ['Hỏi: nó có giúp gì cho mình hay ai không? Không thì lướt qua', 1, 'Không hốt rác về nhà. Mỗi ngày trước khi nhận một thông tin, hỏi câu ấy.'],
   ['Xem hết, đọc bình luận, chia sẻ cho bạn bè cùng bức xúc', 0, 'Vừa nhặt rác về, vừa xả rác ra đường. Cái bị đầy thêm, của mình và của người.'],
   ['Xem đi xem lại để nhớ mà tránh', 0, 'Nghiền ngẫm mãi một chuyện (nhai lại) là yếu tố đi kèm lo âu và trầm cảm.']] },
  { h: 'Bạn quyết bỏ hẳn mạng xã hội bằng cách tự cấm thật gắt. Điều gì dễ xảy ra?', chon: [
   ['Áp lực vừa buông, thói cũ bùng lên mạnh hơn', 1, 'Đó là cạm bẫy của bước này. Hiểu vì sao mình buông, rồi buông nhẹ nhàng.'],
   ['Chắc chắn bỏ được ngay', 0, 'Ép mình quá gắt thường không bền. Hiểu rồi mới buông được lâu.'],
   ['Không có gì thay đổi cả', 0, 'Có thay đổi, nhưng thường là lúc đầu thì được, sau lại bùng lên.']] }] },
 { ten: 'Nhận mặt anh Phiên Dịch', q: [
  { h: 'Sếp đi ngang qua mà không chào bạn. Câu nào là lời của anh Phiên Dịch?', chon: [
   ['"Sếp ghét mình rồi."', 1, '"Sếp không chào" là sự việc. "Sếp ghét mình" là bản dịch. Phiền não nằm ở chỗ ta tin ngay bản dịch và chạy theo nó.'],
   ['"Sếp đi ngang qua mà không chào."', 0, 'Đây là sự việc: cánh cửa (mắt) và vị khách (hình ảnh sếp đi qua). Chưa có bản dịch nào.'],
   ['"Hôm nay là thứ Hai."', 0, 'Câu này chẳng dịch gì cả. Thử tìm câu đã gán ý nghĩa tốt xấu cho sự việc.']] },
  { h: 'Cánh cửa, vị khách và anh Phiên Dịch, nhà Phật gọi là gì?', chon: [
   ['Căn, trần và thức', 1, 'Căn: mắt, tai, mũi, lưỡi, thân, ý. Trần: hình, tiếng, mùi, vị, cái chạm, ý nghĩ. Thức: cái biết và cái diễn giải khởi lên khi hai bên gặp nhau.'],
   ['Tham, sân và si', 0, 'Tham, sân, si là những sợi dây ở bước 5. Ba nhân vật này là căn, trần, thức.'],
   ['Thân, khẩu và ý', 0, 'Thân, khẩu, ý là ba nơi ta tạo việc làm. Ba nhân vật kia là căn, trần, thức.']] }] },
 { ten: 'An bên trong, ổn bên ngoài', q: [
  { h: 'Con về muộn, không nghe máy. Bạn bắt đầu lo đủ thứ. Theo bước này, làm gì trước?', chon: [
   ['Dừng ba hơi thở, hỏi: mình đang tự vẽ thêm chuyện gì?', 1, 'An là ở bên trong: đừng tự vẽ thêm chuyện. Thở xong, bình tĩnh rồi hẵng gọi lại, hỏi han. Người tu nhìn vào tâm mình trước.'],
   ['Gọi liên tục hai mươi cuộc', 0, 'Lo thì lo thật, nhưng gọi trong cơn hoảng thường làm mình hoảng thêm. Dừng một nhịp trước đã.'],
   ['Đặt ngay một loạt luật mới cho cả nhà', 0, 'Đó là lo sắp xếp sự việc trước khi nhìn vào tâm. Ổn là đừng đòi mọi người phải theo ý mình.']] },
  { h: 'Mỗi ngày ngồi yên năm phút để làm gì?', chon: [
   ['Để thấy rõ, không phải để "lên"', 1, 'Tưởng ngồi thiền là để đạt cảm giác đặc biệt là cạm bẫy của bước này.'],
   ['Để đạt cảm giác lâng lâng đặc biệt', 0, 'Đó chính là cạm bẫy. Ngồi yên là để thấy rõ.'],
   ['Để có thần thông', 0, 'Không có thần thông nào ở đây. Chỉ có hơi thở vào ra, và một tâm lắng hơn.']] }] },
 { ten: 'Tháo những sợi dây xỏ mũi', q: [
  { h: 'Tủ đã đầy mà bạn vẫn đặt thêm hàng online mỗi tối. Sợi dây nào đang kéo?', chon: [
   ['Tham', 1, 'Tham là muốn nữa, muốn ngay. Gọi đúng tên: "À, tham đây". Gọi tên là đã bớt bị kéo.'],
   ['Sân', 0, 'Sân là giận, ghét. Ở đây là muốn có thêm.'],
   ['Nghi', 0, 'Nghi là ngờ vực mà không chịu tìm hiểu. Ở đây là muốn có thêm.']] },
  { h: 'Bạn thấy mình hơn người khác vì đã tu học lâu năm hơn. Đây là gì?', chon: [
   ['Sợi dây "mạn" đổi lốt', 1, 'Cạm bẫy của bước này: thấy mình tu giỏi hơn người. Học đạo để làm đẹp cái tôi là đi ngược đường. Tự ti cũng là một kiểu mạn.'],
   ['Dấu hiệu đang tiến bộ', 0, 'Dấu hiệu tiến bộ là nhận ra sợi dây ngay lúc nó kéo, không phải thấy mình hơn ai.'],
   ['Lòng biết ơn', 0, 'Biết ơn thì không so hơn thua. Đây là mạn.']] }] },
 { ten: 'Thắp đèn soi bốn chỗ', q: [
  { h: 'Đêm cúp điện, bạn thấy con rắn cuộn trong góc bếp. Đèn bật lên, hoá ra sợi dây phơi đồ. Câu chuyện dạy gì?', chon: [
   ['Không cần đánh, không cần đuổi, chỉ cần ánh sáng', 1, 'Ánh sáng ấy là sự quan sát tỉnh táo. Thấy rõ thì hết sợ, không cần chiến đấu.'],
   ['Phải can đảm lao vào đánh con rắn', 0, 'Đánh một sợi dây thì mệt mà chẳng được gì. Thứ cần là ánh sáng.'],
   ['Đừng bao giờ vào bếp ban đêm', 0, 'Né tránh thì nỗi sợ còn nguyên. Bật đèn lên thì nó tan.']] },
  { h: 'Bốn chỗ cần soi đèn là gì?', chon: [
   ['Thân, cảm giác, tâm trạng, quan niệm', 1, 'Nhà Phật gọi là Tứ niệm xứ: thân, thọ, tâm, pháp (kinh Niệm Xứ, MN 10). Soi kỹ thì thấy chúng đều đến rồi đi. Đèn chỉ soi, đèn không mắng.'],
   ['Mắt, tai, mũi, lưỡi', 0, 'Đó là những cánh cửa ở bước 3. Bốn chỗ soi là thân, cảm giác, tâm trạng, quan niệm.'],
   ['Nhà, xe, việc, tiền', 0, 'Đó là chuyện bên ngoài. Đèn này soi vào bên trong.']] }] },
 { ten: 'Truyền đèn và chăm vườn', q: [
  { h: 'Một người bạn đang buồn chuyện gia đình. Thắp đèn cho bạn ấy là:', chon: [
   ['Ngồi cạnh, lắng nghe, giúp theo cách bạn ấy đón nhận được', 1, 'Đèn mình không tối đi khi thắp cho người khác.'],
   ['Giảng cho bạn ấy một bài thật dài về vô thường', 0, 'Thương người không phải giảng cho họ một bài thật dài.'],
   ['Ôm hết chuyện của bạn ấy về lo thay', 0, 'Thương người cũng không phải ôm hết chuyện của họ vào mình.']] },
  { h: 'Đâu là cạm bẫy của bước cuối?', chon: [
   ['Muốn làm thầy người khác khi đèn mình còn chập chờn, hoặc giúp để được khen', 1, 'Làm một việc nhỏ để người bên cạnh nhẹ lòng hơn, và không kể công.'],
   ['Lặng lẽ giúp người không kể công', 0, 'Đây là việc nên làm mỗi ngày, không phải cạm bẫy.'],
   ['Giữ một giờ yên tĩnh mỗi sáng hoặc tối', 0, 'Đây là cách chăm vườn, giữ cái thấy ban đầu. Không phải cạm bẫy.']] }] }
];
const MANG = ['Biết mình đi tìm gì trước khi bước.', 'Không hốt rác về nhà, không xả rác ra đường.', 'Đừng tin ngay anh Phiên Dịch.', 'Chìa khóa bình an nằm trong tay mình.', 'Gọi đúng tên sợi dây đang kéo mình.', 'Thấy rõ thì hết sợ, không cần chiến đấu.', 'Đèn mình sáng rồi thì thắp cho người.'];
const st = document.createElement('style');
st.textContent = `.suoi{width:100%;display:block;margin:0 auto 6px;border-radius:18px}
.xep{display:grid;gap:8px;margin-top:10px}.xep button{text-align:left;padding:10px 14px;border-radius:12px;border:1.5px solid var(--vien);background:var(--the);min-height:46px}
.xep button.da{border-color:var(--reu);background:var(--reu2)}.xep button .so{display:inline-block;width:24px;font-weight:600;color:var(--reu)}`;
document.head.append(st);
let S = KHO.doc('lt', { qua: 0 });
const luu = () => KHO.ghi('lt', S);
function suoi(i) {
  const X = k => 30 + k * 40, Yy = k => 58 + (k % 2 ? -10 : 8);
  return el('div', { html: `<svg viewBox="0 0 320 110" class="suoi" role="img" aria-label="Con suối với bảy hòn đá, bạn đang ở hòn ${Math.min(i + 1, 7)}">
<rect width="320" height="110" fill="#8FC2C0" opacity=".55"/><path d="M0 30 Q80 20 160 32 T320 28" stroke="#fff" stroke-opacity=".6" fill="none"/><path d="M0 88 Q90 80 170 92 T320 86" stroke="#fff" stroke-opacity=".5" fill="none"/>
<rect x="0" y="0" width="14" height="110" fill="#7FA36A"/><rect x="306" y="0" width="14" height="110" fill="#7FA36A"/>
${BUOC.map((b, k) => `<ellipse cx="${X(k)}" cy="${Yy(k)}" rx="15" ry="10" fill="${k < i ? '#9AA68C' : '#B5B0A4'}" stroke="${k === i ? '#C2577A' : '#6F6A5E'}" stroke-width="${k === i ? 3 : 1}"/>
<text x="${X(k)}" y="${Yy(k) + 4}" text-anchor="middle" font-size="11" fill="#2A2B26">${k < i ? '🪷' : k + 1}</text>`).join('')}
${i >= 0 && i <= 7 ? `<circle cx="${i >= 7 ? 312 : X(i)}" cy="${i >= 7 ? 55 : Yy(i) - 16}" r="6" fill="#C2577A"/>` : ''}</svg>` });
}
function moDau() {
  M.innerHTML = '';
  M.append(el('h1', { text: 'Bảy hòn đá qua suối' }), suoi(S.qua >= 7 ? 7 : -1),
    el('div', { class: 'the', html: `<p>Bảy bước của bài <a href="../hoc-phap/tu-buoc.html">Tự mình bước trên con đường</a> là bảy hòn đá qua suối, đi từ dễ tới khó. Mỗi hòn đá có hai câu: một chuyện đời thường, và một câu về ý chính, dấu hiệu tiến bộ hay cạm bẫy của bước ấy.</p>
<p>Qua hết suối, bạn xếp lại "Bảy điều mang theo" cho đúng thứ tự.</p>` + (S.qua ? `<p class="nhat">Bạn đang ở hòn đá ${Math.min(S.qua + 1, 7)}.</p>` : '') }),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => S.qua >= 7 ? xep() : da(S.qua) }, S.qua ? (S.qua >= 7 ? 'Xếp bảy điều mang theo' : 'Đi tiếp') : 'Bước lên hòn đá đầu'),
      S.qua ? el('button', { class: 'nut vien', type: 'button', onclick: () => { S = { qua: 0 }; luu(); moDau(); } }, 'Đi lại từ đầu') : null),
    el('p', { class: 'nguon', html: 'Trình tự bảy bước viết lại theo tinh thần bộ Giáo Pháp Nhập Môn của tác giả Lý Tứ (lytu.vn); lời văn là của trang này.' }));
}
function da(i) {
  const b = BUOC[i]; M.innerHTML = ''; window.scrollTo(0, 0);
  M.append(suoi(i), el('p', { class: 'nhat', style: 'text-align:center;margin:0', text: `Hòn đá ${i + 1}/7` }), el('h1', { style: 'text-align:center', text: 'Bước ' + (i + 1) + '. ' + b.ten }));
  let k = 0;
  const lam = () => {
    const q = b.q[k], the = el('div', { class: 'the hien' }, el('h2', { text: q.h })); M.append(the); if (k) cuon(the);
    hoi(the, { chon: q.chon.map(([t, ok, g]) => [t, !!ok, g]) }, () => {
      k++;
      if (k < b.q.length) return the.append(el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: e => { e.currentTarget.parentNode.remove(); lam(); } }, 'Câu tiếp')));
      S.qua = Math.max(S.qua, i + 1); luu();
      the.append(el('div', { class: 'giai sen', html: '<b>Mang theo:</b> ' + MANG[i] }), el('div', { class: 'hang' },
        el('button', { class: 'nut', type: 'button', onclick: () => i < 6 ? da(i + 1) : xep() }, i < 6 ? 'Bước sang hòn đá ' + (i + 2) : 'Lên bờ'),
        el('a', { class: 'nut vien', href: '../hoc-phap/tu-buoc.html' }, 'Đọc lại bước này')));
    });
  };
  lam();
}
function xep() {
  M.innerHTML = ''; window.scrollTo(0, 0);
  M.append(suoi(7), el('h1', { text: 'Bảy điều mang theo' }), el('p', { text: 'Chạm lần lượt theo đúng thứ tự bảy bước, từ bước 1 tới bước 7.' }));
  const box = el('div', { class: 'xep' }), loi = el('div', { 'aria-live': 'polite' }); let n = 0, sai = 0;
  tron(MANG.map((t, k) => [t, k])).forEach(([t, k]) => {
    const b = el('button', { type: 'button', onclick: () => {
      if (b.classList.contains('da')) return;
      if (k === n) { b.classList.add('da'); b.prepend(el('span', { class: 'so', text: n + 1 + '.' })); n++; loi.innerHTML = '';
        if (n === 7) { KHO.ghi('lt-xong', KHO.doc('lt-xong', 0) + 1);
          loi.append(el('div', { class: 'the hien' }, el('h2', { text: 'Qua suối rồi.' }), el('p', { text: sai ? `Xếp xong, nhầm ${sai} lần. Không sao, đi từng bậc mà.` : 'Xếp đúng cả bảy, không nhầm lần nào.' }),
            el('p', { class: 'nhat', text: 'Chọn một điều trong bảy điều này để mang theo hôm nay. Muốn tập kỹ hơn, thử trò Văn, Tư, Tu.' }),
            el('div', { class: 'hang' }, el('a', { class: 'nut', href: 'van-tu-tu.html' }, 'Sang Văn, Tư, Tu'), el('button', { class: 'nut vien', type: 'button', onclick: () => { S = { qua: 0 }; luu(); moDau(); } }, 'Đi lại từ đầu')))); cuon(loi); }
      } else { sai++; loi.innerHTML = ''; loi.append(el('div', { class: 'giai sen', text: `Điều này thuộc bước ${k + 1}. Bước ${n + 1} là: ${BUOC[n].ten}.` })); }
    } }, t);
    box.append(b);
  });
  M.append(box, loi);
}
moDau();
