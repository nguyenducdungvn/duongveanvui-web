/* Văn, Tư, Tu: mỗi lượt một lời dạy. Văn: đọc và điền chữ còn thiếu. Tư: nghĩ xem chuyện nào đúng với lời dạy.
   Tu: chọn một việc nhỏ để làm. Lần sau mở trò, hỏi lại để tự kiểm chứng. Rồi lại vòng về Văn. */
const M = $('#tro');
const BAI = [
 { ten: 'Mũi tên thứ hai', nguon: 'Kinh Mũi Tên, SN 36.6',
   van: 'Khi gặp chuyện đau, người thường trúng hai mũi tên: mũi thứ nhất là cái đau thật; mũi thứ hai là nỗi lo, nỗi giận, nỗi oán mà chính mình [tự bắn thêm] vào. Người tỉnh thức vẫn đau, nhưng không tự bắn mũi thứ hai.', sai: ['người khác bắn', 'số phận bắn'],
   tu: { h: 'Chuyện nào là mũi tên thứ hai?', chon: [['Đau răng, rồi cả đêm lên mạng đọc, tin chắc mình mắc bệnh nặng', 1, 'Cái đau răng là thật. Cả đêm tự vẽ bệnh nặng là mũi tên mình bắn thêm.'], ['Bị đau răng', 0, 'Đây là mũi tên thứ nhất: cái đau thật, không ai tránh được.'], ['Đặt lịch đi khám răng', 0, 'Đây là cách đáp lại tỉnh táo, không phải mũi tên.']] },
   viec: ['Hôm nay khi có chuyện bực, hỏi nhỏ: đây là mũi thứ nhất hay mũi thứ hai?', 'Tối nay kể lại một chuyện bực trong ngày bằng đúng sự việc, không thêm tính từ.', 'Khi lo, viết ra giấy điều thật sự đã xảy ra, tách khỏi điều mình đang tưởng tượng.'] },
 { ten: 'Đặt cái bị rác xuống', nguon: 'Tự mình bước, bước 2',
   van: 'Tâm ta như một cái bị. Bước này có hai việc: không [hốt rác] về nhà, và không xả rác ra đường. Cùng với đó là sống ít muốn, biết đủ.', sai: ['quét nhà', 'mang quà'],
   tu: { h: 'Việc nào là "xả rác ra đường"?', chon: [['Kể lại cho người thứ ba một lời chê mình vừa nghe được', 1, 'Rác nhặt về rồi đem rải tiếp cho người khác.'], ['Bỏ qua một bình luận khó nghe', 0, 'Đây là không hốt rác về nhà. Tốt rồi.'], ['Tắt điện thoại đi ngủ sớm', 0, 'Việc này chẳng xả rác cho ai.']] },
   viec: ['Tối nay đếm xem hôm nay mình nhặt mấy món rác. Không tự trách, chỉ đếm.', 'Trước khi mở một tin, hỏi: nó có giúp gì cho mình hay ai không?', 'Một ngày không kể chuyện xấu của ai.'] },
 { ten: 'Anh Phiên Dịch', nguon: 'Tự mình bước, bước 3 (căn, trần, thức)',
   van: 'Phiền não không nằm ở cánh cửa hay vị khách, mà ở chỗ ta [tin ngay] bản dịch và chạy theo nó.', sai: ['quên mất', 'đóng cửa'],
   tu: { h: 'Câu nào là sự việc, chưa qua bản dịch?', chon: [['"Bạn ấy chưa trả lời tin nhắn từ sáng."', 1, 'Đúng, chỉ là sự việc. "Bạn ấy coi thường mình" mới là bản dịch.'], ['"Bạn ấy coi thường mình."', 0, 'Đây là bản dịch của anh Phiên Dịch.'], ['"Chắc bạn ấy giận mình rồi."', 0, 'Đây cũng là bản dịch, chưa chắc đúng.']] },
   viec: ['Khi cảm xúc dâng lên, hỏi ba câu: cửa nào, khách nào, anh Phiên Dịch đang dịch gì?', 'Mỗi tối ghi một sự việc trong ngày và bản dịch mình đã gán cho nó.', 'Dừng một nhịp trước khi gán nhãn tốt xấu cho một lời nói.'] },
 { ten: 'An và Ổn', nguon: 'Tự mình bước, bước 4',
   van: 'An là ở bên trong: đừng tự vẽ thêm chuyện trong đầu. Ổn là ở bên ngoài: đừng đòi người khác và mọi việc phải [theo ý mình].', sai: ['thật nhanh', 'hoàn hảo'],
   tu: { h: 'Ai đang giữ được chữ "ổn"?', chon: [['Người mẹ để con tự chọn màu áo, dù mình không thích màu đó', 1, 'Người và đời không phải vật sở hữu của ta.'], ['Người bắt đồng nghiệp làm đúng từng bước theo cách của mình', 0, 'Đây là đòi mọi việc phải theo ý mình.'], ['Người ép cả nhà ăn đúng món mình thích', 0, 'Đây cũng là đòi mọi người theo ý mình.']] },
   viec: ['Ngồi yên năm phút, chỉ biết hơi thở vào ra.', 'Khi bất an, dừng ba hơi thở và hỏi: mình đang đòi điều gì phải theo ý mình?', 'Để một việc nhỏ hôm nay diễn ra theo ý người khác.'] },
 { ten: 'Gọi tên sợi dây', nguon: 'Tự mình bước, bước 5 (kiết sử)',
   van: 'Năm sợi dây quen thuộc: tham, sân, si, mạn, nghi. Mỗi lần nó kéo, gọi đúng tên: "À, tham đây". Gọi đúng tên sợi dây là đã [bớt bị kéo].', sai: ['đứt hẳn', 'có lỗi'],
   tu: { h: 'Cách nào đúng với lời dạy này?', chon: [['Thấy cơn giận lên, nói thầm: "À, sân đây"', 1, 'Chỉ gọi tên thôi, chưa cần sửa.'], ['Tự mắng mình vì còn giận', 0, 'Mắng mình là thêm một sợi dây nữa.'], ['Giả vờ như mình không giận', 0, 'Giả vờ thì không thấy được sợi dây.']] },
   viec: ['Chọn một sợi dây mạnh nhất của mình. Mỗi lần nó kéo, gọi đúng tên.', 'Tối nay ghi lại: hôm nay sợi dây nào kéo mình nhiều nhất?', 'Một lần trong ngày, khi muốn so hơn thua, chỉ nhận ra rồi thôi.'] },
 { ten: 'Sợi dây hay con rắn', nguon: 'Tự mình bước, bước 6 (Tứ niệm xứ, MN 10)',
   van: 'Đêm cúp điện, ta tưởng sợi dây phơi đồ là con rắn. Không cần đánh, không cần đuổi, chỉ cần [ánh sáng].', sai: ['cây gậy', 'người giúp'],
   tu: { h: 'Soi đèn đúng cách là gì?', chon: [['Thấy mình đang lo, nhìn nỗi lo như nhìn mây trôi, không mắng mình', 1, 'Đèn chỉ soi, đèn không mắng.'], ['Thấy mình đang lo, tự trách sao mình yếu đuối', 0, 'Đây là biến quan sát thành phán xét, cạm bẫy của bước này.'], ['Thấy lo thì bật nhạc thật to cho quên', 0, 'Né đi thì con rắn vẫn còn trong góc tối.']] },
   viec: ['Ngồi vài phút, lần lượt nhìn thân, cảm giác, tâm trạng và điều mình đang "chắc chắn".', 'Ăn một bữa, chú ý vị và cảm giác của từng miếng.', 'Khi đi bộ, giữ một phần chú ý ở bước chân.'] },
 { ten: 'Lời khuyên cho dân làng Kalama', nguon: 'Kinh Kalama, AN 3.65',
   van: 'Đừng tin chỉ vì truyền thống, vì kinh sách, vì người nói có uy tín. Điều gì làm tăng tham, sân, si và gây hại thì [bỏ]; điều gì đem lại lợi ích, an lạc thì theo.', sai: ['giữ', 'giấu'],
   tu: { h: 'Nghe một lời dạy mới, làm theo tinh thần Kalama là:', chon: [['Thử áp dụng một thời gian, xem tham, sân, si trong mình có bớt không', 1, 'Đến để mà thấy: không đòi tin trước, mời tự xem.'], ['Tin ngay vì người nói rất nổi tiếng', 0, 'Uy tín của người nói không phải lý do để tin.'], ['Gạt đi ngay vì nghe lạ tai', 0, 'Gạt đi khi chưa xét cũng không đúng tinh thần ấy.']] },
   viec: ['Chọn một lời khuyên mình hay nghe, thử áp dụng một tuần rồi tự xem kết quả.', 'Trước khi chia sẻ một lời "thầy dạy" trên mạng, tìm lại nguồn gốc của nó.', 'Soi một lời kêu gọi đáng ngờ bằng Kính chiếu yêu trên trang này.'] },
 { ten: 'Lối ở giữa', nguon: 'Cuộc đời Đức Phật, chặng 7 (MN 36)',
   van: 'Con đường không ở chỗ hưởng thụ thật nhiều, cũng không ở chỗ hành hạ bản thân thật nhiều, mà ở [khoảng giữa]: một thân khoẻ vừa đủ và một tâm lắng dịu.', sai: ['nơi xa', 'trên núi'],
   tu: { h: 'Lối sống nào gần với Trung đạo?', chon: [['Ngủ đủ, ăn vừa, làm việc chăm mà biết nghỉ', 1, 'Thân khoẻ vừa đủ thì tâm mới sáng.'], ['Nhịn ăn ba ngày cho tâm trong sạch', 0, 'Đức Phật đã thử ép xác sáu năm và thấy không đưa tới trí tuệ.'], ['Muốn gì mua nấy cho sướng', 0, 'Đây là cực thứ nhất, như thời làm thái tử.']] },
   viec: ['Tối nay đi ngủ sớm hơn ba mươi phút.', 'Ăn một bữa thật chậm, vừa đủ no.', 'Chọn một việc đang làm quá sức và bớt đi một chút.'] },
 { ten: 'Văn, Tư, Tu', nguon: 'Kinh Phúng Tụng, DN 33; bài Hai con đường',
   van: 'Nghe cho đúng, nghĩ cho thấu, rồi đem vào đời sống. Chỉ khi một thói quen xấu [thôi khởi lên] trong mình, mới gọi là đã tu thật, chứ không phải khi mình nói hay về nó.', sai: ['được kể ra', 'được ghi lại'],
   tu: { h: 'Ai đang "tu" thật?', chon: [['Người trước hay cáu, nay gặp chuyện cũ thì cơn cáu nhỏ đi', 1, 'Đo kết quả bằng điều xảy ra bên trong.'], ['Người thuộc nhiều kinh, nói rất hay', 0, 'Nói hay mới là Văn. Chưa chắc đã tới Tu.'], ['Người đi được nhiều chùa nhất', 0, 'Đi nhiều nơi không đo được tâm bớt tham, giận, mê.']] },
   viec: ['Chọn một thói quen nhỏ muốn đổi, mỗi tối ghi lại một dòng trong một tuần.', 'Đọc chậm một đoạn ngắn trong bài học, rồi tự nói lại bằng lời của mình.', 'Hỏi một câu khi đọc: điều này có thấy trong đời mình không?'] }
];
const st = document.createElement('style');
st.textContent = `.vong{display:flex;justify-content:center;gap:6px;margin:6px 0 2px;font-size:.85rem}
.vong span{padding:4px 12px;border-radius:999px;background:var(--vien);color:var(--nhat)}.vong span.nay{background:var(--reu);color:#fff}.vong span.da{background:var(--reu2);color:var(--reu)}
@media (prefers-color-scheme:dark){.vong span.nay{color:#10180F}}
.doan{font-family:var(--serif);font-size:1.12rem;line-height:1.7}.trong{display:inline-block;min-width:90px;border-bottom:2px dashed var(--sen);color:var(--sen);text-align:center;font-weight:600}
.bai{display:grid;gap:8px;margin-top:10px}.bai button{text-align:left;padding:10px 14px;border-radius:12px;border:1.5px solid var(--vien);background:var(--the);display:flex;justify-content:space-between;gap:10px}
.bai button small{color:var(--nhat)}`;
document.head.append(st);
let S = KHO.doc('vtt', { xong: [], so: [] });
const luu = () => KHO.ghi('vtt', S);
const vong = n => el('div', { class: 'vong' }, ['Văn', 'Tư', 'Tu', 'Kiểm chứng'].map((t, k) => el('span', { class: k < n ? 'da' : k === n ? 'nay' : '' }, t)));
function moDau() {
  M.innerHTML = ''; window.scrollTo(0, 0);
  const cho = S.so.find(x => !x.kq && x.d !== ngayNay());
  M.append(el('h1', { text: 'Văn, Tư, Tu' }), vong(-1),
    el('div', { class: 'the', html: `<p>Người xưa học theo ba bước: <b>Văn</b> là nghe, đọc cho đúng; <b>Tư</b> là suy nghĩ cho thấu; <b>Tu</b> là đem vào đời sống. Rồi tự <b>kiểm chứng</b>: mình có bớt giận, bớt sợ, bớt ham không?</p>
<p>Mỗi lượt chơi là một lời dạy đi qua đủ ba bước. Việc nhỏ bạn chọn ở bước Tu sẽ được hỏi lại vào lần sau bạn mở trò.</p>` }));
  if (cho) { kiem(cho); return; }
  const list = el('div', { class: 'bai' });
  BAI.forEach((b, k) => list.append(el('button', { type: 'button', onclick: () => van(k) }, el('span', { text: b.ten }), el('small', { text: S.xong.includes(k) ? '✓ đã học' : b.nguon }))));
  const chua = BAI.map((_, k) => k).filter(k => !S.xong.includes(k));
  M.append(el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => van((chua.length ? tron(chua) : tron(BAI.map((_, k) => k)))[0]) }, 'Bốc một lời dạy')),
    el('h2', { class: 'nhom', text: 'Hoặc chọn một lời dạy' }), list);
  if (S.so.length) {
    const d = el('details', { class: 'the' }, el('summary', { text: `Sổ tu của bạn (${S.so.length})` }));
    S.so.slice(0, 20).forEach(x => d.append(el('p', {}, el('span', { class: 'nhat', text: x.d + ' · ' + x.bai }), el('br'), x.viec, x.kq ? el('span', { class: 'nhan', style: 'margin-left:6px', text: { nhe: 'thấy nhẹ hơn', chua: 'chưa thấy khác', khong: 'chưa làm' }[x.kq] }) : el('span', { class: 'nhan sen', style: 'margin-left:6px', text: 'đang làm' }))));
    M.append(d);
  }
  M.append(el('p', { class: 'nguon', html: 'Văn, Tư, Tu theo kinh Phúng Tụng (DN 33) và bài <a href="../hoc-phap/hai-con-duong.html">Hai con đường, và cách học theo Văn, Tư, Tu</a>. Các lời dạy lấy từ phần Học Phật pháp của trang, viết lại theo tinh thần Giáo Pháp Nhập Môn (lytu.vn).' }));
}
function kiem(x) {
  M.querySelector('.vong').replaceWith(vong(3));
  const the = el('div', { class: 'the hien' }, el('p', { class: 'nhat', text: 'Kiểm chứng · ' + x.bai }), el('h2', { text: 'Lần trước bạn đã chọn:' }), el('p', { class: 'doan', text: x.viec }), el('p', { text: 'Bạn đã làm chưa, và thấy thế nào?' }));
  const tra = { nhe: 'Tốt quá. Đó là bằng chứng của chính bạn, không cần ai xác nhận. Giữ việc ấy thêm vài hôm nữa nhé.', chua: 'Bình thường thôi. Nhiều việc cần làm đều một thời gian mới thấy. Quay lại bước Văn, đọc lại lời dạy, rồi thử tiếp.', khong: 'Không sao cả. Chọn một việc nhỏ hơn nữa cũng được. Đi từng bậc mà.' };
  const box = el('div', { class: 'chon' });
  [['nhe', 'Đã làm, thấy nhẹ hơn'], ['chua', 'Đã làm, chưa thấy khác gì'], ['khong', 'Chưa làm được']].forEach(([k, t]) => box.append(el('button', { type: 'button', onclick: () => {
    x.kq = k; luu(); box.querySelectorAll('button').forEach(b => b.disabled = true);
    the.append(el('div', { class: 'giai', text: tra[k] }), el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: moDau }, 'Sang lời dạy mới')));
  } }, t)));
  the.append(box); M.append(the);
}
function van(i) {
  const b = BAI[i]; M.innerHTML = ''; window.scrollTo(0, 0);
  const [truoc, dung, sau] = b.van.split(/\[|\]/);
  M.append(vong(0), el('h1', { text: b.ten }));
  const o = el('span', { class: 'trong', text: '…' });
  const the = el('div', { class: 'the hien' }, el('p', { class: 'nhat', text: 'Văn: đọc chậm, rồi chọn chữ còn thiếu' }), el('p', { class: 'doan' }, truoc, o, sau), el('p', { class: 'nhat', text: 'Nguồn: ' + b.nguon }));
  M.append(the);
  hoi(the, { chon: [[dung, true, 'Đúng rồi.'], ...b.sai.map(s => [s, false, 'Đọc lại câu một lần nữa nhé.'])] }, () => {
    o.textContent = dung;
    the.append(el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => tu(i) }, 'Sang bước Tư')));
  });
}
function tu(i) {
  const b = BAI[i]; M.innerHTML = ''; window.scrollTo(0, 0);
  M.append(vong(1), el('h1', { text: b.ten }));
  const the = el('div', { class: 'the hien' }, el('p', { class: 'nhat', text: 'Tư: nghĩ xem lời dạy ấy hiện ra thế nào trong đời thường' }), el('h2', { text: b.tu.h }));
  M.append(the);
  hoi(the, { chon: b.tu.chon.map(([t, ok, g]) => [t, !!ok, g]) }, () => the.append(el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => thuc(i) }, 'Sang bước Tu'))));
}
function thuc(i) {
  const b = BAI[i]; M.innerHTML = ''; window.scrollTo(0, 0);
  M.append(vong(2), el('h1', { text: b.ten }));
  const the = el('div', { class: 'the hien' }, el('p', { class: 'nhat', text: 'Tu: chọn một việc nhỏ để làm từ hôm nay' }));
  const box = el('div', { class: 'chon' });
  b.viec.forEach(v => box.append(el('button', { type: 'button', onclick: e => {
    box.querySelectorAll('button').forEach(x => x.disabled = true); e.currentTarget.classList.add('dung');
    S.so = S.so.filter(x => x.kq || x.d !== ngayNay()); S.so.unshift({ d: ngayNay(), bai: b.ten, viec: v }); S.so = S.so.slice(0, 40);
    if (!S.xong.includes(i)) S.xong.push(i); luu();
    the.append(el('div', { class: 'giai', html: 'Đã ghi vào sổ tu. <b>Lần sau mở trò, mình sẽ hỏi lại</b> để bạn tự kiểm chứng: có bớt giận, bớt sợ, bớt ham chút nào không. Nếu chưa, quay lại bước Văn.' }),
      el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: moDau }, 'Xong lượt này'), el('a', { class: 'nut vien', href: './' }, 'Trò khác')));
  } }, v)));
  the.append(box); M.append(the);
}
moDau();
