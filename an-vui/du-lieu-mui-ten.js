/* Tình huống cho Mũi tên thứ hai và Ao lắng có mũi tên.
   Mỗi tình huống: t = mũi tên thứ nhất (chuyện xảy đến), c = các cách phản ứng [chữ, loại, chuyện diễn ra tiếp].
   loại 'ne' = né được mũi tên thứ hai; còn lại là tên sợi dây đang kéo: Tham, Sân, Si, Mạn, Nghi. */
const TINH_HUONG = [
 { t: 'Đang chạy xe giờ tan tầm, có người tạt ngang đầu xe bạn, suýt va.', c: [
  ['Rồ ga đuổi theo, bấm còi inh ỏi cho bõ tức.', 'Sân', 'Tim đập thình thịch, suýt va thêm một lần nữa. Người kia đã đi xa, còn cơn giận thì theo bạn về tận nhà.'],
  ['Thở ra một hơi, giảm tốc, giữ khoảng cách.', 'ne', 'Hơi giật mình rồi qua. Mười phút sau bạn đã quên chuyện đó, chỉ còn nhớ cái hoàng hôn trên cầu.'],
  ['Kể lại cho cả nhà nghe ba lần trong bữa tối.', 'Sân', 'Chuyện năm giây kéo dài thành cả buổi tối. Mỗi lần kể lại, người kia trong lời kể lại hư thêm một chút.'] ] },
 { t: 'Bạn đăng một tấm ảnh, cả ngày chỉ có hai lượt thích.', c: [
  ['Mở ra xem lại mười lần, rồi xoá ảnh đi.', 'Mạn', 'Bạn thấy mình thua kém. Thật ra chẳng ai để ý, chỉ mình bạn đang chấm điểm mình.'],
  ['Nghĩ: chắc mọi người ghét mình rồi.', 'Nghi', 'Anh Phiên Dịch trong đầu dịch hai lượt thích thành "bị ghét". Sự việc thì chỉ là hai lượt thích.'],
  ['Cất điện thoại, đi tưới cây.', 'ne', 'Tấm ảnh vẫn đẹp như lúc bạn chụp nó. Niềm vui lúc chụp không cần ai chấm điểm.'] ] },
 { t: 'Sếp nhắc bạn trước cả phòng vì nộp báo cáo trễ.', c: [
  ['Ừ, mình trễ thật. Hỏi lại hạn mới và làm cho xong.', 'ne', 'Hơi ngượng một lúc. Báo cáo xong, chuyện cũng xong. Lần sau bạn đặt nhắc việc sớm hơn.'],
  ['Cả đêm nằm nghĩ: chắc sếp muốn đuổi mình.', 'Si', 'Một câu nhắc biến thành cả bộ phim trong đầu. Sáng ra mệt rũ mà báo cáo vẫn chưa sửa.'],
  ['Kể với đồng nghiệp rằng sếp thiên vị, ghét mình.', 'Sân', 'Rác nhặt về rồi đem rải tiếp cho người khác. Không khí trong phòng nặng thêm một chút.'] ] },
 { t: 'Trời mưa đúng ngày bạn định đi chơi xa.', c: [
  ['Ngồi than: sao mình xui thế, lần nào cũng vậy.', 'Si', '"Lần nào cũng vậy" là bản dịch, không phải sự thật. Cả ngày ỉu xìu dù trời chiều đã tạnh.'],
  ['Đổi kế hoạch: nấu một nồi chè, gọi bạn sang chơi.', 'ne', 'Mưa vẫn mưa. Nhưng hôm ấy thành một buổi chiều ấm áp không ai định trước.'],
  ['Cáu với người nhà vì họ bảo "thôi để tuần sau".', 'Sân', 'Mưa không nghe bạn cáu. Người nghe là người thương bạn.'] ] },
 { t: 'Đồng nghiệp được tăng lương, còn bạn thì chưa.', c: [
  ['Chúc mừng thật lòng, rồi hỏi họ đã làm gì để học theo.', 'ne', 'Bạn có thêm một người bạn, và một vài cách làm hay để thử.'],
  ['Âm thầm so: mình làm nhiều hơn nó mà.', 'Mạn', 'Sợi dây so sánh kéo bạn đi cả tuần. Việc của mình thì chậm lại vì đầu óc bận so.'],
  ['Lên mạng tìm việc khác ngay trong đêm, cho bằng được.', 'Tham', 'Không phải nghĩ kỹ mà là đang muốn cho kịp người ta. Muốn kiểu đó thì đổi chỗ nào cũng thấy chưa đủ.'] ] },
 { t: 'Con bạn (hay em bạn) cãi lại: "Con không thích, con không làm!"', c: [
  ['Quát lớn hơn để nó biết ai là người lớn.', 'Sân', 'Hai người cùng lớn tiếng. Đứa trẻ học được rằng cách giải quyết là… quát to hơn.'],
  ['Dừng một nhịp. Hỏi: con không thích phần nào?', 'ne', 'Hoá ra nó mệt và đói. Ăn xong, việc được làm, chẳng cần ai thắng ai.'],
  ['Nghĩ: mình làm cha mẹ thất bại rồi.', 'Si', 'Một câu nói của đứa trẻ thành bản án cho cả đời mình. Đứa trẻ thì đã quên chuyện ấy từ lâu.'] ] },
 { t: 'Bạn lỡ tay làm vỡ chiếc cốc mình thích nhất.', c: [
  ['Tiếc mãi, lục mạng tìm mua đúng chiếc ấy bằng mọi giá.', 'Tham', 'Bạn trả gấp ba để mua lại một chiếc cốc. Cái tiếc vẫn chưa hết.'],
  ['Nhặt mảnh vỡ cẩn thận. Cốc vỡ thì đã vỡ rồi.', 'ne', 'Hơi buồn một lúc. Bạn nhớ lại những buổi sáng uống trà với nó, và thấy biết ơn hơn là tiếc.'],
  ['Trách người để cốc sát mép bàn.', 'Sân', 'Cốc thì vỡ một lần, còn cuộc cãi nhau thì kéo dài cả buổi.'] ] },
 { t: 'Đi khám, bác sĩ bảo cần làm thêm xét nghiệm, chưa có kết quả.', c: [
  ['Lên mạng đọc đủ thứ bệnh nặng, tự chẩn đoán cả đêm.', 'Si', 'Mũi tên thứ nhất là chờ kết quả. Mũi tên thứ hai là mười bệnh tưởng tượng trong đêm.'],
  ['Ghi lại câu hỏi để hỏi bác sĩ; tối đi ngủ sớm.', 'ne', 'Lo thì vẫn có chút lo, đó là bình thường. Nhưng bạn không tự vẽ thêm. Chờ kết quả, nghe bác sĩ.'],
  ['Nghe người quen mách mua ngay một loại thuốc "thần kỳ".', 'Si', 'Lo quá thì dễ tin bừa. Hỏi bác sĩ trước khi uống bất cứ thứ gì nhé.'] ] },
 { t: 'Một người bạn hứa gọi lại mà cả tuần không thấy gọi.', c: [
  ['Kết luận: nó coi thường mình. Huỷ kết bạn.', 'Mạn', 'Sau này mới biết bạn ấy có chuyện gia đình. Một mối thân tình đứt vì một bản dịch vội.'],
  ['Nhắn một câu: "Dạo này cậu ổn không?"', 'ne', 'Bạn ấy đang có chuyện buồn, và rất vui vì có người hỏi thăm.'],
  ['Đêm nào cũng mở tin nhắn ra xem có gì mới không.', 'Si', 'Chiếc điện thoại thành cái bị rác bạn ôm mỗi tối.'] ] },
 { t: 'Ai đó bình luận chê bài viết của bạn, lời lẽ khá gắt.', c: [
  ['Đọc kỹ xem có ý nào đúng thì nhận; ý nào không thì để đó.', 'ne', 'Bạn sửa được một lỗi nhỏ. Phần còn lại là rác, bạn không nhặt về.'],
  ['Viết lại một tràng dài cho họ biết tay.', 'Sân', 'Hai bên cãi tới nửa đêm. Người đọc nhớ cuộc cãi nhau, quên mất bài viết.'],
  ['Chụp màn hình gửi nhóm bạn để cùng nói xấu người kia.', 'Sân', 'Một câu chê thành chuyện của mười người. Cái bị rác đầy thêm, của cả nhóm.'] ] },
 { t: 'Bạn xếp hàng lâu, tới lượt thì quầy đóng cửa.', c: [
  ['Đứng cự nãi với nhân viên cho bằng được.', 'Sân', 'Nhân viên cũng mệt sau một ngày dài. Hai người mệt cãi nhau, chẳng ai được gì.'],
  ['Hỏi giờ mở cửa ngày mai, rồi về.', 'ne', 'Mất một buổi, nhưng không mất thêm buổi tối.'],
  ['Nghĩ: cả thế giới đang chống lại mình.', 'Si', 'Một cái quầy đóng cửa đâu phải cả thế giới. Anh Phiên Dịch lại dịch quá lời rồi.'] ] },
 { t: 'Thấy người ta khoe nhà mới, xe mới trên mạng.', c: [
  ['Tự nhủ đời mình kém cỏi quá.', 'Mạn', 'Tự ti cũng là một kiểu so hơn thua. Bạn đang so ảnh đẹp nhất của người với ngày mệt nhất của mình.'],
  ['Vui cho họ, rồi đóng ứng dụng lại.', 'ne', 'Một chút vui chung. Rồi bạn quay lại với bữa cơm nhà mình.'],
  ['Vay tiền mua cho bằng bạn bằng bè.', 'Tham', 'Món mới làm vui được vài tuần, khoản nợ ở lại vài năm.'] ] },
 { t: 'Người thân nói một câu làm bạn tự ái.', c: [
  ['Im lặng, giận ngầm cả tuần không nói chuyện.', 'Mạn', 'Câu nói chỉ một giây, mà cái tôi bị chạm giữ nó cả tuần. Hai người cùng khổ.'],
  ['Hỏi lại nhẹ nhàng: "Ý mình là gì vậy?"', 'ne', 'Hoá ra họ không có ý chê. Bản dịch của bạn khác hẳn điều họ muốn nói.'],
  ['Lôi chuyện cũ năm xưa ra kể tội.', 'Sân', 'Chuyện cũ được đổ ra ngắm lại, đổ cả lên người kia. Cái bị rác thì vẫn đầy.'] ] },
 { t: 'Bạn mất ngủ, sáng dậy mệt mỏi.', c: [
  ['Cả ngày lo: tối nay mà mất ngủ nữa thì chết.', 'Si', 'Nỗi lo mất ngủ lại làm khó ngủ hơn. Mũi tên thứ hai tự bắn vào mình.'],
  ['Chấp nhận hôm nay mệt, làm việc nhẹ, tối tập thở chậm.', 'ne', 'Mệt thật, nhưng không thêm lo. Tối ấy bạn ngủ dễ hơn. Mất ngủ kéo dài thì nên đi khám.'],
  ['Uống ba ly cà phê cho tỉnh, tối lại thức tiếp.', 'Tham', 'Muốn tỉnh ngay lập tức, nên tối lại thức. Vòng cũ quay thêm một vòng.'] ] },
 { t: 'Bạn nghe tin đồn một người quen nói xấu mình.', c: [
  ['Tin ngay, lên kế hoạch "trả đũa".', 'Sân', 'Tin đồn qua ba người đã đổi khác. Bạn có thể đang giận một điều không có thật.'],
  ['Chưa vội tin. Nếu cần, hỏi thẳng người ấy một cách nhẹ nhàng.', 'ne', 'Hoá ra câu chuyện khác hẳn. Bạn giữ được một mối quan hệ, và giữ được bình yên.'],
  ['Đi kể cho người khác để tìm đồng minh.', 'Sân', 'Tin đồn có thêm một người truyền. Lần này người truyền là bạn.'] ] },
 { t: 'Món hàng bạn đặt mua giao tới bị lỗi.', c: [
  ['Chụp ảnh, liên hệ đổi trả. Xong thì thôi.', 'ne', 'Mất chút thời gian. Không mất thêm gì khác.'],
  ['Viết đánh giá một sao dài một trang, chửi cả nhân viên giao hàng.', 'Sân', 'Người giao hàng chẳng liên quan. Cơn giận tìm chỗ trút thì trút vào người gần nhất.'],
  ['Giận mình: sao mình ngu thế, mua làm gì.', 'Si', 'Mua hàng lỗi là chuyện ai cũng gặp. Đâu cần tự mắng mình thêm.'] ] },
 { t: 'Bạn thi trượt (hay phỏng vấn trượt) một lần.', c: [
  ['Nghĩ: mình chẳng làm nên trò trống gì.', 'Si', 'Một lần trượt thành lời phán cho cả đời. Đó là bản dịch, không phải sự việc.'],
  ['Buồn một tối. Hôm sau xem lại mình hụt chỗ nào.', 'ne', 'Buồn là thật, và được phép buồn. Nhưng bạn không bắn thêm mũi tên nào vào mình.'],
  ['Đổ lỗi cho người chấm thiên vị.', 'Mạn', 'Đổ lỗi giữ cho cái tôi khỏi đau, nhưng cũng giữ bạn khỏi học được gì.'] ] },
 { t: 'Đang ăn cơm thì điện thoại báo tin nhắn công việc.', c: [
  ['Bỏ đũa, trả lời liền kẻo người ta nghĩ mình lười.', 'Mạn', 'Bữa cơm nguội. Tin nhắn ấy chờ mười lăm phút cũng chẳng sao.'],
  ['Úp điện thoại xuống, ăn xong rồi xem.', 'ne', 'Bạn ăn ngon, nói chuyện với người nhà. Tin nhắn vẫn ở đó, không chạy đi đâu.'],
  ['Vừa ăn vừa lướt luôn mạng cho tiện.', 'Tham', 'Một tin nhắn kéo theo ba mươi phút lướt. Ăn xong không nhớ mình đã ăn gì.'] ] },
 { t: 'Bạn bị người khác giành mất chỗ đỗ xe.', c: [
  ['Đỗ chặn xe họ cho họ biết.', 'Sân', 'Họ ra không được, gọi bảo vệ. Một chuyện nhỏ thành chuyện to.'],
  ['Tìm chỗ khác, đi bộ thêm vài bước.', 'ne', 'Vài bước đi bộ, lại tốt cho chân. Chuyện qua nhanh như một cơn gió.'],
  ['Cả buổi họp vẫn còn nghĩ về cái xe kia.', 'Si', 'Người kia đi lâu rồi. Cái chỗ đỗ xe thì vẫn đỗ trong đầu bạn.'] ] },
 { t: 'Bạn nhận ra mình vừa nói một câu làm người khác buồn.', c: [
  ['Xin lỗi ngay, đơn giản và thật lòng.', 'ne', 'Người kia nhẹ lòng. Bạn cũng vậy. Một câu xin lỗi rẻ mà quý.'],
  ['Tự trách dằn vặt mấy ngày liền.', 'Si', 'Day dứt không sửa được câu nói. Một lời xin lỗi thì sửa được.'],
  ['Cãi rằng mình nói đúng, tại họ nhạy cảm.', 'Mạn', 'Đúng hay sai chưa biết, nhưng có một người đang buồn, và một cái tôi không chịu cúi.'] ] }
];
const DAY = { Tham: 'muốn nữa, muốn ngay', 'Sân': 'giận, ghét, muốn trả đũa', Si: 'mê mờ, tự vẽ thêm chuyện', 'Mạn': 'so hơn thua, kể cả tự ti', Nghi: 'ngờ vực, nghi người mà không chịu tìm hiểu cho rõ' };
