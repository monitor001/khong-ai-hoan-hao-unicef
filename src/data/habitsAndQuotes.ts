import type { DailyHabit } from '../types';

export const DAILY_HABITS: DailyHabit[] = [
  {
    id: 'hb-1',
    label: 'Ôm ấp, mỉm cười, giao tiếp bằng ánh mắt và nói lời yêu thương với con',
    bookId: 'tri-tue',
    tip: 'Đáp ứng ấm áp khi con cần không làm hư con — đó là nền móng của sự gắn bó an toàn và trí tuệ.'
  },
  {
    id: 'hb-2',
    label: 'Dành 10–15 phút trò chuyện, lắng nghe trọn vẹn, đọc sách tranh hoặc kể chuyện/bài vè',
    bookId: 'tri-tue',
    tip: 'Không cần sách đắt tiền: kể chuyện tuổi thơ của bố mẹ, hát bài vè dân gian hay chỉ chữ trên bao bì bằng tiếng mẹ đẻ đều tuyệt vời.'
  },
  {
    id: 'hb-3',
    label: 'Cùng con chơi chủ động hoặc vận động thể chất 20–30 phút (trong nhà hoặc ngoài trời)',
    bookId: 'tri-tue',
    tip: 'Thử chơi Ú òa, Trốn tìm, Chiếc túi khám phá, nhún nhảy theo nhạc hay trò "Tôi thấy..." khi đi dạo cùng con.'
  },
  {
    id: 'hb-4',
    label: 'Giữ bữa ăn và giờ trước khi ngủ không có màn hình; cha mẹ làm gương cất điện thoại',
    bookId: 'tri-tue',
    tip: 'Không khuyến khích cho trẻ dưới 2 tuổi xem TV hay điện thoại; cất điện thoại trong bữa cơm giúp cả nhà trò chuyện gắn kết hơn.'
  },
  {
    id: 'hb-5',
    label: 'Gọi tên và tôn trọng cảm xúc của con (vui, buồn, giận, sợ) mà không trêu chọc',
    bookId: 'hanh-vi',
    tip: 'Không có cảm xúc "tốt" hay "xấu". Hãy thử câu: "Mẹ thấy con đang rất buồn/giận..." trước khi đưa ra lời khuyên.'
  },
  {
    id: 'hb-6',
    label: 'Dành ít nhất 2 lời khen ngợi hoặc khích lệ cụ thể cho nỗ lực nhỏ của con',
    bookId: 'hanh-vi',
    tip: 'Khích lệ ngay cả khi con làm chưa hoàn hảo: "Con đã rất cố gắng tự xếp đồ chơi của mình đấy!"'
  },
  {
    id: 'hb-7',
    label: 'Nói điều con NÊN làm hoặc đưa ra 2 lựa chọn thay vì nói "Đừng..." / "Không..." liên tục',
    bookId: 'hanh-vi',
    tip: 'Thay "Đừng chạy!" bằng "Con đi bộ nhé!", và thay "Có đi tắm không?" bằng "Con muốn tắm với vịt vàng hay cốc xanh?"'
  },
  {
    id: 'hb-8',
    label: 'Giữ bình tĩnh phi bạo lực: không đánh đòn, không sỉ nhục, tuyệt đối không rung lắc trẻ',
    bookId: 'hanh-vi',
    tip: 'Khi thấy cơn giận dâng lên, dừng lại thổi bong bóng hít thở sâu 60 giây — và đừng ngại xin lỗi con nếu lỡ nóng nảy.'
  },
  {
    id: 'hb-9',
    label: 'Trao cho con ít nhất 1 cơ hội tự làm hoặc phụ giúp việc nhà mà không vội "sửa hộ"',
    bookId: 'suc-khoe',
    tip: 'Nhặt rau, xếp khăn, tự xúc ăn hay bày bát đũa nhựa giúp con rèn vận động tinh và tin vào năng lực của chính mình.'
  },
  {
    id: 'hb-10',
    label: 'Bữa ăn đủ 4 nhóm thực phẩm (hoặc bú mẹ đúng độ tuổi) trong không khí vui vẻ, không ép ăn',
    bookId: 'suc-khoe',
    tip: 'Cha mẹ chọn món lành mạnh và giờ ăn; con quyết định ăn hay không và bao nhiêu. Kiên nhẫn giới thiệu món mới nhiều lần.'
  },
  {
    id: 'hb-11',
    label: 'Rửa tay 6 bước bằng xà phòng, chăm sóc răng miệng sáng–tối, nhà không khói thuốc & ngủ đúng giờ',
    bookId: 'suc-khoe',
    tip: 'Trẻ cần ngủ 10–14 tiếng/ngày và học vệ sinh tốt nhất khi nhìn thấy bố mẹ tự làm gương mỗi ngày.'
  },
  {
    id: 'hb-12',
    label: 'Tự chăm sóc bản thân: nghỉ ngơi vài phút, ghi nhận nỗ lực hôm nay và nhờ hỗ trợ khi cần',
    bookId: 'suc-khoe',
    tip: 'Làm được 3–5 điều hôm nay bạn đã rất tuyệt rồi! Chăm sóc sức khỏe tinh thần của bạn cũng là cách yêu thương con.'
  }
];

export const CALM_QUOTES: string[] = [
  'Không có cha mẹ hoàn hảo, con cái hoàn hảo hay người hoàn hảo. Chúng ta chỉ có thể làm tốt nhất trong khả năng của mình và ai cũng có lúc cần sự giúp đỡ.',
  'Con đang gặp khó khăn chứ không cố tình gây khó dễ cho bạn — con chỉ đang học cách lớn lên.',
  'Cảm thấy mệt mỏi, bối rối hay tức giận là điều hoàn toàn bình thường của con người. Điều quan trọng là cách bạn tạm dừng để giữ an toàn cho cả hai.',
  'Tôi không thích hành động này của con, nhưng tôi vẫn luôn yêu con.',
  'Kỷ luật là để dạy dỗ và dẫn đường bằng yêu thương vững vàng, không phải để trừng phạt hay gây sợ hãi.',
  'Một lời xin lỗi chân thành sau khi cha mẹ lỡ nóng giận chính là bài học sâu sắc nhất về sự tôn trọng và trách nhiệm.',
  'Đáp ứng khi con khóc không làm hư con — đó là cách bạn nói với con rằng thế giới này thật an toàn.',
  'Hôm nay nếu mọi thứ chưa suôn sẻ, hãy hít một hơi thật sâu: ngày mai bạn và con lại có thêm một cơ hội mới để hiểu nhau hơn.',
  'Bình tĩnh không phải là không bao giờ nổi giận, mà là biết dừng lại vài giây trước khi cơn giận lên tiếng thay mình.',
  'Chính những lúc thử thách nhất trên hành trình làm cha mẹ lại là cơ hội để bạn học hỏi và trưởng thành cùng con.'
];

export const CALM_EMERGENCY_STEPS: { title: string; detail: string }[] = [
  {
    title: 'Bước 1 (Giây 0–10): Dừng lại & Đảm bảo an toàn tuyệt đối',
    detail:
      'Nhận diện tín hiệu cơ thể (tim đập nhanh, hàm siết chặt, giọng sắp vút cao) và KHÔNG chạm vào con trong cơn giận. Nếu là trẻ sơ sinh hoặc trẻ nhỏ, hãy đặt bé nằm ngửa an toàn trong cũi trống thoáng rồi bước sang phòng khác vài phút. CẢNH BÁO SINH TỬ: TUYỆT ĐỐI KHÔNG RUNG LẮC TRẺ SƠ SINH — rung lắc khiến não bé bị bầm dập, chảy máu, có thể gây tổn thương não vĩnh viễn hoặc tử vong.'
  },
  {
    title: 'Bước 2 (Giây 10–30): Hít thở sâu kiểu "Thổi bong bóng"',
    detail:
      'Hít vào chậm rãi qua mũi (đếm 1–2–3–4), sau đó thở ra thật dài và êm qua miệng như đang thổi một quả bong bóng xà phòng lớn mà không làm vỡ (đếm 1–2–3–4–5–6). Lặp lại ít nhất 3 nhịp, uống một ngụm nước mát hoặc rửa mặt bằng nước lạnh để hạ nhịp tim.'
  },
  {
    title: 'Bước 3 (Giây 30–45): Đổi góc nhìn — Tách con khỏi hành vi',
    detail:
      'Hướng sự bức xúc vào HÀNH ĐỘNG chứ không công kích nhân phẩm của trẻ. Tự nhắc 3 câu ngắn: "Con còn nhỏ, chưa học đủ kỹ năng — mình là người hướng dẫn", "Con đang gặp khó khăn chứ không cố chọc tức mình", và "Mình không thích hành động này, nhưng mình vẫn yêu con".'
  },
  {
    title: 'Bước 4 (Giây 45–60): Quay lại kết nối, xin lỗi hoặc gọi người hỗ trợ',
    detail:
      'Khi đã dịu lại, ngồi ngang tầm mắt con và nói ngắn gọn bằng giọng trầm ấm, vững vàng. Nếu vẫn quá căng thẳng, hãy gọi ngay cho vợ/chồng, người thân hoặc bạn bè tin cậy đến thay ca. Nếu lỡ quát mắng con, hãy dũng cảm nói: "Lúc nãy bố/mẹ nóng giận hét lên là chưa đúng, bố/mẹ xin lỗi con nhé."'
  }
];
