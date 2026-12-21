import type { Lesson } from '../types';
import { PARENT_LESSON_ENRICHMENTS } from './lessonPlansEnrichment';

const BASE_LESSONS: Lesson[] = [
  // =========================================================================
  // TRỤ CỘT 1: TRÍ TUỆ (6 BÀI HỌC)
  // =========================================================================
  {
    id: 'su-gan-bo',
    bookId: 'tri-tue',
    order: 1,
    title: 'Sự gắn bó — Nền móng đầu tiên của bộ não thông minh',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3'],
    summary:
      'Cảm giác an toàn và được yêu thương vô điều kiện chính là "dưỡng chất" quan trọng nhất giúp bộ não trẻ kết nối mạnh mẽ và tự tin khám phá thế giới.',
    keyQuote:
      'Đến với bé và dỗ dành khi bé khóc, sợ hãi hay đau ốm không làm hư bé — mà đang xây dựng cho bé niềm tin vững chắc vào thế giới.',
    corePoints: [
      'Cơ thể và trí tuệ phát triển song hành: bên cạnh dinh dưỡng và giấc ngủ, bộ não trẻ cần 4 dưỡng chất tinh thần gồm cảm giác an toàn–yêu thương, người trò chuyện–hát–đọc cùng, những trải nghiệm mới lạ và thật nhiều thời gian vui chơi.',
      'Sự gắn bó bắt đầu hình thành từ khi bé còn trong bụng mẹ và lớn dần mỗi ngày khi cha mẹ phản hồi các tín hiệu của bé (khóc, cười, vươn tay) một cách ấm áp, yêu thương và đáng tin cậy.',
      'Giải oan hiểu lầm phổ biến: bế ẵm, vỗ về khi bé sơ sinh khóc không làm bé "bện hơi" hay hư hỏng. Trái lại, bé học được rằng nhu cầu của mình được lắng nghe nên ít lo âu và dễ tự lập hơn khi lớn.',
      'Từ 4–5 tháng tuổi, trò chơi "Ú òa" (và "Trốn tìm" khi trẻ lớn hơn) giúp bé trải nghiệm cảm giác tạm xa rồi gặp lại, từ đó hiểu rằng dù cha mẹ tạm khuất mắt, cha mẹ vẫn luôn quay về bên con.',
    ],
    doList: [
      'Ôm ấp, giao tiếp bằng ánh mắt, mỉm cười và nói chuyện dịu dàng với bé ngay từ những ngày đầu đời.',
      'Phản hồi sớm và kiên nhẫn khi bé khóc, đói, mệt, sợ hãi hay đang ốm để bé cảm nhận được sự che chở.',
      'Chào tạm biệt nhẹ nhàng khi bạn cần rời đi và nhắc lại rằng bạn sẽ quay về, tránh "lén trốn" khiến bé hoảng sợ.',
      'Dành thời gian chơi tương tác mặt đối mặt mỗi ngày — với bé sơ sinh, khuôn mặt và giọng nói của bạn là điều tuyệt vời nhất.',
    ],
    dontList: [
      'Không bỏ mặc bé khóc kéo dài vì lo sợ dỗ dành sẽ làm bé "hư" hay phụ thuộc.',
      'Không bực bội, quát mắng hay tỏ thái độ lạnh nhạt khi bé đang tìm kiếm sự vỗ về.',
      'Không so sánh mức độ bám mẹ của con mình với trẻ khác, vì mỗi bé có nhịp độ làm quen với thế giới riêng.',
    ],
    tryToday: {
      title: '5 phút kết nối ngang tầm mắt',
      action:
        'Ngồi ngang tầm mắt con, tắt tiếng điện thoại và dành trọn 5 phút chơi "Ú òa" với bé nhỏ hoặc chơi "Trốn tìm" đơn giản với bé 2–5 tuổi.',
      samplePhrase: 'Ú òa! Mẹ đây rồi! Mẹ lúc nào cũng quay lại với con nhé!',
    },
    suggestedPlay: {
      title: 'Trò chơi Ú òa & Trốn tìm',
      ageRange: 'Ú òa: từ 4–5 tháng | Trốn tìm: 2–5 tuổi',
      steps: [
        'Với bé từ 4–5 tháng: ngồi đối diện ngang tầm mắt, dùng hai bàn tay hoặc chiếc khăn mềm che mặt bạn lại, hỏi nhẹ nhàng "Mẹ đâu rồi nhỉ?".',
        'Mở tay ra, mỉm cười rạng rỡ và reo nhỏ "Ú òa! Mẹ đây rồi!". Chờ bé cười đáp lại và háo hức nhìn bạn rồi mới che mặt tiếp.',
        'Khi bé lớn hơn một chút, bạn có thể phủ khăn nhẹ lên mặt bé để bé tự kéo khăn ra, hoặc giấu một món đồ chơi quen thuộc dưới khăn cho bé tìm.',
        'Với trẻ 2–5 tuổi: chơi trốn tìm trong nhà; khi con trốn, hãy giả vờ tìm ở vài chỗ khác và gọi tên con vui vẻ trước khi reo lên "Tìm được con rồi nhé!" rồi ôm con thật ấm áp.',
      ],
    },
  },
  {
    id: 'vui-choi-de-hoc',
    bookId: 'tri-tue',
    order: 2,
    title: 'Vui chơi là cách trẻ học — Đừng làm hộ con!',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Trẻ học sâu sắc nhất không phải qua việc ngồi nghe giảng thụ động, mà qua tự tay thử nghiệm, khám phá bằng 5 giác quan và được tin tưởng tự làm những việc vừa sức.',
    keyQuote:
      'Tự mình thử làm giúp trẻ học được nhiều hơn gấp nhiều lần so với việc đứng nhìn người lớn làm thay.',
    corePoints: [
      'Vui chơi chủ động cùng người thân và các đồ vật xung quanh là "phòng thí nghiệm" tự nhiên giúp não trẻ rèn khả năng giải quyết vấn đề, phối hợp tay–mắt và tư duy sáng tạo.',
      'Trẻ khám phá thế giới bằng tất cả các giác quan: nhìn màu sắc, lắng nghe âm thanh, ngửi mùi vị, chạm vào bề mặt mềm–nhám–rít–nhẵn và vận động toàn thân.',
      'Khi trẻ loay hoay xếp hình, mở hộp hay tự mặc áo, sự chờ đợi kiên nhẫn của cha mẹ cho trẻ cơ hội học từ chính những lần thử chưa thành công.',
      'Với trẻ 3–6 tuổi, mục "Hãy để trẻ giúp bạn" nhấn mạnh: cho con tham gia việc nhà an toàn (nhặt rau, lau bàn, gấp khăn), hướng dẫn từng bước rõ ràng, khen phần con làm đúng và đừng vội "sửa chữa" lại sản phẩm chưa hoàn hảo của con.',
    ],
    doList: [
      'Tạo không gian an toàn để con tự do sờ, gõ, xếp chồng, rót nước, phân loại và đặt câu hỏi.',
      'Gợi mở bằng câu hỏi thay vì làm hộ ngay lập tức, chẳng hạn "Con thử xoay miếng ghép theo chiều khác xem sao?".',
      'Giao cho trẻ 3–6 tuổi những phần việc nhà nhỏ vừa sức và trân trọng giữ nguyên thành quả con vừa làm.',
      'Gọi tên các tính chất cảm giác (mềm, cứng, nhẵn, sần sùi, thơm, chua) khi chơi để làm giàu vốn từ cho trẻ.',
    ],
    dontList: [
      'Không giật lấy đồ trên tay con để làm hộ chỉ vì thấy con làm chậm hoặc hơi lộn xộn.',
      'Không chỉnh sửa lại ngay trước mặt con sau khi con đã cố gắng xếp bát, gấp khăn hay vẽ tranh.',
      'Không biến giờ chơi thành bài kiểm tra đúng–sai đầy áp lực khiến con mất hứng thú khám phá.',
    ],
    tryToday: {
      title: 'Trao quyền tự làm & khám phá giác quan',
      action:
        'Chuẩn bị "Chiếc túi khám phá" với 5 vật dụng sẵn có trong bếp để chơi cùng con, hoặc nhờ con phụ một việc nhỏ vừa sức và khen nỗ lực của con mà không sửa lại.',
      samplePhrase:
        'Con thử tự sờ và đoán xem trong túi là gì nhé — cảm giác nó mềm hay nhám hả con?',
    },
    suggestedPlay: {
      title: 'Chiếc túi khám phá (Nghe – Ngửi – Sờ)',
      ageRange: '2–6 tuổi',
      steps: [
        'Chuẩn bị một chiếc túi vải không nhìn xuyên qua và các vật dụng an toàn quen thuộc trong nhà.',
        'Vòng 1 — Lắng nghe: cho trẻ nhắm mắt hoặc bịt mắt nhẹ, lần lượt tạo âm thanh từ chùm chìa khóa, vò giấy báo, bấm bút bi hoặc lắc chai hạt để con đoán tên vật.',
        'Vòng 2 — Ngửi mùi: đặt từng lát chuối, gừng, tỏi, hành hoặc ít giấm vào các lọ nhỏ sạch cho trẻ ngửi và miêu tả mùi (thơm, cay, chua, hăng).',
        'Vòng 3 — Chạm & sờ: bỏ bọt biển, giấy báo, khăn giấy, thìa gỗ vào túi vải để trẻ thò tay vào sờ, đoán vật và cùng gọi tên cảm giác (mềm, nhám, rít, nhẵn).',
      ],
    },
  },
  {
    id: 'noi-chuyen-doc-sach-ke-chuyen',
    bookId: 'tri-tue',
    order: 3,
    title: 'Nói chuyện, Đọc sách và Kể chuyện mỗi ngày',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Ngôn ngữ đời thường, sách tranh và kho tàng truyện dân gian bằng tiếng mẹ đẻ là món quà trí tuệ giản dị mà vô giá cha mẹ có thể trao cho con mỗi ngày.',
    keyQuote:
      'Không cần những cuốn sách đắt tiền — giọng nói ấm áp, câu chuyện gia đình và những bài vè dân gian bằng tiếng mẹ đẻ đã là kho báu nuôi dưỡng tâm hồn con.',
    corePoints: [
      'Hãy nói chuyện với trẻ ngay từ khi mới chào đời: "tường thuật" những việc bạn đang làm (tắm, nấu ăn, đi chợ), gọi tên đồ vật và cảm xúc, rồi dừng lại lắng nghe mỗi khi bé bập bẹ đáp lời.',
      'Kể chuyện truyền miệng bằng tiếng mẹ đẻ — từ truyện cổ tích, bài vè dân gian (như "Chi chi chành chành"), câu chuyện về ông bà, tổ tiên đến một chuyện vui trong ngày — giúp trẻ giàu trí tưởng tượng và tự hào về cội nguồn văn hóa.',
      '"Chữ có ở khắp nơi": ngay cả khi đi đường hay đi chợ, bạn có thể chỉ cho trẻ các chữ cái và con số trên biển hiệu cửa hàng, bao bì thực phẩm, nhãn mác quen thuộc.',
      'Đọc sách theo lối tương tác: ôm con trong lòng, chỉ vào tranh, đổi giọng theo nhân vật, đặt câu hỏi mở ("Con thích nhân vật nào nhất? Vì sao?"). Với trẻ 6–8 tuổi (đang học trung bình khoảng 20 từ mới mỗi ngày), hãy thay phiên nhau đọc to và khuyến khích con tự làm cuốn sách của riêng mình.',
    ],
    doList: [
      'Duy trì ít nhất 10–15 phút trò chuyện, đọc sách tranh hoặc kể chuyện mỗi ngày, đặc biệt vào khung giờ êm ái trước khi ngủ.',
      'Kiên nhẫn lắng nghe trọn vẹn khi con kể chuyện, giao tiếp bằng ánh mắt và mở rộng thêm từ mới từ câu nói của con.',
      'Khai thác kho tàng bài hát ru, đồng dao, truyện kể từ ông bà và người lớn tuổi trong gia đình, cộng đồng.',
      'Để sách tranh ở vị trí thấp vừa tầm tay để trẻ tự chọn cuốn sách mình thích.',
    ],
    dontList: [
      'Không ngắt lời, sửa lỗi phát âm gay gắt hay cười nhạo khi trẻ nhỏ nói ngọng hoặc kể chuyện chưa mạch lạc.',
      'Không biến giờ đọc sách thành giờ ép con học thuộc lòng chữ cái quá sớm khiến con sợ sách.',
      'Không vừa nghe con kể chuyện vừa dán mắt vào điện thoại hoặc tivi.',
    ],
    tryToday: {
      title: '10 phút kể chuyện không màn hình trước giờ ngủ',
      action:
        'Cùng con chọn một cuốn sách tranh hoặc kể cho con nghe một kỷ niệm tuổi thơ của chính bố mẹ (hoặc một câu chuyện truyền thống từ ông bà), rồi hỏi cảm nhận của con.',
      samplePhrase:
        'Hôm nay mẹ kể con nghe chuyện hồi nhỏ mẹ đi thả diều nhé — con đoán xem chuyện gì đã xảy ra tiếp theo?',
    },
    suggestedPlay: {
      title: 'Săn tìm "Chữ có ở khắp nơi" & Đọc sách tương tác',
      ageRange: '2–8 tuổi',
      steps: [
        'Khi đi dạo, đi chợ hoặc ở trong bếp, chọn một chữ cái quen thuộc (như chữ cái đầu trong tên của con) và đố con tìm thấy chữ đó trên biển hiệu, hộp sữa hay gói mì.',
        'Khi đọc sách tranh: với bé 2–3 tuổi, hát hoặc đọc bài vè quen rồi cố ý bỏ trống từ cuối câu để bé điền vào.',
        'Với trẻ 3–6 tuổi: dừng lại ở giữa trang truyện và hỏi "Con nghĩ chú thỏ sẽ làm gì tiếp theo?" để kích thích tư duy suy đoán.',
        'Với trẻ 6–8 tuổi: hai bố con/mẹ con thay phiên đọc từng đoạn, rồi dùng vài tờ giấy gấp đôi để con tự viết và vẽ cuốn sách ngắn của riêng mình.',
      ],
    },
  },
  {
    id: 'thoi-gian-man-hinh',
    bookId: 'tri-tue',
    order: 4,
    title: 'Quản lý "Thời gian trước màn hình" thông minh',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Hiểu rõ tác động của tivi, điện thoại, máy tính bảng lên não bộ và sức khỏe trẻ nhỏ để thiết lập quy tắc gia đình lành mạnh mà không gây căng thẳng.',
    keyQuote:
      'Trẻ học tốt nhất từ tương tác trực tiếp với con người và thế giới thật — và tấm gương giảm màn hình tốt nhất chính là cha mẹ.',
    corePoints: [
      '"Thời gian trước màn hình" bao gồm tất cả các thiết bị điện tử: tivi, điện thoại thông minh, máy tính bảng, máy tính, trò chơi điện tử và video trên Internet.',
      'Khuyến cáo rõ ràng từ bộ sách: KHÔNG khuyến khích cho trẻ dưới 2 tuổi xem tivi hoặc ngồi trước bất kỳ màn hình điện tử nào.',
      '4 nguy cơ lớn khi lạm dụng màn hình: (1) giảm khả năng tập trung vào vui chơi và học hỏi chủ động; (2) ít vận động, tăng nguy cơ béo phì và thói quen ăn uống thiếu lành mạnh; (3) tiếp xúc hình ảnh bạo lực, ngôn từ xấu hoặc quảng cáo không phù hợp; (4) rối loạn bữa ăn, giấc ngủ và giảm kết nối gia đình.',
      'Chìa khóa thành công là đặt quy định chung áp dụng cho cả nhà — không màn hình trong bữa ăn, không màn hình trước giờ đi ngủ, kiểm duyệt nội dung với trẻ lớn và cha mẹ chủ động cất điện thoại khi ở bên con.',
    ],
    doList: [
      'Thiết lập các "vùng và khung giờ không màn hình" rõ ràng cho cả gia đình (bàn ăn, phòng ngủ, giờ trước khi đi ngủ).',
      'Chuẩn bị sẵn các hoạt động thay thế hấp dẫn như vẽ tranh, xếp hộp, đọc sách, chơi ngoài trời hoặc phụ việc bếp.',
      'Nếu trẻ trên 2 tuổi có xem chương trình phù hợp, hãy chọn nội dung giáo dục nhẹ nhàng, xem cùng con và trò chuyện về điều đang xem.',
      'Cha mẹ làm gương hạn chế lướt điện thoại trước mặt con để con thấy sự hiện diện trọn vẹn của bạn.',
    ],
    dontList: [
      'Không dùng điện thoại hay tivi làm "người giữ trẻ" hoặc để dỗ trẻ dưới 2 tuổi ăn cơm.',
      'Không để tivi bật chạy nền liên tục suốt ngày trong nhà, vì tiếng ồn nền làm giảm giao tiếp và độ tập trung của trẻ.',
      'Không để trẻ tự do mở video trên mạng mà không kiểm soát nội dung bạo lực hay kinh dị.',
    ],
    tryToday: {
      title: 'Bữa cơm tối 100% không màn hình',
      action:
        'Thống nhất với cả nhà tắt tivi và đặt tất cả điện thoại vào một chiếc giỏ ở góc phòng trong suốt bữa cơm tối nay; thay vào đó, mỗi thành viên kể một chuyện vui trong ngày.',
      samplePhrase:
        'Tối nay nhà mình cùng cất điện thoại nghỉ ngơi nhé, để cả nhà nghe chuyện hôm nay của con nào!',
    },
  },
  {
    id: 'do-choi-tu-lam-choi-ngoai-troi',
    bookId: 'tri-tue',
    order: 5,
    title: 'Kho báu đồ chơi tự làm & Sức mạnh của chơi ngoài trời',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Đồ chơi giáo dục tuyệt vời nhất không nằm ở cửa hàng đắt tiền mà ở chính những vật dụng an toàn trong căn bếp, chiếc hộp các-tông cũ và thế giới thiên nhiên ngoài trời.',
    keyQuote:
      'Đồ chơi tốt nhất với bé sơ sinh là khuôn mặt, nụ cười, bàn tay và cơ thể bạn — còn với trẻ lớn hơn, chỉ cần an toàn, vui vẻ và mở ra trí tưởng tượng.',
    corePoints: [
      'Trẻ nhỏ không cần đồ chơi đắt tiền hay chạy pin phức tạp; những món đồ đơn giản để trẻ tự nghĩ ra nhiều cách chơi lại kích thích sáng tạo mạnh mẽ hơn nhiều.',
      '5 nhóm đồ chơi sẵn có cực kỳ giàu tính giáo dục: (1) Vật dụng bếp (thìa gỗ, bát cốc nhựa, nồi chảo gõ nhịp, khăn lau); (2) Lõi giấy vệ sinh làm ống nhòm, rối tay; (3) Hộp các-tông rỗng xếp chồng hoặc biến thành ngôi nhà, ô tô, tàu hỏa; (4) Chai lọ nhựa sạch làm tháp, xúc cát/nước, phân loại; (5) Quần áo cũ và tất để hóa trang đóng kịch, làm con rối.',
      'Vui chơi ngoài trời giúp trẻ giải tỏa năng lượng, phát triển thể chất và đánh thức mọi giác quan: lắng nghe tiếng gió, lá xào xạc, tiếng gà gáy, chó sủa và quan sát cây cỏ, bầu trời.',
      'Biến những chuyến đi chợ, đi dạo thành giờ học sống động với trò chơi "Tôi thấy..." để rèn kỹ năng quan sát màu sắc, hình dáng và gọi tên sự vật.',
    ],
    doList: [
      'Luôn kiểm tra nguyên tắc an toàn trước khi đưa đồ chơi tự làm cho con: sạch sẽ, không cạnh sắc, không mảnh nhỏ gây hóc cho trẻ dưới 3 tuổi.',
      'Tận dụng hộp các-tông, lõi giấy, chai nhựa sạch và quần áo cũ thành "góc sáng tạo" ngay tại nhà.',
      'Đưa trẻ ra ngoài trời vận động và quan sát thiên nhiên mỗi ngày khi thời tiết thuận lợi.',
      'Gợi ý cách chơi mở để trẻ tự tưởng tượng cốt truyện, thay vì chỉ chơi theo một khuôn mẫu duy nhất.',
    ],
    dontList: [
      'Không đưa cho trẻ dưới 3 tuổi các vật nhỏ dễ lọt vào miệng, túi nilon, dây dài hay đồ có cạnh sắc nhọn.',
      'Không lo lắng rằng nhà nghèo đồ chơi hiện đại sẽ làm con thiệt thòi — sự đồng hành của bạn quan trọng hơn mọi món đồ mua ngoài tiệm.',
      'Không giữ trẻ suốt ngày trong bốn bức tường chỉ vì ngại con lấm bẩn chút cát đất khi chơi ngoài trời.',
    ],
    tryToday: {
      title: '15 phút biến hóa hộp các-tông hoặc chơi "Tôi thấy..."',
      action:
        'Giữ lại một chiếc hộp các-tông hoặc hai lõi giấy vệ sinh, cùng con sáng tạo thành ống nhòm hoặc "ngôi nhà bí mật"; hoặc chơi trò "Tôi thấy..." trên đường đi chợ chiều nay.',
      samplePhrase:
        'Mẹ thấy có một thứ màu đỏ và hình tròn ở quầy kia — con đoán xem là gì nào?',
    },
    suggestedPlay: {
      title: 'Trò chơi "Tôi thấy..." & Ống nhòm lõi giấy',
      ageRange: '2–6 tuổi',
      steps: [
        'Dán hoặc buộc 2 lõi giấy vệ sinh sạch song song với nhau để tạo thành chiếc "ống nhòm thám hiểm" cho con.',
        'Đưa con ra sân, công viên hoặc đi chợ cùng bạn và bắt đầu trò "Tôi thấy...".',
        'Bạn nhìn quanh và gợi ý bằng đặc điểm: "Mẹ thấy một thứ màu xanh lá cây và đung đưa trong gió!" để con dùng ống nhòm quan sát và đoán.',
        'Đổi vai để con là người đố và bạn là người đoán — cách này giúp trẻ luyện diễn đạt tính từ, màu sắc và hình khối cực kỳ tự nhiên.',
      ],
    },
  },
  {
    id: 'nuoi-duong-tu-tin-khong-so-sai',
    bookId: 'tri-tue',
    order: 6,
    title: 'Nuôi dưỡng tự tin, lòng tự trọng & tư duy không sợ sai',
    readMinutes: 3,
    ageTags: ['3-6', '6-8'],
    summary:
      'Giai đoạn 3–8 tuổi, đặc biệt khi bước vào tiểu học, trẻ rất nhạy cảm với đánh giá xung quanh. Cha mẹ là điểm tựa giúp con yêu quý bản thân, dám thử cái mới và biết học từ sai lầm.',
    keyQuote:
      'Mắc lỗi không có gì đáng xấu hổ — hãy để con thấy chính bố mẹ cũng thử điều mới, cũng có lúc làm sai và kiên trì sửa sai.',
    corePoints: [
      'Ở độ tuổi 6–8, trẻ bắt đầu tự đánh giá mình, dễ so sánh bản thân với bạn bè và rất nhạy cảm với nhận xét của người lớn; nếu thường xuyên bị chê bai, lòng tự trọng của trẻ sẽ giảm sút nhanh chóng.',
      'Cha mẹ cần thường xuyên ghi nhận cụ thể những điểm mạnh, phẩm chất tốt đẹp và sự tiến bộ của con, đồng thời mời con đóng góp ý kiến vào các quyết định phù hợp của gia đình (chọn món ăn cuối tuần, kế hoạch đi chơi).',
      'Xây dựng tư duy không sợ sai: trò chuyện cởi mở về những lần chính bạn từng làm nhầm và cách bạn rút kinh nghiệm, để trẻ hiểu chìa khóa thành công là không bỏ cuộc.',
      'Khuyến khích trẻ kết bạn để rèn kỹ năng chia sẻ, thương lượng và hợp tác; đồng thời luôn lắng nghe câu chuyện ở trường và để mắt quan sát sớm các dấu hiệu bị bắt nạt.',
      'Dù đã vào tiểu học với lịch học dày hơn, trẻ 6–8 tuổi vẫn rất cần thời gian chơi tự do mỗi ngày và những khoảng thời gian chất lượng bên gia đình như nấu ăn, làm vườn, chơi thể thao.',
    ],
    doList: [
      'Ghi nhận cụ thể điểm mạnh và nỗ lực của con ("Con đã rất kiên trì giải hết 8 bài toán hôm nay") thay vì chỉ nhìn vào chỗ sai.',
      'Lắng nghe chân thành câu chuyện trường lớp, bạn bè của con mỗi tối và quan tâm kịp thời nếu con có dấu hiệu buồn bã, sợ đi học hoặc bị bắt nạt.',
      'Kể cho con nghe về những sai lầm của chính người lớn và cách bạn đã sửa chữa để bình thường hóa việc mắc lỗi.',
      'Giữ cho con quỹ thời gian chơi tự do, vận động ngoài trời và làm việc vui cùng gia đình sau giờ học.',
    ],
    dontList: [
      'Không so sánh con với anh chị em hay "con nhà người ta" về điểm số, chữ viết hay sự nhanh nhẹn.',
      'Không gắn nhãn tiêu cực lên con như "dốt quá", "hậu đậu" hay "chẳng làm được việc gì".',
      'Không lấp kín toàn bộ lịch ngoài giờ học của trẻ bằng bài tập mà cắt mất thời gian vui chơi tự do.',
    ],
    tryToday: {
      title: 'Chia sẻ một lỗi sai của bố mẹ & khen 1 điểm mạnh của con',
      action:
        'Trong bữa cơm tối, kể cho con nghe một lần gần đây bố/mẹ làm nhầm việc gì đó và đã khắc phục ra sao, sau đó nói cụ thể một phẩm chất tốt đẹp bạn nhìn thấy ở con hôm nay.',
      samplePhrase:
        'Hôm nay mẹ nấu canh hơi mặn nên mẹ đã thêm nước và nêm lại cho vừa. Còn con, mẹ rất tự hào vì lúc nãy con đã rất tử tế khi nhường bút cho em!',
    },
  },

  // =========================================================================
  // TRỤ CỘT 2: HÀNH VI (6 BÀI HỌC)
  // =========================================================================
  {
    id: 'tinh-khi-cam-xuc-ky-vong-dung-tuoi',
    bookId: 'hanh-vi',
    order: 1,
    title: 'Thấu hiểu Tính khí, Cảm xúc & Kỳ vọng đúng độ tuổi',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Khi hiểu được tính khí bẩm sinh, chấp nhận mọi cảm xúc và biết chính xác giới hạn phát triển ở từng độ tuổi, cha mẹ sẽ giảm hẳn căng thẳng và dẫn dắt con nhẹ nhàng hơn rất nhiều.',
    keyQuote:
      'Không có cảm xúc nào là "tốt" hay "xấu" — nhiều hành vi khiến ta bối rối thực ra là điều hoàn toàn bình thường ở độ tuổi của con.',
    corePoints: [
      'Mỗi đứa trẻ sinh ra với một tính khí riêng (hiếu động hay trầm lặng, hào hứng với điều mới hay cần thời gian e dè quan sát). Tính khí tạo nên nét đặc biệt của con và rất khó thay đổi, nên cha mẹ cần thấu hiểu và điều chỉnh cách đồng hành cho phù hợp.',
      'Nuôi dưỡng sự đồng cảm bắt đầu từ việc chấp nhận và gọi tên cảm xúc của con (vui, buồn, giận dữ, thất vọng, sợ hãi) cũng như cùng con đọc biểu cảm nhân vật trong sách tranh.',
      'Đừng kỳ vọng quá cao: trẻ 0–1 tuổi chưa thể hiểu quy tắc; trẻ 1–2 tuổi hiểu lời nhưng chưa đủ tự chủ để làm theo và thích nói "Không!"; trẻ 2–3 tuổi chưa thể tự chia sẻ hay hợp tác nếu thiếu người lớn hỗ trợ.',
      'Trẻ 3–6 tuổi bắt đầu học quy tắc đơn giản nhưng sẽ thường xuyên "thử giới hạn" và cần được giải thích rõ điều gì đúng/sai và vì sao; trẻ 6–8 tuổi đã có chính kiến mạnh về đúng–sai và sẵn sàng trả lời các câu hỏi gợi đồng cảm ("Con nghĩ bạn sẽ cảm thấy thế nào?").',
    ],
    doList: [
      'Quan sát và tôn trọng nhịp độ thích nghi riêng của con, nhất là với những bé rụt rè khi gặp người lạ hoặc môi trường mới.',
      'Gọi tên chính xác cảm xúc của con trước khi nhắc nhở hành vi ("Mẹ thấy con đang rất thất vọng vì chưa xếp được tháp").',
      'Đối chiếu hành vi của con với mốc phát triển độ tuổi để giữ sự kiên nhẫn và nhắc lại nhẹ nhàng nhiều lần.',
      'Làm gương cách bộc lộ cảm xúc lành mạnh bằng lời nói thay vì giấu giếm hoặc bùng nổ.',
    ],
    dontList: [
      'Không kỳ vọng bé 1–2 tuổi biết ngồi yên lâu hay bé 2–3 tuổi tự giác chia sẻ đồ chơi ngay lập tức.',
      'Không phủ nhận hay cấm đoán cảm xúc của con bằng những câu như "Có gì đâu mà khóc", "Con trai không được sợ".',
      'Không ép con phải sôi nổi hoặc trầm tính giống hệt anh chị em hay bạn cùng lớp.',
    ],
    tryToday: {
      title: 'Dừng lại 3 giây để gọi tên cảm xúc',
      action:
        'Lần tới khi con thể hiện một cảm xúc mạnh (vui sướng, buồn bã, tức giận hay lo lắng), hãy dừng lại 3 giây và gọi tên chính xác cảm xúc đó trước khi đưa ra bất kỳ lời khuyên hay nhắc nhở nào.',
      samplePhrase:
        'Mẹ thấy con đang rất buồn vì trời mưa nên chưa ra công viên được đúng không?',
    },
  },
  {
    id: 'khen-ngoi-khich-le',
    bookId: 'hanh-vi',
    order: 2,
    title: 'Nghệ thuật Khen ngợi, Khích lệ & Làm tấm gương tốt',
    readMinutes: 3,
    ageTags: ['1-2', '2-3', '3-6', '6-8'],
    summary:
      'Sự chú ý tích cực và cách cư xử mỗi ngày của chính cha mẹ có sức mạnh định hình hành vi của trẻ bền vững hơn mọi lời chỉ trích hay trách phạt.',
    keyQuote:
      'Đừng đợi con làm hoàn hảo mới khen — hãy khích lệ ngay cả những nỗ lực nhỏ nhất và cho con nhìn thấy ở bạn điều bạn muốn con học.',
    corePoints: [
      'Phân biệt Khen ngợi và Khích lệ: "Khen ngợi" dành cho kết quả hoặc hành vi tốt con đã làm được ("Con đã tự mặc quần áo xong rồi!"), còn "Khích lệ" ghi nhận sự cố gắng ngay cả khi kết quả chưa hoàn hảo ("Con đã rất cố gắng dọn đồ chơi đấy!").',
      'Lời khen càng cụ thể càng có sức mạnh định hướng: nêu rõ hành động bạn thích ("Con rửa tay bằng xà phòng rất kỹ") giúp trẻ biết chính xác điều tốt cần lặp lại, hiệu quả hơn nhiều so với chỉ trích điều bạn không thích.',
      'Trẻ học từ những gì bạn làm nhiều hơn những gì bạn nói: muốn con lễ phép, hãy để con nghe bạn nói có chủ ngữ, dùng "làm ơn", "cảm ơn", "xin lỗi", "dạ/vâng"; muốn con trung thực và biết chia sẻ, hãy để con thấy bạn sống trung thực và sẻ chia.',
      'Trò chơi "Làm theo người dẫn đầu" (Follow the Leader) giúp trẻ hiểu một cách vui vẻ về sự quan sát, bắt chước và thay phiên nhau làm gương.',
    ],
    doList: [
      'Chủ động "bắt quả tang" những lúc con cư xử tốt hoặc đang nỗ lực để khen cụ thể kèm nụ cười, ánh mắt ấm áp hay cái ôm.',
      'Dùng từ ngữ lịch sự, tôn trọng với con và với mọi người xung quanh trong gia đình mỗi ngày.',
      'Dũng cảm nói lời "xin lỗi" khi bạn làm sai và "cảm ơn" khi con giúp bạn dù là việc nhỏ.',
      'Tập trung mô tả hành động tốt thay vì dán nhãn chung chung.',
    ],
    dontList: [
      'Không chỉ chú ý đến con khi con phạm lỗi hay quấy phá, khiến trẻ hiểu nhầm rằng phải nghịch ngợm mới được bố mẹ để ý.',
      'Không khen kèm theo câu chê đằng sau (như "Cất đồ chơi giỏi đấy, giá mà lúc nào cũng ngoan như thế").',
      'Không yêu cầu con lễ phép, bình tĩnh trong khi người lớn lại quát tháo hoặc nói trống không với con.',
    ],
    tryToday: {
      title: '3 lời khích lệ cụ thể trong ngày',
      action:
        'Tìm ít nhất 3 nỗ lực nhỏ của con hôm nay (tự đi dép, thử ăn một miếng rau mới, biết chờ mẹ nói chuyện xong...) và gửi tới con lời khích lệ cụ thể kèm một cái ôm.',
      samplePhrase:
        'Mẹ thấy con đã rất cố gắng tự cài cúc áo dù hơi khó, con kiên trì thật đấy!',
    },
    suggestedPlay: {
      title: 'Làm theo người dẫn đầu (Follow the Leader)',
      ageRange: '2–8 tuổi',
      steps: [
        'Mời con cùng đứng lên và quy ước: một người làm "Người dẫn đầu", người kia sẽ quan sát và làm theo y hệt.',
        'Lượt đầu bạn dẫn đầu: đi diễu hành quanh phòng, nhảy lò cò, bò như chú gấu, vỗ tay theo nhịp hoặc làm các biểu cảm khuôn mặt vui nhộn để bé bắt chước.',
        'Đổi vai để con làm "Người dẫn đầu" và bạn hào hứng bắt chước theo mọi động tác an toàn của con.',
        'Kết thúc bằng một cái ôm và chia sẻ vui: "Con thấy đấy, chúng mình học từ nhau nhanh thật!" — đây cũng là lời nhắc nhẹ nhàng cho chính cha mẹ về sức mạnh của việc làm gương.',
      ],
    },
  },
  {
    id: 'quy-tac-hop-ly-dan-dat-hanh-vi',
    bookId: 'hanh-vi',
    order: 3,
    title: 'Đặt Quy tắc hợp lý & Dẫn dắt hành vi không căng thẳng',
    readMinutes: 4,
    ageTags: ['1-2', '2-3', '3-6', '6-8'],
    summary:
      'Bốn kỹ thuật giao tiếp tích cực — nói điều NÊN làm, đưa 2 lựa chọn, báo trước 5 phút và áp dụng hệ quả hợp lý — giúp trẻ hợp tác vui vẻ mà cha mẹ không cần quát mắng.',
    keyQuote:
      'Kỷ luật là để dạy dỗ và định hướng bằng phong thái lịch sự, tử tế nhưng vững vàng — không phải để kiểm soát bằng sợ hãi.',
    corePoints: [
      'Đặt quy tắc rõ ràng, nhất quán, giải thích ngắn gọn lý do và điều chỉnh theo độ tuổi; luôn nói điều con NÊN làm thay vì điều cấm (thay "Đừng chạy!" bằng "Con đi bộ nhé!", thay "Đừng đánh em!" bằng "Con vuốt ve em nhẹ nhàng thôi").',
      'Đưa ra 2 lựa chọn đều chấp nhận được thay cho câu hỏi Có/Không: thay vì "Con có muốn đi siêu thị không?", hãy nói "Bây giờ nhà mình đi siêu thị nhé. Con muốn mặc áo khoác hay áo len?".',
      'Báo trước 5 phút trước khi chuyển hoạt động để trẻ không bị hụt hẫng, và dùng kỹ thuật chuyển hướng chú ý với trẻ 1–2 tuổi sang một hoạt động an toàn thú vị khác.',
      'Với trẻ từ 3 tuổi trở lên, có thể áp dụng hệ quả hợp lý — phải công bằng, thực tế, an toàn và liên quan trực tiếp đến hành vi để trẻ tự rút ra bài học.',
      'Mẹo đổi bầu không khí cực hiệu quả: "Con rối trong túi áo" — biến một chiếc tất thành con rối kể chuyện vui khi trẻ bắt đầu chán nản, căng thẳng hay mè nheo.',
    ],
    doList: [
      'Ngồi xuống ngang tầm mắt con, nói ngắn gọn bằng giọng điềm tĩnh, tử tế nhưng dứt khoát khi nêu quy tắc.',
      'Báo trước 5 phút trước giờ cất đồ chơi, đi tắm, ăn cơm hoặc rời khỏi sân chơi.',
      'Chuyển đổi câu mệnh lệnh tiêu cực thành hướng dẫn hành động cụ thể mà con có thể làm ngay.',
      'Kiên nhẫn nhắc lại quy tắc nhiều lần vì trẻ nhỏ cần rất nhiều lần thực hành mới ghi nhớ được.',
    ],
    dontList: [
      'Không đặt quá nhiều quy tắc rườm rà vượt quá khả năng ghi nhớ và tự chủ ở tuổi của trẻ.',
      'Không hỏi câu Có/Không khi việc đó thực chất không phải là lựa chọn (như giờ đi ngủ, giờ đi tiêm phòng).',
      'Không áp dụng hình phạt vô lý, làm bẽ mặt con hoặc không liên quan đến hành vi vừa xảy ra.',
    ],
    tryToday: {
      title: 'Thực hành "Nói điều NÊN làm" & "2 lựa chọn"',
      action:
        'Chuyển ít nhất 2 câu "Đừng..." quen miệng hôm nay thành câu hướng dẫn điều nên làm, và áp dụng quy tắc "2 lựa chọn" khi chuẩn bị ra ngoài hoặc trước giờ đi ngủ.',
      samplePhrase:
        'Còn 5 phút nữa mình đi tắm nhé. Con muốn mang vịt vàng hay cốc nhựa vào chơi cùng nào?',
    },
    suggestedPlay: {
      title: 'Con rối trong túi áo (A Puppet in Your Pocket)',
      ageRange: '1,5–6 tuổi',
      steps: [
        'Chuẩn bị sẵn một chiếc tất sạch nhiều màu (hoặc vẽ thêm đôi mắt dễ thương bằng bút dạ an toàn) bỏ sẵn trong túi áo hoặc giỏ đồ khi đi ra ngoài.',
        'Khi thấy trẻ bắt đầu chán nản, chờ đợi lâu hay chuẩn bị quấy phá (ở phòng khám, siêu thị, lúc dọn đồ chơi), hãy lồng chiếc tất vào tay làm con rối.',
        'Đổi sang một giọng nói hóm hỉnh để "bạn rối" trò chuyện, khen con hoặc nhờ con giúp đỡ (ví dụ: "Ôi bạn nhỏ ơi, bạn rối buồn ngủ quá, con giúp bạn xếp mấy khối gỗ này vào rổ nhé!").',
        'Khi bầu không khí chuyển sang vui vẻ, hành vi hợp tác của trẻ sẽ cải thiện ngay lập tức mà không cần căng thẳng.',
      ],
    },
  },
  {
    id: 'xu-ly-con-gian-cha-me',
    bookId: 'hanh-vi',
    order: 4,
    title: 'Giữ bình tĩnh, Xử lý cơn giận của cha mẹ & Vì sao KHÔNG đánh đòn',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Cha mẹ tức giận là điều rất con người, nhưng cách chúng ta hạ nhiệt và nói KHÔNG với đòn roi, rung lắc mới thực sự bảo vệ an toàn và dạy con tự kiểm soát cảm xúc.',
    keyQuote:
      'Con có quyền tức giận, nhưng không được đánh người khác — và người lớn cũng vậy. Nếu lỡ nóng giận, hãy dũng cảm xin lỗi con.',
    corePoints: [
      'Trẻ chỉ có thể chọn hành vi tốt khi bình tĩnh, và chính cha mẹ là hình mẫu đầu tiên. Hãy chấp nhận cảm xúc tiêu cực của con nhưng giữ vững ranh giới hành vi không gây hại.',
      'Khi cha mẹ quá tức giận và sợ làm đau con: (1) hướng sự bực bội vào hành vi chứ không công kích con; (2) đặt con ở nơi an toàn (như trong cũi với bé sơ sinh) và rời phòng vài phút để hạ nhiệt; (3) gọi người thân hoặc bạn bè hỗ trợ; (4) xin lỗi con nếu lỡ quát mắng.',
      'Vì sao KHÔNG đánh đòn? Đánh đòn không dạy trẻ cách cư xử đúng mà chỉ dạy 4 bài học độc hại: được phép đánh người khi không vừa ý; người lớn được phép đánh người nhỏ; sợ hãi và oán giận người đánh mình; sợ người lớn. Trẻ bị đánh đòn dễ có xu hướng hung hăng hơn.',
      'CẢNH BÁO SINH TỬ với trẻ sơ sinh: TUYỆT ĐỐI KHÔNG RUNG LẮC TRẺ! Rung lắc khiến não bé bị bầm dập và chảy máu, có thể gây tổn thương não vĩnh viễn hoặc tử vong.',
      'Hoạt động "Thổi bong bóng" giúp cả người lớn lẫn trẻ từ khoảng 2 tuổi luyện hít thở chậm và sâu — cách hiệu quả nhất để làm dịu hệ thần kinh.',
    ],
    doList: [
      'Nhận diện sớm dấu hiệu cơn giận của bản thân (tim đập nhanh, giọng cao lên) để chủ động tạm dừng 60 giây.',
      'Đặt bé sơ sinh nằm ngửa an toàn trong cũi rồi bước sang phòng khác hít thở sâu khi bạn quá kiệt sức.',
      'Tập hít thở "Thổi bong bóng" cùng con khi cả hai đang vui vẻ để dễ áp dụng lúc căng thẳng.',
      'Chủ động nói lời xin lỗi chân thành với con nếu bạn lỡ nóng giận quát mắng.',
    ],
    dontList: [
      'TUYỆT ĐỐI không rung lắc trẻ sơ sinh và trẻ nhỏ trong bất kỳ hoàn cảnh nào.',
      'Không đánh đòn, tát, kéo mạnh hay dùng roi vọt để ép con nghe lời.',
      'Không dùng lời sỉ nhục, hạ thấp nhân phẩm con (như "Mày hư quá", "Mẹ không yêu con nữa").',
      'Không cố ôm hết áp lực một mình khi kiệt sức — nhờ người giúp đỡ là điều hoàn toàn bình thường.',
    ],
    tryToday: {
      title: 'Tập thở "Thổi bong bóng" lúc bình yên',
      action:
        'Pha một chén nước bong bóng nhỏ (hoặc cùng con giả vờ thổi bong bóng chậm rãi) ngay hôm nay khi cả hai đang vui, để tạo mật mã hạ nhiệt chung cho hai mẹ con/bố con.',
      samplePhrase:
        'Bây giờ tim mẹ đang đập hơi nhanh, mẹ cần 1 phút thổi bong bóng thở chậm để bình tĩnh lại rồi nói chuyện với con nhé.',
    },
    suggestedPlay: {
      title: 'Thổi bong bóng luyện hít thở sâu (Blowing Bubbles)',
      ageRange: 'Từ khoảng 2 tuổi trở lên & Cha mẹ',
      steps: [
        'Công thức pha chuẩn sách gốc (Trang 26): cho khoảng 1 cm nước sạch vào bát hoặc nồi nhỏ, thêm 3–4 muỗng nước rửa bát (giảm lượng tương ứng nếu dùng cốc nhỏ) và khuấy thật nhẹ tay để tránh tạo quá nhiều bọt.',
        'Dùng một chiếc phễu nhỏ, nắp nhựa khoét lỗ tròn hoặc vòng nhựa để nhúng vào nước xà phòng.',
        'Hướng dẫn con hít vào một hơi thật sâu qua mũi, sau đó thở ra thật chậm và đều qua miệng để thổi ra quả bong bóng to mà không bị vỡ (nếu thổi vội và mạnh, bong bóng sẽ vỡ ngay).',
        'Khi không có sẵn nước xà phòng trong lúc căng thẳng, cả hai hãy giơ ngón tay làm vòng tròn tưởng tượng và thổi 3 "quả bong bóng khổng lồ" thật chậm để bình tĩnh lại.',
      ],
    },
  },
  {
    id: 'xu-ly-con-an-va-hay-noi-khong',
    bookId: 'hanh-vi',
    order: 5,
    title: '4 bước giải quyết vấn đề: Xử lý Cơn ăn vạ & Hay nói "Không!"',
    readMinutes: 4,
    ageTags: ['1-2', '2-3', '3-6'],
    summary:
      'Vận dụng quy trình 4 bước của UNICEF để giải mã giai đoạn trẻ hay nói "Không!" và ứng phó điềm tĩnh, vững vàng trước những cơn ăn vạ nảy lửa.',
    keyQuote:
      'Khi trẻ nói "Không!" hay lăn ra ăn vạ, con không cố tình chống đối bố mẹ — con đang loay hoay học cách độc lập và xả nỗi thất vọng khi chưa đủ vốn từ.',
    corePoints: [
      'Quy trình 4 bước giải quyết vấn đề hành vi: (1) Chuyện gì đang xảy ra? → (2) Vì sao lại xảy ra? (đói, mệt, quá tải, muốn tự chủ...) → (3) Mình có thể làm gì? → (4) Nếu chưa hiệu quả thì sao? (kiên trì thử cách khác hoặc nhờ hỗ trợ).',
      'Giải mã chữ "Không!" ở trẻ 1,5–2,5 tuổi: đây là dấu mốc tách mình thành cá thể độc lập và có thể mang 6 ý nghĩa khác nhau: con muốn tự làm, con không thích, con muốn chơi nốt, con muốn tự chọn, con đang sợ, hoặc con không muốn làm việc đó.',
      'Phòng ngừa cơn ăn vạ (thường bắt đầu khoảng 18 tháng): duy trì nề nếp ăn–ngủ–chơi đều đặn, nhận ra dấu hiệu báo trước khi con sắp mệt/cáu để chuyển sang hoạt động nhẹ nhàng hơn và hỗ trợ kịp thời khi việc quá sức.',
      'Trong cơn ăn vạ: giữ bình tĩnh, đảm bảo an toàn để con không tự làm đau mình hay người khác, ở yên lặng gần bên, KHÔNG nhượng bộ đòi hỏi vô lý và KHÔNG cố giảng giải đạo lý giữa lúc con đang gào khóc.',
      'Sau cơn ăn vạ: khi con đã lắng dịu, ôm ấp an ủi và gọi tên cảm xúc giúp con ("Lúc nãy con giận lắm đúng không? Khi nào con nói bằng lời, mẹ sẽ hiểu con cần gì").',
    ],
    doList: [
      'Giữ lịch sinh hoạt ăn, ngủ trưa, ngủ tối tương đối ổn định để giảm nguy cơ con bị quá đói hay quá mệt.',
      'Báo trước 5 phút và đưa ra 2 lựa chọn khi trẻ đang ở giai đoạn hay nói "Không!".',
      'Đưa con tới góc an toàn ít người qua lại khi ăn vạ ở nơi công cộng, giữ giọng trầm ấm và giữ vững ranh giới đã đặt ra.',
      'Ôm ấp, kết nối lại và hướng dẫn cách nói bằng lời sau khi cơn bão cảm xúc thực sự đi qua.',
    ],
    dontList: [
      'Không mua vội đồ chơi hay nhượng bộ đòi hỏi vô lý chỉ vì ngại ánh mắt người xung quanh (sẽ dạy con rằng cứ ăn vạ là được việc).',
      'Không cố giải thích lý lẽ dài dòng hay quát mắng giữa lúc con đang mất kiểm soát.',
      'Không tranh cãi tay đôi với trẻ 2 tuổi xoay quanh chữ "Không!" hay gắn nhãn con là "bướng bỉnh, hư đốn".',
    ],
    tryToday: {
      title: 'Ghi chú "khung giờ nhạy cảm" của con',
      action:
        'Quan sát hôm nay xem con thường cáu kỉnh hoặc dễ ăn vạ vào thời điểm nào nhất (sát bữa ăn, lúc quá buồn ngủ, hay khi phải ngừng chơi đột ngột) để chủ động báo trước 5 phút hoặc điều chỉnh lịch nghỉ sớm hơn 15 phút.',
      samplePhrase:
        'Mẹ ở ngay đây với con. Con đang rất giận vì chưa mua được xe. Mẹ đợi con bình tĩnh lại rồi mình nói chuyện nhé.',
    },
  },
  {
    id: 'hanh-vi-hung-hang-can-tranh-gianh-so-hai',
    bookId: 'hanh-vi',
    order: 6,
    title: 'Xử lý Hành vi Hung hăng, Cắn người, Tranh giành & Nỗi sợ hãi',
    readMinutes: 4,
    ageTags: ['1-2', '2-3', '3-6', '6-8'],
    summary:
      'Cách can thiệp kịp thời, công bằng và giàu tính giáo dục khi trẻ đánh, cắn, tranh đồ với anh chị em/bạn bè hoặc đối diện với những nỗi sợ hãi tuổi thơ.',
    keyQuote:
      'Với trẻ cắn người: hãy an ủi bạn bị cắn trước và tuyệt đối không cắn lại. Với nỗi sợ của con: hãy lắng nghe nghiêm túc, đừng bao giờ trêu chọc.',
    corePoints: [
      'Hành vi hung hăng (đánh, đẩy): trẻ thường đánh khi thất vọng, đói mệt, chưa biết cách diễn đạt khác hoặc bắt chước cảnh bạo lực từ xung quanh/màn hình. Cần giám sát sát sao, can thiệp kịp thời, làm gương không quát đánh, cắt nguồn phim/game bạo lực và dạy lời nói thay thế.',
      'Khi trẻ cắn người: (1) Quan tâm và an ủi người bị cắn trước (dạy sự đồng cảm và không vô tình thưởng sự chú ý cho hành vi cắn); (2) Nói bình tĩnh, dứt khoát: "Không cắn. Cắn rất đau. Răng là để ăn"; (3) TUYỆT ĐỐI KHÔNG CẮN LẠI; (4) Với trẻ lớn hơn, gợi ý đặt mình vào vị trí bạn và tìm cách ứng xử khác cho lần sau.',
      'Đánh nhau và tị nạnh giữa anh chị em/bạn bè: nếu chỉ tranh luận nhẹ, đứng gần quan sát; nếu đánh nhau hoặc nói lời gây tổn thương, tách trẻ ra ngay để hạ nhiệt rồi cùng tìm giải pháp. Nếu tranh giành một món đồ chơi, tạm cất món đồ đó đi để không ai có được cho đến khi cả hai đồng thuận cách chơi chung.',
      'Nỗi sợ hãi (bóng tối, người lạ, tiếng động lạ): sợ hãi là bản năng tự nhiên và hoàn toàn có thật trong mắt trẻ. Hãy nghiêm túc lắng nghe, ôm ấp tạo cảm giác an toàn, tránh phim/truyện kinh dị và để đèn ngủ dịu nếu cần.',
    ],
    doList: [
      'Giám sát chặt khi trẻ có xu hướng đánh hoặc cắn đang chơi cùng trẻ khác để can thiệp ngay trước khi xảy ra va chạm.',
      'Xử lý công bằng khi anh chị em tranh giành: tách nhau hạ nhiệt, tạm cất món đồ tranh chấp và hướng dẫn chia lượt chơi.',
      'Kiểm soát chặt phim hoạt hình, video, trò chơi có yếu tố đánh nhau hoặc hình ảnh đáng sợ.',
      'Công nhận nỗi sợ của con và cùng con kiểm tra không gian an toàn (như mở góc tủ tối ra xem cùng nhau).',
    ],
    dontList: [
      'TUYỆT ĐỐI không cắn lại con để "cho con biết đau" — điều đó chỉ dạy con rằng cắn là hành vi được phép.',
      'Không ép anh/chị lớn luôn phải nhường em vô điều kiện, vì trẻ 3–6 tuổi rất nhạy cảm với sự bất công.',
      'Không trêu chọc, chế giễu, nổi giận hay ép con "phải dũng cảm" đối mặt một mình với thứ con đang sợ.',
    ],
    tryToday: {
      title: 'Thống nhất quy tắc "Bàn tay dịu dàng – Răng để ăn"',
      action:
        'Cùng cả nhà nhắc nhẹ quy tắc "Bàn tay để ôm và giúp đỡ, răng chỉ dùng để ăn", đồng thời rà soát và gỡ bỏ các video, trò chơi có cảnh đánh nhau hoặc hình ảnh đáng sợ khỏi thiết bị gia đình.',
      samplePhrase:
        'Không cắn bạn. Cắn rất đau. Răng chỉ để ăn thôi. Khi bạn lấy đồ chơi, con hãy nói "Đây là của mình" hoặc gọi mẹ giúp nhé.',
    },
  },

  // =========================================================================
  // TRỤ CỘT 3: SỨC KHỎE (6 BÀI HỌC)
  // =========================================================================
  {
    id: 'tang-truong-van-dong-giac-ngu',
    bookId: 'suc-khoe',
    order: 1,
    title: 'Nền tảng Tăng trưởng, Vận động & Giấc ngủ chất lượng',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Mỗi đứa trẻ có một nhịp lớn lên riêng. Theo dõi biểu đồ tăng trưởng, chăm sóc tốt từ trước sinh, vận động vui mỗi ngày và ngủ đủ giấc là bộ ba giúp con phát triển toàn diện.',
    keyQuote:
      'Đừng so sánh con với bạn cùng tuổi — trẻ khỏe mạnh là trẻ tăng cân, tăng chiều cao đều đặn theo biểu đồ của riêng mình, cứng cáp và nhanh nhạy.',
    corePoints: [
      'Hai trẻ cùng độ tuổi và giới tính vẫn có vóc dáng và tốc độ phát triển rất khác nhau. Dấu hiệu trẻ khỏe mạnh là tăng trưởng đều trên biểu đồ cân nặng–chiều cao, cơ thể ngày càng cứng cáp và phản ứng linh hoạt với môi trường.',
      'Chăm sóc sức khỏe bắt đầu từ trước khi sinh: mẹ bầu ăn đủ 4 nhóm thực phẩm, bổ sung sắt và axit folic, khám thai ít nhất 3 lần, giữ tinh thần thư thái và tuyệt đối tránh rượu bia, khói thuốc lá hay tự ý dùng thuốc.',
      'Vận động thể chất mỗi ngày cùng gia đình (lăn bóng, đi dạo, chạy nhảy, nhún nhảy theo nhạc) giúp xương cơ chắc khỏe và trí não minh mẫn, đồng thời hạn chế thời gian ngồi trước màn hình (không khuyến khích dưới 2 tuổi).',
      'Trẻ nhỏ cần ngủ đủ 10–14 tiếng mỗi ngày kèm các giấc ngủ ngắn ban ngày tùy lứa tuổi. Trẻ sơ sinh ngủ theo nhịp riêng cả ngày lẫn đêm và cần vài tháng để ngủ đêm dài hơn; với trẻ lớn hơn, một giờ đi ngủ cố định mỗi tối giúp con ngủ sâu và ít cáu kỉnh.',
    ],
    doList: [
      'Cân đo định kỳ cho con tại trạm y tế hoặc cơ sở y tế để theo dõi đường cong tăng trưởng thay vì ước lượng bằng mắt thường.',
      'Làm gương thói quen vận động hằng ngày: cùng con đi bộ, chơi bóng, đạp xe hoặc nhảy múa theo nhạc vui.',
      'Xây dựng trình tự thư giãn cố định trước giờ đi ngủ buổi tối (tắm ấm, đánh răng, đọc sách/kể chuyện, tắt đèn đúng giờ).',
      'Đảm bảo phòng ngủ yên tĩnh, thoáng mát, gọn gàng và hoàn toàn không có khói thuốc lá.',
    ],
    dontList: [
      'Không so sánh cân nặng hay chiều cao của con với trẻ hàng xóm rồi tự gây áp lực ép con ăn.',
      'Không để trẻ thức quá khuya hoặc xem điện thoại, tivi sát giờ đi ngủ làm rối loạn giấc ngủ.',
      'Không tự ý dùng thuốc hay thực phẩm bổ sung trong thai kỳ và giai đoạn trẻ nhỏ khi chưa hỏi ý kiến nhân viên y tế.',
    ],
    tryToday: {
      title: '10 phút nhún nhảy & Khung giờ tắt đèn cố định',
      action:
        'Bật một bản nhạc thiếu nhi vui nhộn để cả nhà cùng nhún nhảy 10 phút vào buổi chiều, sau đó giữ đúng khung giờ tắt đèn đi ngủ tối nay.',
      samplePhrase:
        'Nào, hai mẹ con mình cùng nhảy theo bài hát này cho khỏe chân tay, rồi tối nay 9 giờ mình lên giường kể chuyện đi ngủ nhé!',
    },
    medicalNotice:
      'Nội dung chỉ mang tính giáo dục tham khảo. Hãy đưa trẻ đi cân đo định kỳ và khám bác sĩ/nhân viên y tế ngay nếu trẻ sụt cân, chậm lớn, không tăng trưởng trên biểu đồ hoặc trông mệt mỏi kéo dài.',
  },
  {
    id: 'dinh-duong-khong-ep-an',
    bookId: 'suc-khoe',
    order: 2,
    title: 'Dinh dưỡng khoa học 0–8 tuổi & Nghệ thuật "Không ép ăn"',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Nuôi con khỏe mạnh không nằm ở việc ép ăn hết bát, mà ở việc cung cấp đúng dưỡng chất theo từng chặng tuổi trong không khí bữa cơm vui vẻ và tôn trọng cảm giác no–đói của trẻ.',
    keyQuote:
      'Cha mẹ chọn món ăn bổ dưỡng và giờ ăn hợp lý — còn trẻ quyết định có ăn hay không và ăn bao nhiêu.',
    corePoints: [
      'Nguyên tắc phân chia trách nhiệm vàng: cha mẹ lo thực phẩm lành mạnh và lịch bữa ăn; trẻ lắng nghe bụng mình để quyết định lượng ăn. KHÔNG ép ăn, không dùng thức ăn làm phần thưởng hay hình phạt. Một món mới có thể cần được giới thiệu tới 20 lần trẻ mới chịu thử!',
      'Giai đoạn 0–6 tháng: cho bé bú sữa non trong 1 giờ đầu sau sinh và bú mẹ hoàn toàn theo nhu cầu — trong 6 tháng đầu, bé không cần thêm bất kỳ thức ăn hay đồ uống nào khác, kể cả nước lọc.',
      'Giai đoạn 6–12 tháng: bắt đầu ăn bổ sung từ tròn 6 tháng với thức ăn mềm giàu sắt (bột ngũ cốc, thịt, trứng), từ 2–3 bữa/ngày tăng lên 3–4 bữa từ 9 tháng, xen kẽ bữa phụ lành mạnh (chuối, đu đủ, khoai lang, sữa chua) và tiếp tục bú mẹ tới 2 tuổi hoặc lâu hơn. Lúc 8–9 tháng cho bé tập tự bốc ăn; 1 tuổi bé ăn được hầu hết món gia đình nhưng ít hoặc không muối, đường.',
      'Giai đoạn 1–8 tuổi: đa dạng 4 nhóm thực phẩm mỗi ngày gồm (1) tinh bột, ngũ cốc, họ đậu; (2) đạm động–thực vật (sữa, thịt, trứng, cá, tôm); (3) rau xanh và rau củ quả màu vàng/đỏ (rau muống, mùng tơi, bí đỏ, cà rốt, cải bó xôi); (4) chất béo động vật và dầu ăn. Chấp nhận trẻ 1–3 tuổi ăn vung vãi vì đó là cách trẻ học.',
    ],
    doList: [
      'Lấy cho con phần ăn nhỏ vừa sức (nếu muốn con có thể xin thêm) để con thấy tự tin hoàn thành bữa ăn.',
      'Kiên nhẫn bày lại món rau hoặc món mới nhiều lần trong không khí thoải mái mà không thúc ép.',
      'Cắt nhỏ, nấu mềm thực phẩm và luôn ngồi giám sát trẻ dưới 3 tuổi khi ăn để phòng tránh hóc nghẹn.',
      'Ăn cơm cùng gia đình, không mở tivi hay điện thoại để trẻ tập trung thưởng thức hương vị thức ăn.',
    ],
    dontList: [
      'Không ép ăn, dọa nạt, bóp miệng hay bế con đi rong khắp xóm để đút cơm.',
      'Không cho trẻ dưới 6 tháng uống thêm nước lọc hay ăn dặm quá sớm khi chưa có chỉ định y tế.',
      'Không cho trẻ nhỏ ăn các loại hạt cứng nguyên hạt, miếng thức ăn to trơn dễ gây hóc hoặc lạm dụng đồ ngọt, nước có ga.',
      'Không dùng bánh kẹo làm phần thưởng ép con ăn rau.',
    ],
    tryToday: {
      title: 'Bữa cơm 4 màu vui vẻ, không giục ăn',
      action:
        'Chuẩn bị bữa cơm gia đình đủ 4 nhóm thực phẩm nhiều màu sắc, lấy cho con một phần nhỏ vừa sức và chỉ trò chuyện vui vẻ suốt bữa mà không giục hay ép con ăn thêm miếng nào.',
      samplePhrase:
        'Hôm nay nhà mình có bí đỏ màu cam và rau xanh thật tươi! Con cứ tự xúc ăn theo bụng mình nhé, khi nào no con nói với mẹ.',
    },
    medicalNotice:
      'Nếu trẻ sụt cân, bú kém, trông uể oải kéo dài hoặc đường cong không tăng trưởng trên biểu đồ sức khỏe, cha mẹ cần đưa trẻ đi khám bác sĩ nhi khoa hoặc chuyên gia dinh dưỡng.',
  },
  {
    id: 'bon-la-chan-phong-benh',
    bookId: 'suc-khoe',
    order: 3,
    title: '4 Lá chắn phòng bệnh: Tiêm chủng, Rửa tay, Răng miệng & Không khói thuốc',
    readMinutes: 3,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Phòng bệnh luôn tốt và nhẹ nhàng hơn chữa bệnh. Bốn thói quen dự phòng đơn giản này tạo nên tấm khiên vững chắc bảo vệ hệ miễn dịch và hô hấp còn non yếu của trẻ.',
    keyQuote:
      'Rửa tay bằng xà phòng đúng cách, tiêm chủng đủ lịch, giữ hàm răng sữa sạch và căn nhà không khói thuốc là 4 món quà sức khỏe thiết thực nhất cho con.',
    corePoints: [
      'Tiêm chủng mở rộng & Vitamin A: đưa trẻ đi tiêm đầy đủ, đúng lịch để phòng các bệnh nguy hiểm (bạch hầu, ho gà, uốn ván, sởi, quai bị, rubella, bại liệt, Hib, thủy đậu, phế cầu, viêm màng não mô cầu...). Từ 6 tháng đến 5 tuổi, nhớ cho trẻ uống bổ sung Vitamin A mỗi 6 tháng tại trạm y tế.',
      'Rửa tay 6 bước bằng xà phòng của Bộ Y tế: thực hiện trước khi ăn, chế biến thức ăn, cho bé bú và sau khi đi vệ sinh, thay tã, lau mũi, chạm thịt cá sống, chăm người ốm, chơi ngoài trời hoặc chơi với vật nuôi.',
      'Chăm sóc răng miệng sớm: trẻ có khoảng 20 răng sữa khi tròn 3 tuổi. Trước khi mọc răng, dùng khăn mềm sạch ẩm rơ nhẹ lợi trên–dưới hằng ngày (sau khi đã rửa sạch tay). Khi mọc răng, chải nhẹ bằng bàn chải lông siêu mềm và rèn thói quen đánh răng sáng–tối.',
      'Môi trường 100% không khói thuốc lá: nhịp thở của trẻ nhanh hơn người lớn nên trẻ hít phải nhiều khí độc hơn nhiều lần. Tuyệt đối không hút thuốc trong nhà hay quanh trẻ; người vừa hút thuốc phải ra ngoài và rửa tay sạch trước khi bế bé.',
    ],
    doList: [
      'Cất giữ cẩn thận sổ tiêm chủng và đánh dấu sẵn lịch hẹn tiêm nhắc lại, lịch uống Vitamin A 6 tháng/lần.',
      'Rửa tay 6 bước cùng con và biến giờ đánh răng sáng–tối thành khoảng thời gian vui vẻ bằng cách làm gương trực tiếp.',
      'Yêu cầu lịch sự nhưng kiên quyết người thân và khách đến nhà không hút thuốc trong không gian sinh hoạt của trẻ.',
      'Hướng dẫn trẻ che miệng bằng khuỷu tay hoặc tay áo khi ho, hắt hơi.',
    ],
    dontList: [
      'Không trì hoãn hoặc bỏ sót các mũi tiêm chủng quan trọng khi trẻ đủ điều kiện sức khỏe.',
      'Không cho rằng "răng sữa rồi sẽ thay nên không cần chăm sóc", vì sâu răng sữa ảnh hưởng đến ăn nhai và răng vĩnh viễn.',
      'Không hút thuốc ở phòng bên cạnh hay cửa sổ rồi nghĩ rằng khói thuốc không bay tới chỗ trẻ.',
    ],
    tryToday: {
      title: 'Cùng con rửa tay 6 bước & đánh răng tối nay',
      action:
        'Đứng cạnh con trước bồn rửa tay, cùng nhau chà xà phòng đủ 6 bước trước bữa tối và cùng nhau đánh răng trước khi lên giường để làm tấm gương trực tiếp.',
      samplePhrase:
        'Hai mẹ con mình cùng thi xem ai rửa sạch kẽ ngón tay bằng xà phòng kỹ hơn nhé!',
    },
    medicalNotice:
      'Luôn giữ sổ tiêm chủng và trao đổi trực tiếp với cán bộ y tế tại trạm y tế xã/phường hoặc bệnh viện về lịch tiêm nhắc và các phản ứng sau tiêm cần theo dõi.',
  },
  {
    id: 'cham-soc-benh-thuong-gap',
    bookId: 'suc-khoe',
    order: 4,
    title: 'Nhận biết sớm trẻ ốm & Xử trí 5 vấn đề phổ biến tại nhà',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Trang bị kỹ năng chăm sóc ban đầu khoa học cho khóc dạ đề, tiêu chảy, sốt, ho và dị ứng — đồng thời nắm vững các dấu hiệu cờ đỏ cần đưa trẻ đi khám ngay lập tức.',
    keyQuote:
      'Chăm sóc đúng cách tại nhà giúp con dễ chịu hơn rất nhiều — nhưng nhận ra đúng thời điểm cần bác sĩ mới là chìa khóa an toàn.',
    corePoints: [
      'Chăm sóc chung & Chuẩn bị đi khám: đo nhiệt độ, cho bú mẹ/uống nước nhiều hơn, nghỉ ngơi; nếu da nóng không đắp thêm chăn mà chườm khăn ấm vùng nách và bẹn. Khi đi khám, ghi lại nhiệt độ, số lần nôn/tiêu chảy, đặc điểm phân, phát ban, khó thở và mang theo sổ khám/đơn cũ.',
      'Khóc dạ đề (sơ sinh): thường bắt đầu khoảng 2 tuần, đỉnh điểm lúc 2 tháng rồi giảm dần — không phải lỗi của bố mẹ hay bé. Thử da kề da, bế đung đưa nhẹ, hát ru, cho bú; nếu quá kiệt sức hay tức giận, đặt bé vào cũi an toàn và tạm rời phòng vài phút, nhờ người thân thay ca.',
      'Tiêu chảy (≥3 lần phân lỏng/24 giờ): ưu tiên số 1 là bù nước liên tục (bú mẹ, uống Oresol; công thức tự pha khi cần: 1 lít nước đun sôi để nguội + 4 thìa cà phê đường [20 ml] + 1/2 thìa cà phê muối [2 ml]). Ăn lỏng dễ tiêu, tránh nước hoa quả và đồ ngọt cho đến khi hết tiêu chảy.',
      'Sốt (≥38°C) & Ho: khi sốt hãy mặc đồ mỏng thoáng, KHÔNG chườm đá hay tắm nước lạnh (gây co mạch làm sốt cao hơn); chỉ cân nhắc dùng thuốc hạ sốt khi >38,5°C kèm trẻ khó chịu, đúng liều theo cân nặng và hướng dẫn y tế. Với ho, KHÔNG tự ý cho trẻ dưới 2 tuổi uống si-rô trị ho; tránh khói thuốc, khói bếp và dạy trẻ ho vào khuỷu tay.',
      'Dị ứng & Phản vệ: tránh xa tác nhân gây dị ứng đã biết (đậu phộng, trứng, sữa, hải sản, bụi, lông thú, thuốc...) và đi khám xác định dị nguyên. Nếu có dấu hiệu sốc phản vệ (khó thở, sưng môi/mắt/lưỡi/mặt, tim đập nhanh, thở nông, chóng mặt/ngất, da lạnh ẩm, tê ngứa miệng) phải CẤP CỨU NGAY LẬP TỨC.',
    ],
    doList: [
      'Theo dõi sát thân nhiệt, lượng nước uống/bú, số lần đi tiểu và độ tỉnh táo của trẻ khi con ốm.',
      'Pha Oresol đúng tỷ lệ hướng dẫn trên gói (hoặc đúng công thức chuẩn khi khẩn cấp) và cho trẻ uống từng ngụm nhỏ liên tục khi tiêu chảy.',
      'Đưa trẻ đi khám ngay nếu trẻ dưới 6 tháng bị sốt hoặc tiêu chảy, sốt >48 giờ, sốt kèm co giật/li bì/cứng cổ/phát ban, tiêu chảy có máu hoặc dấu hiệu mất nước, hoặc thở rít/khó thở.',
      'Ghi chép ngắn các triệu chứng và mang theo sổ khám bệnh cũ mỗi khi đến cơ sở y tế.',
    ],
    dontList: [
      'KHÔNG chườm nước đá, lau cồn hay tắm nước lạnh khi trẻ đang sốt; không ủ kín chăn dày.',
      'KHÔNG tự ý mua kháng sinh hoặc cho trẻ dưới 2 tuổi uống si-rô trị ho khi chưa có chỉ định của bác sĩ.',
      'KHÔNG cho trẻ bị tiêu chảy uống nước hoa quả đóng hộp, nước ngọt hay ăn đồ nhiều đường.',
      'KHÔNG chần chừ theo dõi tại nhà khi trẻ xuất hiện dấu hiệu phản vệ, khó thở, co giật hoặc li bì.',
    ],
    tryToday: {
      title: 'Kiểm tra nhanh tủ thuốc & danh bạ y tế',
      action:
        'Mở tủ thuốc gia đình (được khóa kín ngoài tầm với của trẻ) kiểm tra lại nhiệt kế, hạn sử dụng gói Oresol và lưu sẵn số điện thoại trạm y tế, bệnh viện nhi gần nhất.',
      samplePhrase:
        'Mẹ ôm con đây, con đang hơi sốt nên khó chịu một chút, mình mặc áo mỏng và uống thêm nước/bú mẹ cho đỡ mệt nhé.',
    },
    medicalNotice:
      'BẮT BUỘC LƯU Ý: Kiến thức này không thay thế chẩn đoán hay đơn thuốc của bác sĩ. Đưa trẻ đi khám/cấp cứu NGAY khi có bất kỳ dấu hiệu cờ đỏ nào: dấu hiệu phản vệ; trẻ <6 tháng bị sốt (≥38°C) hoặc tiêu chảy; sốt >48 giờ hoặc kèm co giật, li bì, cứng cổ, phát ban, nôn; tiêu chảy >24 giờ, phân đen/có máu hoặc mất nước (mắt trũng, miệng khô, ít tiểu); khó thở, thở rít, ho nôn nhiều hơn 1 lần.',
  },
  {
    id: 'ngoi-nha-an-toan-phong-tai-nan',
    bookId: 'suc-khoe',
    order: 5,
    title: 'Ngôi nhà an toàn & Phòng tránh tai nạn thương tích',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Học cách nhìn ngôi nhà qua "đôi mắt của trẻ" để chủ động loại bỏ nguy cơ bỏng, ngã, hóc, điện giật, ngộ độc và đuối nước — cả trong nhà lẫn ngoài trời.',
    keyQuote:
      'Chỉ trong một tích tắc, trẻ có thể bị thương — nhưng gần như mọi tai nạn thương tích đều có thể ngăn chặn trước khi xảy ra.',
    corePoints: [
      'Trẻ nhỏ rất tò mò, phát triển kỹ năng vận động cực nhanh nhưng chưa phân biệt được giữa "vui" và "nguy hiểm", nên sự chủ động phòng ngừa và giám sát của người lớn là quan trọng nhất.',
      'An toàn trong nhà (cầu thang, điện & hóa chất): lắp cửa chắn đầu và chân cầu thang; khóa kín thuốc, vitamin, hóa chất tẩy rửa ngoài tầm mắt và tầm với; bịt kín ổ điện, buộc gọn dây điện; cất bật lửa, diêm, dao kéo và đồ nóng xa tầm tay.',
      'An toàn khi tắm, ăn, ngủ và chơi: khi tắm luôn giữ trẻ trong tầm mắt và TẦM VỚI TAY, không bao giờ để trẻ một mình cạnh chậu/xô nước dù chỉ vài giây; khi ăn tránh xa bếp nấu và cắt nhỏ đồ ăn chống hóc (<3 tuổi); nơi ngủ gọn gàng không khói thuốc, không đồ chơi, túi nilon hay chăn màn lùng bùng; tách đồ chơi mảnh nhỏ/nam châm khỏi trẻ dưới 3 tuổi.',
      'An toàn ngoài trời: trẻ dưới 6 tuổi không đi bộ một mình; dạy quy tắc nắm tay và nhìn hai bên khi sang đường từ 3 tuổi; đội mũ bảo hiểm khi đi xe; tránh xa đường ray tàu hỏa, ao hồ–sông suối, máy móc nông nghiệp (máy cày, máy gặt), kho thuốc trừ sâu và gia súc lớn.',
      'Trò chơi "Đứng yên và Di chuyển" luyện phản xạ dừng lại ngay lập tức khi nghe hiệu lệnh của cha mẹ — kỹ năng cực hữu ích khi đi ngoài đường.',
    ],
    doList: [
      'Định kỳ ngồi xổm xuống ngang tầm mắt con để rà soát các vật nhỏ, dây điện, góc nhọn hay hóa chất có thể lọt vào tay bé.',
      'Nếu đang tắm cho trẻ mà có chuông cửa hoặc điện thoại, hãy quấn khăn và bế trẻ đi cùng thay vì để trẻ lại một mình.',
      'Cất thuốc và hóa chất trong hộp nguyên nhãn mác, có khóa kín trên cao — tuyệt đối không chiết hóa chất vào chai nước uống.',
      'Chuẩn bị sẵn một Túi Sơ cứu cơ bản và dán danh sách số điện thoại khẩn cấp ở nơi dễ thấy.',
    ],
    dontList: [
      'Không rời mắt khỏi trẻ dù chỉ vài giây khi trẻ đang ở trong chậu tắm, gần xô nước đầy, ao hồ hay bếp nấu.',
      'Không để bát canh nóng, phích nước sôi ở mép bàn hoặc trên khăn trải bàn trẻ có thể kéo xuống.',
      'Không cho trẻ dưới 3 tuổi chơi chung đồ chơi có chi tiết nhỏ, pin cúc áo hay nam châm của anh chị lớn.',
      'Không để trẻ dưới 6 tuổi tự sang đường hay chơi gần khu vực đường ray, máy nông nghiệp đang hoạt động.',
    ],
    tryToday: {
      title: '5 phút đi quanh nhà bằng "đôi mắt của con"',
      action:
        'Ngồi xổm xuống ngang chiều cao của con, đi một vòng quanh phòng khách, bếp và nhà tắm trong 5 phút để phát hiện và cất gọn ít nhất 3 vật tiềm ẩn nguy hiểm; sau đó cùng con chơi trò "Đứng yên và Di chuyển".',
      samplePhrase:
        'Khi nghe mẹ hô "Đứng yên!", con hóa thành bức tượng đứng im thật nhanh nhé — siêu giỏi luôn!',
    },
    suggestedPlay: {
      title: 'Trò chơi Đứng yên và Di chuyển',
      ageRange: '2–6 tuổi',
      steps: [
        'Bắt đầu luyện tập ngay trong phòng khách hoặc sân nhà an toàn để trẻ nắm luật chơi một cách hào hứng.',
        'Khi bạn hô "Di chuyển!", trẻ được đi bộ, chạy nhẹ hoặc nhảy nhót vui vẻ xung quanh.',
        'Bất ngờ bạn hô rõ ràng "Đứng yên!" — trẻ phải lập tức dừng chân đứng bất động như bức tượng trong vài giây, rồi được bạn khen ngợi nồng nhiệt.',
        'Lặp lại trò chơi vài lần mỗi tuần và áp dụng đúng khẩu lệnh "Đứng yên!" đó khi ra ngoài đường (gần ngã tư, xe cộ, ao hồ) để trẻ có phản xạ dừng khẩn cấp ngay lập tức.',
      ],
    },
    medicalNotice:
      'Luôn lưu sẵn số cấp cứu y tế (115) và địa chỉ bệnh viện gần nhất. Nếu trẻ bị hóc dị vật, bỏng nặng, đuối nước, ngộ độc hóa chất/thuốc hoặc chấn thương vùng đầu, hãy sơ cứu đúng nguyên tắc và đưa đi cấp cứu ngay lập tức.',
  },
  {
    id: 'an-toan-bao-ve-tre-111',
    bookId: 'suc-khoe',
    order: 6,
    title: 'Bảo vệ trẻ khỏi Bạo lực gia đình & Xâm hại trẻ em',
    readMinutes: 4,
    ageTags: ['0-1', '1-2', '2-3', '3-6', '6-8'],
    summary:
      'Nhận diện rõ 4 hình thức xâm hại trẻ em, trang bị cho con 5 bài học tự bảo vệ cơ thể từ sớm và nắm vững quy trình ứng xử, báo cáo đúng pháp luật qua Tổng đài 111.',
    keyQuote:
      'Không ai đáng bị xâm hại và không ai có quyền xâm hại trẻ em. Khi con dũng cảm kể lại, điều con cần nghe nhất là: "Không phải lỗi của con, bố mẹ tin con và sẽ bảo vệ con."',
    corePoints: [
      'Bạo lực gia đình (thể chất, tình dục, tinh thần) không chỉ làm tổn thương nạn nhân trực tiếp mà trẻ em chứng kiến cũng chịu tổn thương tâm lý sâu sắc và có nguy cơ lặp lại vòng lặp bạo lực khi trưởng thành.',
      '4 hình thức xâm hại trẻ em cần nhận diện rõ: (1) Xâm hại thể chất (đánh đập, dùng roi/thắt lưng, cứa, đốt, cắn, bóp cổ, lắc thô bạo); (2) Xâm hại tinh thần (bỏ mặc không yêu thương, sỉ nhục, mắng chửi, đe dọa, kỳ vọng quá sức, bắt chứng kiến bạo lực); (3) Xâm hại tình dục (dụ dỗ, ép buộc, động chạm gợi dục trực tiếp/gián tiếp — xảy ra với cả trẻ trai và trẻ gái); (4) Bỏ mặc/sao nhãng các nhu cầu cơ bản (ăn mặc, chỗ ở an toàn, y tế, học tập, yêu thương).',
      '5 bài học tự bảo vệ cơ thể dạy con càng sớm càng tốt (từ khoảng 3 tuổi): gọi đúng tên "bộ phận kín/riêng tư" (vùng che bởi đồ lót/đồ bơi); phân biệt động chạm phù hợp và không phù hợp; không ai được chạm vào vùng kín của con (trừ bác sĩ khám có người thân bên cạnh hoặc cha mẹ vệ sinh) và không ai được bắt con chạm vào vùng kín của họ; thuộc lòng quy tắc "KHÔNG – BỎ ĐI – KỂ LẠI"; và KHÔNG giữ "bí mật" với người lớn (chỉ có "bất ngờ" vui ngắn hạn như quà sinh nhật rồi sẽ sớm chia sẻ).',
      'Quy trình ứng xử khi trẻ tiết lộ bị xâm hại: giữ bình tĩnh → lắng nghe trọn vẹn, không ngắt lời hay sửa lời trẻ → khen con đã rất dũng cảm kể lại → khẳng định rõ ràng KHÔNG PHẢI LỖI CỦA CON và bố mẹ không giận con → chấp nhận cảm xúc của con, hứa bảo vệ con → báo cáo ngay tới Tổng đài Quốc gia Bảo vệ Trẻ em 111, công an, UBND xã/phường hoặc cán bộ bảo vệ trẻ em.',
    ],
    doList: [
      'Dạy con tự nhiên về "quy tắc đồ lót", vùng riêng tư và 3 bước "KHÔNG – BỎ ĐI – KỂ LẠI" ngay trong lúc tắm hoặc thay đồ từ 3 tuổi.',
      'Xây dựng bầu không khí tin cậy để con biết rằng mình có thể kể với cha mẹ mọi chuyện, kể cả khi có ai đó dặn "giữ bí mật".',
      'Tôn trọng quyền từ chối cái ôm hay nụ hôn của con với người lớn khác nếu con cảm thấy không thoải mái.',
      'Lưu sẵn số Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7) và lên tiếng báo cáo ngay khi phát hiện trẻ gặp nguy cơ.',
    ],
    dontList: [
      'Không dạy con giữ "bí mật" với người lớn, cũng không ép con phải ôm hôn người lạ để tỏ ra "ngoan".',
      'Không nghi ngờ, đổ lỗi, ngắt lời hay hỏi dồn dập mang tính trách móc khi trẻ đang dũng cảm kể chuyện bị xâm hại.',
      'Không im lặng, che giấu hay tự hòa giải khi phát hiện hành vi xâm hại hoặc bạo lực nghiêm trọng đối với trẻ em.',
    ],
    tryToday: {
      title: 'Lưu số 111 & Trò chuyện "Quy tắc đồ lót"',
      action:
        'Lưu ngay số Tổng đài Quốc gia Bảo vệ Trẻ em 111 vào danh bạ điện thoại; với trẻ từ 3 tuổi trở lên, nhân lúc tắm hoặc thay quần áo hãy nhẹ nhàng ôn cùng con 3 từ khóa "KHÔNG – BỎ ĐI – KỂ LẠI".',
      samplePhrase:
        'Vùng cơ thể được đồ lót che lại là vùng riêng tư của riêng con. Nếu ai chạm vào làm con khó chịu hoặc bắt con giữ bí mật, con hãy hô to KHÔNG, chạy BỎ ĐI ngay và KỂ LẠI cho bố mẹ nhé — bố mẹ luôn tin và bảo vệ con!',
    },
    medicalNotice:
      'KHẨN CẤP BẢO VỆ TRẺ EM: Khi nghi ngờ hoặc phát hiện trẻ bị bạo lực gia đình, xâm hại thể chất, tinh thần, tình dục hoặc bị bỏ mặc, hãy GỌI NGAY Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí, hoạt động 24/7), liên hệ Công an, UBND xã/phường hoặc cán bộ bảo vệ trẻ em tại địa phương. Đưa trẻ đi thăm khám y tế ngay nếu có thương tích.',
  },
];

export const LESSONS: Lesson[] = BASE_LESSONS.map((lesson) => {
  const enrichment = PARENT_LESSON_ENRICHMENTS[lesson.id];
  if (!enrichment) return lesson;
  return {
    ...lesson,
    pdfPageRefs: enrichment.pdfPageRefs,
    corePoints: [...lesson.corePoints, ...enrichment.additionalCorePoints],
    discussionQuestions: enrichment.discussionQuestions,
  };
});
