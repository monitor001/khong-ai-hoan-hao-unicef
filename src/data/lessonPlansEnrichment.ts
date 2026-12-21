import type { CoLearningLessonPlan, KidQuizItem } from '../types';

export interface CoLearningEnrichmentEntry {
  lessonPlan: CoLearningLessonPlan;
  extraKidQuiz: KidQuizItem;
  parentCornerEnrichment: {
    unicefSourceWithPages: string;
    additionalCorePoints: string[];
    additionalSamplePhrases: string[];
  };
}

export interface ParentLessonEnrichmentEntry {
  pdfPageRefs: string;
  additionalCorePoints: string[];
  discussionQuestions: string[];
}

/**
 * Dữ liệu giáo án bài học & làm giàu kiến thức đối chiếu 100% từ 3 cuốn PDF gốc
 * "Không Ai Hoàn Hảo" (Trí tuệ, Hành vi, Sức khỏe — UNICEF Việt Nam & Bộ LĐ-TB&XH, 2019).
 */
export const CO_LEARNING_ENRICHMENTS: Record<string, CoLearningEnrichmentEntry> = {
  "bai-1-cai-om-u-oa": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 2–4, 14–17, 20–24 (PDF tr. 8–10, 20–23, 26–30)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Cảm nhận niềm vui, sự an toàn và tin tưởng qua ánh mắt, nụ cười và cái ôm ấm áp của bố mẹ.",
        "Hiểu một cách trực quan qua trò chơi Ú òa và Trốn tìm rằng dù bố mẹ tạm khuất mắt, bố mẹ vẫn luôn quay lại bên con.",
        "Biết chủ động tìm đến vòng tay và gọi bố mẹ khi giật mình, sợ hãi hay lo lắng."
      ],
      "parentObjectives": [
        "Hiểu mối liên hệ song hành giữa phát triển cơ thể và phát triển não bộ cùng vai trò nền móng của sự gắn bó ngay từ trong bụng mẹ.",
        "Gỡ bỏ định kiến phổ biến rằng ôm ấp, dỗ dành khi bé khóc sẽ làm bé hư hoặc bện hơi.",
        "Thực hành đúng kỹ thuật các trò chơi gắn bó theo độ tuổi (Ú òa từ 4–5 tháng, 'Nó đâu rồi nhỉ?' 6–12 tháng, Trốn tìm cho trẻ lớn hơn)."
      ],
      "warmupQuestion": "Con ơi, khi nào con thích được ôm thật chặt nhất? Hôm nay mình cùng xem mẹ đã chơi trò gì làm bé Bông cười khúc khích nhé!",
      "storyReadPrompts": [
        "Sau đoạn mẹ lấy tay che mặt: Bố mẹ thử lấy tay che mặt mình giống mẹ của Bông và hỏi con: 'Ủa, bố/mẹ đi đâu mất rồi nhỉ? Con thử kéo tay bố/mẹ ra xem nào!'",
        "Sau đoạn mở tay reo 'Ú òa!': Mỉm cười thật rạng rỡ, chờ bé cười đáp lại rồi hỏi: 'Con nhìn gương mặt bé Bông xem, Bông đang cảm thấy thế nào?'",
        "Sau đoạn có tiếng sấm làm Bông òa khóc: Ôm con vào lòng một nhịp và hỏi dịu dàng: 'Có bao giờ con giật mình vì tiếng ồn lớn giống bé Bông không? Lúc ấy con muốn bố mẹ làm gì giúp con yên tâm?'",
        "Sau đoạn kết: Cùng con nhắc lại bí mật kỳ diệu: 'Dù bố mẹ tạm đi đâu một chút, bố mẹ vẫn luôn yêu thương và quay lại ôm con!'"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Với bé 0–6 tháng: ngồi gần ngang tầm mắt, lè lưỡi, phồng má và mỉm cười thật chậm để bé bắt chước; từ 4–5 tháng chơi Ú òa bằng tay hoặc khăn xô sạch, đợi bé giơ tay hoặc chân gạt tay bạn ra rồi mới reo nhẹ nhàng 'Ú òa!' và chờ bé cười lại mới che tiếp. Với bé 6–12 tháng: chơi thêm trò 'Nó đâu rồi nhỉ?' khi bé đánh rơi đồ chơi (hỏi rồi nhặt lên reo 'A đây rồi!'). Với bé 1–2 tuổi: để bé chủ động kéo khăn che mặt bố mẹ hoặc tìm món đồ chơi giấu dưới khăn."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Chơi Trốn tìm trong phòng an toàn, lần lượt đổi vai trốn và tìm. Khi bé trốn ở chỗ bạn vẫn nhìn thấy, hãy giả vờ không thấy và đi tìm vài chỗ khác nhau vừa gọi to 'Con đang ở đâu đấy?' để bé thật phấn khích trước khi reo 'Tìm được con rồi nhé!' và tặng con một cái ôm thật chặt."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Nâng cấp thành Trốn tìm đồ vật bí mật trong nhà kèm gợi ý 'nóng – lạnh' để cả nhà cùng cười đùa gắn kết, đồng thời thiết kế một 'Mật mã tạm biệt' riêng (đập tay, ôm 3 giây và hẹn giờ đón) mỗi sáng đi học để nuôi dưỡng cảm giác an toàn và kết nối bền chặt ở bậc tiểu học."
        }
      ],
      "homeExtension": "Thực hành 'Lời chào tạm biệt đáng tin cậy' suốt 7 ngày: mỗi khi rời nhà hoặc gửi con, luôn ngồi xuống ngang tầm mắt, ôm con, nói rõ khi nào quay lại và tuyệt đối không lén trốn đi; buổi tối dành trọn 5 phút chơi Ú òa/Trốn tìm hoặc ôm con trò chuyện không điện thoại.",
      "facilitatorTip": "Trong nhóm tập huấn cha mẹ cộng đồng, hãy mở đầu bằng câu hỏi không phán xét: 'Ở quê mình, mọi người thường nói gì khi mình bế dỗ bé ngay lúc bé khóc?' rồi dẫn dắt nhẹ nhàng tới thông điệp Trang 3 rằng sự quan tâm ấm áp không làm bé hư; mời cả các ông bố tham gia thực hành chơi Ú òa để nhấn mạnh vai trò gắn bó của cả cha lẫn mẹ.",
      "relatedParentLessonIds": [
        "su-gan-bo"
      ],
      "relatedScenarioIds": [
        "sc-15",
        "sc-1",
        "sc-9"
      ]
    },
    "extraKidQuiz": {
      "id": "l1-q3",
      "question": "Khi chơi Trốn tìm trong phòng cùng mẹ, lúc bé Bông tìm thấy mẹ rồi, bố mẹ và bé nên làm gì để trò chơi thêm vui nhỉ?",
      "options": [
        {
          "id": "l1-q3-a",
          "emoji": "😠",
          "label": "Cáu kỉnh vì phải đi tìm lâu quá",
          "isRecommended": false,
          "kidFeedback": "Ơ kìa, chơi Trốn tìm là để cả nhà cùng cười vui mà! Hít một hơi thật tươi rồi chơi tiếp cùng bố mẹ nhé!"
        },
        {
          "id": "l1-q3-b",
          "emoji": "🔄",
          "label": "Ôm nhau thật vui rồi đổi lượt để bé đi trốn, mẹ đi tìm",
          "isRecommended": true,
          "kidFeedback": "Hoan hô con! Lần lượt đổi vai trốn và tìm vừa vui bất tận, vừa giúp con biết bố mẹ luôn tìm thấy và ở bên con đấy!"
        },
        {
          "id": "l1-q3-c",
          "emoji": "🏃",
          "label": "Chạy ra ngoài đường một mình không nói với mẹ",
          "isRecommended": false,
          "kidFeedback": "Úi, chạy ra ngoài một mình không an toàn chút nào con ạ! Mình chỉ trốn ở góc an toàn trong nhà để bố mẹ dễ tìm thấy nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Trí tuệ — Cơ thể phát triển, trí tuệ phát triển; Sự gắn bó; Ú òa và trốn tìm; 0–12 tháng tuổi (Trang 2–4, 14–17, 20–24, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Trí tuệ và cơ thể lớn lên cùng nhau: cơ thể trẻ cần thức ăn đa dạng (gồm chất đạm và rau xanh), nghỉ ngơi – vận động và nơi an toàn để sống, học tập, vui chơi (Trang 2).",
        "Trong trò Ú òa, hãy chờ bé chủ động đưa tay hoặc chân gạt tay bạn ra mới reo 'Ú òa!'; trong trò Trốn tìm, hãy giả vờ không thấy dù bé trốn ở chỗ dễ nhìn để tăng niềm vui khám phá (Trang 4).",
        "Để bé 0–12 tháng cảm thấy yên tâm, hãy giữ giờ giấc sinh hoạt đều đặn, đặt bé ở nơi bé có thể nhìn thấy bạn, hôn – ôm – dụi đầu vào bé và cố gắng nhìn mọi thứ từ góc nhìn của bé (Trang 14, 20).",
        "Sự gắn bó là hành trình chung của cả bố (nam giới), mẹ và người chăm sóc; việc tham gia học kỹ năng làm cha mẹ được khuyến nghị càng sớm càng tốt, lý tưởng nhất là trước khi trẻ 3 tuổi (PDF tr. 4–5)."
      ],
      "additionalSamplePhrases": [
        "Ba/mẹ ở đâu nhỉ? ... Ú òa! Ba/mẹ đây rồi!",
        "Nó đâu rồi nhỉ? A đây rồi! Con thả nữa đi để mẹ nhặt cùng con nào!",
        "Con đang ở đâu đấy nhỉ? ... A, tìm được con rồi nhé! Ôm một cái thật chặt nào!"
      ]
    }
  },
  "bai-2-chiec-tui-ky-dieu": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 5–7, 26–29, 32, 45 (PDF tr. 11–13, 32–35, 38, 51)",
      "durationMinutes": "20 phút",
      "kidObjectives": [
        "Biết sử dụng linh hoạt 3 giác quan (tai nghe, mũi ngửi, tay sờ) để khám phá, đoán tên và miêu tả kết cấu đồ vật quanh nhà.",
        "Hào hứng tự mình thử làm việc mới và phụ giúp bố mẹ một việc nhà an toàn vừa sức mà không sợ chưa hoàn hảo."
      ],
      "parentObjectives": [
        "Vận dụng nguyên tắc 'Vui chơi chủ động là cách trẻ học' và 'Đừng làm hộ bé' trong sinh hoạt hàng ngày.",
        "Áp dụng trọn vẹn mục 'Hãy để trẻ giúp bạn' (Trang 45): kiên nhẫn chỉ cách làm, khen phần làm đúng, không sửa chữa sản phẩm của con, và biết đề xuất việc thay thế an toàn khi con muốn làm việc quá sức.",
        "Mở rộng vốn từ miêu tả cảm giác và kết cấu đồ vật cho trẻ qua tương tác hai chiều."
      ],
      "warmupQuestion": "Đố con nhé: nếu mình nhắm mắt lại không nhìn, các bộ phận nào trên cơ thể vẫn giúp mình đoán ra quả chuối hay chiếc thìa nhỉ?",
      "storyReadPrompts": [
        "Sau đoạn bố mang túi vải xanh bí ẩn: Hỏi con: 'Nếu là bé Bi, con đoán trong chiếc túi bí mật từ nhà bếp kia đang giấu những món đồ gì nào?'",
        "Sau đoạn Bi sờ và ngửi đoán quả chuối: Khuyến khích con kể thêm: 'Ngoài quả chuối, món trái cây hay gia vị nào trong bếp nhà mình cũng có mùi thơm đặc biệt hả con?'",
        "Sau đoạn bố ngồi cổ vũ không làm hộ: Hỏi con: 'Con thích tự mình thò tay khám phá đoán đồ hay thích người lớn nói luôn đáp án?'",
        "Sau đoạn Bi nhặt rau và xếp khăn giúp bố: Hỏi con: 'Hôm nay con muốn làm trợ lý nhỏ giúp bố mẹ một việc an toàn nào trong nhà?'"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Với bé 0–12 tháng: không bịt mắt bé, chỉ dụi nhẹ vào tay bé các chất liệu sạch khác nhau (chăn mềm, khăn tắm, mảnh vải) hoặc lắc chai nhựa kín chứa hạt cho bé nghe âm thanh. Với bé 1–2 tuổi: để bé tự thò tay lấy các món đồ to an toàn trong túi vải (thìa gỗ, cốc nhựa, bọt biển), gọi tên tính chất đồ vật và biến việc dọn dẹp thành trò vui ('Mình hãy cùng nhặt những đồ chơi kia lên cùng nhau đi con!')."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Chơi đủ 3 vòng Chiếc túi khám phá (Lắng nghe: chìa khóa, giấy cắt vụn, bút bấm; Ngửi: lọ nhỏ đựng chuối, gừng, tỏi, hành, giấm; Sờ: bọt biển, tờ báo, khăn giấy, thìa gỗ). Thử thêm luật 'kể tên vật hoặc yêu cầu tìm vật có bề mặt nhẵn' mà không nhìn, rồi lần lượt đổi vai để bé đố lại bố mẹ. Kết thúc bằng 1 việc nhà nhỏ vừa sức và giữ nguyên thành quả của con."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Đổi vai đố nhau các mùi gia vị khó hơn và phân loại đồ vật trong túi theo kích cỡ, hình dáng, kết cấu; mở rộng thành hoạt động cùng cả nhà nấu ăn đơn giản, làm vườn hoặc thử nghiệm quan sát bề mặt đồ vật qua kính lúp để nuôi dưỡng tinh thần chủ động khám phá."
        }
      ],
      "homeExtension": "Lập góc 'Trợ lý nhỏ mỗi ngày' trong tuần: giao cho con 1 việc nhà cố định an toàn phù hợp độ tuổi (bỏ đồ vào giỏ, bày bát nhựa, xếp khăn, nhặt rau hoặc tự chuẩn bị đồ dùng học tập), cam kết không sửa lại thành quả của con và khen cụ thể nỗ lực của con mỗi ngày.",
      "facilitatorTip": "Trong buổi sinh hoạt phụ huynh, hãy chuẩn bị một Chiếc túi khám phá thật và mời 2–3 cha mẹ lên nhắm mắt sờ – ngửi – nghe đoán đồ trước lớp. Sau tiếng cười vui vẻ, hỏi thảo luận: 'Có bao giờ vì vội mà mình làm hộ hoặc lỡ tay sửa lại việc con vừa giúp không? Tuần này mình có thể kiên nhẫn trao quyền cho con ở việc nhỏ nào?'",
      "relatedParentLessonIds": [
        "vui-choi-de-hoc",
        "do-choi-tu-lam-choi-ngoai-troi"
      ],
      "relatedScenarioIds": [
        "sc-7"
      ]
    },
    "extraKidQuiz": {
      "id": "l2-q3",
      "question": "Bé Bi muốn giúp mẹ thái cà rốt bằng con dao sắc trong bếp, nhưng việc đó chưa an toàn cho bé. Mẹ và Bi nên làm thế nào nhỉ?",
      "options": [
        {
          "id": "l2-q3-a",
          "emoji": "🥬",
          "label": "Mẹ giải thích con chưa đủ lớn để cầm dao sắc, rồi nhờ Bi nhặt rau và rửa cà rốt giúp mẹ",
          "isRecommended": true,
          "kidFeedback": "Tuyệt vời quá! Mẹ vừa giữ an toàn cho Bi, vừa tìm ngay một việc thật hay để Bi làm trợ lý nhà bếp đấy!"
        },
        {
          "id": "l2-q3-b",
          "emoji": "🔪",
          "label": "Để Bi tự cầm dao sắc thái một mình mà không cần người lớn",
          "isRecommended": false,
          "kidFeedback": "Úi, dao sắc dễ làm đứt tay đau lắm con ơi! Khi nào lớn hơn nữa mình mới tập dùng dao cùng người lớn nhé!"
        },
        {
          "id": "l2-q3-c",
          "emoji": "🚫",
          "label": "Không bao giờ cho Bi vào bếp phụ giúp mẹ việc gì nữa",
          "isRecommended": false,
          "kidFeedback": "Ơ, trong bếp có bao nhiêu việc an toàn và vui như nhặt rau, rửa rau, xếp thìa nhựa mà! Mình chọn việc an toàn là được nha!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Trí tuệ — Vui chơi là cách để trẻ học; Chiếc túi khám phá; 1–2 tuổi & Hãy để trẻ giúp bạn (Trang 5–7, 26, 29, 32, 45, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Trong trò 'Chiếc túi khám phá', hãy lần lượt đổi vị trí để trẻ được đố lại bạn; bổ sung thêm vật tạo âm thanh như giấy cắt vụn, bút bấm lách cách và gọi tên đủ các kết cấu bề mặt: dặm dặm, mềm mại, nhám, rít, nhẵn (Trang 6–7).",
        "Ở lứa tuổi 1–2, 'bé đang học thông qua làm, không có gì tốt hoặc tệ cả': biến yêu cầu thành câu rủ vui vẻ ('Mình hãy cùng nhặt những đồ chơi kia lên cùng nhau đi con') và đưa lựa chọn dễ dàng ('Con muốn ăn cơm hay cháo trước?') sẽ hiệu quả hơn mệnh lệnh (Trang 26).",
        "Khi trẻ 3–6 tuổi muốn giúp một việc không an toàn, hãy bình tĩnh giải thích rằng trẻ chưa đủ lớn để làm việc đó và tìm ngay một việc khác an toàn để trẻ được góp sức (Trang 45).",
        "Khuyến khích trẻ luyện tập và rút kinh nghiệm từ sai lầm trong phạm vi an toàn sẽ giúp trẻ tin rằng mình có khả năng học và làm được nhiều việc (Trang 45)."
      ],
      "additionalSamplePhrases": [
        "Mình hãy cùng nhặt những đồ chơi kia lên cùng nhau đi con!",
        "Việc cầm dao này chưa an toàn vì con chưa đủ lớn, nhưng con giúp mẹ nhặt rau và xếp bát nhựa nhé!",
        "Con thử không nhìn mà tìm giúp bố/mẹ đồ vật có bề mặt nhẵn ở trong túi xem nào! Xong rồi đến lượt con đố lại bố/mẹ nhé!"
      ]
    }
  },
  "bai-3-khu-rung-cau-chuyen": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 8–11, 17, 24, 36–37, 46, 51–54 (PDF tr. 14–17, 23, 30, 42–43, 52, 57–60)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Yêu thích khung giờ trò chuyện, đọc sách tranh, nghe kể chuyện gia đình/dân gian và đọc bài vè mỗi ngày.",
        "Tự giác và vui vẻ cùng cả nhà cất điện thoại, tắt TV trong bữa ăn và trước giờ đi ngủ.",
        "Nhận ra 'chữ có ở khắp nơi' quanh cuộc sống và tự tin kể về suy nghĩ, câu chuyện của mình."
      ],
      "parentObjectives": [
        "Nắm rõ 4 tác hại của màn hình và khuyến cáo không cho trẻ dưới 2 tuổi xem TV/màn hình; chủ động làm gương giảm thời gian màn hình của chính cha mẹ.",
        "Tự tin đọc và kể chuyện truyền miệng bằng tiếng mẹ đẻ ngay cả khi không có sách đắt tiền, kết nối kho tàng bài vè từ ông bà và cộng đồng.",
        "Áp dụng kỹ thuật đọc sách, đọc vè và kể chuyện tương tác phù hợp từng nhóm tuổi 0–8."
      ],
      "warmupQuestion": "Trước khi nghe chuyện, cả nhà mình cùng cất điện thoại lên kệ cao cho 'bạn điện thoại đi nghỉ' nhé! Đố con biết tối nay gia đình bé Bông đã bước vào khu rừng phép màu ở đâu?",
      "storyReadPrompts": [
        "Sau đoạn cả nhà cho bạn điện thoại đi ngủ sớm: Hỏi con: 'Nhà mình có muốn đặt một cái tên thật hay cho giờ đọc sách – kể chuyện mỗi tối giống nhà bé Bông không?'",
        "Sau đoạn bố mẹ giả giọng bác Gấu, chú Thỏ và Bông bịa lời cho bạn Sóc: Mời con thử giả giọng 1 con vật con thích và nghĩ xem bạn Sóc sẽ nói câu gì tiếp theo.",
        "Sau đoạn bà ngoại kể chuyện ngày xưa, đọc bài vè 'Chi chi chành chành' và Bông thấy chữ trên biển hiệu: Cùng con vỗ tay đọc nhanh bài vè rồi hỏi: 'Ở trong bếp hay ngoài đường, con có từng thấy chữ cái quen trên hộp sữa hay biển hiệu nào không?'",
        "Sau đoạn kết đôi mắt dễ chịu và giấc ngủ êm ái: Hỏi con: 'Khi được nghe kể chuyện ấm áp trước lúc ngủ thay vì xem màn hình, con thấy trong lòng thế nào?'"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Với bé 0–6 tháng: ôm bé trong lòng đọc sách tranh với giọng vui vẻ dù bé chưa hiểu chữ, đồng thời 'tường thuật' việc bạn đang làm hàng ngày. Với bé 6–12 tháng: xem album ảnh gia đình kể chuyện theo ảnh, đọc bài vè 'Chi chi chành chành' kết hợp xoa bóp nhẹ, vẽ chữ cái lên bụng bé hoặc lắc xúc xắc. Với bé 1–2 tuổi: để bé tự giở trang, chỉ hình đặt câu hỏi và gọi tên các cảm giác vui, buồn, giận, sợ."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Với bé 2–3 tuổi: đọc bài vè quen vài lần rồi bỏ trống từ cuối dòng cho bé tự điền vào; xem gương mặt nhân vật trên sách/tạp chí để bé gọi tên cảm xúc. Với trẻ 3–6 tuổi: đọc đa dạng sách tranh, sách truyện và sách làm thủ công; hát bài hát có hành động; thay phiên nhau kể chuyện nối tiếp, chia sẻ truyện cười và nghe chuyện về quê hương bằng tiếng mẹ đẻ."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Thay phiên nhau đọc to sách truyện mỗi tối và thảo luận sâu ('Con thích đoạn nào nhất và tại sao? Nhân vật yêu thích/không yêu thích của con là ai và vì sao?'); khuyến khích con tự gấp giấy viết và vẽ một cuốn sách của riêng mình, đồng thời duy trì thói quen kể chuyện trường lớp trong bữa cơm tối không màn hình."
        }
      ],
      "homeExtension": "Thực hiện cam kết '3 Không – 1 Có' suốt tuần: Không màn hình dưới 2 tuổi, Không màn hình trong bữa ăn, Không màn hình trước giờ ngủ — và Có ít nhất 10 phút mỗi tối đọc sách hoặc kể chuyện gia đình bằng tiếng mẹ đẻ, cộng thêm 1 lần săn tìm 'Chữ có ở khắp nơi' khi đi chợ cuối tuần.",
      "facilitatorTip": "Nhiều phụ huynh ngại nhà ít sách đẹp hoặc ít chữ — tập huấn viên hãy nhấn mạnh thông điệp Trang 10: 'Bạn không cần sách để kể chuyện'. Mời mỗi cha mẹ trong buổi sinh hoạt chia sẻ 1 bài vè, bài hát ru hoặc câu chuyện dân gian bằng chính tiếng mẹ đẻ của gia đình mình để khơi dậy niềm tự hào văn hóa và sự tự tin.",
      "relatedParentLessonIds": [
        "noi-chuyen-doc-sach-ke-chuyen",
        "thoi-gian-man-hinh"
      ],
      "relatedScenarioIds": [
        "sc-16",
        "sc-2",
        "sc-9"
      ]
    },
    "extraKidQuiz": {
      "id": "l3-q3",
      "question": "Khi đi chợ hoặc đi dạo cùng bố mẹ, ngoài trang sách ra, bé có thể tìm thấy chữ cái thú vị ở đâu nữa nhỉ?",
      "options": [
        {
          "id": "l3-q3-a",
          "emoji": "🙈",
          "label": "Chữ chỉ có ở trong lớp học thôi, ngoài đường không có chữ đâu",
          "isRecommended": false,
          "kidFeedback": "Ồ, con thử nhìn kỹ quanh đường phố xem! Có bao nhiêu chữ cái đang trốn trên biển hiệu chờ con khám phá đấy!"
        },
        {
          "id": "l3-q3-b",
          "emoji": "📱",
          "label": "Phải mở điện thoại xem video thật lâu mới thấy chữ",
          "isRecommended": false,
          "kidFeedback": "Không cần nhìn màn hình đâu con ơi! Thế giới xung quanh mình đầy ắp chữ cái vui nhộn luôn!"
        },
        {
          "id": "l3-q3-c",
          "emoji": "🏪",
          "label": "Trên biển hiệu cửa hàng, bao bì hộp sữa và nhãn mác thức ăn — chữ có ở khắp nơi!",
          "isRecommended": true,
          "kidFeedback": "Siêu chuẩn luôn! Chữ có ở khắp mọi nơi quanh mình — lần sau đi chợ bố mẹ và con cùng chơi trò săn tìm chữ cái nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Trí tuệ — Tạo cho trẻ thật nhiều cơ hội để học; Sách, đọc và kể chuyện; Trẻ và Thời gian ngồi trước màn hình (Trang 8–11, 17, 24, 36–37, 46, 51–54, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "'Nói chuyện và lắng nghe là những bước đầu tiên để trẻ học đọc và viết' (Trang 46, 54); ngay từ 0–6 tháng, đọc cho bé nghe tuy bé chưa hiểu chữ nhưng là thời gian vàng để ôm ấp và gắn bó (Trang 17).",
        "Kể chuyện về tổ tiên, truyền thống, giá trị sống bằng ngôn ngữ mẹ đẻ tạo cho trẻ niềm tự hào về di sản văn hóa và cảm giác gắn bó với cộng đồng; hãy tham khảo thêm bài vè, bài hát từ ông bà, người lớn tuổi, già làng, trưởng bản (Trang 10, 24, 36).",
        "Tránh tạo 'thói quen dùng ti vi hoặc máy tính' ở trẻ vì màn hình không chỉ làm giảm chú ý và gây béo phì mà còn có nguy cơ kích thích ăn uống không lành mạnh và khiến trẻ tiếp xúc hình ảnh bạo lực, từ ngữ không tốt (Trang 11).",
        "Với trẻ 6–8 tuổi, ngoài thay phiên đọc và hỏi cảm nhận về nhân vật/tình tiết, hãy khuyến khích trẻ tự làm một cuốn sách của riêng mình (Trang 52, 54)."
      ],
      "additionalSamplePhrases": [
        "Hôm nay ở trường có chuyện gì thú vị không con? Bố/mẹ cũng có một chuyện vui trong ngày muốn kể cho con nghe nè!",
        "Trong câu chuyện mình vừa đọc, con thích đoạn nào nhất và nhân vật nào khiến con ấn tượng nhất, vì sao nhỉ?",
        "Nghe mẹ đọc bài vè rồi con điền chữ cuối nhé: Chi chi chành chành, cái đanh thổi...!"
      ]
    }
  },
  "bai-4-xuong-do-choi-tu-lam": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 9, 12–13, 18–19, 31, 37–38, 47–48, 51–56 (PDF tr. 15, 18–19, 24–25, 37, 43–44, 53–54, 57–62)",
      "durationMinutes": "20–25 phút",
      "kidObjectives": [
        "Nhận biết và sáng tạo đồ chơi từ các vật dụng sẵn có an toàn trong nhà (lõi giấy, thùng các-tông, chai nhựa sạch, quần áo cũ), đồng thời tránh xa vật nguy hiểm.",
        "Nuôi dưỡng tinh thần can đảm, không sợ mắc lỗi: hiểu rằng cả người lớn cũng có lúc nhầm, quan trọng là bình tĩnh sửa và thử lại.",
        "Hứng thú vận động, lắng nghe âm thanh thiên nhiên và quan sát thế giới xung quanh khi chơi ngoài trời."
      ],
      "parentObjectives": [
        "Tận dụng 5 nhóm đồ chơi sẵn có quanh nhà và hoạt động chơi ngoài trời, giảm áp lực phải mua đồ chơi đắt tiền.",
        "Thấu hiểu sự nhạy cảm và xu hướng tự phê phán ở trẻ 6–8 tuổi để bảo vệ lòng tự trọng của con.",
        "Thực hành làm gương thái độ học từ sai lầm, tôn trọng giờ chơi tự do của trẻ, mời con tham gia quyết định phù hợp của gia đình và chú ý sớm dấu hiệu bắt nạt."
      ],
      "warmupQuestion": "Đố con nhé: một chiếc thùng các-tông rỗng và hai cái lõi giấy vệ sinh sắp bỏ đi có thể biến hình thành những món đồ chơi siêu ngầu nào?",
      "storyReadPrompts": [
        "Sau đoạn cả nhà mở Xưởng Đồ Chơi Tự Làm: Hỏi con: 'Nếu mở Xưởng Đồ Chơi hôm nay, con muốn biến thùng các-tông thành ngôi nhà, xe buýt, tàu hỏa hay con thuyền?'",
        "Sau đoạn ống nhòm bị bong băng dính và Bi bảo 'con vụng quá': Hỏi đồng cảm: 'Lúc món đồ mình làm bị bung ra, trong lòng anh Bi thấy thế nào? Có bao giờ con làm sai rồi muốn bỏ cuộc giống Bi không?'",
        "Sau đoạn mẹ kể mẹ cũng cắt méo cửa sổ và rủ Bi thử lại: Bố/mẹ kể thật một lần gần đây chính mình làm nhầm rồi sửa lại, sau đó hỏi: 'Biết cả bố mẹ cũng từng mắc lỗi, con thấy yên tâm thử lại hơn chưa?'",
        "Sau đoạn Bi hoàn thành ống nhòm và reo vui: Khích lệ con: 'Bây giờ mình cùng mở Xưởng Đồ Chơi của riêng nhà mình nhé!'"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Với bé 0–12 tháng: dùng vật dụng bếp an toàn (thìa gỗ, bát nhựa, cốc đo thể tích, chai nhựa sạch đậy kín chứa hạt lắc kêu) và nhớ đồ chơi tốt nhất cho bé 0–6 tháng là khuôn mặt, nụ cười và bàn tay bạn. Với bé 1–2 tuổi: xếp chồng hộp rỗng, chơi 'đồ chơi lộn xộn' an toàn ngoài sân (cát, nước, xô xẻng, đất nặn) và nghe âm thanh tự nhiên như tiếng gió, lá xào xạc, gà gáy, chó sủa."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Cùng con làm ống nhòm hoặc rối tay từ lõi giấy vệ sinh, rối tất, biến thùng các-tông lớn thành ngôi nhà/xe buýt/tàu hỏa/thuyền và dùng áo khoác, mũ cũ để hóa trang đóng kịch. Mang ống nhòm ra sân hoặc khi đi mua thực phẩm để chơi trò Cửa hàng 'Tôi thấy...' ('Tôi đang thấy thứ gì đó màu đỏ và tròn')."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Tự thiết kế mô hình từ hộp các-tông hoặc làm thí nghiệm khám phá trong nhà/ngoài trời với cốc, nhiệt kế, kính lúp, chai lọ lưu trữ. Dành cho con quỹ thời gian chơi tự do để tự chọn chơi bóng, nhảy dây hay vẽ tranh; khi con gặp khó khăn hay mắc lỗi, cùng phân tích cách sửa và ghi nhận cụ thể điểm mạnh của con."
        }
      ],
      "homeExtension": "Đặt 1 chiếc thùng 'Kho báu tái chế' ở góc nhà để gom lõi giấy sạch, hộp bánh, chai nhựa sạch làm góc sáng tạo miễn phí; cuối tuần dành 30 phút chơi ngoài trời tự do hoặc chơi 'Tôi thấy...' và mời con góp ý 1 quyết định nhỏ của gia đình (món ăn hoặc địa điểm đi dạo).",
      "facilitatorTip": "Tổ chức trò chơi nhóm 10 phút 'Biến hóa từ 0 đồng': phát cho mỗi nhóm phụ huynh 1 thùng các-tông, 2 lõi giấy, 1 chiếc tất cũ để sáng tạo trò chơi cho các lứa tuổi. Với nhóm có con 6–8 tuổi, mở thêm phần chia sẻ ngắn về cách làm gương 'mắc lỗi không sao' và nhận diện sớm dấu hiệu con bị bắt nạt ở trường.",
      "relatedParentLessonIds": [
        "do-choi-tu-lam-choi-ngoai-troi",
        "nuoi-duong-tu-tin-khong-so-sai"
      ],
      "relatedScenarioIds": [
        "sc-17",
        "sc-18",
        "sc-10",
        "sc-7"
      ]
    },
    "extraKidQuiz": {
      "id": "l4-q3",
      "question": "Làm xong chiếc ống nhòm lõi giấy, mang ra sân hoặc công viên chơi ngoài trời giúp bé khám phá thêm điều kỳ diệu gì nhỉ?",
      "options": [
        {
          "id": "l4-q3-a",
          "emoji": "🛋️",
          "label": "Ở ngoài trời chẳng có gì vui bằng ngồi im một chỗ trong phòng tối",
          "isRecommended": false,
          "kidFeedback": "Ra ngoài trời rộng rãi có nắng, có gió và bao nhiêu điều mới lạ không thể làm được trong nhà đâu con ạ!"
        },
        {
          "id": "l4-q3-b",
          "emoji": "🍃",
          "label": "Nghe tiếng gió, lá cây xào xạc, tiếng gà gáy và tha hồ chạy nhảy, chơi trò 'Tôi thấy...'",
          "isRecommended": true,
          "kidFeedback": "Chuẩn không cần chỉnh! Ngoài trời là sân chơi khổng lồ giúp cơ thể khỏe khoắn và tai mắt mình tinh anh hơn mỗi ngày đấy!"
        },
        {
          "id": "l4-q3-c",
          "emoji": "😠",
          "label": "Phải chơi y hệt bạn bên cạnh, không được tự chọn trò mình thích",
          "isRecommended": false,
          "kidFeedback": "Khi có thời gian chơi tự do, con có thể tự chọn đá bóng, nhảy dây hay vẽ tranh theo ý thích của riêng mình nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Trí tuệ — Chơi ngoài trời; Đồ chơi tự làm hoặc sẵn có; Trò chơi Cửa hàng 'Tôi thấy'; 6–8 tuổi (Trang 9, 12–13, 19, 37, 48, 51–54, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Nguyên tắc vàng của đồ chơi: 'Bất cứ đồ chơi nào của bé đều phải mang tính an toàn và vui vẻ. Bạn có thể tìm thấy nhiều đồ chơi cho bé trong chính ngôi nhà của bạn' (Trang 13).",
        "Bổ sung các vật dụng sẵn có giàu sáng tạo từ sách gốc: khăn lau bát, cốc đo thể tích nhựa, hộp thức ăn chơi đồ hàng, hộp to làm xe buýt/thuyền, áo khoác và mũ hóa trang (Trang 12), hộp và túi giấy để phân loại (Trang 38), cốc – nhiệt kế – kính lúp cho trẻ 6–8 tuổi khám phá khoa học (Trang 54).",
        "Ở tuổi 6–8, trẻ muốn làm vừa lòng bố mẹ, thầy cô nên rất coi trọng việc làm 'đúng cách', dễ xấu hổ và tự phê phán khắt khe; hãy cho trẻ đóng góp ý kiến vào quyết định phù hợp của gia đình và bảo vệ thời gian chơi tự do của con (Trang 48, 51).",
        "Khuyến khích trẻ kết bạn để rèn kỹ năng chia sẻ, thương lượng, nhưng luôn quan tâm lắng nghe và để ý sớm nếu có dấu hiệu hành vi bắt nạt (Trang 52)."
      ],
      "additionalSamplePhrases": [
        "Mẹ đang thấy một thứ màu đỏ và hình tròn ở quầy kia — con dùng ống nhòm đoán xem là gì nào!",
        "Cuối tuần này con muốn góp ý nhà mình nấu món gì hoặc đi chơi ở đâu không?",
        "Con đã rất kiên trì thử lại dù lần đầu bị tuột băng dính — mắc lỗi là cách giúp mình học giỏi lên mà!"
      ]
    }
  },
  "bai-5-khu-vuon-cam-xuc": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 2–5, 25, 40–41 (PDF trang 8–11, 31, 46–47)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Nhận diện và gọi tên được 4 cảm xúc cơ bản (Vui, Buồn, Giận, Sợ) và mở rộng thêm Phấn khích, Thất vọng, Ghen tị ở trẻ lớn hơn.",
        "Hiểu rằng không có cảm xúc nào là xấu hay hư; biết nói cảm xúc thành lời với bố mẹ thay vì giấu kín hoặc ném đồ.",
        "Bước đầu biết quan sát nét mặt của người khác và nhân vật trong sách để đồng cảm với cảm xúc của họ."
      ],
      "parentObjectives": [
        "Thực hành gọi tên và chấp nhận cảm xúc của con trước khi giải thích hay nhắc nhở hành vi.",
        "Thấu hiểu tính khí bẩm sinh riêng của con để hòa hợp thay vì so sánh hay gắn nhãn tiêu cực.",
        "Lắng nghe nghiêm túc nỗi sợ tuổi thơ của con và làm gương cách người lớn đối mặt với cảm xúc khó một cách lành mạnh."
      ],
      "warmupQuestion": "Hôm nay khu vườn trong lòng con đang có thời tiết thế nào nhỉ — nắng vàng vui vẻ, mây xám hơi buồn, sấm chớp hơi giận, hay gió thổi hơi lo sợ một chút?",
      "storyReadPrompts": [
        "Sau đoạn 1 (tháp gỗ đổ): Con nhìn đôi má đỏ bừng và lông mày của bé Bông xem — nếu con xếp mãi một tòa tháp thật cao mà bị đổ rào, trong bụng con sẽ thấy thế nào?",
        "Sau đoạn 2–3 (mẹ gọi tên cảm xúc và ôm Bông): Mẹ Bông đã nói và làm điều gì giúp trái tim Bông dịu lại? Mẹ có chê Bông khóc nhè không nhỉ?",
        "Sau đoạn 4 (mây xám tan dần): Con có nhớ lần nào bố mẹ hoặc bạn của con cũng từng buồn hay sợ giống Bông không?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Ngồi ngang tầm mắt hoặc bế bé trước gương, diễn chậm rãi các nét mặt Vui, Buồn, Ngạc nhiên và gọi tên thật ngắn gọn ('Mẹ cười vui này!', 'Con đang bực vì chưa lắp được hộp'). Đáp ứng ấm áp khi bé khóc để xây nền gắn bó an toàn."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Cùng bé vẽ 4 thẻ khuôn mặt (Vui, Buồn, Giận, Sợ), úp xuống bàn rồi lần lượt bốc thẻ diễn biểu cảm cho người kia đoán. Sau mỗi thẻ, cả hai kể 1 kỷ niệm thật gắn với cảm xúc đó."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Mở rộng thêm các thẻ cảm xúc tinh tế hơn như Phấn khích, Ghen tị, Lo lắng, Tự hào. Luyện trò 'Đổi góc nhìn' qua nhân vật truyện hoặc chuyện ở trường bằng câu hỏi: 'Theo con, bạn ấy cảm thấy thế nào và mong được ai nói gì?'"
        }
      ],
      "homeExtension": "Dán 4 thẻ khuôn mặt cảm xúc ở góc thấp trong nhà (cạnh tủ lạnh hoặc góc đọc sách). Mỗi tối trước khi đi ngủ, cả bố mẹ và con cùng chỉ vào thẻ để chia sẻ 1 khoảnh khắc vui và 1 khoảnh khắc hơi buồn/khó chịu trong ngày.",
      "facilitatorTip": "Khi mở đầu buổi sinh hoạt phụ huynh, hãy mời cha mẹ nhớ lại hồi nhỏ người lớn thường phản ứng ra sao khi mình khóc hoặc sợ; trải nghiệm tự chiêm nghiệm này giúp phụ huynh thấu cảm sâu sắc thông điệp 'Không có cảm xúc nào tốt hay xấu'.",
      "relatedParentLessonIds": [
        "tinh-khi-cam-xuc-ky-vong-dung-tuoi",
        "hanh-vi-hung-hang-can-tranh-gianh-so-hai"
      ],
      "relatedScenarioIds": [
        "sc-9",
        "sc-4"
      ]
    },
    "extraKidQuiz": {
      "id": "l5-q3",
      "question": "Khi xem sách tranh hoặc chơi ở lớp, con thấy một bạn nhỏ ngồi cúi đầu, mắt rưng rưng nước mắt. Con đoán bạn đang thế nào và mình nên làm gì nhỉ?",
      "options": [
        {
          "id": "l5-q3-a",
          "emoji": "😆",
          "label": "Cười trêu bạn vì nghĩ bạn đang đóng kịch cho vui",
          "isRecommended": false,
          "kidFeedback": "Ôi, khi đang buồn mà bị trêu thì bạn sẽ càng tủi thân lắm con ạ. Mình quan sát kỹ nét mặt để hiểu và thương bạn nha!"
        },
        {
          "id": "l5-q3-b",
          "emoji": "💛",
          "label": "Nhận ra bạn đang buồn, nhẹ nhàng hỏi 'Bạn sao thế?' và ngồi cạnh an ủi",
          "isRecommended": true,
          "kidFeedback": "Tuyệt vời quá! Con đã biết nhìn nét mặt để đồng cảm với bạn rồi đấy — lời hỏi thăm ấm áp của con là món quà quý nhất!"
        },
        {
          "id": "l5-q3-c",
          "emoji": "🚗",
          "label": "Lấy luôn đồ chơi của bạn mang đi chỗ khác chơi",
          "isRecommended": false,
          "kidFeedback": "Lấy mất đồ chơi lúc bạn đang buồn sẽ làm bạn khóc to hơn đấy con ơi. Mình hỏi thăm và chia sẻ với bạn sẽ tốt hơn nhiều!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Hành vi — Sự gắn bó, Sự đồng cảm, Tính khí & Sợ hãi (Trang 2–5, 25, 40–41; PDF trang 8–11, 31, 46–47, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Thể hiện tình yêu thương và sự quan tâm qua sự gắn bó an toàn chính là bước đầu tiên để dẫn dắt hành vi của trẻ — gắn bó không phải là nuông chiều làm hư trẻ (Trang 2).",
        "Trẻ học hiểu và tôn trọng cảm xúc người khác khi chính cảm xúc của trẻ được tôn trọng; hãy mở rộng vốn từ cảm xúc gồm cả phấn khích, lo sợ, tức giận, ghen tị và cho trẻ biết người khác cũng có cảm xúc tương tự (Trang 3).",
        "Cha mẹ làm gương đối mặt với sợ hãi, chán nản và tức giận bằng 3 cách tích cực: hít thở sâu, đi ra chỗ khác để bình tĩnh lại, và tạm dừng khi gặp tình huống gây bức xúc (Trang 4).",
        "Nỗi sợ của một đứa trẻ không cần phải có lý do thích đáng dưới góc nhìn người lớn — hãy lắng nghe nghiêm túc, không trêu chọc và kiểm tra xem có người hay hình ảnh nào đang làm trẻ sợ không (Trang 40)."
      ],
      "additionalSamplePhrases": [
        "Con nhìn gương mặt cậu bé trong tranh này xem — cậu ấy trông có vui vẻ không hay đang hơi buồn nhỉ?",
        "Ai cũng có lúc thấy sợ hoặc ghen tị cả, hồi nhỏ mẹ cũng từng sợ bóng tối giống con đấy. Mẹ nắm tay con ngồi đây một lát nhé."
      ]
    }
  },
  "bai-6-thoi-bong-bong-ha-gian": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 25–31, 38–39 (PDF trang 31–37, 44–45)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Nhận ra tín hiệu trong cơ thể khi cơn giận đang dâng lên (mặt nóng, tim đập nhanh, tay nắm chặt).",
        "Thực hành được kỹ thuật hít vào sâu và thở ra thật chậm dài như khi thổi quả bong bóng to không bị vỡ.",
        "Ghi nhớ ranh giới an toàn: con có quyền tức giận nhưng không đập phá đồ hay đánh người; bình tĩnh lại rồi cùng sửa chữa."
      ],
      "parentObjectives": [
        "Áp dụng quy trình hạ nhiệt an toàn khi cha mẹ nổi cáu: hướng cơn giận vào hành vi, đặt trẻ nơi an toàn rồi rời phòng vài phút, gọi trợ giúp và xin lỗi con nếu lỡ nóng giận.",
        "Hiểu rõ 4 bài học độc hại của đòn roi và ghi nhớ cảnh báo sinh tử tuyệt đối không rung lắc trẻ sơ sinh, trẻ nhỏ.",
        "Chủ động luyện trò chơi Thổi bong bóng cùng con vào lúc vui vẻ để tạo công cụ hạ nhiệt sẵn sàng dùng khi căng thẳng."
      ],
      "warmupQuestion": "Khi có chuyện làm con rất bực mình (như đồ chơi bị kẹt hay đang chơi phải dừng lại), trong bụng con có cảm giác giống chú rồng nóng giận hay cơn gió bão nào không?",
      "storyReadPrompts": [
        "Sau đoạn 1 (xe bị kẹt, Bi muốn hét và dậm chân): Chú rồng nóng giận đang ở trong bụng Bi rồi! Nếu lúc đó Bi đập chiếc xe xuống sàn thì chuyện gì sẽ xảy ra nhỉ?",
        "Sau đoạn 3 (thổi mạnh bong bóng vỡ, thổi chậm bong bóng bay cao): Con thử giơ bàn tay lên trước miệng, thổi một hơi thật nhanh rồi thổi một hơi thật chậm và êm xem hơi nào mát dịu hơn nhé!",
        "Sau đoạn 4 (cơn giận tan biến, hai mẹ con cùng sửa xe): Vì sao sau khi thổi bong bóng xong, bé Bi lại sửa được bánh xe dễ dàng thế?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Trẻ dưới 2 tuổi thường chưa kiểm soát được lực thổi nên cha mẹ thổi thật chậm để bé ngắm bong bóng bay và cảm nhận nhịp thở bình tĩnh của bạn. Với trẻ sơ sinh quấy khóc kéo dài, ưu tiên dùng 6 cách xoa dịu (bú, ôm úp vai, đi bộ, đung đưa, trò chuyện, hát) và đặt bé an toàn vào cũi rời phòng vài phút nếu bạn quá kiệt sức."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Cùng bé pha hỗn hợp bong bóng chuẩn sách UNICEF (1 cm nước trong bát/nồi + 3–4 muỗng nước rửa bát, khuấy nhẹ tránh bọt) để thi thổi quả bong bóng bay chậm nhất. Sau đó tập 'Thổi bong bóng tưởng tượng' qua vòng ngón tay để áp dụng được ở mọi nơi."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Kết hợp bộ đếm thở 4–4–4 với hoạt động để con tự thiết kế 'Bộ công cụ hạ nhiệt' gồm 3 việc an toàn con chọn làm khi bực (thổi bong bóng tưởng tượng, uống nước mát, ngồi góc yên tĩnh 2 phút rồi quay lại nói bằng lời)."
        }
      ],
      "homeExtension": "Thống nhất 'Mật mã bong bóng' cho toàn gia đình (cả bố, mẹ và con đều dùng được): hễ ai thấy mình sắp quát lên sẽ nói 'Bong bóng cầu cứu!' rồi cùng hít sâu, thổi 3 quả bong bóng tưởng tượng thật chậm trước khi nói tiếp.",
      "facilitatorTip": "Trong lớp tập huấn phụ huynh, hãy cho chính người lớn trực tiếp thổi bong bóng xà phòng để tự cảm nhận sự khác biệt giữa thở gấp (bong bóng vỡ) và thở chậm (bong bóng bay tròn); đồng thời luôn nhắc lại cảnh báo không rung lắc trẻ sơ sinh và lưu ý hiệu chỉnh tỷ lệ pha chuẩn sách gốc (3–4 muỗng nước rửa bát cho bát/nồi nước cao 1 cm).",
      "relatedParentLessonIds": [
        "xu-ly-con-gian-cha-me",
        "xu-ly-con-an-va-hay-noi-khong"
      ],
      "relatedScenarioIds": [
        "sc-1",
        "sc-4"
      ]
    },
    "extraKidQuiz": {
      "id": "l6-q3",
      "question": "Một hôm đi làm về rất mệt, bố lỡ nói hơi to tiếng với bé Bi, rồi bố dừng lại hít thở sâu và nói 'Bố xin lỗi Bi vì lúc nãy bố nóng tính nhé!'. Bé Bi cảm thấy thế nào nhỉ?",
      "options": [
        {
          "id": "l6-q3-a",
          "emoji": "😢",
          "label": "Nghĩ rằng bố không còn yêu thương mình nữa",
          "isRecommended": false,
          "kidFeedback": "Không đâu con yêu! Bố xin lỗi là vì bố rất thương con và muốn làm gương cách nhận lỗi khi mình lỡ mất bình tĩnh đấy!"
        },
        {
          "id": "l6-q3-b",
          "emoji": "🤗",
          "label": "Thấy ấm lòng và học được rằng ai cũng có lúc mệt, biết hít thở rồi xin lỗi là rất dũng cảm",
          "isRecommended": true,
          "kidFeedback": "Chuẩn luôn! Cả người lớn lẫn trẻ con đều không hoàn hảo — biết bình tĩnh lại và nói lời xin lỗi sẽ làm cả nhà thương nhau nhiều hơn!"
        },
        {
          "id": "l6-q3-c",
          "emoji": "📢",
          "label": "Hét thật to lại vào mặt bố để hòa nhau",
          "isRecommended": false,
          "kidFeedback": "Hét lại sẽ làm cả hai bố con cùng buồn thêm đấy. Khi bố đã bình tĩnh xin lỗi, mình ôm bố một cái rồi cùng chơi vui nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Hành vi — Giữ bình tĩnh và kết nối, Thổi bong bóng, Thỉnh thoảng bạn nổi cáu, Đánh đòn thì sao? & Quấy khóc (Trang 25–31, 38–39; PDF trang 31–37, 44–45, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Lưu ý hiệu chỉnh công thức nước bong bóng đúng sách gốc (Trang 26): đổ nước vào bát hoặc nồi cao khoảng 1 cm, thêm 3 hoặc 4 muỗng nước rửa bát và khuấy nhẹ để không bị sủi nhiều bọt (giảm lượng tương ứng nếu dùng cốc rất nhỏ); hầu hết trẻ khoảng 2 tuổi bắt đầu kiểm soát hơi thở để thổi được.",
        "Nếu bạn quá tức giận đến mức sợ sẽ nói hoặc làm điều sau này thấy có lỗi, hãy dừng lại, đảm bảo trẻ ở nơi an toàn (như cũi với bé sơ sinh) và dành vài phút ở một mình để bình tĩnh lại; không tét đít, lắc hoặc đánh trẻ (Trang 25, 28).",
        "Đánh đòn khiến trẻ nghe lời vì sợ hãi chứ không phải vì hiểu TẠI SAO hành vi sai; trẻ bị đánh đòn có xu hướng đánh người khác và gặp nhiều vấn đề hành vi hơn (Trang 30).",
        "Khi trẻ nhỏ quấy khóc khó dỗ, bế bé lên không làm hư bé — hãy thử 6 cách xoa dịu (cho bú, ôm úp vào vai, ôm đi bộ vòng quanh, đung đưa, nói chuyện, hát), và gọi người thân hỗ trợ ngay khi quá căng thẳng (Trang 38–39)."
      ],
      "additionalSamplePhrases": [
        "Mẹ không thích việc con ném đồ chơi vì dễ hỏng và làm đau người khác, nhưng mẹ vẫn luôn yêu con. Mình cùng dừng lại thở chậm 1 phút nhé.",
        "Lúc nãy bố mệt quá nên đã nói to làm con giật mình. Bố xin lỗi con nhé — cảm xúc của con cũng rất quan trọng."
      ]
    }
  },
  "bai-7-ban-tay-diu-dang": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 22–24, 34–37 (PDF trang 28–30, 40–43)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Ghi nhớ quy tắc tích cực: Bàn tay dịu dàng để nắm tay, vuốt ve và giúp đỡ; răng xinh chỉ dùng để ăn.",
        "Biết dùng lời nói rõ ràng ('Tớ đang chơi món này, mình thay phiên nhé!') hoặc gọi bố mẹ giúp đỡ thay vì đẩy, đánh hay cắn bạn.",
        "Biết quan tâm hỏi thăm khi bạn bị đau và tận hưởng niềm vui chia lượt công bằng."
      ],
      "parentObjectives": [
        "Áp dụng đúng trình tự phi bạo lực khi trẻ cắn hoặc đánh nhau: quan tâm an ủi trẻ bị đau trước, giữ ranh giới cương quyết, tuyệt đối không cắn/đánh lại và tạm cất đồ chơi đang tranh giành.",
        "Biết cách tự làm 'Con rối trong túi' bằng chiếc tất theo đúng kỹ thuật sách UNICEF để chuyển hướng chú ý khi trẻ buồn chán hay căng thẳng.",
        "Nhận diện nguyên nhân gốc của hành vi hung hãn (đói, mệt, mọc răng, thiếu vốn từ, bắt chước phim/game bạo lực) để phòng ngừa từ sớm."
      ],
      "warmupQuestion": "Đôi bàn tay xinh của con làm được những việc gì thật dịu dàng nào? Còn hàm răng trắng tinh của mình chỉ dùng để làm gì nhỉ?",
      "storyReadPrompts": [
        "Sau đoạn 1 (Bi và Sóc giằng xe cứu hỏa): Cả hai bạn cùng thích chiếc xe đỏ quá! Nếu Bi đẩy bạn Sóc ngã thì cuộc chơi của hai bạn sẽ ra sao nhỉ?",
        "Sau đoạn 2–3 (Bi dừng tay, bố gợi ý chia lượt 3 vòng và làm tiếng còi): Trong lúc chờ đến lượt đẩy xe, bạn còn lại làm nhiệm vụ gì để cả hai cùng vui?",
        "Sau đoạn 4 (Bi vỗ vai hỏi thăm khi Sóc vấp ngã): Nếu con bị vấp ngã mà được bạn vỗ vai dịu dàng hỏi thăm, trái tim con sẽ thấy thế nào?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Trẻ dưới 3 tuổi chưa đủ lớn để tự chia sẻ hay hợp tác mà không có người lớn hỗ trợ. Cha mẹ xỏ con rối tất vào tay để làm mẫu động tác vuốt ve nhẹ nhàng lên tay bé/gấu bông và dùng con rối chuyển hướng khi bé sắp giật đồ; nếu bé đang mọc răng muốn cắn, hãy đưa đồ gặm nướu an toàn."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Cùng bé tự làm con rối từ chiếc tất sạch (hỏi bé đặt mắt ở đâu rồi vẽ bằng bút dạ) và để bé đóng vai 'cô/thầy giáo' dạy Bạn Rối Tất cách nói lời xin mượn và chia lượt công bằng bằng đồng hồ cát hoặc đếm đến 10."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Mỗi người cầm 1 con rối tất để đóng vai giải quyết một xung đột thật gần đây giữa anh chị em/bạn bè; luyện câu hỏi 'đổi vị trí' ('Nếu con bị cắn/bị đẩy/bị nói lời tổn thương thì con thấy sao?') và cùng viết 3 thỏa thuận chơi hòa bình."
        }
      ],
      "homeExtension": "Mang theo 'Bạn Rối Tất' trong túi áo hoặc giỏ xách khi ra ngoài. Bất cứ khi nào bé bắt đầu buồn chán hoặc sắp tranh giành đồ, hãy đưa bạn rối ra kể chuyện vui để làm dịu tâm trạng và cải thiện hành vi của bé ngay lập tức.",
      "facilitatorTip": "Khi tập huấn phụ huynh, hãy tổ chức thực hành nhanh kỹ thuật 'Đổi câu cấm sang câu chỉ dẫn tích cực' (Trang 24): đổi 'Đừng đánh em!' thành 'Con chạm vào em thật nhẹ nhàng nhé' và nhắc kỹ quy tắc giám sát sát sao, không để trẻ có hành vi hung hãn ở một mình với trẻ khác.",
      "relatedParentLessonIds": [
        "hanh-vi-hung-hang-can-tranh-gianh-so-hai",
        "quy-tac-hop-ly-dan-dat-hanh-vi"
      ],
      "relatedScenarioIds": [
        "sc-19",
        "sc-5",
        "sc-6"
      ]
    },
    "extraKidQuiz": {
      "id": "l7-q3",
      "question": "Nếu bạn nhỏ lỡ làm rơi khối gỗ trúng chân em bé khiến em òa khóc, việc đầu tiên bạn nhỏ nên làm cùng bố mẹ là gì nhỉ?",
      "options": [
        {
          "id": "l7-q3-a",
          "emoji": "🙈",
          "label": "Chạy trốn đi chỗ khác và đổ lỗi tại khối gỗ hư",
          "isRecommended": false,
          "kidFeedback": "Chạy đi sẽ làm em bé đang đau thấy sợ và buồn thêm đấy con ạ. Quay lại hỏi thăm em mới là anh/chị lớn thật dũng cảm!"
        },
        {
          "id": "l7-q3-b",
          "emoji": "🤝",
          "label": "Lại gần vỗ về hỏi xem em có đau không và nói 'Anh/chị xin lỗi em nhé!'",
          "isRecommended": true,
          "kidFeedback": "Đúng rồi! Bàn tay dịu dàng vỗ về và lời xin lỗi ấm áp giúp em bé nhanh nín khóc và cảm thấy thật được yêu thương!"
        },
        {
          "id": "l7-q3-c",
          "emoji": "😆",
          "label": "Cười thật to vì thấy em bé khóc nhè",
          "isRecommended": false,
          "kidFeedback": "Bị khối gỗ rơi vào chân đau lắm đó con ơi! Mình thử đặt mình vào vị trí của em để biết thương và dỗ em nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Hành vi — Con rối trong túi, Tạo ra các quy định hợp lý, Hành vi hung hãn, Cắn người & Đánh nhau với anh chị em (Trang 22–24, 34–37; PDF trang 28–30, 40–43, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Cách làm 'Con rối trong túi' chuẩn sách gốc (Trang 22): lồng bàn tay vào tất, nâng ngón cái chạm các ngón còn lại tạo miệng, đẩy ngón giữa ra trước làm mũi, hỏi bé đặt mắt ở đâu rồi vẽ bằng bút dạ hoặc đính sợi len; hãy để ý xem sau bao lâu trẻ bắt đầu trò chuyện trực tiếp với con rối thay vì với bạn.",
        "Với trẻ có hành vi hung hãn: không để trẻ ở một mình với các trẻ khác, luôn ở gần sẵn sàng can thiệp để giữ an toàn, đồng thời thể hiện thật nhiều sự yêu thương giúp trẻ cảm thấy yên tâm (Trang 34–35).",
        "Ngoài tức giận, buồn bực hoặc muốn gây chú ý, trẻ nhỏ còn có thể cắn vì đang mọc răng; với trẻ đủ lớn, hãy mời trẻ 'đổi vị trí' hình dung cảm giác đau và tự đề xuất cách ứng xử khác (Trang 36).",
        "Khi trẻ chỉ tranh cãi mà chưa đánh nhau, cha mẹ đứng gần quan sát để can thiệp sớm khi cần; nếu trẻ đánh hoặc dùng từ ngữ làm tổn thương nhau thì tách riêng ra để bình tĩnh lại rồi mới cùng tìm cách giải quyết (Trang 37)."
      ],
      "additionalSamplePhrases": [
        "Cắn sẽ làm người khác đau đấy. Mẹ sẽ không để con cắn người khác vì người khác sẽ bị đau. Con có thể nói cho mẹ một cách khác để có điều con muốn không?",
        "Con hãy chạm vào em bé thật nhẹ nhàng thôi nhé — hai anh em cùng vuốt ve tay em như bạn rối vừa làm nào."
      ]
    }
  },
  "bai-8-chon-hai-dieu-hay": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 6–7, 16–21, 24, 46–47 (PDF trang 12–13, 22–27, 30, 52–53)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Hào hứng thực hành quyền tự chọn giữa 2 lựa chọn hợp lý mà bố mẹ đưa ra và chủ động tự làm việc nhỏ vừa sức.",
        "Biết nói lời lịch sự có đầy đủ chủ ngữ: 'Dạ, vâng', 'Xin mời', 'Cảm ơn', 'Xin lỗi' trong giao tiếp hàng ngày.",
        "Hợp tác vui vẻ khi nhận được lời báo trước 5 phút trước giờ chuyển hoạt động."
      ],
      "parentObjectives": [
        "Thành thạo 4 công cụ dẫn dắt hành vi tích cực: tránh câu hỏi Có/Không, đưa 2 lựa chọn chấp nhận được, dùng cảnh báo 5 phút và ghi nhận ngay khi trẻ hợp tác.",
        "Phân biệt rõ Khen ngợi (kết quả) và Khích lệ (nỗ lực) — khen cụ thể, không chỉ trích và kiên trì làm tấm gương tốt về lễ phép, chia sẻ, trung thực.",
        "Chấp nhận rằng ngay cả khi được dạy dỗ tốt, trẻ vẫn sẽ có lúc chưa cư xử như ý, nên cha mẹ cần kiên nhẫn, nhất quán và biết chăm sóc bản thân."
      ],
      "warmupQuestion": "Con có thích được tự chọn như người lớn không? Nếu hôm nay được chọn giữa tự đi dép trước hay tự lấy mũ trước, con chọn việc nào nào?",
      "storyReadPrompts": [
        "Sau đoạn 1 (Bông hay lắc đầu nói 'Không!'): Theo con, vì sao bé Bông rất thích sang thăm ông bà mà cứ nghe hỏi 'Có muốn đi không?' lại hay đáp 'Không!' nhỉ?",
        "Sau đoạn 2–3 (bố báo trước 5 phút và giơ 2 chiếc áo): Bí kíp của bố là gì mà bé Bông vui vẻ tự chọn áo và tự xỏ dép nhanh thế?",
        "Sau đoạn 4 (Bông nói cảm ơn và bố khen cụ thể): Khi nghe bố khen rõ ràng từng việc con vừa làm, bé Bông cảm thấy tự hào ra sao nhỉ?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Chơi trò 'Làm theo thủ lĩnh' bản lặng lẽ (Trang 19): ngồi mặt đối mặt ngang tầm mắt, di chuyển bàn tay, chớp mắt, vẫy tay hoặc làm nét mặt vui để bé bắt chước rồi bắt chước lại bé. Đưa 2 lựa chọn trực quan ngay trước mắt bé (giơ 2 chiếc áo hoặc 2 đôi dép)."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Chơi 'Làm theo thủ lĩnh' bản vận động (quay vòng tròn, nhảy cóc, nhảy chân sáo, bò — Trang 19), đổi vai cho bé làm thủ lĩnh và lồng các câu lịch sự ('Xin mời thủ lĩnh!', 'Cảm ơn thủ lĩnh!'). Thực hành cảnh báo 5 phút trước khi kết thúc trò chơi."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Chơi 'Làm theo thủ lĩnh' bản lặng lẽ đòi hỏi quan sát tinh tế, sau đó mời con cùng bố mẹ đồng thiết kế 3 quy định gia đình (áp dụng chung cho mọi thành viên) và thực hành hệ quả hợp lý, công bằng, an toàn khi thảo luận."
        }
      ],
      "homeExtension": "Thực hiện thử thách 'Một ngày không hỏi Có/Không': trong 24 giờ tới, trước mỗi mốc chuyển tiếp (tắm, ăn, ra ngoài, đi ngủ), cha mẹ áp dụng đủ 3 bước: Cảnh báo 5 phút → Nêu rõ lịch trình + 2 lựa chọn → Cảm ơn cụ thể khi con hợp tác.",
      "facilitatorTip": "Cho phụ huynh đóng vai theo cặp trong 3 phút: một người làm trẻ 2 tuổi chỉ nói 'Không!', người kia thử đối chiếu giữa câu hỏi Có/Không và câu nêu lịch trình kèm 2 lựa chọn; đồng thời giới thiệu thêm phiên bản lặng lẽ của trò chơi Làm theo thủ lĩnh để cha mẹ áp dụng được cả khi ở nơi cần yên tĩnh.",
      "relatedParentLessonIds": [
        "khen-ngoi-khich-le",
        "quy-tac-hop-ly-dan-dat-hanh-vi",
        "xu-ly-con-an-va-hay-noi-khong"
      ],
      "relatedScenarioIds": [
        "sc-20",
        "sc-3",
        "sc-7"
      ]
    },
    "extraKidQuiz": {
      "id": "l8-q3",
      "question": "Bé Bông đang chơi xếp hình rất vui thì mẹ nhắc: '5 phút nữa nhà mình ăn cơm tối nhé. Con muốn cất khối gỗ đỏ trước hay khối gỗ xanh trước?'. Bông làm thế nào là Em Bé Tự Chủ siêu ngoan?",
      "options": [
        {
          "id": "l8-q3-a",
          "emoji": "😭",
          "label": "Gào khóc nằm lăn ra sàn không chịu ăn cơm",
          "isRecommended": false,
          "kidFeedback": "Mẹ đã báo trước hẳn 5 phút để con kịp chơi nốt rồi mà! Cất đồ chơi gọn gàng rồi ăn cơm xong mình lại chơi tiếp được cơ mà!"
        },
        {
          "id": "l8-q3-b",
          "emoji": "⭐",
          "label": "Chơi nốt 5 phút, tự chọn cất khối gỗ mình thích trước rồi vui vẻ đi rửa tay ăn cơm",
          "isRecommended": true,
          "kidFeedback": "Xuất sắc 10 điểm Em Bé Tự Chủ! Hợp tác nhanh nhẹn sau lời nhắc 5 phút giúp cả nhà có bữa cơm thật ấm cúng đấy!"
        },
        {
          "id": "l8-q3-c",
          "emoji": "🧸",
          "label": "Đổ thêm cả thùng đồ chơi nữa ra sàn để kéo dài giờ chơi",
          "isRecommended": false,
          "kidFeedback": "Đổ thêm đồ ra sẽ làm sàn nhà bừa bộn và mất nhiều thời gian dọn lắm con ạ. Chọn cất từng màu một sẽ vừa nhanh vừa vui hơn!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Hành vi — Hãy là người nuôi dạy trẻ tích cực, Khen ngợi và khuyến khích, Tấm gương tốt, Làm theo thủ lĩnh, Dẫn dắt hành vi, Quy định hợp lý & Nói 'không' (Trang 6–7, 16–21, 24, 46–47; PDF trang 12–13, 22–27, 30, 52–53, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Một lời nhắc nhân văn giúp cha mẹ giảm áp lực hoàn hảo: cho dù được dạy dỗ tốt đến đâu đi chăng nữa, không phải lúc nào trẻ cũng có thể cư xử theo cách bạn muốn (Trang 21).",
        "Trò chơi 'Làm theo thủ lĩnh' có thêm phiên bản lặng lẽ rất hay: di chuyển tay, mắt hoặc tạo các nét mặt khác nhau để trẻ bắt chước rồi đổi vai, rất phù hợp trước giờ ngủ hoặc ở không gian nhỏ (Trang 19).",
        "Các quy định và giới hạn trong gia đình nên áp dụng cho mọi thành viên cùng thực hiện; khi trẻ đủ lớn, hãy cho trẻ tham gia đặt ra quy định và luôn hướng dẫn điều trẻ CÓ THỂ làm để cả nhà không phải nói 'Không' liên tục (Trang 6, 24).",
        "Ngay khi bé hợp tác sau lời báo trước 5 phút hoặc 2 lựa chọn, hãy ghi nhận rõ ràng thành lời — ví dụ: 'Cảm ơn con vì đã đi giày. Bây giờ chúng ta có thể đi rồi' (Trang 46)."
      ],
      "additionalSamplePhrases": [
        "Cảm ơn con vì đã tự đi giày rất nhanh! Bây giờ hai bố con mình có thể sang nhà ông bà rồi.",
        "Bố muốn cho con xem cái này rất thú vị ở đằng kia — con nắm tay bố đi bộ từ từ sang xem nhé!"
      ]
    }
  },
  "bai-9-dia-com-cau-vong": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 6–15 sách gốc (Trang 12–21 PDF)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Nhận diện được 4 nhóm thực phẩm quen thuộc tạo nên Đĩa cơm cầu vồng (tinh bột–họ đậu, đạm, rau xanh–củ quả màu vàng đỏ, chất béo tốt).",
        "Hào hứng tự xúc ăn, mạnh dạn ngửi hoặc nếm thử một miếng nhỏ món mới và biết lắng nghe cảm giác no – đói của bụng mình mà không xem màn hình.",
        "Hiểu rằng vận động vui mỗi ngày và đi ngủ đúng giờ buổi tối giúp cơ thể lớn nhanh và khỏe mạnh."
      ],
      "parentObjectives": [
        "Áp dụng đúng nguyên tắc phân chia trách nhiệm bữa ăn của UNICEF: cha mẹ chọn thức ăn bổ dưỡng và giờ ăn; trẻ tự quyết định có ăn không và ăn bao nhiêu — không ép ăn.",
        "Nắm vững lộ trình dinh dưỡng chuẩn từ 0–8 tuổi: sữa non 1 giờ đầu, bú mẹ hoàn toàn 0–6 tháng (không kể cả nước), ăn dặm từ 6 tháng và tiếp tục bú mẹ đến 2 tuổi hoặc lâu hơn, đa dạng 4 nhóm chất từ 1–8 tuổi.",
        "Biết theo dõi sức khỏe trẻ dựa trên biểu đồ tăng trưởng (cân nặng–chiều cao đều đặn) và sự năng động, kết hợp duy trì giấc ngủ 10–14 tiếng/ngày."
      ],
      "warmupQuestion": "Hôm nay trên mâm cơm nhà mình có những màu sắc nào đẹp giống cầu vồng nhỉ? Đố con biết ăn gì giúp đôi chân chạy nhanh và đôi mắt sáng long lanh?",
      "storyReadPrompts": [
        "Sau đoạn 1: Con thử đếm cùng bố mẹ xem đĩa cơm của bạn Bi có mấy màu? Món nào giúp đôi mắt sáng long lanh nào?",
        "Sau đoạn 2–3: Khi bé Bi hơi ngại thử miếng cà rốt luộc mới, mẹ Bi có quát ép không? Cách mẹ nói đã giúp Bi thấy thế nào?",
        "Sau đoạn 4: Vì sao bạn Bi lại đi ngủ đúng giờ mỗi tối giống như mầm cây uống nước mưa nhỉ?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "0–6 tháng: cho bú sữa non trong 1 giờ đầu và bú mẹ hoàn toàn theo nhu cầu (không cần thêm nước). 6–12 tháng: ăn bổ sung từ tròn 6 tháng (2–3 bữa/ngày, từ 9 tháng tăng 3–4 bữa + bữa phụ mềm như chuối, đu đủ, khoai lang, sữa chua); lúc 8–9 tháng cho bé tự cầm nắm thức ăn mềm để tập ăn. 1–2 tuổi: ăn món gia đình ít hoặc không muối đường, chấp nhận bé ăn hơi vung vãi vì đó là cách trẻ học, cắt mềm vừa miệng để chống hóc."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Mời bé làm Đầu bếp trưởng kiểm tra đủ 4 nhóm màu trên mâm cơm, cho bé chọn 1 loại rau/củ phụ rửa hoặc nhặt cùng bố mẹ. Lấy phần ăn nhỏ vừa sức để bé tự xúc, tập nói khi bụng đã no và cùng bé tô màu Bảng giờ đi ngủ siêu nhân dán trong phòng."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Trò chuyện khái niệm dinh dưỡng cơ bản theo sách trang 12 (vì sao từng nhóm thực phẩm có lợi cho cơ thể và trí não). Mời bé tự lên thực đơn Đĩa cơm cầu vồng 4 nhóm chất cho một bữa cuối tuần, đi chợ cùng cha mẹ và tự theo dõi lịch ngủ đủ giấc kết hợp vận động ngoài trời hằng ngày."
        }
      ],
      "homeExtension": "Thực hiện thử thách 7 ngày Bữa cơm 4 màu không màn hình: dán bảng nhỏ trên tủ lạnh để bé tự đánh dấu sao mỗi tối ăn cơm vui vẻ không TV/điện thoại và lên giường đúng giờ ngủ cố định.",
      "facilitatorTip": "Khi tập huấn nhóm cha mẹ hoặc có ông bà tham dự, hãy chiếu mẫu biểu đồ tăng trưởng và mở thảo luận về áp lực 'so sánh cân nặng với trẻ hàng xóm', giúp gia đình nhẹ lòng nhờ câu chủ chốt trang 9: trẻ tăng trưởng đều và năng vận động nghĩa là đã ăn đủ.",
      "relatedParentLessonIds": [
        "dinh-duong-khong-ep-an",
        "tang-truong-van-dong-giac-ngu"
      ],
      "relatedScenarioIds": [
        "sc-2",
        "sc-9"
      ]
    },
    "extraKidQuiz": {
      "id": "l9-q3",
      "question": "Khi trên mâm cơm có một món rau củ mới mà bé chưa từng ăn thử, bé nên làm thế nào nhỉ?",
      "options": [
        {
          "id": "l9-q3-a",
          "emoji": "🙅",
          "label": "Đẩy bát ra xa và khóc ầm lên không thèm nhìn tới",
          "isRecommended": false,
          "kidFeedback": "Không sao nếu con chưa quen món mới nhé! Mình cứ bình tĩnh nhìn và ngửi thử một chút xem mùi thơm thế nào đã nha."
        },
        {
          "id": "l9-q3-b",
          "emoji": "🥕",
          "label": "Ngửi thử mùi thơm, nếm một miếng nhỏ xíu và lắng nghe xem bụng mình có thích không",
          "isRecommended": true,
          "kidFeedback": "Tuyệt vời quá Đầu Bếp Cầu Vồng! Dũng cảm ngửi và nếm một miếng xíu là cách siêu nhân khám phá món ngon đấy!"
        },
        {
          "id": "l9-q3-c",
          "emoji": "📺",
          "label": "Đòi bật điện thoại lên xem thật to mới chịu nuốt cơm",
          "isRecommended": false,
          "kidFeedback": "Vừa ăn vừa xem điện thoại làm lưỡi mình quên cảm nhận vị ngon ngọt của thức ăn đấy con ạ. Cất điện thoại đi ăn cùng cả nhà vui hơn nhiều!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Sức khỏe — Tăng trưởng cân nặng ở mức hợp lý, Giúp trẻ luôn vận động, Giúp trẻ ăn tốt, Giúp trẻ ngủ đủ (Trang 6–15 / PDF tr. 12–21, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Sữa non giúp bảo vệ bé khỏi bệnh tật và giúp bé thải ra phân su; cho bé bú thường xuyên giúp mẹ tăng tiết sữa và bà mẹ nào cũng đều có thể tạo ra đủ sữa cho con bú (Trang 10).",
        "Đừng lo lắng khi có những giai đoạn trẻ ăn rất ít: nếu cân nặng và chiều cao của trẻ phát triển đều và trẻ năng vận động, điều đó có nghĩa là trẻ đã ăn đủ (Trang 9).",
        "Tại mỗi kỳ kiểm tra sức khỏe định kỳ, cha mẹ hãy hỏi cán bộ y tế hai câu cụ thể: cân nặng và chiều cao đã phù hợp với tháng tuổi chưa, và cân nặng đã phù hợp với chiều cao chưa (Trang 6).",
        "Ở tuổi mới vào tiểu học (6–8 tuổi), trẻ bắt đầu hiểu các khái niệm cơ bản về dinh dưỡng và tự quyết định có ăn hay không, ăn gì và ăn bao nhiêu — tấm gương ăn uống lành mạnh của gia đình là nền tảng quan trọng nhất (Trang 5, 12)."
      ],
      "additionalSamplePhrases": [
        "Mẹ chọn món ngon đủ 4 màu cho cả nhà, còn bụng của con sẽ mách con ăn bao nhiêu là vừa nhé!",
        "Món bí đỏ hôm nay là bạn mới trên mâm cơm — con chưa cần ăn hết đâu, chỉ cần ngửi xem mùi thơm thế nào thôi nhé!"
      ]
    }
  },
  "bai-10-sieu-nhan-rua-tay": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 16–21 & Trang 32 sách gốc (Trang 22–27 & 38 PDF)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Nhớ và thực hành đủ 6 bước rửa tay bằng xà phòng vào 4 thời điểm quan trọng (trước khi ăn, sau khi đi vệ sinh, sau khi chơi ngoài trời, sau khi chơi với thú cưng).",
        "Hào hứng tự đánh răng nhẹ nhàng bằng bàn chải mềm mỗi sáng và tối để giữ 20 chiếc răng sữa sạch khỏe.",
        "Biết che miệng bằng khuỷu tay hoặc tay áo khi ho, hắt hơi để không làm phát tán vi trùng."
      ],
      "parentObjectives": [
        "Thực hành trọn vẹn 4 lá chắn phòng bệnh của UNICEF: tiêm chủng mở rộng và uống Vitamin A định kỳ (6 tháng–5 tuổi), rửa tay 6 bước (bao gồm 7 thời điểm riêng của cha mẹ), chăm sóc răng miệng từ khi chưa mọc răng và môi trường 100% không khói thuốc lá.",
        "Hiểu cơ chế gây sâu răng sữa sớm và mức độ nguy hiểm cao hơn của khói thuốc thụ động đối với trẻ em do trẻ thở nhanh hơn người lớn.",
        "Áp dụng quy tắc an toàn khi trẻ ho (không tự ý dùng si-rô trị ho cho trẻ dưới 2 tuổi)."
      ],
      "warmupQuestion": "Con thử nhìn hai lòng bàn tay mình xem — dù trông sạch bóng, đố con biết các bạn vi khuẩn tí hon có đang trốn ở đâu không? Làm thế nào để đuổi sạch các bạn ấy đi?",
      "storyReadPrompts": [
        "Sau đoạn 1: Bé Bông vừa chơi ngoài sân và vuốt ve chú cún xong, nếu bốc xoài ăn ngay thì điều gì có thể xảy ra với cái bụng của Bông nhỉ?",
        "Sau đoạn 2: Hai bố con/mẹ con mình thử giơ tay tập nhanh động tác xoay ngón cái và chụm 5 đầu ngón tay giống Siêu Nhân Bông nào!",
        "Sau đoạn 3–4: Lúc buồn ho hay hắt hơi, Siêu Nhân Bông che miệng bằng gì? Vì sao không nên ho thẳng vào lòng bàn tay?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Khi bé chưa mọc răng, cha mẹ rửa tay sạch bằng xà phòng rồi dùng khăn sạch ẩm lau nhẹ lợi trên và lợi dưới cho bé mỗi ngày (Trang 20). Khi bé mọc răng, chải nhẹ bằng bàn chải lông rất mềm. Với bé 1–2 tuổi, kê ghế thấp chắc chắn hoặc bế ngang bồn rửa để bé chạm bọt xà phòng và bắt chước bố mẹ chà tay theo bài hát vui."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Cùng bé thực hành trọn vẹn 6 bước rửa tay Bộ Y tế (20–30 giây, hát 2 lần bài Chúc mừng sinh nhật). Chơi trò Cánh tay Siêu Nhân luyện phản xạ che miệng bằng khuỷu tay khi ho/hắt hơi và đứng soi gương thi đua đánh răng sáng–tối (cha mẹ kiểm tra chải lại kỹ sau cùng)."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Cho bé đóng vai Huấn luyện viên Sạch Khuẩn hướng dẫn lại 6 bước rửa tay cho em nhỏ hoặc người thân và kể đủ 4 thời điểm rửa tay. Giải thích vì sao khói thuốc hại trẻ em nhiều hơn người lớn (trẻ thở nhanh hơn) và cùng bé vẽ tấm biển Ngôi nhà không khói thuốc dán ở phòng khách."
        }
      ],
      "homeExtension": "Dán tranh 6 bước rửa tay Bộ Y tế ngang tầm mắt bé bên bồn rửa, duy trì 2 phút cả nhà cùng đánh răng vào khung giờ cố định mỗi tối và kiểm tra lại sổ tiêm chủng + lịch uống Vitamin A 6 tháng/lần trong tuần này.",
      "facilitatorTip": "Có thể minh họa trực quan bằng thí nghiệm rắc hạt tiêu/bột phấn lên tay để trẻ và phụ huynh thấy nước lã không đuổi được hết vi khuẩn, chỉ khi chà xà phòng đủ 6 bước tay mới sạch hẳn; khi thảo luận về khói thuốc, dùng thông điệp giảm hại nhân văn trang 21 để người hút thuốc dễ tiếp nhận và hành động ngay.",
      "relatedParentLessonIds": [
        "bon-la-chan-phong-benh",
        "cham-soc-benh-thuong-gap"
      ],
      "relatedScenarioIds": [
        "sc-11",
        "sc-12",
        "sc-8"
      ]
    },
    "extraKidQuiz": {
      "id": "l10-q3",
      "question": "Khi bất ngờ muốn hắt hơi hoặc ho, Siêu Nhân Sạch Khuẩn nên che miệng bằng cách nào để vi khuẩn không bay sang bạn khác?",
      "options": [
        {
          "id": "l10-q3-a",
          "emoji": "✋",
          "label": "Ho thẳng vào lòng bàn tay rồi cầm ngay đồ chơi đưa cho bạn",
          "isRecommended": false,
          "kidFeedback": "Ồ, nếu ho vào bàn tay thì vi khuẩn sẽ bám ngay lên đồ chơi và dễ lây sang bạn đấy con ạ! Mình thử dùng khuỷu tay áo xem nhé!"
        },
        {
          "id": "l10-q3-b",
          "emoji": "🌬️",
          "label": "Không che gì cả, hắt hơi thật mạnh ra giữa phòng",
          "isRecommended": false,
          "kidFeedback": "Hắt hơi không che sẽ làm giọt bắn chứa vi trùng bay khắp phòng luôn. Siêu Nhân luôn che miệng lịch sự để bảo vệ mọi người nha!"
        },
        {
          "id": "l10-q3-c",
          "emoji": "💪",
          "label": "Che miệng bằng khuỷu tay hoặc tay áo, rồi rửa tay sạch bằng xà phòng",
          "isRecommended": true,
          "kidFeedback": "Chuẩn phong cách Siêu Nhân Sạch Khuẩn! Che bằng khuỷu tay giúp bàn tay luôn sạch và bảo vệ bạn bè khỏi bị lây ốm đấy!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Sức khỏe — Tiêm chủng đầy đủ, Giữ gìn vệ sinh, Chăm sóc răng miệng, Môi trường không khói thuốc & Ho (Trang 16–21, 32 / PDF tr. 22–27, 38, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "7 thời điểm cha mẹ bắt buộc rửa tay bằng xà phòng: trước khi chuẩn bị thức ăn và cho trẻ ăn (kể cả trước khi cho trẻ bú); sau khi thay tã/bỉm hoặc giúp trẻ đi vệ sinh, bản thân đi vệ sinh, chế biến thực phẩm sống (đặc biệt thịt, cá sống), lau/hỉ mũi cho trẻ và cho mình, chăm sóc trẻ ốm hoặc xử lý động vật/vật nuôi (Trang 18).",
        "Sâu răng có thể phát triển ngay từ khi còn nhỏ nếu sữa hoặc thức ăn còn đọng trong miệng không được làm sạch; luôn rửa tay sạch bằng xà phòng trước khi lau lợi cho bé bằng khăn ẩm sạch (Trang 20).",
        "Ngay cả khi người lớn hút thuốc chưa sẵn sàng bỏ thuốc hoàn toàn, vẫn có thể quyết định tuyệt đối không hút thuốc trong nhà mà hút ở bên ngoài, yêu cầu khách/người thân không hút quanh trẻ và rửa tay sạch sau khi hút hoặc trước khi bế trẻ (Trang 21)."
      ],
      "additionalSamplePhrases": [
        "Bố rửa tay bằng xà phòng trước khi bế em và trước khi ăn cơm — hai bố con mình cùng thi xem ai xoa đủ 6 bước thật thơm nhé!",
        "Nhà mình có trẻ nhỏ nên nhờ anh/chú ra hẳn ngoài sân hút thuốc và rửa tay sạch giúp gia đình để bảo vệ phổi của bé ạ."
      ]
    }
  },
  "bai-11-tham-tu-an-toan": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 36–43 sách gốc (Trang 42–49 PDF)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Nhận diện được các điểm nguy hiểm trong nhà cần tránh xa và báo người lớn (bếp nóng, nước sôi, ổ điện, thuốc và hóa chất tẩy rửa, vật sắc nhọn, mảnh đồ chơi nhỏ đối với em bé dưới 3 tuổi).",
        "Ghi nhớ quy tắc an toàn ngoài trời: luôn nắm tay người lớn và nhìn hai phía khi sang đường, đội mũ bảo hiểm khi đi xe, tránh xa ao hồ, đường ray tàu hỏa, máy móc nông nghiệp và gia súc lớn.",
        "Phản xạ dừng lại ngay lập tức như bức tượng đông đá khi nghe hiệu lệnh Đứng yên!"
      ],
      "parentObjectives": [
        "Rèn thói quen nhìn ngôi nhà qua tầm mắt của trẻ và chủ động dự đoán nguy cơ theo từng mốc kỹ năng vận động mới của con.",
        "Thực thi nghiêm ngặt các nguyên tắc sống còn: luôn trong tầm mắt và tầm với tay khi tắm (không rời đi dù vài giây); không để trẻ dưới 1 tuổi một mình ngoài cũi an toàn; tách đồ mảnh nhỏ/nam châm khỏi trẻ dưới 3 tuổi; không để trẻ dưới 6 tuổi đi bộ một mình.",
        "Chuẩn bị sẵn Túi Sơ cứu gia đình, danh sách số điện thoại khẩn cấp và kiểm soát an toàn nông thôn (máy kéo, hóa chất, nguồn nước)."
      ],
      "warmupQuestion": "Nếu hôm nay con được hóa thân thành Thám Tử Mắt Tinh đi tuần tra khắp nhà mình, con đoán xem ở trong bếp hay phòng khách có món đồ nào không được chạm vào kẻo bị đau nhỉ?",
      "storyReadPrompts": [
        "Sau đoạn 2: Ngoài ổ điện và nồi canh nóng trên bếp, trong nhà tắm và tủ đựng đồ lau nhà còn những thứ gì Thám tử cần tránh xa nữa nào?",
        "Sau đoạn 3: Trước khi bước sang đường cùng bố, Thám tử Bi phải làm gì với đôi bàn tay và cái đầu của mình nhỉ?",
        "Sau đoạn 4: Thử kiểm tra siêu năng lực ngay bây giờ nhé — bố mẹ hô 'Đứng yên!' xem con có hóa thành bức tượng trong 3 giây được không!"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Trọng tâm phòng ngừa nằm ở người lớn: cha mẹ ngồi xổm/bò ngang tầm mắt bé rà soát ổ cắm hở, dây điện thòng, mảnh nhỏ dễ hóc, xô nước đầy, thuốc/hóa chất và giữ cũi ngủ gọn gàng không đồ chơi hay túi nilon. Với trẻ dưới 1 tuổi, luôn ở bên cạnh trừ khi bé đang nằm trong cũi an toàn (Trang 37); khi tắm cần rời phòng phải quấn khăn bế bé theo."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Chơi trò Đứng yên và Di chuyển (Trang 42) ngay trong phòng khách để tạo phản xạ dừng khẩn cấp vui vẻ. Tập đóng vai sang đường an toàn trên vạch kẻ trong nhà: dừng lại, nắm chặt tay bố mẹ, nhìn xe cả hai phía trái–phải rồi mới bước qua."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Cùng bé cầm danh sách Checklist An toàn đi tuần tra 5 khu vực trong nhà và ngoài sân, để bé tự phát hiện điểm cần khắc phục (đậy nắp thùng nước, cất đồ chơi mảnh nhỏ xa em bé, kiểm tra quai mũ bảo hiểm). Thảo luận thêm quy tắc sử dụng thiết bị sân chơi an toàn, không chơi trên đường ray tàu hỏa và tránh máy móc mùa thu hoạch."
        }
      ],
      "homeExtension": "Cuối tuần, cả nhà mở Checklist An toàn trên website để rà soát toàn bộ ngôi nhà, chuẩn bị Túi Sơ cứu cơ bản kèm danh sách số khẩn cấp (115, 114, 113, 111) và chơi trò Đứng yên & Di chuyển 2 lần/tuần trước khi ra ngoài đường.",
      "facilitatorTip": "Trong buổi sinh hoạt phụ huynh, hãy mời cha mẹ thực hành 1 phút ngồi thấp xuống ngang chiều cao trẻ (70–90 cm) nhìn quanh phòng để tự phát hiện nguy cơ bỏng, điện, ngã — trải nghiệm trực tiếp này giúp cha mẹ ghi nhớ lâu hơn nhiều so với chỉ đọc danh sách.",
      "relatedParentLessonIds": [
        "ngoi-nha-an-toan-phong-tai-nan"
      ],
      "relatedScenarioIds": [
        "sc-13",
        "sc-10"
      ]
    },
    "extraKidQuiz": {
      "id": "l11-q3",
      "question": "Khi chơi cùng em bé dưới 3 tuổi hoặc đi chơi ở vườn quê gần ao nước, máy cày, Thám Tử An Toàn cần làm gì nhỉ?",
      "options": [
        {
          "id": "l11-q3-a",
          "emoji": "🧩",
          "label": "Đưa cho em bé những viên bi nhỏ, hạt cứng hay mảnh đồ chơi tí hon để em ngậm chơi",
          "isRecommended": false,
          "kidFeedback": "Nguy hiểm lắm con ơi! Em bé dưới 3 tuổi hay bỏ đồ vào miệng nên những mảnh nhỏ rất dễ làm em bị hóc nghẹt thở đấy!"
        },
        {
          "id": "l11-q3-b",
          "emoji": "🛡️",
          "label": "Cất đồ chơi mảnh nhỏ xa tầm với của em bé và luôn chơi trong khu vực an toàn xa ao hồ, máy móc cùng người lớn",
          "isRecommended": true,
          "kidFeedback": "Xuất sắc 10 điểm Thám Tử An Toàn! Con vừa bảo vệ được em nhỏ khỏi hóc dị vật, vừa biết tránh xa ao hồ và máy móc nguy hiểm!"
        },
        {
          "id": "l11-q3-c",
          "emoji": "🚜",
          "label": "Tự ý trèo lên chiếc máy cày đang đậu ngoài sân để chơi lái xe",
          "isRecommended": false,
          "kidFeedback": "Máy cày và máy móc nông nghiệp rất nặng và nguy hiểm, trẻ em tuyệt đối không bao giờ leo lên hay chơi xung quanh máy móc con nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Sức khỏe — Tại sao trẻ bị thương?, Giữ an toàn cho trẻ, Tạo ngôi nhà an toàn, An toàn ngoài trời & Trò chơi Đứng yên và Di chuyển (Trang 36–43 / PDF tr. 42–49, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "4 nguyên nhân trẻ dễ gặp thương tích (Trang 36): trẻ cần vận động khám phá (bé trai thường bị thương nhiều hơn bé gái vì hay tham gia hoạt động mạo hiểm hơn); nhiều vật dụng thông thường không được thiết kế cho an toàn trẻ em; trẻ học kỹ năng mới rất nhanh nên cần dự phòng trước; trẻ chưa phân biệt được cái gì vui và cái gì nguy hiểm.",
        "Với em bé dưới 1 tuổi, hãy luôn ở bên cạnh bé trừ khi bé đang ở một chỗ an toàn như trong cũi dành cho em bé (Trang 37); ngoài kiểm tra đồ chơi dưới 3 tuổi, hãy dạy trẻ sử dụng an toàn các thiết bị tại khu vui chơi (Trang 39).",
        "An toàn ở nông thôn/vườn rẫy (Trang 40–41): bố trí khu vui chơi có hàng rào tách biệt nguồn nước, máy móc và gia súc lớn; tuyệt đối không cho trẻ đi trên máy kéo/máy lớn; không sử dụng máy móc và công cụ lao động quanh trẻ; luôn kiểm tra đảm bảo trẻ không ở khu vực làm việc trước khi bật máy."
      ],
      "additionalSamplePhrases": [
        "Mình tập trò Bức tượng Đứng yên ở nhà thật vui nhé — để khi ra đường nghe bố mẹ hô 'Đứng yên!' là chân con dừng lại ngay lập tức!",
        "Mẹ cần ra nghe điện thoại một chút, mẹ quấn khăn bế con đi cùng chứ không bao giờ để con một mình cạnh chậu nước đâu nhé."
      ]
    }
  },
  "bai-12-ba-buoc-bao-ve": {
    "lessonPlan": {
      "pdfPageRefs": "Trang 44–53 sách gốc (Trang 50–59 PDF)",
      "durationMinutes": "15–20 phút",
      "kidObjectives": [
        "Gọi tên đúng và nhận biết bộ phận kín/riêng tư (vùng được che bởi đồ lót hoặc đồ bơi) — áp dụng bình đẳng cho cả bé trai và bé gái.",
        "Phân biệt được động chạm phù hợp và động chạm không phù hợp, cũng như phân biệt Điều bất ngờ vui vẻ với Bí mật không an toàn.",
        "Thực hành thành thạo 3 bước bảo vệ KHÔNG – BỎ ĐI – KỂ LẠI, hiểu rằng bị xâm hại KHÔNG PHẢI lỗi của mình, nhớ ít nhất 3 người lớn tin cậy và số Tổng đài 111."
      ],
      "parentObjectives": [
        "Nhận diện được 4 hình thức xâm hại trẻ em (thể chất, tinh thần, tình dục, bỏ mặc) cùng các dấu hiệu cảnh báo cụ thể ở trẻ và tác hại của bạo lực gia đình.",
        "Nắm vững quy trình 4 bước ứng xử chuẩn khi trẻ tiết lộ bị xâm hại (bình tĩnh lắng nghe không ngắt lời, khẳng định không phải lỗi của con, chấp nhận cảm xúc và hứa bảo vệ, báo cáo ngay tới 111/cơ quan chức năng và tìm nhân viên tư vấn tâm lý).",
        "Hiểu nghĩa vụ báo cáo bắt buộc của mọi công dân, giáo viên, cán bộ y tế và biết 6 đầu mối tiếp nhận bảo vệ trẻ em."
      ],
      "warmupQuestion": "Con có biết trên cơ thể mình có những vùng rất đặc biệt luôn được bộ đồ bơi che kín lại không? Đố con biết cơ thể của con thuộc quyền làm chủ của ai nào?",
      "storyReadPrompts": [
        "Sau đoạn 1: Ai là người duy nhất được phép chạm vào vùng đồ bơi của con khi thật cần thiết? Và có ai được bắt con chạm vào vùng riêng tư của họ không?",
        "Sau đoạn 2: Cả nhà mình cùng đứng dậy giơ tay tập hô rõ 3 bước thần chú 'KHÔNG! – BỎ ĐI! – KỂ LẠI!' xem ai hô vang và tự tin nhất nhé!",
        "Sau đoạn 3–4: Nếu một người lớn tặng quà rồi dặn con 'giữ bí mật, đừng nói với bố mẹ', con sẽ làm gì? Con có sợ bị bố mẹ mắng không?"
      ],
      "ageAdaptations": [
        {
          "ageGroup": "0–2 tuổi",
          "guidance": "Xây dựng nền tảng tôn trọng ranh giới cơ thể từ sớm: gọi tên đúng các bộ phận cơ thể khi tắm/thay tã, xin phép nhẹ nhàng trước khi vệ sinh và không ép bé ôm hôn người khác khi bé từ chối. Cha mẹ kiểm soát cơn giận (tuyệt đối không đánh hay lắc trẻ thô bạo — Trang 46) và giữ mái ấm không có bạo lực gia đình."
        },
        {
          "ageGroup": "3–5 tuổi",
          "guidance": "Đóng vai nhẹ nhàng 2–3 tình huống gần gũi (từ chối cái ôm khiến con khó chịu; bỏ chạy về phía bố mẹ khi người lạ rủ đi chỗ vắng) với 3 bước KHÔNG – BỎ ĐI – KỂ LẠI. Cùng bé vẽ Bàn tay tin cậy gồm 3–5 người lớn con có thể kể chuyện và tô màu số 111 thật to."
        },
        {
          "ageGroup": "6–8 tuổi",
          "guidance": "Mở rộng tình huống sang cả đời thực lẫn điện thoại/mạng xã hội (người khác cho xem hình kỳ lạ hoặc dặn giữ bí mật). Luyện kỹ năng tiếp tục kể cho người tin cậy thứ hai nếu người đầu tiên chưa kịp hiểu, khẳng định cả trẻ trai lẫn trẻ gái đều có quyền được bảo vệ và hướng dẫn cách gọi miễn phí số 111 khi khẩn cấp."
        }
      ],
      "homeExtension": "Ôn nhanh quy tắc đồ bơi và phân biệt Điều bất ngờ vs Bí mật trong những khoảnh khắc sinh hoạt tự nhiên (khi tắm, thay đồ); cha mẹ làm gương tôn trọng khi con không muốn ôm hôn người khác bằng cách gợi ý vẫy tay hoặc đập tay thay thế, đồng thời lưu sẵn số 111 vào danh bạ điện thoại gia đình.",
      "facilitatorTip": "Chủ đề bạo lực và xâm hại có thể chạm vào nỗi đau cá nhân của người tham dự. Tập huấn viên cần thiết lập nguyên tắc tôn trọng và bảo mật trước buổi chia sẻ, chuẩn bị sẵn danh sách địa chỉ hỗ trợ tại địa phương (Tổng đài 111, Công an, Hội Phụ nữ, nhà tạm lánh) và nhấn mạnh thông điệp trang 44: 'Không ai đáng bị xâm hại. Không ai có quyền xâm hại người khác.'",
      "relatedParentLessonIds": [
        "an-toan-bao-ve-tre-111"
      ],
      "relatedScenarioIds": [
        "sc-14"
      ]
    },
    "extraKidQuiz": {
      "id": "l12-q3",
      "question": "Nếu có điều gì làm con sợ hãi hay bị ai đó chạm vào vùng đồ lót, con cần nhớ điều quan trọng nào sau đây?",
      "options": [
        {
          "id": "l12-q3-a",
          "emoji": "😔",
          "label": "Nghĩ rằng đó là lỗi của mình nên sợ bị bố mẹ mắng không dám kể",
          "isRecommended": false,
          "kidFeedback": "Tuyệt đối KHÔNG PHẢI lỗi của con đâu con yêu! Người làm điều xấu mới là người sai — bố mẹ luôn tin con, không giận con và sẽ bảo vệ con!"
        },
        {
          "id": "l12-q3-b",
          "emoji": "📞",
          "label": "Đó KHÔNG PHẢI lỗi của con — con kể ngay cho bố mẹ/người lớn tin cậy và nhớ Tổng đài 111 luôn bảo vệ trẻ em",
          "isRecommended": true,
          "kidFeedback": "Quá dũng cảm và thông minh! Con nhớ rất chuẩn: không bao giờ là lỗi của con, hãy kể cho bố mẹ hoặc người lớn tin cậy và luôn nhớ số 111 nhé!"
        },
        {
          "id": "l12-q3-c",
          "emoji": "🤐",
          "label": "Nếu kể cho người đầu tiên mà họ chưa kịp nghe thì thôi không kể cho ai nữa",
          "isRecommended": false,
          "kidFeedback": "Nếu người đầu tiên bận hoặc chưa hiểu, con cứ tiếp tục kể cho người lớn tin cậy tiếp theo (bố, mẹ, ông bà, thầy cô) cho đến khi con được giúp nhé!"
        }
      ]
    },
    "parentCornerEnrichment": {
      "unicefSourceWithPages": "Sách Sức khỏe — Bạo lực gia đình, Xâm hại trẻ em, Ứng xử khi trẻ tiết lộ & Nghĩa vụ báo cáo (Trang 44–53 / PDF tr. 50–59, ấn bản UNICEF Việt Nam 2019)",
      "additionalCorePoints": [
        "Dấu hiệu nhận biết 4 hình thức xâm hại ở trẻ (Trang 46–48, 50): Thể chất (vết bầm/cắt/bỏng/gãy xương/vết cắn, sợ người hoặc nơi chốn, luôn lo sợ điều xấu); Tinh thần (hành vi hai thái cực, nhút nhát khép kín, tăng động bất thường, 'hành hạ' đồ chơi như đánh búp bê mắng 'Mày là đồ tồi'); Tình dục (ác mộng/sợ ngủ một mình, hành vi đổi đột ngột hai thái cực, sưng bầm/dịch tiết vùng kín, khó ngồi đi, ngôn từ/kiến thức/hành vi dục tính vượt tuổi); Bỏ mặc (không lớn, mệt mỏi/đói khát/bẩn thỉu, thờ ơ).",
        "Về mặt pháp lý, một đứa trẻ chưa có khả năng đồng ý cho phép người khác thực hiện hành vi tình dục với mình; xâm hại tình dục có thể xảy ra với cả trẻ em trai và trẻ em gái (Trang 48, 51).",
        "Xử lý bạo lực gia đình (Trang 44–45): không che giấu; tìm sự giúp đỡ dù muốn rời bỏ hay ở lại giúp người bạn đời thay đổi hành vi; nếu người đầu tiên tâm sự không hiểu bạo lực là sai và không phải lỗi của bạn, hãy tiếp tục tìm người thực sự hiểu; kết nối cảnh sát, nhà tạm lánh cho phụ nữ và đường dây tư vấn.",
        "Nghĩa vụ báo cáo & hồi phục (Trang 51–52): bất kỳ ai biết hoặc nghi ngờ trẻ bị xâm hại/bỏ mặc — đặc biệt nhân viên y tế, nhà tâm lý, nhân viên xã hội, người chăm sóc trẻ, giáo viên — đều phải báo ngay tới Tổng đài 111, Công an khu vực/các cấp, cán bộ bảo vệ trẻ em xã/phường, UBND xã/phường hoặc cơ quan LĐ-TB&XH; đồng thời tìm nhân viên tư vấn tâm lý hỗ trợ trẻ hồi phục."
      ],
      "additionalSamplePhrases": [
        "Cảm ơn con đã rất dũng cảm kể chuyện này với bố mẹ. Đó hoàn toàn không phải lỗi của con — người kia đã sai. Bố mẹ không hề giận con và sẽ bảo vệ con an toàn.",
        "Không ai được chạm vào vùng đồ bơi của con và cũng không ai được bắt con chạm vào vùng kín của họ. Con luôn có quyền nói KHÔNG kể cả với người lớn!"
      ]
    }
  }
};

export const PARENT_LESSON_ENRICHMENTS: Record<string, ParentLessonEnrichmentEntry> = {
  "su-gan-bo": {
    "pdfPageRefs": "Trang 2–4, 14–17, 20–24 (PDF tr. 4–5, 8–10, 20–23, 26–30)",
    "additionalCorePoints": [
      "Đặt song song 3 điều kiện phát triển cơ thể (thức ăn đa dạng gồm chất đạm và rau xanh; nghỉ ngơi và vận động; nơi an toàn để sống, học tập, vui chơi) với 4 dưỡng chất cho não bộ để nhấn mạnh 'Trí tuệ và cơ thể của trẻ lớn lên cùng nhau' (Trang 2).",
      "Chi tiết kỹ thuật vàng từ sách gốc: trong trò Ú òa, chờ bé tự đưa tay hoặc chân gạt tay bạn ra mới reo 'Ú òa!'; trong trò Trốn tìm, giả vờ không thấy khi bé trốn ở chỗ dễ nhìn; ở 6–12 tháng, chơi trò 'Nó đâu rồi nhỉ?' khi bé đánh rơi đồ vật (Trang 4, 24).",
      "Tạo cảm giác an tâm cho bé 0–12 tháng bằng giờ giấc sinh hoạt đều đặn, đặt bé ở nơi nhìn thấy bạn, hôn – ôm – dụi đầu vào bé và cố gắng nhìn mọi thứ từ góc nhìn của bé (Trang 14, 20).",
      "Sự gắn bó và chăm sóc là vai trò quan trọng của cả nam giới (bố, ông) và nữ giới (mẹ, bà); việc tham gia chương trình làm cha mẹ được khuyến nghị bắt đầu càng sớm càng tốt, trước khi trẻ 3 tuổi (PDF tr. 4–5)."
    ],
    "discussionQuestions": [
      "Trong gia đình hoặc xóm làng bạn, có lời truyền miệng nào khiến cha mẹ ngại ôm dỗ khi bé khóc không? Sau khi đọc mục 'Sự gắn bó', bạn nghĩ sao về điều đó?",
      "Bố (hoặc người chăm sóc nam giới trong nhà) có thể thực hiện một khoảnh khắc gắn bó 5 phút nào cùng bé mỗi ngày trong tuần tới?"
    ]
  },
  "vui-choi-de-hoc": {
    "pdfPageRefs": "Trang 5–7, 26–29, 32, 45 (PDF tr. 11–13, 32–35, 38, 51)",
    "additionalCorePoints": [
      "Trong hoạt động 'Chiếc túi khám phá', hãy lần lượt đổi vai để bé đố lại bố mẹ; mở rộng vật liệu nghe (giấy cắt vụn, bút bấm lách cách), luật chơi tìm đúng vật theo tên hoặc theo tính chất bề mặt không cần nhìn, và dùng bộ từ vựng gốc: dặm dặm, mềm mại, nhám, rít, nhẵn (Trang 6–7).",
      "Ghi nhớ nguyên tắc cho tuổi 1–2: 'Bé đang học thông qua làm. Không có gì tốt hoặc tệ cả'; hãy biến yêu cầu thành lời rủ vui vẻ ('Mình hãy cùng nhặt những đồ chơi kia lên cùng nhau đi con') và đưa lựa chọn dễ ('Con muốn ăn cơm hay cháo trước?') để giảm đối đầu (Trang 26).",
      "Bổ sung tình huống quan trọng trong mục 'Hãy để trẻ giúp bạn' (Trang 45): nếu trẻ muốn làm một việc không an toàn, hãy bình tĩnh giải thích trẻ chưa đủ lớn để làm việc đó và tìm ngay một cách khác an toàn để trẻ được phụ giúp."
    ],
    "discussionQuestions": [
      "Khi thấy con làm chậm hoặc làm chưa gọn gàng (như tự xúc ăn, gấp khăn), điều gì khiến người lớn khó kiềm chế việc làm hộ hay sửa lại nhất?",
      "Nếu con 3–5 tuổi đòi làm một việc chưa an toàn (như cầm dao, bê nồi nóng), bạn sẽ nói gì và đổi sang công việc thay thế nào để con không hụt hẫng?"
    ]
  },
  "noi-chuyen-doc-sach-ke-chuyen": {
    "pdfPageRefs": "Trang 8–10, 17, 24, 28, 36–37, 46, 51–54 (PDF tr. 14–16, 23, 30, 34, 42–43, 52, 57–60)",
    "additionalCorePoints": [
      "Đọc cho bé nghe ngay từ 0–6 tháng tuổi: dù bé chưa hiểu chữ, đây là khoảng thời gian tuyệt vời để nói chuyện, cười đùa, ôm ấp và gắn bó; sách còn giúp trẻ học về những điều chưa từng nhìn thấy ở ngoài đời (Trang 9, 17).",
      "Nhấn mạnh câu nền tảng từ sách gốc: 'Nói chuyện và lắng nghe là những bước đầu tiên để trẻ học đọc và viết' (Trang 46, 54).",
      "Khai thác các hoạt động tương tác sinh động theo tuổi: vừa đọc bài vè vừa xoa bóp, vẽ chữ cái lên bụng bé 6–12 tháng và tham khảo bài vè từ ông bà, người lớn tuổi, già làng, trưởng bản (Trang 24, 36); xem biểu cảm khuôn mặt trên sách và tạp chí (Trang 37); cung cấp sách làm thủ công, kể chuyện cười ở tuổi 3–6 (Trang 46); đặt câu hỏi về đoạn thích nhất và nhân vật yêu thích/không thích ở tuổi 6–8 (Trang 54)."
    ],
    "discussionQuestions": [
      "Bạn nhớ bài vè, bài hát ru hoặc câu chuyện dân gian nào bằng tiếng mẹ đẻ từ thời thơ ấu có thể kể lại cho con tối nay mà không cần dùng đến sách?",
      "Trong sinh hoạt bận rộn mỗi ngày (khi nấu ăn, tắm rửa, đi chợ), bạn có thể tận dụng 5 phút nào để trò chuyện hoặc chơi 'Chữ có ở khắp nơi' cùng con?"
    ]
  },
  "thoi-gian-man-hinh": {
    "pdfPageRefs": "Trang 5, 11 (PDF tr. 11, 17)",
    "additionalCorePoints": [
      "Nhấn mạnh phạm vi đầy đủ của 'thời gian ngồi trước màn hình': gồm cả tivi, máy tính, điện thoại di động, trò chơi điện tử, Internet, xem băng đĩa và video (Trang 11).",
      "Làm rõ thêm 2 hệ lụy cụ thể trong sách gốc: giúp trẻ tránh hình thành 'thói quen dùng ti vi hoặc máy tính' cố hữu, đồng thời phòng tránh nguy cơ trẻ nghe thấy các từ ngữ không tốt và bị kích thích ăn uống không lành mạnh (Trang 11).",
      "Kết nối trực tiếp giải pháp thay thế màn hình với các trò chơi sẵn có trong sách Trí tuệ (Chiếc túi khám phá, đồ chơi hộp các-tông, chơi ngoài trời, kể chuyện bữa tối) để cha mẹ dễ áp dụng ngay."
    ],
    "discussionQuestions": [
      "Khoảnh khắc nào trong ngày gia đình bạn dễ bật TV hoặc đưa điện thoại cho con nhất, và mình có thể chuẩn bị sẵn hoạt động thay thế 5 phút nào cho lúc đó?",
      "Cả nhà (bao gồm cả bố mẹ và ông bà) có thể thống nhất 1 quy định 'khung giờ không màn hình' nào dễ thực hiện nhất bắt đầu từ tối nay?"
    ]
  },
  "do-choi-tu-lam-choi-ngoai-troi": {
    "pdfPageRefs": "Trang 9, 12–13, 18–19, 25, 30–31, 37–38, 47, 54, 56 (PDF tr. 15, 18–19, 24–25, 31, 36–37, 43–44, 53, 60, 62)",
    "additionalCorePoints": [
      "Bổ sung các vật dụng sẵn có cụ thể từ Trang 12 và 38: khăn lau bát, cốc đo thể tích nhựa, hộp thức ăn chơi đồ hàng, hộp to làm xe buýt hoặc thuyền, áo khoác và mũ để đóng kịch, hộp và túi giấy để trẻ 2–3 tuổi phân chia và mang đồ đi xung quanh.",
      "Giới thiệu giá trị của nhóm 'Đồ chơi để chơi lộn xộn' cho trẻ 1–2 tuổi (cát, nước, xô xẻng, bút sáp/sơn, đất nặn — Trang 31) và khuyến khích chơi ngoài trời trong mọi điều kiện thời tiết phù hợp sức khỏe (Trang 30).",
      "Bổ sung danh sách âm thanh thiên nhiên cụ thể khi chơi ngoài trời (tiếng gió, lá cây xào xạc, chó sủa, gà gáy, mèo kêu, sóng biển — Trang 9) và nhóm dụng cụ thử nghiệm khoa học cho trẻ 6–8 tuổi (cốc, nhiệt kế, kính lúp, chai lọ lưu trữ — Trang 54)."
    ],
    "discussionQuestions": [
      "Ngay lúc này trong căn bếp hoặc nhà bạn có 3 vật dụng an toàn nào chưa cần tốn tiền mua mà có thể biến thành đồ chơi cho con ngay chiều nay?",
      "Khi con thích chơi 'trò chơi lộn xộn' (cát, nước, màu vẽ) hoặc chơi ngoài trời dễ lấm bẩn, bố mẹ có thể chuẩn bị cách nào để vừa an tâm vệ sinh vừa không cản trở con khám phá?"
    ]
  },
  "nuoi-duong-tu-tin-khong-so-sai": {
    "pdfPageRefs": "Trang 40–45, 48–56 (PDF tr. 46–51, 54–62)",
    "additionalCorePoints": [
      "Giải mã tâm lý nhạy cảm tuổi 6–8: trẻ muốn làm vừa lòng bố mẹ và thầy cô nên việc làm mọi thứ 'đúng cách' rất quan trọng với trẻ; trẻ dễ xấu hổ, nhạy cảm với quan điểm người khác và có xu hướng tự phê phán nghiêm khắc với bản thân (Trang 51).",
      "Khuyến khích song hành tính tự lập và lòng nhân ái ở tuổi 6–8: tự vệ sinh thân thể, tự chuẩn bị đồ dùng học tập và làm bài đến lớp; đồng cảm khi người thân/bạn bè buồn khổ, kính trọng người lớn – thầy cô, chăm sóc ông bà – bố mẹ – anh chị em và giúp đỡ bạn bè (Trang 51–52).",
      "Bảo vệ quỹ thời gian chơi tự do để trẻ tự chọn cách chơi khi rảnh rỗi (bóng, nhảy dây, vẽ), mời trẻ đóng góp ý kiến vào quyết định gia đình khi phù hợp và luôn để ý sớm nếu có dấu hiệu hành vi bắt nạt trong nhóm bạn (Trang 48, 52)."
    ],
    "discussionQuestions": [
      "Lần gần nhất con mắc lỗi hoặc tự chê bản thân, phản ứng đầu tiên của bạn là gì — và bạn có thể kể một lỗi sai của chính mình để giúp con nhẹ lòng hơn không?",
      "Trong lịch sinh hoạt tuần này của trẻ 6–8 tuổi, con đang có bao nhiêu thời gian chơi tự do thực sự và bạn có thể mời con góp ý vào quyết định nhỏ nào của gia đình?"
    ]
  },
  "tinh-khi-cam-xuc-ky-vong-dung-tuoi": {
    "pdfPageRefs": "Trang 2–15 (PDF trang 8–21)",
    "additionalCorePoints": [
      "Sự gắn bó ấm áp không phải là nuông chiều làm hư trẻ — thể hiện tình yêu thương và sự quan tâm chính là bước đầu tiên để dẫn dắt hành vi của trẻ (Trang 2).",
      "Nuôi dưỡng sự đồng cảm bằng cách gọi tên đa dạng cảm xúc (vui vẻ, phấn khích, buồn phiền, lo sợ, tức giận, ghen tị), cho trẻ biết người khác cũng có cảm xúc tương tự, và làm gương 3 bước đối mặt cảm xúc khó: hít thở sâu, đi ra chỗ khác bình tĩnh lại, tạm dừng khi bức xúc (Trang 3–4).",
      "Trụ cột đầu tiên của người nuôi dạy trẻ tích cực là biết chăm sóc bản thân mình, lắng nghe cặn kẽ khi trẻ nói và nói rõ những gì bạn mong đợi — trẻ 3–6 tuổi sẽ không biết bạn mong đợi điều gì trừ khi bạn nói cho trẻ biết (Trang 6, 12).",
      "Giai đoạn 6–8 tuổi, dù độc lập hơn nhưng trẻ vẫn rất muốn được nói về những gì trẻ làm được và chưa làm được, thời gian ở bên bạn vẫn rất quan trọng, và nhân cách cùng giá trị sống của trẻ đang hình thành mạnh mẽ (Trang 14–15)."
    ],
    "discussionQuestions": [
      "Trong các nét tính khí khác nhau (hiếu động, trầm lặng, háo hức trước điều mới, dè dặt khi gặp người lạ), con bạn nổi bật ở điểm nào và bạn có thể điều chỉnh cách đồng hành ra sao để hòa hợp với tính khí ấy?",
      "Bạn đã từng cảm thấy căng thẳng vì kỳ vọng ở con một kỹ năng vượt quá độ tuổi (như bắt bé 2 tuổi tự chia sẻ hoặc ngồi yên lâu) chưa? Khi đối chiếu lại mốc tuổi, góc nhìn của bạn thay đổi thế nào?"
    ]
  },
  "khen-ngoi-khich-le": {
    "pdfPageRefs": "Trang 16–19 (PDF trang 22–25)",
    "additionalCorePoints": [
      "Để làm tấm gương lễ phép trong bối cảnh gia đình Việt Nam, sách gợi ý cha mẹ thường xuyên để trẻ nghe thấy mình nói đầy đủ chủ ngữ, dùng 'xin mời', 'cảm ơn', 'xin lỗi' và đáp lại người khác bằng 'dạ, vâng' (Trang 18).",
      "Trò chơi 'Làm theo thủ lĩnh' có thêm phiên bản lặng lẽ: di chuyển tay, mắt theo các hướng hoặc tạo nhiều biểu cảm khuôn mặt để trẻ bắt chước rồi đổi vai — phù hợp khi ở nơi yên tĩnh hoặc với trẻ nhỏ (Trang 19)."
    ],
    "discussionQuestions": [
      "Hãy thử viết lại một câu nhắc nhở mang tính chỉ trích bạn hay dùng tuần qua thành một câu khen ngợi hoặc khích lệ cụ thể tập trung vào nỗ lực của con.",
      "Gần đây bạn có nhận ra lời nói hay thói quen nào của chính người lớn trong nhà đang được con bắt chước lại y hệt không?"
    ]
  },
  "quy-tac-hop-ly-dan-dat-hanh-vi": {
    "pdfPageRefs": "Trang 6–7, 20–24 (PDF trang 12–13, 26–30)",
    "additionalCorePoints": [
      "Lời nhắc nhân văn giúp cha mẹ bớt tự trách: cho dù được dạy dỗ tốt đến đâu đi chăng nữa, không phải lúc nào trẻ cũng có thể cư xử theo cách mà bạn muốn (Trang 21).",
      "Các thói quen, giới hạn và quy định nên được xây dựng để mọi thành viên trong gia đình cùng thực hiện; khi trẻ đủ lớn, hãy cho trẻ tham gia đặt ra quy định cùng bố mẹ (Trang 6, 24).",
      "Kỹ thuật chuyển hướng chú ý rất đơn giản với trẻ nhỏ: cầm lấy tay trẻ và nói 'Bố/mẹ muốn cho con xem cái này ở đằng kia' (Trang 20).",
      "Hướng dẫn làm 'Con rối trong túi' chi tiết: lồng tất vào tay, nâng ngón cái chạm các ngón còn lại làm miệng, đẩy ngón giữa làm mũi, hỏi bé đặt mắt ở đâu rồi vẽ bằng bút dạ hoặc đính sợi len; trẻ thường sớm nói chuyện trực tiếp với con rối và vui vẻ hợp tác hơn (Trang 22)."
    ],
    "discussionQuestions": [
      "Trong gia đình bạn, những quy tắc nào có thể chuyển từ câu cấm ('Đừng...', 'Không được...') sang hướng dẫn hành động cụ thể con có thể làm ngay?",
      "Với trẻ từ 3 tuổi trở lên, bạn có thể áp dụng một hệ quả hợp lý, công bằng và an toàn nào thay thế cho việc quát mắng hay tước đoạt vô lý?"
    ]
  },
  "xu-ly-con-gian-cha-me": {
    "pdfPageRefs": "Trang 25–31, 38–39 (PDF trang 31–37, 44–45)",
    "additionalCorePoints": [
      "Hiệu chỉnh công thức pha nước thổi bong bóng đúng Trang 26 sách gốc: đổ nước vào bát hoặc nồi cao khoảng 1 cm, thêm 3 hoặc 4 muỗng nước rửa bát (không phải 3–4 giọt) và khuấy nhẹ để không sủi nhiều bọt.",
      "Đánh đòn khiến trẻ nghe lời vì sợ hãi chứ không hiểu TẠI SAO hành vi sai; đồng thời cần tránh tuyệt đối việc tét đít, lắc trẻ hoặc lạm dụng lời nói vì có thể làm hại trẻ ngay cả khi không cố ý (Trang 15, 28, 30).",
      "Tích hợp kỹ năng xử lý khi trẻ nhỏ quấy khóc (Trang 38–39): hiểu 5 nguyên nhân phổ biến (đói, sợ hãi, bị đau, bị lạnh, môi trường quá ồn/phấn khích quá mức) và thử 6 cách xoa dịu (cho bú, ôm úp vào vai, ôm đi bộ vòng quanh, đung đưa, nói chuyện, hát) — bế bé không làm hư bé và đừng để bé khó chịu quá lâu."
    ],
    "discussionQuestions": [
      "Dấu hiệu sớm nào trong cơ thể báo cho bạn biết cơn giận đang dâng cao, và kế hoạch tạm dừng an toàn của gia đình bạn (đặt con ở đâu, gọi ai hỗ trợ) là gì?",
      "Điều gì khiến nhiều người lớn khó nói lời xin lỗi với con nhỏ sau khi lỡ mất bình tĩnh, và trẻ sẽ học được gì khi thấy cha mẹ dũng cảm xin lỗi?"
    ]
  },
  "xu-ly-con-an-va-hay-noi-khong": {
    "pdfPageRefs": "Trang 32–33, 42–47 (PDF trang 38–39, 48–53)",
    "additionalCorePoints": [
      "Tư duy cốt lõi của quy trình 4 bước là nhìn nhận hành vi khó xử của con như một vấn đề cần cùng nhau giải quyết, thay vì coi là cuộc chiến thắng–thua giữa cha mẹ và con (Trang 32).",
      "Để phòng ngừa cơn ăn vạ, bên cạnh lịch sinh hoạt đều đặn, hãy cho bé thật nhiều thời gian để chơi vận động và hướng dẫn bé chuyển từ gào khóc sang lời nói: 'Mẹ không thể biết con muốn gì khi con cứ gào lên như thế. Nếu con nói cho mẹ biết, mẹ có thể làm được điều gì đó cho con' (Trang 45).",
      "Ở giai đoạn hay nói 'Không!', hãy chủ động ghi nhận thành lời ngay khi bé hợp tác, ví dụ: 'Cảm ơn con vì đã đi giày. Bây giờ chúng ta có thể đi rồi' (Trang 46).",
      "Liên kết chéo mục 'Trẻ không chịu ăn' trong sách Hành vi (Trang 42–43): giữ bình tĩnh vì khi đói bé sẽ ăn, chia nhỏ khẩu phần, kiên nhẫn giới thiệu món mới tới 20 lần, khuyến khích tự ăn kể cả rơi rớt, không dùng thức ăn làm thưởng/phạt và tham vấn y tế nếu trẻ sút cân, mệt mỏi hoặc không tăng trưởng đều."
    ],
    "discussionQuestions": [
      "Hãy thử dùng 4 bước giải quyết vấn đề để phân tích một cơn ăn vạ hoặc lần con nói 'Không!' gần đây nhất: bạn nhận ra nguyên nhân nào đằng sau hành vi đó?",
      "Khi con ăn vạ ở nơi công cộng (siêu thị, nhà người quen), điều gì khiến bạn thấy áp lực nhất và câu tự nhắc nào giúp bạn giữ vững bình tĩnh?"
    ]
  },
  "hanh-vi-hung-hang-can-tranh-gianh-so-hai": {
    "pdfPageRefs": "Trang 34–37, 40–41 (PDF trang 40–43, 46–47)",
    "additionalCorePoints": [
      "Khi trẻ có xu hướng hung hãn, đừng để trẻ ở một mình với các trẻ khác; hãy ở gần sẵn sàng can thiệp để giữ an toàn và thể hiện thật nhiều tình yêu thương giúp trẻ cảm thấy yên tâm (Trang 34–35).",
      "Với hành vi cắn người, ngoài tức giận, buồn bực hoặc tìm kiếm sự chú ý, trẻ nhỏ còn có thể cắn vì đang mọc răng; với trẻ đủ lớn, hãy đặt câu hỏi mở: 'Cắn người không phải là cách tốt để có điều con muốn. Con có thể nói cho mẹ/ba cách khác được không?' (Trang 36).",
      "Với nỗi sợ hãi của trẻ: cần hiểu rằng nỗi sợ không nhất thiết phải có lý do thích đáng, có thể xuất phát từ trí tưởng tượng hoặc từ việc có người nào đó tỏ ra đáng sợ xung quanh bé — luôn nghiêm túc lắng nghe và bảo vệ cảm giác an toàn cho con (Trang 40)."
    ],
    "discussionQuestions": [
      "Vì sao khi con cắn bạn, sách UNICEF lại khuyên cha mẹ quan tâm dỗ dành bạn bị cắn TRƯỚC rồi mới nói chuyện ngắn gọn với con mình?",
      "Khi hai anh chị em tranh giành đồ chơi, việc tạm cất món đồ đó đi để không ai có được giúp các con học bài học gì so với việc ép anh/chị lớn luôn phải nhường em?"
    ]
  },
  "tang-truong-van-dong-giac-ngu": {
    "pdfPageRefs": "Trang 2–8, 14–15 sách gốc (Trang 8–14, 20–21 PDF)",
    "additionalCorePoints": [
      "Giai đoạn mang thai (Trang 4): hút thuốc làm tăng nguy cơ sẩy thai, sinh non hoặc sinh con thiếu cân; uống rượu trong khi mang thai gây tổn hại đến não của bé; mẹ bầu cần tích cực vận động nhẹ nhàng và giảm căng thẳng bên cạnh uống sắt, axit folic và khám thai ít nhất 3 lần.",
      "4 thói quen làm gương cốt lõi sau sinh (Trang 5): trẻ quan sát và bắt chước khi thấy cha mẹ đánh răng, ăn thực phẩm lành mạnh (rau xanh, cà rốt, bí đỏ, thịt, cá, trứng, đậu hạt), rửa tay trước khi ăn và đi ngủ sớm đúng giờ.",
      "Hai câu hỏi thực hành khi đi cân đo định kỳ (Trang 6): hỏi cán bộ y tế xem cân nặng và chiều cao của trẻ đã phù hợp với tháng tuổi chưa, và cân nặng đã phù hợp với chiều cao của trẻ chưa trên biểu đồ phát triển."
    ],
    "discussionQuestions": [
      "Trong gia đình và cộng đồng bạn sống, mọi người thường đánh giá một đứa trẻ 'khỏe mạnh' bằng cách nào — dựa trên biểu đồ tăng trưởng hay so sánh cân nặng với trẻ khác?",
      "Bạn có thể bắt đầu thay đổi một thói quen nhỏ nào của chính mình trong tuần này để làm gương về vận động hoặc đi ngủ đúng giờ cho con?"
    ]
  },
  "dinh-duong-khong-ep-an": {
    "pdfPageRefs": "Trang 9–13 sách gốc (Trang 15–19 PDF)",
    "additionalCorePoints": [
      "Củng cố niềm tin nuôi con bằng sữa mẹ (Trang 10): sữa non giúp bảo vệ bé khỏi bệnh tật và giúp bé thải ra phân su; cho bé bú thường xuyên giúp mẹ tăng tiết sữa; mọi bà mẹ đều có thể tạo ra đủ sữa cho con bú.",
      "Cách nhận biết trẻ đã ăn đủ ngay cả trong giai đoạn ăn ít (Trang 9): nếu cân nặng và chiều cao của trẻ phát triển đều đặn và trẻ năng vận động thì trẻ đã nạp đủ dưỡng chất.",
      "Đặc thù dinh dưỡng tuổi tiểu học 6–8 tuổi (Trang 12): trẻ bắt đầu hiểu các khái niệm cơ bản về dinh dưỡng ('tại sao một số thực phẩm có lợi cho sức khỏe?') và tự quyết định có ăn hay không, ăn gì và ăn bao nhiêu, với gia đình là hình mẫu lựa chọn thực phẩm lành mạnh."
    ],
    "discussionQuestions": [
      "Khi ông bà hoặc người thân lo con gầy và giục ép ăn hết bát, bạn sẽ giải thích lại nguyên tắc phân chia trách nhiệm bữa ăn như thế nào cho êm đẹp và tôn trọng?",
      "Làm sao để phụ huynh vừa giữ bình tĩnh trước cảnh trẻ 1–3 tuổi ăn vung vãi, vừa dạy trẻ 6–8 tuổi hiểu và yêu thích 4 nhóm thực phẩm lành mạnh?"
    ]
  },
  "bon-la-chan-phong-benh": {
    "pdfPageRefs": "Trang 16–21 sách gốc (Trang 22–27 PDF)",
    "additionalCorePoints": [
      "Phân tách rõ 4 thời điểm dạy trẻ rửa tay (trước bữa chính/nhẹ, sau đi vệ sinh, sau chơi ngoài trời, sau chơi với động vật) và 7 thời điểm bắt buộc của cha mẹ (đặc biệt trước khi cho trẻ bú, sau khi xử lý thịt cá sống, sau khi lau hoặc hỉ mũi cho trẻ và bản thân — Trang 18).",
      "Cơ chế sâu răng sớm (Trang 20): sâu răng phát triển khi sữa hoặc thức ăn còn đọng trong miệng và không được làm sạch; cha mẹ cần rửa tay bằng xà phòng trước khi dùng khăn ẩm sạch lau lợi cho bé chưa mọc răng.",
      "Thông điệp giảm hại thực tế về khói thuốc lá (Trang 21): ngay cả khi người hút thuốc chưa sẵn sàng bỏ thuốc hoàn toàn, vẫn có thể quyết định không hút thuốc trong nhà mà hút hẳn ở bên ngoài, và luôn rửa tay sau khi hút hoặc trước khi bế trẻ."
    ],
    "discussionQuestions": [
      "Trong 4 lá chắn phòng bệnh (tiêm chủng & Vitamin A, rửa tay 6 bước, răng miệng, môi trường không khói thuốc), gia đình bạn đang làm tốt nhất điểm nào và gặp khó khăn nhất ở điểm nào?",
      "Bạn sẽ dùng cách nói nào vừa lịch sự vừa kiên quyết khi người thân hoặc khách đến chơi định hút thuốc gần trẻ nhỏ?"
    ]
  },
  "cham-soc-benh-thuong-gap": {
    "pdfPageRefs": "Trang 22–35 sách gốc (Trang 28–41 PDF)",
    "additionalCorePoints": [
      "10 dấu hiệu nhận biết sớm trẻ có thể đang bị ốm (Trang 22): bao gồm cả biểu hiện nhợt nhạt hoặc thân nhiệt lạnh hơn bình thường, chướng bụng đầy hơi, đỏ mặt/da khô nóng hoặc đổ mồ hôi, buồn bã, rên rỉ, mệt mỏi ngủ nhiều hơn bình thường.",
      "Phân biệt rõ đồ uống khi chăm sóc bệnh: khi trẻ ốm thông thường/sốt có thể khuyến khích uống thêm nước, nước trái cây, sinh tố (Trang 23), nhưng khi trẻ bị tiêu chảy thì TUYỆT ĐỐI KHÔNG cho uống nước hoa quả hay bất kỳ đồ ăn đồ uống ngọt nào cho đến khi ngừng tiêu chảy (Trang 29).",
      "Chi tiết bổ sung cho 5 bệnh phổ biến: nghỉ ngơi khi bé ngưng khóc dạ đề để tránh kiệt sức (Trang 27); sốt còn có thể do tiêm chủng hoặc mặc quá nhiều quần áo (Trang 30); dị nguyên thường gặp còn gồm đậu nành, hạt vừng, chim/cá, khói thuốc lá, xà phòng, kem dưỡng da và kháng sinh (Trang 34)."
    ],
    "discussionQuestions": [
      "Có những kinh nghiệm dân gian nào khi xử trí trẻ sốt, ho hay tiêu chảy (như chườm đá, ủ chăn, uống nước trái cây ngọt) cần được điều chỉnh lại theo hướng dẫn y khoa trong sách?",
      "Khi bé sơ sinh khóc dạ đề lúc nửa đêm khiến bạn kiệt sức, ai là người trong mạng lưới hỗ trợ mà bạn có thể nhờ thay ca ngay?"
    ]
  },
  "ngoi-nha-an-toan-phong-tai-nan": {
    "pdfPageRefs": "Trang 36–43 sách gốc (Trang 42–49 PDF)",
    "additionalCorePoints": [
      "4 lý do khiến trẻ dễ bị thương (Trang 36): nhu cầu vận động khám phá (bé trai thường bị thương nhiều hơn bé gái do hoạt động mạo hiểm hơn), vật dụng thông thường không thiết kế tính đến an toàn trẻ em, trẻ học kỹ năng mới rất nhanh cần tính trước nguy cơ, và trẻ chưa phân biệt được vui với nguy hiểm.",
      "Giám sát trẻ dưới 1 tuổi và khu vui chơi: luôn ở cạnh bé dưới 1 tuổi trừ khi bé ở trong chỗ an toàn như cũi trẻ em (Trang 37); luôn giám sát và dạy trẻ sử dụng an toàn các thiết bị tại khu vui chơi (Trang 39).",
      "Chi tiết an toàn nông thôn (Trang 40–41): bố trí khu vui chơi có hàng rào xa vườn, cánh đồng, nguồn nước, máy móc và gia súc lớn; không cho trẻ đi trên máy kéo/máy móc lớn; không dùng công cụ/máy móc quanh trẻ và kiểm tra không có trẻ trước khi bật máy."
    ],
    "discussionQuestions": [
      "Con bạn sắp bước vào kỹ năng vận động mới nào trong 3 tháng tới (biết lật, bò, đi, leo trèo, chạy ngoài sân) và gia đình cần chuẩn bị thay đổi gì trong nhà từ hôm nay?",
      "Bạn có thể áp dụng trò chơi 'Đứng yên và Di chuyển' vào những khu vực nguy hiểm nào quanh nơi gia đình sinh sống?"
    ]
  },
  "an-toan-bao-ve-tre-111": {
    "pdfPageRefs": "Trang 44–53 sách gốc (Trang 50–59 PDF)",
    "additionalCorePoints": [
      "Bạo lực gia đình và cách tìm hỗ trợ (Trang 44–45): nhận diện đủ 3 hình thức (nhất là bạo lực tinh thần gồm ghen tuông, thờ ơ, sỉ nhục, đe dọa bỏ rơi, đe dọa đánh trẻ); không che giấu; tìm hỗ trợ dù muốn rời bỏ hay ở lại giúp thay đổi hành vi; nếu người đầu tiên tâm sự không hiểu hãy tiếp tục tìm người hiểu; tìm số khẩn cấp của công an, nhà tạm lánh cho phụ nữ và đường dây tư vấn.",
      "Bảng dấu hiệu nhận biết trẻ bị xâm hại theo 4 loại hình (Trang 46–48, 50): bao gồm hành vi 'hành hạ' đồ chơi ở trẻ bị xâm hại tinh thần (Trang 47), 9 dấu hiệu xâm hại tình dục (Trang 48) và 3 dấu hiệu bị bỏ mặc (Trang 50); nhấn mạnh cơ sở pháp lý trẻ em chưa có khả năng đồng ý (Trang 48).",
      "Hồi phục tâm lý và nghĩa vụ báo cáo bắt buộc (Trang 51–52): cân nhắc tìm nhân viên tư vấn tâm lý giúp trẻ hồi phục sau xâm hại; bất kỳ ai biết hoặc nghi ngờ trẻ bị xâm hại/bỏ mặc — đặc biệt giáo viên, người chăm sóc, nhân viên y tế, nhà tâm lý, nhân viên xã hội — đều phải báo ngay tới 1 trong 6 đầu mối (Tổng đài 111, Công an khu vực/các cấp, cán bộ bảo vệ trẻ em xã/phường, UBND xã/phường, cơ quan LĐ-TB&XH)."
    ],
    "discussionQuestions": [
      "Theo bạn, vì sao trẻ bị xâm hại thường sợ hãi không dám kể lại, và phản ứng đầu tiên nào của cha mẹ là quan trọng nhất khi con mở lòng?",
      "Nếu phát hiện hoặc nghi ngờ một trẻ em trong cộng đồng bị bạo hành hoặc bỏ mặc, bạn sẽ liên hệ với những đầu mối nào tại địa phương mình?"
    ]
  }
};
