/* Theo dấu chân Đức Phật: đi lại mười hai chặng đời Ngài (theo bài Cuộc đời Đức Phật). Mỗi chặng một hai câu hỏi:
   Ngài ở đâu, đã làm gì, đã nghĩ gì. Chọn sai thì đọc lời giải rồi chọn lại, không bị trừ gì. */
const M = $('#tro');
const SH = '<span class="nhan">Sử học</span>', LK = '<span class="nhan sen">Lời kinh kể</span>', TL = '<span class="nhan">Soi bằng tâm lý</span>';
const CHANG = [
 { ten: 'Một con người, một vùng đất', q: [{ h: 'Đức Phật sinh ra ở đâu?', chon: [
   ['Lâm Tỳ Ni (Lumbini), vùng giáp ranh Nepal và Ấn Độ ngày nay', 1, `${SH} Năm 249 trước Công nguyên, vua A Dục dựng một trụ đá ở Lâm Tỳ Ni, khắc chữ ghi đây là nơi Đức Phật đản sinh. Đó là một trong những bằng chứng khảo cổ sớm nhất. Ngài tên Siddhattha (Tất Đạt Đa), họ Gotama, dòng tộc Sakya (Thích Ca).`],
   ['Bồ Đề Đạo Tràng (Bodh Gaya)', 0, 'Bồ Đề Đạo Tràng là nơi Ngài thành đạo, khoảng ba mươi lăm năm sau. Chặng ấy còn ở phía trước.'],
   ['Câu Thi Na (Kusinara)', 0, 'Câu Thi Na là nơi Ngài nhập diệt năm tám mươi tuổi, chặng cuối của con đường.']] }] },
 { ten: 'Hoàng tử và nỗi bất an', q: [{ h: 'Sống đủ đầy với ba lâu đài cho ba mùa, áo lụa tốt, thái tử đã nghĩ gì?', chon: [
   ['Người đời thấy người khác già, bệnh, chết thì ghê sợ, mà quên rằng chính mình cũng sẽ như vậy', 1, `${LK} Ngài kể lại trong kinh Sukhamala (Tăng Chi Bộ, AN 3.38): nghĩ thấu điều đó, niềm say sưa với tuổi trẻ, sức khoẻ và sự sống trong Ngài tắt hẳn. ${TL} Sung sướng thêm bao nhiêu rồi người ta cũng quen, tâm lý học gọi là thích nghi khoái lạc.`],
   ['Mình sung sướng thế này là đủ, không cần nghĩ gì thêm', 0, 'Ngược lại: chính giữa nhung lụa, Ngài lại thấy bất an. Nỗi bất an ấy là điểm khởi đầu.'],
   ['Phải giàu mạnh hơn nữa thì lòng mới yên', 0, 'Ngài đã có gần như mọi thứ mà lòng vẫn chưa yên. Vì vậy Ngài không tìm thêm của cải.']] }] },
 { ten: 'Bốn cảnh và câu hỏi lớn', q: [{ h: 'Theo câu chuyện quen thuộc, bốn lần ra khỏi cung, thái tử đã thấy gì?', chon: [
   ['Một người già, một người bệnh, một xác chết và một vị tu sĩ thanh thản', 1, `${LK} Trong kinh tạng Pali, chuyện bốn cảnh được kể về một vị Phật quá khứ (kinh Đại Bổn, DN 14), về sau mới gắn vào đời Đức Phật Thích Ca. ${TL} Dù là chuyện thật hay cách kể, ý nghĩa vẫn rõ: an vui không đến từ việc né tránh nỗi khổ, mà từ việc dám nhìn thẳng vào nó.`],
   ['Bốn vị thần hiện ra chỉ đường', 0, 'Không có vị thần nào trong cảnh này. Đó là bốn cảnh rất đời thường mà ai cũng từng gặp.'],
   ['Bốn kho báu bị chôn giấu', 0, 'Không phải kho báu. Bốn cảnh ấy là già, bệnh, chết và một người tu thanh thản.']] }] },
 { ten: 'Ra đi', q: [{ h: 'Truyền thống kể rằng thái tử rời nhà đi tìm câu trả lời năm bao nhiêu tuổi?', chon: [
   ['Hai mươi chín tuổi', 1, `${LK} Ngài kể (kinh Thánh Cầu, MN 26): khi tóc còn đen, đang tuổi thanh xuân, Ngài cạo tóc, đắp áo, ra đi dù cha mẹ khóc. Về sau Ngài trở về thăm nhà; vợ, con và dì của Ngài đều theo học. Ngài cũng dạy rất nhiều người tu tại gia.`],
   ['Mười chín tuổi', 0, 'Sớm hơn mười năm so với điều truyền thống kể.'],
   ['Ba mươi lăm tuổi', 0, 'Ba mươi lăm là tuổi Ngài thành đạo dưới cội bồ đề, sau sáu năm tìm kiếm.']] }] },
 { ten: 'Học với các thầy giỏi nhất', q: [{ h: 'Đạt tới tầng thiền cao nhất và được hai vị thầy mời ở lại cùng dạy, Ngài đã làm gì?', chon: [
   ['Từ chối và ra đi, vì ra khỏi thiền thì phiền não vẫn còn nguyên', 1, `${LK} Hai vị thầy là Alara Kalama và Uddaka Ramaputta (MN 26). ${TL} Phép thử của Ngài vẫn dùng được hôm nay: sau một trải nghiệm thật mạnh, đời sống thường ngày của mình có bớt tham, bớt giận, bớt mê không?`],
   ['Nhận lời, ở lại làm thầy vì đã có danh, có học trò', 0, 'Danh và học trò đều có sẵn, nhưng Ngài tự hỏi thẳng: mình đã hết khổ chưa? Câu trả lời là chưa.'],
   ['Lập ngay một giáo phái riêng', 0, 'Ngài chưa dạy ai cả. Ngài còn đang đi tìm.']] }] },
 { ten: 'Sáu năm hành xác', q: [{ h: 'Sau sáu năm ép xác tới mức sờ bụng chạm cả xương sống, Ngài nhận ra điều gì?', chon: [
   ['Hành hạ thân không đưa tới trí tuệ vượt thoát', 1, `${LK} Kinh Đại Saccaka (MN 36). ${TL} Thí nghiệm nhịn đói Minnesota (1944–1945): người bị bỏ đói trở nên cáu bẳn, lo âu, khó tập trung. Bộ óc bị bỏ đói không phải bộ óc sáng suốt. Ai hứa phải chịu khổ thật nhiều hay đóng thật nhiều tiền mới "chuyển nghiệp" thì nên dừng lại mà xét.`],
   ['Phải khổ hạnh thêm nữa mới đủ', 0, 'Ngài đã khổ hạnh hơn bất kỳ ai, và thấy chính con đường ấy không đúng.'],
   ['Giác ngộ là điều không thể', 0, 'Ngài không bỏ cuộc. Ngài chỉ bỏ một lối đi sai.']] }] },
 { ten: 'Ký ức dưới gốc cây hồng táo', q: [{ h: 'Giữa lúc bế tắc, điều gì mở lối cho Ngài?', chon: [
   ['Ký ức thuở nhỏ: ngồi dưới gốc cây hồng táo, tâm tự lắng xuống, an vui mà không cần cố gắng', 1, `${LK} MN 36. Ngài ăn uống trở lại, cô Sujata dâng bát cơm sữa, năm người bạn tu tưởng Ngài bỏ cuộc nên bỏ đi. ${TL} Con đường ở giữa hai cực, hưởng thụ và hành xác, gọi là Trung đạo. Bình an không phải thứ phải mua ở đâu xa.`],
   ['Lời mách bảo của một vị thầy mới', 0, 'Không phải thầy nào cả. Cái mầm ấy có sẵn trong ký ức của chính Ngài.'],
   ['Một giấc mơ báo trước', 0, 'Không phải giấc mơ. Đó là một kỷ niệm rất thật, rất bình thường của một đứa trẻ.']] }] },
 { ten: 'Đêm dưới cội bồ đề', q: [{ h: 'Kinh kể Ma vương kéo quân tới quấy phá đêm thành đạo. "Quân Ma" ấy là gì?', chon: [
   ['Ham muốn, chán nản, sợ hãi, nghi ngờ, danh lợi, tự cao: những thứ rất quen trong lòng người', 1, `${LK} Kinh Tinh Cần (Kinh Tập, Sn 3.2) gọi tên từng đạo quân. Lúc sao mai mọc, Ngài giác ngộ, thành Phật, nghĩa là "người đã tỉnh thức". ${SH} Nơi ấy là Bồ Đề Đạo Tràng, nay là di sản thế giới UNESCO; truyền thống kể Ngài khoảng ba mươi lăm tuổi.`],
   ['Một đội quỷ thần cầm vũ khí thật', 0, 'Đọc kỹ danh sách quân Ma, ta thấy toàn là những thứ ở trong lòng người, không phải ở bên ngoài.'],
   ['Binh lính của vua cha tới bắt về', 0, 'Không có binh lính nào. Trận chiến đêm ấy diễn ra trong tâm.']] }] },
 { ten: 'Do dự, rồi lên đường dạy', q: [
   { h: 'Sau khi giác ngộ, Ngài do dự không biết ai hiểu nổi. Ngài nhìn thế gian như hình ảnh gì, rồi quyết định đi dạy?', chon: [
   ['Một hồ sen: có búp còn chìm, có búp sắp nhô khỏi mặt nước', 1, `${LK} MN 26. ${TL} Không ai bị coi là hết hy vọng, mỗi người chỉ đang ở một độ cao khác nhau so với mặt nước.`],
   ['Một biển lửa không lối thoát', 0, 'Nếu thấy thế gian là biển lửa không lối thoát, Ngài đã không đi dạy.'],
   ['Một con đường cụt', 0, 'Ngài thấy có người "bụi trong mắt ít", sẽ hiểu được. Con đường không cụt.']] },
   { h: 'Bài giảng đầu tiên ở Vườn Nai (Sarnath) nói về điều gì?', chon: [
   ['Trung đạo và Bốn sự thật: có khổ, khổ có nguyên nhân, khổ chấm dứt được, và có con đường tám nhánh', 1, `${LK} Kinh Chuyển Pháp Luân (SN 56.11). Ông Kondanna (Kiều Trần Như) hiểu ra ngay. ${TL} Giống cách một thầy thuốc làm việc: chẩn đoán, tìm nguyên nhân, biết bệnh chữa được, rồi kê phương thuốc.`],
   ['Cách cầu xin để được ban phước', 0, 'Bài giảng đầu không dạy cầu xin. Nó dạy nhìn thẳng vào khổ và nguyên nhân của khổ.'],
   ['Luật lệ dành cho vua chúa', 0, 'Người nghe đầu tiên là năm người bạn tu, không phải vua chúa.']] }] },
 { ten: 'Bốn mươi lăm năm đi giữa đời', q: [
   { h: 'Dân làng Kalama bối rối vì quá nhiều thầy, ai cũng khen mình chê người. Ngài khuyên gì?', chon: [
   ['Đừng tin chỉ vì truyền thống, kinh sách hay người nói có uy tín; tự xét điều gì làm tăng tham, sân, si thì bỏ', 1, `${LK} Kinh Kalama (AN 3.65). Ngài không bao giờ bảo ai phải tin Ngài trước. Ngài mời người ta tự thử.`],
   ['Hãy theo thầy nào đông người theo nhất', 0, 'Đông người theo không phải là lý do để tin. Đó là một trong những điều Ngài dặn nên tự xét lại.'],
   ['Hãy tin Ta, vì Ta là Phật', 0, 'Ngài dặn đừng tin chỉ vì "đây là thầy của ta", kể cả với chính Ngài.']] },
   { h: 'Bà Kisa Gotami ôm đứa con đã mất đi khắp nơi xin thuốc. Ngài đã làm gì?', chon: [
   ['Bảo bà đi xin ít hạt cải ở nhà nào chưa từng có người chết, để bà tự thấy', 1, `${LK} Chuyện kể trong chú giải và Trưởng Lão Ni Kệ. Đi hết làng, bà hiểu mất mát là điều ai cũng trải qua, và buông được. ${TL} Ngài không giảng, không hứa hồi sinh, Ngài để bà tự đi và tự thấy.`],
   ['Làm phép cho đứa trẻ sống lại', 0, 'Ngài không làm phép, cũng không hứa điều không thể.'],
   ['Giảng cho bà một bài thật dài về vô thường', 0, 'Một người mẹ đang đau không cần bài giảng dài. Ngài chọn cách để bà tự thấy.']] }] },
 { ten: 'Lời cuối: tự thắp đuốc', q: [{ h: 'Khi ông Ananda buồn bã hỏi rồi đây biết nương tựa vào ai, Ngài dặn gì?', chon: [
   ['Hãy tự mình làm hòn đảo, làm ngọn đèn cho chính mình, nương tựa nơi giáo pháp', 1, `${LK} Kinh Đại Bát Niết Bàn (DN 16). Ngài nhập diệt ở Câu Thi Na năm tám mươi tuổi, còn dặn đừng để ai trách người thợ rèn Cunda. Lời cuối: mọi thứ do duyên hợp đều sẽ tan rã, hãy tinh tấn, đừng buông lơi.`],
   ['Hãy tìm một vị thầy có phép lạ mà theo', 0, 'Ngược lại, Ngài không chỉ định ai để mọi người phục tùng.'],
   ['Hãy thờ Ta thật trang trọng là đủ', 0, 'Một người thầy chân chính làm cho học trò tự đứng vững, không phải ngày càng cần thầy hơn.']] }] },
 { ten: 'Vậy con đường ấy là gì?', q: [{ h: 'Nhìn lại cả cuộc đời Ngài, con đường ấy cần điều gì?', chon: [
   ['Một cách sống: nhìn thẳng nỗi khổ, bỏ hai cực, lắng tâm, quan sát, buông chỗ bám víu, rồi giúp người', 1, 'Không có bước nào cần thần thông, không có bước nào cần tiền. Mỗi bước đều bắt đầu được ngay hôm nay, ở chính chỗ mình đang đứng.'],
   ['Thần thông và phép lạ', 0, 'Suốt đời Ngài, không chặng nào cần đến thần thông.'],
   ['Thật nhiều tiền cúng dường', 0, 'Không có bước nào cần tiền. Không ai bán được sự bình an.']] }] }
];
const st = document.createElement('style');
st.textContent = `.duong{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0 6px}
.duong button{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--vien);background:var(--the);font-size:.85rem;padding:0}
.duong button.da{background:var(--reu2);border-color:var(--reu)}.duong button.nay{border-color:var(--sen);box-shadow:0 0 0 3px var(--sen2)}
.chan{font-size:1.6rem;text-align:center;letter-spacing:6px;opacity:.85}`;
document.head.append(st);
let S = KHO.doc('dc', { xong: [], dau: 0 });
function luu() { KHO.ghi('dc', S); }
function duong(i) {
  return el('div', { class: 'duong', 'aria-label': 'Mười hai chặng' }, CHANG.map((c, k) => el('button', { type: 'button', title: c.ten, class: (S.xong.includes(k) ? 'da' : '') + (k === i ? ' nay' : ''),
    onclick: () => chang(k) }, S.xong.includes(k) ? '👣' : String(k + 1))));
}
function moDau() {
  M.innerHTML = '';
  const tiep = CHANG.findIndex((_, k) => !S.xong.includes(k));
  M.append(el('h1', { text: 'Theo dấu chân Đức Phật' }), duong(-1),
    el('div', { class: 'the', html: `<p>Đi lại mười hai chặng đời của một con người có thật, sống ở miền bắc Ấn Độ khoảng hai mươi lăm thế kỷ trước. Ở mỗi chặng, bạn đoán xem Ngài ở đâu, đã làm gì, đã nghĩ gì.</p>
<p>Chọn sai cũng không sao: đọc lời giải rồi chọn lại. Mỗi lời giải có nhãn <span class="nhan">Sử học</span> (có bằng chứng), <span class="nhan sen">Lời kinh kể</span> (ghi trong kinh, có thể đã được tô vẽ) hoặc <span class="nhan">Soi bằng tâm lý</span> (cách hiểu ngày nay).</p>` + (S.xong.length ? `<p class="nhat">Bạn đã đi ${S.xong.length}/12 chặng.</p>` : '') }),
    el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: () => chang(tiep < 0 ? 0 : tiep) }, tiep <= 0 ? (S.xong.length ? 'Đi lại từ đầu' : 'Lên đường') : 'Đi tiếp chặng ' + (tiep + 1)),
      S.xong.length ? el('button', { class: 'nut vien', type: 'button', onclick: () => { S = { xong: [], dau: 0 }; luu(); moDau(); } }, 'Xoá tiến độ') : null),
    el('p', { class: 'nguon', html: 'Nội dung theo bài <a href="../hoc-phap/cuoc-doi-duc-phat.html">Cuộc đời Đức Phật dưới ánh sáng khoa học và tâm lý</a>. Kinh dẫn theo ký hiệu Kinh tạng Pali (MN Trung Bộ, DN Trường Bộ, SN Tương Ưng Bộ, AN Tăng Chi Bộ, Sn Kinh Tập).' }));
}
function chang(i) {
  const c = CHANG[i]; M.innerHTML = '';
  M.append(duong(i), el('p', { class: 'nhat', style: 'text-align:center;margin:0', text: `Chặng ${i + 1}/12` }), el('h1', { text: c.ten, style: 'text-align:center' }));
  let k = 0, dau = true;
  const lam = () => {
    const q = c.q[k], the = el('div', { class: 'the hien' }, el('h2', { text: q.h }));
    M.append(the); if (k) cuon(the);
    hoi(the, { chon: q.chon.map(([t, ok, g]) => [t, !!ok, g]) }, lanDau => {
      dau = dau && lanDau; k++;
      if (k < c.q.length) return the.append(el('div', { class: 'hang' }, el('button', { class: 'nut', type: 'button', onclick: e => { e.currentTarget.parentNode.remove(); lam(); } }, 'Câu tiếp')));
      if (!S.xong.includes(i)) { S.xong.push(i); if (dau) S.dau++; luu(); }
      const sau = CHANG.findIndex((_, j) => j > i && !S.xong.includes(j)), con = CHANG.findIndex((_, j) => !S.xong.includes(j));
      const toi = sau >= 0 ? sau : con;
      the.append(el('p', { class: 'chan', 'aria-hidden': 'true', text: '👣' }), el('div', { class: 'hang' },
        toi >= 0 ? el('button', { class: 'nut', type: 'button', onclick: () => chang(toi) }, 'Sang chặng ' + (toi + 1)) : el('button', { class: 'nut', type: 'button', onclick: ket }, 'Về đích'),
        el('a', { class: 'nut vien', href: '../hoc-phap/cuoc-doi-duc-phat.html' }, 'Đọc chặng này')));
    });
  };
  lam(); window.scrollTo(0, 0);
}
function ket() {
  M.innerHTML = '';
  const tong = CHANG.reduce((a, c) => a + c.q.length, 0);
  M.append(el('h1', { text: 'Bạn đã đi hết mười hai chặng' }), duong(-1),
    el('div', { class: 'the hien' }, el('p', { text: 'Từ một câu hỏi thật về già, bệnh, chết, tới lời dặn cuối cùng: hãy tự thắp đuốc lên mà đi.' }),
      el('p', { class: 'nhat', text: `Số chặng trả lời đúng ngay lần đầu: ${S.dau}/12 (cả hành trình có ${tong} câu hỏi).` }),
      el('p', { text: 'Bảy bước Ngài đã đi: dám nhìn thẳng nỗi khổ; tự hỏi mình thật sự tìm gì; bỏ cả hai cực; lắng tâm bằng một thân khoẻ vừa đủ; quan sát tâm để thấy khổ sinh ra từ đâu; buông chỗ bám víu; đem điều mình thấy giúp người theo cách họ tự thấy được.' })),
    el('div', { class: 'hang' }, el('a', { class: 'nut', href: 'lo-trinh.html' }, 'Sang trò Bảy hòn đá qua suối'), el('button', { class: 'nut vien', type: 'button', onclick: () => { S = { xong: [], dau: 0 }; luu(); moDau(); } }, 'Đi lại từ đầu')));
}
moDau();
