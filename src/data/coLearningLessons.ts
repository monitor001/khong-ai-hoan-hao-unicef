import type { CoLearningLesson } from '../types';
import { CO_LEARNING_ENRICHMENTS } from './lessonPlansEnrichment';

export const HERO_ILLUSTRATION = './illustrations/hero-family.svg';

const BASE_CO_LEARNING_LESSONS: CoLearningLesson[] = [
  // =========================================================================
  // PHẦN A — SÁCH TRÍ TUỆ (BÀI 1 – BÀI 4)
  // =========================================================================
  {
    id: 'bai-1-cai-om-u-oa',
    lessonNumber: 1,
    bookId: 'tri-tue',
    title: 'Cái ôm an toàn & Trò chơi Ú òa',
    kidSubtitle: 'Dù mẹ tạm che mặt, mẹ vẫn luôn quay lại ôm con thật chặt!',
    ageRange: '0–5 tuổi (nền tảng cho 0–8 tuổi)',
    illustrationPath: './illustrations/lesson-01-u-oa.svg',
    illustrationAlt:
      'Mẹ mỉm cười che tay chơi Ú òa cùng em bé trên tấm thảm sáng màu có gối mềm và đồ chơi gỗ',
    stickerEmoji: '🤗',
    stickerName: 'Huy hiệu Cái Ôm Ấm Áp',
    storyTitle: 'Trò chơi Ú òa của bé Bông và mẹ',
    storyParagraphs: [
      'Buổi sáng nắng vàng rót nhẹ qua ô cửa sổ, bé Bông ngồi trên tấm thảm mềm đầy gối êm và những khối gỗ nhiều màu. Bỗng mẹ mỉm cười, đưa hai bàn tay ấm áp che kín khuôn mặt mình lại rồi hỏi khe khẽ: "Mẹ đâu mất rồi nhỉ, bé Bông ơi?"',
      'Bé Bông mở to đôi mắt tròn xoe, nghiêng đầu lắng nghe rồi rướn người về phía mẹ. Đúng lúc ấy, mẹ khẽ mở tay ra, ánh mắt lấp lánh dịu dàng reo lên: "Ú òa! Mẹ đây rồi!" Bé Bông bật cười khúc khích, vỗ đôi bàn tay nhỏ xíu đầy thích thú.',
      'Chiều hôm đó, có tiếng sấm nhỏ làm bé Bông hơi giật mình và òa khóc. Mẹ chạy ngay tới, ôm bé Bông thật chặt vào lòng, vỗ nhẹ lưng và thủ thỉ: "Có mẹ ở đây rồi, Bông đừng sợ nhé." Chỉ một lát sau, trái tim nhỏ của Bông lại đập êm ru trong vòng tay ấm áp.',
      'Từ trò chơi Ú òa vui vẻ và những cái ôm dịu dàng mỗi ngày, bé Bông biết một bí mật kỳ diệu: dù bố mẹ có tạm đi khuất một chút, bố mẹ vẫn luôn yêu thương và quay trở lại bên con!',
    ],
    kidQuizzes: [
      {
        id: 'l1-q1',
        question: 'Khi mẹ che tay chơi "Ú òa!" rồi mở ra cười thật tươi, bé Bông cảm thấy thế nào nhỉ?',
        options: [
          {
            id: 'l1-q1-a',
            emoji: '😢',
            label: 'Sợ hãi và chạy trốn đi',
            isRecommended: false,
            kidFeedback:
              'Ồ, lúc mới nghe tiếng lạ bé có thể hơi giật mình chút xíu, nhưng khi thấy nụ cười quen thuộc của mẹ thì bé sẽ yên tâm và thích thú lắm đấy!',
          },
          {
            id: 'l1-q1-b',
            emoji: '😄',
            label: 'Cười khúc khích và thấy rất vui',
            isRecommended: true,
            kidFeedback:
              'Đúng rồi! Hoan hô con! Bé Bông cười thật tươi vì biết mẹ luôn ở ngay bên cạnh chơi cùng mình!',
          },
          {
            id: 'l1-q1-c',
            emoji: '😴',
            label: 'Ngủ gật ngay lập tức',
            isRecommended: false,
            kidFeedback:
              'Hi hi, đang chơi Ú òa vui quá nên bé Bông tỉnh táo lắm, chơi xong vui vẻ rồi mới đi ngủ ngon nha!',
          },
        ],
      },
      {
        id: 'l1-q2',
        question: 'Nếu bé Bông giật mình khóc vì tiếng sấm, điều gì giúp Bông thấy an toàn nhất?',
        options: [
          {
            id: 'l1-q2-a',
            emoji: '🤗',
            label: 'Chạy vào vòng tay ấm áp của bố mẹ',
            isRecommended: true,
            kidFeedback:
              'Tuyệt vời quá! Cái ôm ấm áp và giọng nói dịu dàng của bố mẹ chính là chiếc chăn siêu nhân bảo vệ con đấy!',
          },
          {
            id: 'l1-q2-b',
            emoji: '🙈',
            label: 'Ngồi một mình trong góc tối không nói với ai',
            isRecommended: false,
            kidFeedback:
              'Ở một mình khi đang sợ sẽ buồn lắm con ạ. Khi sợ, con cứ gọi và ôm bố mẹ thật chặt nhé!',
          },
          {
            id: 'l1-q2-c',
            emoji: '📱',
            label: 'Xem điện thoại thật to để át tiếng sấm',
            isRecommended: false,
            kidFeedback:
              'Điện thoại không biết ôm ấp ấm áp như bố mẹ đâu con ơi. Cái ôm của bố mẹ mới làm tim mình hết hồi hộp nha!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Trò chơi Ú òa & Trốn tìm gắn bó',
      duration: '5 phút',
      materials: 'Đôi bàn tay của bố mẹ hoặc một chiếc khăn vải mềm sạch (với bé lớn hơn: góc phòng an toàn)',
      steps: [
        'Với bé 4 tháng – 2 tuổi: Ngồi ngang tầm mắt con, dùng tay hoặc khăn mềm che mặt trong 2–3 giây rồi mở ra, mỉm cười reo dịu dàng "Ú òa!". Chờ bé cười đáp lại rồi mới che mặt tiếp.',
        'Với bé 2–5 tuổi: Chơi Trốn tìm trong phòng an toàn. Để bé trốn sau rèm hoặc ghế, bố mẹ giả vờ đi tìm vài chỗ rồi hỏi to "Bé đâu rồi nhỉ?" trước khi reo lên "Tìm được con rồi nhé!" và tặng con một cái ôm.',
        'Đổi vai để bé là người che mặt hoặc đi tìm bố mẹ — kết thúc bằng một cái ôm thật chặt để củng cố cảm giác an toàn.',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Trí tuệ — Mục "Sự gắn bó" & "Ú òa và trốn tìm" (UNICEF Việt Nam)',
      keyInsight:
        'Cảm giác an toàn và được yêu thương là nền móng đầu tiên giúp bộ não trẻ tự tin khám phá và học hỏi suốt đời.',
      corePoints: [
        'Cơ thể và trí tuệ phát triển song hành: não trẻ cần 4 "dưỡng chất" tinh thần gồm cảm giác an toàn–yêu thương, người trò chuyện–hát–đọc cùng, trải nghiệm mới và thật nhiều thời gian vui chơi.',
        'Sự gắn bó hình thành ngay từ trong bụng mẹ và lớn lên mỗi khi cha mẹ đáp lại nhu cầu của con một cách ấm áp, đều đặn và đáng tin cậy.',
        'Giải oan hiểu lầm phổ biến: đến dỗ dành và ôm ấp ngay khi bé khóc, sợ hãi hay đau ốm KHÔNG làm hư bé, mà giúp bé xây dựng niềm tin vào thế giới.',
        'Trò chơi Ú òa (từ 4–5 tháng) và Trốn tìm (tuổi lớn hơn) giúp trẻ hiểu rằng dù cha mẹ tạm khuất mắt, cha mẹ vẫn luôn quay trở lại.',
      ],
      doList: [
        'Phản hồi sớm, dịu dàng khi bé khóc, giật mình hoặc tìm kiếm ánh mắt của bạn.',
        'Ngồi ngang tầm mắt con, mỉm cười, trò chuyện và ôm ấp trực tiếp mỗi ngày.',
        'Chơi Ú òa và Trốn tìm đều đặn để giảm lo âu xa cách khi bé lớn dần.',
      ],
      dontList: [
        'Không bỏ mặc bé khóc kéo dài vì sợ "bế nhiều sẽ bện hơi hay làm hư con".',
        'Không dọa nạt "mẹ bỏ đi luôn bây giờ" vì làm tổn thương cảm giác an toàn của trẻ.',
        'Không lén trốn đi mà không chào tạm biệt khi gửi bé cho người khác chăm sóc.',
      ],
      samplePhrase:
        'Mẹ ở ngay đây với con rồi. Khi nào con sợ hay cần mẹ, con cứ gọi mẹ nhé — mẹ tạm đi một chút rồi sẽ quay lại ôm con ngay!',
    },
  },

  {
    id: 'bai-2-chiec-tui-ky-dieu',
    lessonNumber: 2,
    bookId: 'tri-tue',
    title: 'Chiếc túi kỳ diệu & Tự tay con làm',
    kidSubtitle: 'Đôi tai nghe, chiếc mũi ngửi, bàn tay sờ — bé tự khám phá cả thế giới!',
    ageRange: '1–6 tuổi',
    illustrationPath: './illustrations/lesson-02-tui-kham-pha.svg',
    illustrationAlt:
      'Em bé 4 tuổi hào hứng thò tay vào chiếc túi vải khám phá quả chuối, thìa gỗ và bông gòn với bố ngồi cổ vũ bên cạnh',
    stickerEmoji: '🎒',
    stickerName: 'Huy hiệu Nhà Thám Hiểm Tí Hon',
    storyTitle: 'Bí mật trong chiếc túi vải của bé Bi',
    storyParagraphs: [
      'Chiều Chủ nhật, bố mang ra một chiếc túi vải màu xanh thật bí ẩn và nháy mắt hỏi bé Bi bốn tuổi: "Trong này có những người bạn quen thuộc trong bếp nhà mình đấy. Bi có muốn làm nhà thám hiểm đoán xem đó là gì không?"',
      'Bé Bi nhắm tịt mắt lại, thò bàn tay nhỏ xíu vào trong túi. Ôi chao, có một thứ gì đó cong cong, vỏ mịn mát và thơm lừng mùi ngọt dịu! Bé Bi reo to: "A, quả chuối chín vàng đúng không bố?" Bố vỗ tay khen: "Chính xác! Mũi và tay của Bi tinh thật đấy!"',
      'Tiếp theo, bé Bi chạm vào một vật mềm xốp như đám mây — thì ra là miếng bọt biển, rồi nghe tiếng lách cách vui tai của chùm chìa khóa, rồi sờ thấy chiếc thìa gỗ trơn nhẵn. Bố chỉ ngồi cạnh cổ vũ chứ không hề cầm tay làm hộ Bi.',
      'Chơi xong, bé Bi còn tự tay nhặt rau muống và xếp những chiếc khăn mặt vuông vức giúp bố. Dù chiếc khăn còn hơi xô lệch một chút, bố vẫn mỉm cười thật tự hào vì Bi đã tự mình làm bằng tất cả sự cố gắng!',
    ],
    kidQuizzes: [
      {
        id: 'l2-q1',
        question: 'Không cần mở mắt nhìn, bé Bi dùng những giác quan nào để đoán đúng quả chuối trong túi?',
        options: [
          {
            id: 'l2-q1-a',
            emoji: '📺',
            label: 'Nhìn màn hình TV để đoán',
            isRecommended: false,
            kidFeedback:
              'Hì hì, màn hình TV không biết mùi thơm hay cảm giác mềm mịn của quả chuối đâu con ạ. Mình dùng tay sờ và mũi ngửi sẽ thú vị hơn nhiều!',
          },
          {
            id: 'l2-q1-b',
            emoji: '🖐️',
            label: 'Dùng tay sờ thử và dùng mũi ngửi hương thơm',
            isRecommended: true,
            kidFeedback:
              'Chuẩn luôn! Nhà thám hiểm tí hon giỏi quá! Đôi tay sờ, chiếc mũi ngửi và đôi tai nghe giúp não mình thông minh lên mỗi ngày đấy!',
          },
          {
            id: 'l2-q1-c',
            emoji: '🪑',
            label: 'Đứng xa nhìn chiếc túi không chạm vào',
            isRecommended: false,
            kidFeedback:
              'Đứng nhìn từ xa thì khó đoán được bên trong lắm. Con cứ mạnh dạn thò tay sờ và ngửi mùi thơm nhé!',
          },
        ],
      },
      {
        id: 'l2-q2',
        question: 'Khi bé Bi tự xếp khăn mặt giúp bố nhưng chiếc khăn hơi lệch một chút, điều nào làm Bi vui nhất?',
        options: [
          {
            id: 'l2-q2-a',
            emoji: '😔',
            label: 'Bố làm hộ hết để Bi không phải chạm vào nữa',
            isRecommended: false,
            kidFeedback:
              'Nếu bố làm hộ hết thì Bi sẽ mất cơ hội tự học rồi. Tự tay mình thử làm từng chút một mới vui và mau lớn con nhé!',
          },
          {
            id: 'l2-q2-b',
            emoji: '🙈',
            label: 'Bỏ dở không xếp nữa vì sợ không đẹp',
            isRecommended: false,
            kidFeedback:
              'Không sao đâu con ơi! Ai mới tập làm cũng chưa thẳng tắp ngay đâu, cứ cố gắng là đã rất đáng khen rồi!',
          },
          {
            id: 'l2-q2-c',
            emoji: '🌟',
            label: 'Bố khen Bi đã cố gắng tự làm và giữ nguyên chiếc khăn Bi xếp',
            isRecommended: true,
            kidFeedback:
              'Đúng rồi! Được bố ghi nhận sự cố gắng sẽ làm Bi thấy mình thật có ích và càng thích giúp đỡ gia đình hơn!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Chiếc túi khám phá 3 giác quan (Nghe – Ngửi – Sờ)',
      duration: '5 phút',
      materials:
        '1 túi vải tối màu (hoặc vỏ gối) và 5 đồ vật an toàn trong bếp: thìa gỗ, miếng bọt biển, giấy vò, chùm chìa khóa, lọ nhỏ đựng lát chuối hoặc gừng',
      steps: [
        'Bố mẹ cho từng món đồ vào túi vải mà không để bé nhìn trước (đảm bảo không có vật sắc nhọn hay quá nhỏ gây hóc).',
        'Mời bé nhắm mắt và thử đoán qua 3 giác quan: Lắng nghe (lắc chùm chìa khóa, vò giấy), Ngửi (lát chuối, gừng, vỏ cam), và Sờ (gọi tên cảm giác: mềm, nhám, cứng, nhẵn).',
        'Sau trò chơi, mời bé phụ giúp 1 việc nhà nhỏ vừa sức (nhặt rau, xếp khăn, cất bát nhựa) và giữ nguyên thành quả con làm.',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Trí tuệ — Mục "Vui chơi là cách để trẻ học" & "Hãy để trẻ giúp bạn" (UNICEF Việt Nam)',
      keyInsight:
        'Trẻ học sâu sắc nhất khi tự tay chạm, thử và khám phá chủ động — đừng vội làm hộ hay sửa lại thành quả chưa hoàn hảo của con.',
      corePoints: [
        'Vui chơi chủ động với người khác và đồ vật thực giúp não bộ tạo ra nhiều kết nối hơn rất nhiều so với ngồi xem thụ động.',
        'Hoạt động "Chiếc túi khám phá" kích thích đa giác quan (Nghe – Ngửi – Sờ) và mở rộng vốn từ miêu tả tính chất (mềm, nhám, rít, nhẵn, thơm...).',
        'Tự mình thử nghiệm giúp trẻ học được nhiều hơn là để người lớn làm thay.',
        'Ở độ tuổi 3–6, trẻ rất thích giúp đỡ người lớn: hãy giao việc an toàn vừa sức, hướng dẫn rõ ràng, khen phần con làm đúng và đừng vội "sửa chữa" lại sản phẩm của con.',
      ],
      doList: [
        'Tạo cơ hội cho con tự thử làm (tự xúc ăn, xếp khăn, nhặt rau, cất đồ chơi) theo nhịp độ của con.',
        'Đặt câu hỏi gợi mở giác quan: "Con thấy nó mềm hay cứng? Nghe giống tiếng gì nhỉ?"',
        'Giữ nguyên thành quả con phụ giúp và khen cụ thể nỗ lực của con.',
      ],
      dontList: [
        'Không vội làm thay con chỉ vì muốn nhanh gọn hoặc sợ bừa bộn.',
        'Không sửa lại ngay trước mặt con sau khi con vừa hớn hở xếp đồ giúp bạn.',
        'Không chê bai "sao làm vụng thế" khi kết quả chưa hoàn hảo.',
      ],
      samplePhrase:
        'Con tự chạm vào túi đoán thử xem nhé, bố tin tay con tinh lắm! Cảm ơn con đã cố gắng tự xếp khăn giúp nhà mình gọn gàng hơn!',
    },
  },

  {
    id: 'bai-3-khu-rung-cau-chuyen',
    lessonNumber: 3,
    bookId: 'tri-tue',
    title: 'Khu rừng câu chuyện & Thế giới không màn hình',
    kidSubtitle: 'Cất điện thoại lên kệ cao, mình cùng mở trang sách bước vào khu rừng phép màu!',
    ageRange: '0–8 tuổi',
    illustrationPath: './illustrations/lesson-03-doc-sach.svg',
    illustrationAlt:
      'Gia đình nhỏ quây quần đọc sách tranh buổi tối dưới ánh đèn ngủ ấm áp, điện thoại được cất gọn trên kệ cao',
    stickerEmoji: '📚',
    stickerName: 'Huy hiệu Người Kể Chuyện Nhí',
    storyTitle: 'Ngọn đèn vàng và khu rừng trong trang sách',
    storyParagraphs: [
      'Tối nào cũng vậy, sau bữa cơm vui vẻ không có tiếng TV hay điện thoại, cả nhà bé Bông có một giờ hẹn kỳ diệu mang tên "Giờ Khu Rừng Câu Chuyện". Bố và mẹ cùng đặt chiếc điện thoại lên kệ cao cho "bạn điện thoại đi ngủ sớm".',
      'Dưới ánh đèn ngủ vàng êm ái, bé Bông rúc vào giữa vòng tay bố mẹ, đôi mắt sáng long lanh nhìn từng trang sách tranh. Mẹ giả giọng bác Gấu trầm ồm, bố giả giọng chú Thỏ nhanh nhảu, còn bé Bông thì chỉ tay vào từng bức tranh rồi tự sáng tác thêm lời cho bạn Sóc con.',
      'Có những tối không mở sách, bà ngoại kể cho Bông nghe câu chuyện ngày xưa mẹ còn bé xíu và dạy Bông đọc bài vè "Chi chi chành chành". Sáng hôm sau đi chợ cùng mẹ, Bông còn reo lên thích thú vì nhận ra những chữ cái quen thuộc trên biển hiệu cửa hàng!',
      'Không có ánh sáng xanh từ màn hình, đôi mắt bé Bông thấy thật dễ chịu, tâm trí tràn đầy hình ảnh lung linh và giấc ngủ đến nhẹ tênh như một đám mây.',
    ],
    kidQuizzes: [
      {
        id: 'l3-q1',
        question: 'Trong bữa cơm tối và giờ kể chuyện trước khi ngủ, chiếc điện thoại nên ở đâu nhỉ?',
        options: [
          {
            id: 'l3-q1-a',
            emoji: '📺',
            label: 'Đặt ngay trước bát cơm để vừa ăn vừa xem hoạt hình',
            isRecommended: false,
            kidFeedback:
              'Vừa ăn vừa xem màn hình sẽ làm mình quên cảm nhận mùi vị cơm ngon và không trò chuyện được với bố mẹ đấy con ạ!',
          },
          {
            id: 'l3-q1-b',
            emoji: '🛏️',
            label: 'Mang lên giường xem thật khuya đến khi mỏi mắt',
            isRecommended: false,
            kidFeedback:
              'Ánh sáng màn hình buổi tối làm mắt mỏi và khó ngủ ngon lắm. Mình để điện thoại nghỉ ngơi sớm nha!',
          },
          {
            id: 'l3-q1-c',
            emoji: '📚',
            label: 'Cất gọn lên kệ cao để cả nhà trò chuyện và đọc sách',
            isRecommended: true,
            kidFeedback:
              'Hoan hô! Con chọn siêu chuẩn luôn! Cất điện thoại lên kệ giúp cả nhà có thật nhiều tiếng cười và giấc ngủ thật êm!',
          },
        ],
      },
      {
        id: 'l3-q2',
        question: 'Ngoài đọc sách tranh, cả nhà mình còn có thể kể chuyện bằng cách nào thật vui nữa?',
        options: [
          {
            id: 'l3-q2-a',
            emoji: '🗣️',
            label: 'Kể chuyện tuổi thơ bố mẹ, truyện dân gian và đọc bài vè',
            isRecommended: true,
            kidFeedback:
              'Tuyệt vời! Những câu chuyện của ông bà, bố mẹ và các bài vè như "Chi chi chành chành" là kho báu kỳ diệu đấy con!',
          },
          {
            id: 'l3-q2-b',
            emoji: '🤐',
            label: 'Im lặng không nói gì với nhau cả buổi tối',
            isRecommended: false,
            kidFeedback:
              'Im lặng cả buổi sẽ buồn lắm con ơi! Trò chuyện và lắng nghe nhau giúp cả nhà thêm thương nhau nhiều hơn đó!',
          },
          {
            id: 'l3-q2-c',
            emoji: '🎮',
            label: 'Mỗi người cầm một chiếc máy chơi trò chơi điện tử riêng',
            isRecommended: false,
            kidFeedback:
              'Mỗi người nhìn một màn hình riêng thì mình không được cười đùa cùng nhau rồi. Cùng kể chuyện vui hơn rất nhiều!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Khung giờ kể chuyện không điện thoại',
      duration: '5–10 phút',
      materials: '1 cuốn sách tranh bất kỳ (hoặc không cần sách — chỉ cần giọng kể ấm áp của gia đình)',
      steps: [
        'Cả nhà cùng nói lời "Chúc bạn điện thoại ngủ ngon" và đặt tất cả điện thoại lên kệ cao xa tầm tay.',
        'Đọc sách tranh tương tác (chỉ hình, giả giọng nhân vật, hỏi con "Con thích ai nhất? Điều gì sẽ xảy ra tiếp theo?") HOẶC cùng kể chuyện nối tiếp: bố/mẹ kể 1 câu, bé bịa tiếp 1 câu thật vui.',
        'Với bé nhỏ hơn, cùng đọc bài vè dân gian (như "Chi chi chành chành") rồi bỏ trống từ cuối để bé tự điền vào.',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Trí tuệ — Mục "Sách, đọc và kể chuyện" & "Thời gian ngồi trước màn hình" (UNICEF Việt Nam)',
      keyInsight:
        'Giọng nói ấm áp của cha mẹ qua trò chuyện và kể chuyện bằng tiếng mẹ đẻ là "siêu thực phẩm" cho ngôn ngữ — điều mà không màn hình điện tử nào thay thế được.',
      corePoints: [
        'Khuyến cáo rõ ràng từ sách UNICEF: KHÔNG khuyến khích cho trẻ dưới 2 tuổi xem TV, điện thoại hay máy tính bảng.',
        'Lạm dụng màn hình gây 4 nguy cơ: giảm chú ý với chơi–học chủ động; tăng nguy cơ béo phì, ít vận động và thói quen ăn kém lành mạnh; tiếp xúc nội dung bạo lực; rối loạn giấc ngủ và giảm kết nối gia đình.',
        'Không cần sách đắt tiền: truyện truyền miệng, kỷ niệm gia đình, truyện dân gian và bài vè bằng tiếng mẹ đẻ giúp trẻ giàu vốn từ và tự hào về cội nguồn. Trẻ 8 tuổi học trung bình ~20 từ mới mỗi ngày qua đọc và nghe đọc.',
        '"Chữ có ở khắp nơi": tận dụng biển hiệu cửa hàng, bao bì, nhãn mác hàng ngày để giúp con làm quen chữ cái tự nhiên.',
      ],
      doList: [
        'Thống nhất quy định chung cho cả nhà: không màn hình trong bữa ăn và trước giờ đi ngủ.',
        'Cha mẹ làm gương cất điện thoại khi chơi, ăn cơm và trò chuyện cùng con.',
        'Dành 10–15 phút mỗi tối đọc sách tương tác hoặc kể một câu chuyện gia đình/dân gian.',
      ],
      dontList: [
        'Không dùng điện thoại, TV làm "bảo mẫu" để dỗ con ăn cơm hoặc giữ con ngồi im.',
        'Không cho trẻ dưới 2 tuổi tiếp xúc với màn hình điện tử.',
        'Không để TV bật nền suốt ngày khiến trẻ giảm tập trung khi chơi và trò chuyện.',
      ],
      samplePhrase:
        'Tối nay nhà mình cho bạn điện thoại đi ngủ sớm nhé! Con chọn cuốn sách này hay muốn nghe mẹ kể chuyện hồi nhỏ của mẹ nào?',
    },
  },

  {
    id: 'bai-4-xuong-do-choi-tu-lam',
    lessonNumber: 4,
    bookId: 'tri-tue',
    title: 'Xưởng đồ chơi tự làm & Can đảm thử lại',
    kidSubtitle: 'Hộp các-tông biến thành ngôi nhà bí mật, mắc lỗi chút xíu chẳng sao đâu!',
    ageRange: '2–8 tuổi',
    illustrationPath: './illustrations/lesson-04-do-choi-tu-lam.svg',
    illustrationAlt:
      'Hai anh em cùng bố mẹ tự làm ống nhòm từ lõi giấy vệ sinh và ngôi nhà từ thùng các-tông, vẽ trang trí vui vẻ',
    stickerEmoji: '🎨',
    stickerName: 'Huy hiệu Kỹ Sư Sáng Tạo',
    storyTitle: 'Chiếc ống nhòm lõi giấy của hai anh em Bi và Bông',
    storyParagraphs: [
      'Trong nhà có một thùng các-tông rỗng và hai lõi giấy vệ sinh sạch vừa dùng hết. Bé Bi sáu tuổi reo lên: "Mình mở Xưởng Đồ Chơi Tự Làm đi bố mẹ ơi!" Thế là cả nhà trải giấy báo ra sàn, bày thêm băng dính giấy, bút sáp màu và một ít vỏ chai nhựa sạch.',
      'Bé Bi dán hai lõi giấy vào nhau để chế tạo chiếc ống nhòm thám hiểm, còn em Bông tô những bông hoa nhiều màu lên chiếc thùng các-tông để biến nó thành "Ngôi nhà bí mật". Bỗng chiếc ống nhòm của Bi bị bong băng dính rơi tách làm đôi, mặt Bi xịu xuống định bỏ cuộc: "Con làm hỏng mất rồi, con vụng quá!"',
      'Mẹ mỉm cười ngồi xuống cạnh Bi, kể nhẹ nhàng: "Hồi nãy mẹ cắt cửa sổ ngôi nhà cũng bị méo một góc đấy thôi! Ai làm đồ mới cũng có lúc bị lỗi mà con. Mắc lỗi không sao cả, mình dán thêm một vòng băng dính chắc hơn rồi thử lại nhé!"',
      'Nghe mẹ nói, mắt Bi sáng rực trở lại. Bi cẩn thận cuốn lại băng dính, đeo ống nhòm lên mắt ngắm khắp phòng và hét vang: "Ôi! Em Bông đang cười trong ngôi nhà phép màu kìa!" Thì ra món đồ chơi tự tay làm vui gấp trăm lần đồ mua ngoài tiệm!',
    ],
    kidQuizzes: [
      {
        id: 'l4-q1',
        question: 'Chiếc ống nhòm lõi giấy của bé Bi bị bong băng dính. Bi nên làm gì tiếp theo nhỉ?',
        options: [
          {
            id: 'l4-q1-a',
            emoji: '😤',
            label: 'Vứt đi ngay và bảo "Con chẳng làm được gì cả!"',
            isRecommended: false,
            kidFeedback:
              'Ôi đừng vội buồn thế con ơi! Mắc lỗi là chuyện ai cũng gặp khi học điều mới, cả bố mẹ cũng thế đấy!',
          },
          {
            id: 'l4-q1-b',
            emoji: '💪',
            label: 'Mỉm cười bảo "Không sao, mình dán chắc hơn rồi thử lại!"',
            isRecommended: true,
            kidFeedback:
              'Quá đỉnh luôn! Kỹ sư sáng tạo thật can đảm! Mỗi lần thử lại là mình lại giỏi thêm một chút đấy con!',
          },
          {
            id: 'l4-q1-c',
            emoji: '😢',
            label: 'Khóc thật to đòi bố mẹ mua ống nhòm đắt tiền ngay',
            isRecommended: false,
            kidFeedback:
              'Đồ chơi đắt tiền không mang lại niềm vui tự hào như món đồ chính tay con sửa và hoàn thành đâu nha!',
          },
        ],
      },
      {
        id: 'l4-q2',
        question: 'Những vật dụng nào sẵn có trong nhà có thể biến thành đồ chơi vừa an toàn vừa sáng tạo?',
        options: [
          {
            id: 'l4-q2-a',
            emoji: '📦',
            label: 'Thùng các-tông, lõi giấy vệ sinh, chai nhựa sạch, thìa gỗ',
            isRecommended: true,
            kidFeedback:
              'Chính xác 100%! Nhà mình có cả một kho báu đồ chơi miễn phí đang chờ con biến hóa đấy!',
          },
          {
            id: 'l4-q2-b',
            emoji: '🔪',
            label: 'Dao kéo sắc nhọn và đồ thủy tinh dễ vỡ trong bếp',
            isRecommended: false,
            kidFeedback:
              'Úi, dao kéo và đồ thủy tinh dễ làm đứt tay nguy hiểm lắm! Mình chỉ chọn đồ mềm, nhẹ và an toàn thôi con nhé!',
          },
          {
            id: 'l4-q2-c',
            emoji: '💊',
            label: 'Lọ thuốc và chai nước tẩy rửa nhiều màu sắc',
            isRecommended: false,
            kidFeedback:
              'Tuyệt đối không chơi với lọ thuốc hay nước tẩy rửa con nhé, chúng chỉ dành cho người lớn cất kỹ thôi!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Chế tạo Ống nhòm lõi giấy & Ngôi nhà các-tông',
      duration: '5–15 phút',
      materials: '2 lõi giấy vệ sinh sạch, băng dính giấy, bút sáp màu (hoặc 1 thùng các-tông rỗng sạch)',
      steps: [
        'Cùng con dán song song 2 lõi giấy vệ sinh bằng băng dính giấy để làm ống nhòm (hoặc khoét cửa sổ trên thùng các-tông làm ngôi nhà/ô tô).',
        'Để con tự do vẽ họa tiết và tô màu theo trí tưởng tượng; nếu dán lệch hoặc vẽ lem, bố mẹ cổ vũ: "Mắc lỗi không sao, mình thử lại nhé!".',
        'Dùng ống nhòm nhìn quanh nhà hoặc ra sân chơi trò "Tôi thấy..." (ví dụ: "Mẹ thấy một thứ màu xanh và đang đung đưa trong gió — đố con là gì?").',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Trí tuệ — Mục "Đồ chơi tự làm hoặc sẵn có" & "Phát triển tự tin 6–8 tuổi" (UNICEF Việt Nam)',
      keyInsight:
        'Đồ chơi tốt nhất không cần đắt tiền — chỉ cần an toàn, khơi gợi sáng tạo và đi kèm thái độ bình tĩnh của cha mẹ khi con mắc lỗi.',
      corePoints: [
        '5 nhóm đồ chơi sẵn có cực hữu ích: vật dụng bếp an toàn (thìa gỗ, bát nhựa), lõi giấy vệ sinh, hộp các-tông rỗng, chai lọ nhựa sạch, quần áo cũ & tất làm rối. Với trẻ sơ sinh 0–6 tháng, "đồ chơi" tốt nhất là khuôn mặt, nụ cười và bàn tay bạn.',
        'Từ 6–8 tuổi, trẻ bắt đầu hay tự phê phán và so sánh mình với bạn bè nên lòng tự trọng rất dễ tổn thương nếu bị chê bai.',
        'Hãy để con thấy chính bố mẹ cũng thử điều mới, cũng mắc lỗi và bình tĩnh sửa sai — con sẽ hiểu rằng sai lầm là một phần tự nhiên của học hỏi.',
        'Dù đã vào tiểu học, trẻ 6–8 tuổi vẫn rất cần thời gian chơi tự do và chơi ngoài trời mỗi ngày.',
      ],
      doList: [
        'Tận dụng lõi giấy, thùng các-tông sạch để cùng con tự làm đồ chơi và chơi trò "Tôi thấy..." ngoài trời.',
        'Kể cho con nghe một lần bố/mẹ mắc lỗi và cách bố/mẹ sửa sai để con bớt sợ thất bại.',
        'Khen cụ thể điểm mạnh và sự kiên trì của con thay vì chỉ khen kết quả đẹp hay xấu.',
      ],
      dontList: [
        'Không so sánh sản phẩm hay năng lực của con với anh chị em hoặc bạn cùng lớp.',
        'Không chê bai "vẽ xấu thế", "làm hỏng rồi" khiến con mất tự tin và ngại thử điều mới.',
        'Không để trẻ dưới 3 tuổi tiếp xúc với các mảnh nhỏ, dây dài hoặc vật sắc khi làm thủ công.',
      ],
      samplePhrase:
        'Mắc lỗi không có gì đáng xấu hổ cả con ạ! Hồi nãy bố cũng dán lệch mà. Quan trọng là con không bỏ cuộc — mình cùng thử lại một lần nữa nhé!',
    },
  },

  // =========================================================================
  // PHẦN B — SÁCH HÀNH VI (BÀI 5 – BÀI 8)
  // =========================================================================
  {
    id: 'bai-5-khu-vuon-cam-xuc',
    lessonNumber: 5,
    bookId: 'hanh-vi',
    title: 'Khu vườn cảm xúc trong lòng con',
    kidSubtitle: 'Vui, Buồn, Giận hay Sợ — cảm xúc nào cũng đáng được lắng nghe dịu dàng!',
    ageRange: '1–8 tuổi',
    illustrationPath: './illustrations/lesson-05-vuon-cam-xuc.svg',
    illustrationAlt:
      'Em bé chỉ vào các thẻ khuôn mặt cảm xúc Vui, Buồn, Giận, Sợ cùng mẹ ngồi lắng nghe dịu dàng bên cạnh',
    stickerEmoji: '🌈',
    stickerName: 'Huy hiệu Khu Vườn Cảm Xúc',
    storyTitle: 'Bốn đám mây cảm xúc của bé Bông',
    storyParagraphs: [
      'Trong lòng mỗi em bé có một khu vườn kỳ diệu luôn thay đổi thời tiết. Hôm nay, bé Bông xếp một tòa tháp gỗ thật cao, nhưng bất ngờ tòa tháp đổ rào xuống sàn! Hai má Bông đỏ bừng, đôi lông mày nhíu chặt và nước mắt bắt đầu rưng rưng.',
      'Mẹ không vội bảo "Có gì đâu mà khóc!". Thay vào đó, mẹ ngồi xuống ngay cạnh Bông, nhẹ nhàng chỉ vào những chiếc thẻ khuôn mặt đáng yêu và hỏi nhỏ: "Mẹ thấy lòng Bông đang giống bạn mặt Buồn và hơi Giận một chút phải không con?"',
      'Bé Bông gật đầu mếu máo: "Dạ đúng ạ, con sắp xếp xong thì tháp lại đổ!" Mẹ gật gù đồng cảm rồi ôm Bông vào lòng: "Mẹ hiểu mà, mất công xếp cao thế mà bị đổ thì ai cũng buồn và tức lắm. Khi nào Bông hết buồn, mẹ con mình cùng xây lại nhé!"',
      'Kỳ lạ thật! Chỉ cần được gọi đúng tên cảm xúc và có mẹ ngồi lắng nghe, đám mây xám trong lòng Bông tan dần đi, nhường chỗ cho ông mặt trời Vui Vẻ lại tỏa nắng lung linh.',
    ],
    kidQuizzes: [
      {
        id: 'l5-q1',
        question: 'Tòa tháp bé Bông dày công xếp vừa bị đổ rào xuống sàn. Trong lòng Bông lúc ấy đang có cảm xúc gì nhỉ?',
        options: [
          {
            id: 'l5-q1-a',
            emoji: '😢',
            label: 'Buồn bã và hơi tức giận vì công sức bị đổ',
            isRecommended: true,
            kidFeedback:
              'Con đoán đúng cảm xúc của bạn Bông rồi đấy! Nhận ra và gọi tên được cảm xúc là bước đầu tiên giúp mình thấy nhẹ lòng hơn!',
          },
          {
            id: 'l5-q1-b',
            emoji: '🤣',
            label: 'Cười ngặt nghẽo như đang xem xiếc',
            isRecommended: false,
            kidFeedback:
              'Ồ, thỉnh thoảng tháp đổ cũng vui nếu mình đang đùa, nhưng khi Bông đang cố xếp thật cao thì bị đổ sẽ thấy buồn và tiếc lắm đấy con ạ!',
          },
          {
            id: 'l5-q1-c',
            emoji: '😋',
            label: 'Đang rất thèm ăn kem',
            isRecommended: false,
            kidFeedback:
              'Hi hi, ăn kem thì ngon thật, nhưng lúc tháp vừa đổ thì trái tim bé Bông đang hơi buồn và tiếc nuối cơ!',
          },
        ],
      },
      {
        id: 'l5-q2',
        question: 'Khi thấy trong lòng buồn, giận hoặc sợ hãi, bé nên làm thế nào nhỉ?',
        options: [
          {
            id: 'l5-q2-a',
            emoji: '🤐',
            label: 'Giấu kín đi vì nghĩ buồn hay sợ là "hư"',
            isRecommended: false,
            kidFeedback:
              'Không đâu con yêu! Buồn, giận hay sợ không hề "hư" chút nào — ai trên đời này cũng có những lúc như vậy hết!',
          },
          {
            id: 'l5-q2-b',
            emoji: '💬',
            label: 'Nói thành lời cho bố mẹ biết: "Con đang buồn / con đang sợ!"',
            isRecommended: true,
            kidFeedback:
              'Xuất sắc luôn! Nói ra cảm xúc bằng lời giúp bố mẹ hiểu con ngay và cùng con tìm cách làm lòng mình dịu lại!',
          },
          {
            id: 'l5-q2-c',
            emoji: '🧸',
            label: 'Ném mạnh đồ chơi khắp phòng cho bõ tức',
            isRecommended: false,
            kidFeedback:
              'Mình có quyền tức giận, nhưng ném đồ chơi dễ làm hỏng đồ hoặc trúng vào người khác đau lắm. Mình nói bằng lời với bố mẹ nha!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Thẻ khuôn mặt & Soi gương đoán cảm xúc',
      duration: '5 phút',
      materials: '4 mảnh giấy nhỏ vẽ 4 mặt cảm xúc (Vui, Buồn, Giận, Sợ) hoặc một chiếc gương nhỏ trong nhà',
      steps: [
        'Hai bố con / mẹ con cùng vẽ 4 khuôn mặt tròn đơn giản: Vui cười, Buồn rầu, Giận dữ, Sợ hãi (hoặc đứng trước gương cùng nhau).',
        'Thay phiên nhau diễn biểu cảm bằng khuôn mặt và đôi mắt để người kia đoán xem đó là cảm xúc gì, rồi kể một ví dụ: "Lúc nào con thấy vui nhất? Lúc nào con thấy sợ?".',
        'Khi đọc sách tranh buổi tối, dừng lại chỉ vào nhân vật và hỏi con: "Con nhìn mặt bạn thỏ xem, bạn ấy đang cảm thấy thế nào nhỉ?".',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Hành vi (Behaviour) — Mục "Sự đồng cảm (Empathy)" & "Tính khí (Temperament)" (UNICEF Việt Nam)',
      keyInsight:
        'Không có cảm xúc nào là "tốt" hay "xấu" — chấp nhận và gọi tên cảm xúc giúp trẻ học cách đồng cảm và dần biết tự điều tiết.',
      corePoints: [
        'Trẻ nhỏ chưa có đủ vốn từ để diễn đạt cảm xúc mạnh nên thường bộc lộ qua khóc lóc, la hét hay ăn vạ. Cha mẹ gọi tên cảm xúc giúp con ("Mẹ thấy con đang buồn") sẽ làm dịu hệ thần kinh của trẻ.',
        'Mỗi đứa trẻ sinh ra có một tính khí riêng (hiếu động, trầm lặng, dễ thích nghi hay rụt rè...). Tính khí rất khó thay đổi nên cha mẹ cần thấu hiểu và điều chỉnh cách đồng hành thay vì so sánh.',
        'Nỗi sợ hãi (bóng tối, người lạ, âm thanh lớn) là bản năng tự nhiên ở trẻ 2–5 tuổi: cần được lắng nghe nghiêm túc, ôm ấp trấn an chứ không trêu chọc hay ép "phải dũng cảm".',
        'Đừng kỳ vọng quá sớm: trẻ dưới 1 tuổi chưa hiểu quy tắc; 1–3 tuổi chưa đủ tự chủ; 3–6 tuổi cần giải thích ngắn gọn; 6–8 tuổi bắt đầu biết suy nghĩ từ góc nhìn người khác.',
      ],
      doList: [
        'Dừng lại 3 giây để gọi tên và công nhận cảm xúc của con trước khi khuyên nhủ hay giải thích.',
        'Chia sẻ cảm xúc của chính cha mẹ một cách lành mạnh ("Hôm nay mẹ hơi mệt nên mẹ cần nghỉ một chút").',
        'Cùng con quan sát nét mặt nhân vật trong sách để rèn kỹ năng đọc cảm xúc và đồng cảm.',
      ],
      dontList: [
        'Không phủ nhận hay chế giễu cảm xúc của con ("Lớn rồi ai lại khóc", "Có gì đâu mà sợ").',
        'Không ép con phải ngừng khóc ngay lập tức bằng cách quát mắng hay đe dọa.',
        'Không gán nhãn tính cách tiêu cực ("nhát gan", "khó tính") vì tính khí là nét riêng tự nhiên của con.',
      ],
      samplePhrase:
        'Mẹ thấy con đang rất buồn và tức giận vì tháp đồ chơi bị đổ. Cảm giác đó khó chịu lắm đúng không? Mẹ ngồi ngay đây với con một lát nhé!',
    },
  },

  {
    id: 'bai-6-thoi-bong-bong-ha-gian',
    lessonNumber: 6,
    bookId: 'hanh-vi',
    title: 'Phép màu Thổi bong bóng hạ giận',
    kidSubtitle: 'Hít một hơi thật sâu, thổi bong bóng bay thật chậm — cơn giận tan biến ngay!',
    ageRange: '2–8 tuổi (kỹ năng giữ bình tĩnh cho cả gia đình)',
    illustrationPath: './illustrations/lesson-06-thoi-bong-bong.svg',
    illustrationAlt:
      'Hai mẹ con ngồi ngoài ban công ngập nắng cùng nhau thổi những quả bong bóng xà phòng lấp lánh với gương mặt thư giãn',
    stickerEmoji: '🫧',
    stickerName: 'Huy hiệu Phép Màu Bong Bóng',
    storyTitle: 'Những quả bong bóng xà phòng của bé Bi',
    storyParagraphs: [
      'Buổi chiều, chiếc xe đồ chơi của bé Bi bị kẹt bánh không chạy được nữa. Cơn nóng giận bỗng ùa đến như một chú rồng phun lửa trong bụng Bi! Bi dậm chân bình bịch, mặt nhăn tít và chỉ muốn hét thật to.',
      'Thấy vậy, mẹ bước lại gần, giọng thật êm ái: "Bụng con đang có chú rồng nóng giận đúng không? Mình có quyền giận, nhưng không ném xe nhé. Ra ban công chơi Phép Màu Thổi Bong Bóng cùng mẹ nào!"',
      'Ngoài ban công nắng ấm, mẹ đưa cho Bi chiếc que thổi bong bóng. Mẹ bảo: "Nếu thổi vội và mạnh quá, bong bóng sẽ vỡ mất tiêu! Bi thử hít vào thật sâu như ngửi bông hoa, rồi thổi ra thật chậm và dài nhé!"',
      'Fù... ù... ù! Một quả bong bóng khổng lồ lấp lánh bảy sắc cầu vồng bay vút lên trời xanh! Bé Bi reo lên cười tít mắt, ngực nhẹ bẫng đi. Chú rồng nóng giận đã bay biến theo quả bong bóng mất rồi, giờ Bi bình tĩnh cùng mẹ sửa lại bánh xe thật dễ dàng!',
    ],
    kidQuizzes: [
      {
        id: 'l6-q1',
        question: 'Muốn thổi được quả bong bóng to đẹp và giúp cơn giận hạ xuống thật nhanh, bé Bi cần thở như thế nào?',
        options: [
          {
            id: 'l6-q1-a',
            emoji: '💨',
            label: 'Thổi thật nhanh, thật mạnh làm bong bóng vỡ bụp',
            isRecommended: false,
            kidFeedback:
              'Ồ, thổi mạnh quá là bong bóng vỡ ngay và tim mình vẫn còn đập nhanh lắm! Mình thử thổi thật chậm và êm nhé!',
          },
          {
            id: 'l6-q1-b',
            emoji: '🫧',
            label: 'Hít vào thật sâu rồi thổi ra thật chậm và dài',
            isRecommended: true,
            kidFeedback:
              'Quá tuyệt vời! Hít sâu – thở chậm giống như phép màu giúp trái tim êm lại và thổi ra quả bong bóng siêu to đấy!',
          },
          {
            id: 'l6-q1-c',
            emoji: '😡',
            label: 'Nín thở và dậm chân thật mạnh xuống sàn',
            isRecommended: false,
            kidFeedback:
              'Nín thở sẽ khó chịu lắm con ơi! Hít một hơi mát lành rồi thổi dài ra mới giúp chú rồng nóng giận dịu xuống nha!',
          },
        ],
      },
      {
        id: 'l6-q2',
        question: 'Khi đang rất giận dữ vì đồ chơi bị kẹt, hành động nào vừa an toàn vừa giúp Bi mau vui trở lại?',
        options: [
          {
            id: 'l6-q2-a',
            emoji: '🌬️',
            label: 'Thổi bong bóng (hoặc hít thở sâu) rồi nhờ bố mẹ giúp sửa',
            isRecommended: true,
            kidFeedback:
              'Hoan hô siêu anh hùng bình tĩnh! Khi bình tĩnh lại rồi thì việc khó đến mấy hai bố con / mẹ con cũng sửa được hết!',
          },
          {
            id: 'l6-q2-b',
            emoji: '🚗',
            label: 'Đập mạnh chiếc xe xuống nền nhà',
            isRecommended: false,
            kidFeedback:
              'Đập xe xuống sàn sẽ làm xe hỏng hẳn và có thể bắn mảnh nhựa làm đau tay mình đấy con ạ. Mình hít thở trước rồi sửa nhé!',
          },
          {
            id: 'l6-q2-c',
            emoji: '📢',
            label: 'Hét thật to vào tai mẹ hoặc em nhỏ',
            isRecommended: false,
            kidFeedback:
              'Hét to sẽ làm mọi người giật mình và không nghe rõ con cần giúp gì đâu. Thở chậm lại một nhịp rồi nói với mẹ nha!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Trò chơi Thổi bong bóng & Công thức pha nước bong bóng tại nhà',
      duration: '5 phút',
      materials:
        '1 chiếc bát hoặc nồi nhỏ, 1 cm nước sạch, 3–4 muỗng nước rửa bát (giảm lượng tương ứng nếu dùng cốc rất nhỏ), 1 phễu nhỏ hoặc nắp nhựa khoét lỗ (hoặc dùng chính đôi tay giả vờ thổi bong bóng)',
      steps: [
        'Pha nước bong bóng đúng công thức sách UNICEF (Trang 26): đổ khoảng 1 cm nước sạch vào bát hoặc nồi nhỏ, thêm 3–4 muỗng nước rửa bát và khuấy thật nhẹ tay để không nổi nhiều bọt.',
        'Luyện nhịp thở Thổi bong bóng cùng con khi cả hai đang vui: hít chậm qua mũi (đếm 1–2–3–4), giữ nhẹ, rồi thổi dài thật êm qua miệng để bong bóng bay to mà không vỡ.',
        'Nhắc con "mật mã bình tĩnh" của gia đình: mỗi khi con (hoặc chính bố mẹ!) bắt đầu nổi nóng, cùng nhau nói "Mình thổi bong bóng cho dịu lại nhé!" (có thể thực hành ngay với bộ đếm thở 4–4–4 bên dưới).',
      ],
      includeBubbleBreathing: true,
    },
    parentCorner: {
      unicefSource:
        'Sách Hành vi (Behaviour) — Mục "Giữ bình tĩnh & Kết nối", "Khi cha mẹ quá tức giận" & "Vì sao không đánh đòn?" (UNICEF Việt Nam)',
      keyInsight:
        'Trẻ chỉ chọn được hành vi tốt khi bình tĩnh — và cách nhanh nhất giúp con bình tĩnh là chính cha mẹ giữ bình tĩnh và làm gương trước.',
      corePoints: [
        'Chấp nhận cảm xúc nhưng giữ ranh giới hành vi: "Con có quyền tức giận, nhưng con không được đánh người hay ném đồ."',
        'Hít thở chậm kiểu "Thổi bong bóng" giúp hạ nhịp tim cho cả người lớn lẫn trẻ từ ~2 tuổi; hãy luyện tập lúc vui vẻ để dễ áp dụng khi căng thẳng.',
        'Khi cha mẹ quá tức giận: hướng bức xúc vào hành động (không công kích con), đặt con ở nơi an toàn và rời phòng vài phút, gọi người thân hỗ trợ, và dũng cảm xin lỗi con nếu lỡ quát mắng.',
        'Vì sao KHÔNG đánh đòn? Đánh đòn chỉ dạy 4 bài học độc hại: được phép đánh khi không vừa ý; người lớn được đánh người nhỏ; sợ hãi–oán giận cha mẹ; và làm tăng hành vi hung hăng ở trẻ.',
      ],
      doList: [
        'Dừng lại 60 giây hít thở sâu (hoặc bước ra phòng khác khi con đã ở nơi an toàn) nếu bạn thấy sắp mất kiểm soát.',
        'Ở bên yên lặng khi con đang ở đỉnh cơn ăn vạ; chỉ ôm ấp và trò chuyện sau khi con đã dịu lại.',
        'Xin lỗi con chân thành nếu lỡ nóng giận — điều đó dạy con bài học quý giá về trách nhiệm.',
      ],
      dontList: [
        'Không đánh đòn, tát, kéo mạnh hay quát mắng sỉ nhục nhân phẩm của trẻ.',
        'Không giảng giải đạo lý dài dòng ngay lúc trẻ đang gào khóc mất kiểm soát.',
        'TUYỆT ĐỐI KHÔNG RUNG LẮC TRẺ SƠ SINH VÀ TRẺ NHỎ trong bất kỳ hoàn cảnh nào.',
      ],
      samplePhrase:
        'Con đang rất giận đúng không? Mẹ cũng cần một chút bình tĩnh. Hai mẹ con mình cùng hít thật sâu và thổi 3 quả bong bóng thật chậm rồi nói chuyện tiếp nhé!',
      medicalNotice:
        'CẢNH BÁO AN TOÀN SINH TỬ (Hội chứng rung lắc trẻ sơ sinh): Tuyệt đối KHÔNG BAO GIỜ rung lắc trẻ sơ sinh hoặc trẻ nhỏ khi bé quấy khóc (như khóc dạ đề). Rung lắc khiến não bé bị bầm dập và chảy máu, có thể gây tổn thương não vĩnh viễn hoặc tử vong. Khi quá kiệt sức hay tức giận, hãy đặt bé nằm ngửa an toàn trong cũi, rời khỏi phòng vài phút để bình tĩnh lại và gọi người thân hỗ trợ ngay.',
    },
  },

  {
    id: 'bai-7-ban-tay-diu-dang',
    lessonNumber: 7,
    bookId: 'hanh-vi',
    title: 'Bàn tay dịu dàng & Chia sẻ cùng nhau',
    kidSubtitle: 'Bàn tay để vuốt ve, răng xinh để ăn cơm — chơi thay phiên vui gấp đôi!',
    ageRange: '1,5–6 tuổi',
    illustrationPath: './illustrations/lesson-07-ban-tay-diu-dang.svg',
    illustrationAlt:
      'Hai em bé vui vẻ thay phiên nhau chơi chiếc xe đồ chơi màu đỏ, một bé vỗ vai bạn dịu dàng trong công viên xanh mát',
    stickerEmoji: '🤝',
    stickerName: 'Huy hiệu Bàn Tay Dịu Dàng',
    storyTitle: 'Chiếc xe cứu hỏa đỏ ngoài công viên',
    storyParagraphs: [
      'Sáng Chủ nhật trời trong veo, bé Bi và bạn Sóc cùng chơi trên bãi cỏ xanh mát trong công viên. Ở giữa thảm cỏ có một chiếc xe cứu hỏa màu đỏ tuyệt đẹp. Cả hai bạn cùng thích chiếc xe ấy quá nên chạy tới giằng lấy nhau!',
      'Bé Bi bực mình định giơ tay đẩy bạn Sóc, nhưng chợt nhớ lời bố dặn sáng nay: "Bàn tay dịu dàng để nắm tay và vuốt ve, còn răng xinh chỉ để ăn cơm thôi nhé!" Thế là Bi dừng tay lại, hít một hơi rồi nói với bạn Sóc: "Sóc ơi, tớ cũng muốn chơi xe đỏ lắm!"',
      'Bố đứng gần đó mỉm cười gợi ý: "Xe cứu hỏa có thể chở cả hai lính cứu hỏa đấy! Bi đẩy xe 3 vòng quanh gốc cây rồi đến lượt Sóc đẩy 3 vòng, còn bạn kia làm tiếng còi \'tò te tí te\' cổ vũ nhé!"',
      'Hai bạn nhỏ reo lên hưởng ứng ngay! Khi Sóc vô tình vấp ngã nhẹ, Bi chạy tới dùng bàn tay dịu dàng vỗ nhẹ vai bạn hỏi: "Sóc có đau không?" Chơi thay phiên hóa ra còn vui gấp đôi chơi một mình!',
    ],
    kidQuizzes: [
      {
        id: 'l7-q1',
        question: 'Khi bạn nhỏ lỡ giật món đồ chơi bé đang thích, cách nào thể hiện "Bàn tay dịu dàng – Răng để ăn"?',
        options: [
          {
            id: 'l7-q1-a',
            emoji: '😬',
            label: 'Cắn vào tay bạn để lấy lại đồ chơi',
            isRecommended: false,
            kidFeedback:
              'Úi, cắn bạn sẽ làm bạn rất đau đấy con ạ! Răng xinh chỉ để ăn cơm và trái cây thôi, mình dùng lời nói hoặc gọi bố mẹ giúp nha!',
          },
          {
            id: 'l7-q1-b',
            emoji: '🗣️',
            label: 'Nói với bạn "Tớ đang chơi món này, mình thay phiên nhé!" hoặc gọi bố mẹ',
            isRecommended: true,
            kidFeedback:
              'Giỏi quá đi mất! Dùng lời nói rõ ràng và bàn tay dịu dàng giúp con giữ được tình bạn đẹp mà ai cũng yêu quý!',
          },
          {
            id: 'l7-q1-c',
            emoji: '💥',
            label: 'Đẩy bạn ngã thật mạnh xuống bãi cỏ',
            isRecommended: false,
            kidFeedback:
              'Đẩy bạn ngã sẽ làm bạn bị đau và cả hai cùng mất vui. Mình dùng đôi tay để giúp đỡ và chơi cùng bạn con nhé!',
          },
        ],
      },
      {
        id: 'l7-q2',
        question: 'Hai bạn nhỏ cùng muốn chơi chung 1 chiếc xe cứu hỏa đỏ. Cách nào công bằng và vui nhất nhỉ?',
        options: [
          {
            id: 'l7-q2-a',
            emoji: '🏃',
            label: 'Ôm chặt chiếc xe chạy trốn một mình không cho bạn đụng vào',
            isRecommended: false,
            kidFeedback:
              'Chơi một mình một lúc sẽ hơi buồn đó con. Khi cùng nhau nghĩ cách thay phiên thì cả hai bạn đều có niềm vui!',
          },
          {
            id: 'l7-q2-b',
            emoji: '😭',
            label: 'Cả hai cùng kéo thật mạnh làm gãy bánh xe',
            isRecommended: false,
            kidFeedback:
              'Ôi, kéo mạnh quá xe hỏng mất thì chẳng bạn nào chơi được nữa rồi! Mình chia lượt nhau chơi sẽ vui hơn nhiều!',
          },
          {
            id: 'l7-q2-c',
            emoji: '🔄',
            label: 'Chia lượt chơi thay phiên, một bạn đẩy xe còn một bạn làm tiếng còi',
            isRecommended: true,
            kidFeedback:
              'Tuyệt vời ông mặt trời! Chơi thay phiên và phối hợp với nhau vừa công bằng vừa vui gấp đôi luôn!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Trò chơi Con rối bằng chiếc tất (A Puppet in Your Pocket)',
      duration: '5 phút',
      materials: '1 chiếc tất sạch nhiều màu (có thể dán thêm 2 chấm giấy làm mắt)',
      steps: [
        'Bố mẹ xỏ chiếc tất sạch vào tay tạo thành "Bạn Rối Tất" dễ thương và đổi giọng nói hài hước để trò chuyện cùng bé.',
        'Cho Bạn Rối Tất đóng vai tình huống: "Ôi tớ muốn chơi ô tô cùng bạn mà tớ quên mất cách xin rồi, bé chỉ cho tớ nói thế nào với!" để bé dạy lại rối cách nói lời lịch sự và dùng bàn tay dịu dàng.',
        'Mẹo từ sách UNICEF: mang theo một chiếc tất rối nhỏ trong túi áo khi đi chơi xa — khi trẻ bắt đầu chán nản hay tranh giành, biến chiếc tất thành con rối kể chuyện vui sẽ chuyển đổi bầu không khí tức thì!',
      ],
    },
    parentCorner: {
      unicefSource:
        'Sách Hành vi (Behaviour) — Mục "Hành vi hung hăng", "Cắn người", "Đánh nhau anh chị em" & "Con rối trong túi áo" (UNICEF Việt Nam)',
      keyInsight:
        'Trẻ 2–3 tuổi chưa tự biết chia sẻ hay kiềm chế xung động nếu thiếu hướng dẫn — người lớn cần can thiệp nhanh, bình tĩnh và làm gương phi bạo lực.',
      corePoints: [
        'Khi trẻ cắn người: (1) Quan tâm và an ủi bạn bị cắn TRƯỚC (dạy đồng cảm, tránh vô tình thưởng sự chú ý cho hành vi cắn); (2) Nói bình tĩnh, dứt khoát: "Không cắn. Cắn rất đau. Răng là để ăn"; (3) TUYỆT ĐỐI KHÔNG CẮN LẠI.',
        'Khi anh chị em hoặc bạn bè đánh nhau tranh đồ: tách trẻ ra ngay; nếu tranh giành 1 món đồ, tạm cất món đồ đó đi để không ai có được cho đến khi cả hai bình tĩnh và đồng thuận cách chia lượt.',
        'Trẻ thường đánh/đẩy khi đói, mệt, thất vọng, thiếu vốn từ hoặc bắt chước cảnh bạo lực từ TV/môi trường xung quanh — cần cắt bỏ nguồn phim, trò chơi có yếu tố đánh nhau.',
        'Chuyển câu cấm ("Đừng đánh em!") sang câu hướng dẫn tích cực ("Con dùng bàn tay vuốt ve em nhẹ nhàng nhé!").',
      ],
      doList: [
        'Giám sát gần gũi khi trẻ dưới 3 tuổi chơi cùng trẻ khác để hỗ trợ chia lượt kịp thời.',
        'Thống nhất câu nhắc ngắn gọn, nhất quán trong nhà: "Bàn tay dịu dàng – Răng để ăn".',
        'Khen ngợi ngay khi thấy con biết chờ lượt, hỏi mượn hoặc vỗ về bạn nhẹ nhàng.',
      ],
      dontList: [
        'Tuyệt đối không cắn lại hoặc đánh lại trẻ để "cho con biết đau".',
        'Không ép anh/chị lớn luôn phải nhường vô điều kiện vì dễ gây cảm giác bất công và tị nạnh.',
        'Không để trẻ xem các video, hoạt hình hay trò chơi điện tử có cảnh đánh đấm, bạo lực.',
      ],
      samplePhrase:
        'Dừng lại! Nhà mình không đánh, không cắn. Cắn rất đau, răng chỉ để ăn thôi. Khi con muốn chơi xe cùng bạn, con nói "Cho tớ chơi thay phiên nhé!" hoặc gọi mẹ hỗ trợ nha.',
    },
  },

  {
    id: 'bai-8-chon-hai-dieu-hay',
    lessonNumber: 8,
    bookId: 'hanh-vi',
    title: 'Cùng chọn hai điều hay & Làm gương tốt',
    kidSubtitle: 'Con được tự chọn giữa hai điều thật hay, biết nói "Dạ, Cảm ơn, Xin lỗi" siêu ngoan!',
    ageRange: '1,5–8 tuổi',
    illustrationPath: './illustrations/lesson-08-hai-lua-chon.svg',
    illustrationAlt:
      'Bố tươi cười giơ hai chiếc áo xanh và vàng cho em bé tự chọn trước khi ra ngoài, bé vui vẻ tự xỏ dép',
    stickerEmoji: '⭐',
    stickerName: 'Huy hiệu Em Bé Tự Chủ',
    storyTitle: 'Chiếc áo xanh hay chiếc áo vàng của bé Bông?',
    storyParagraphs: [
      'Sáng nay cả nhà chuẩn bị sang thăm ông bà ngoại. Mọi hôm hễ nghe hỏi "Con có muốn đi sang nhà ông bà không?", bé Bông hai tuổi rưỡi hay lắc đầu nguầy nguậy đáp ngay "Không!" chỉ vì Bông muốn được tự quyết định như người lớn.',
      'Nhưng hôm nay bố có một bí kíp mới thật hay! Trước giờ đi 5 phút, bố ngồi xuống ngang tầm mắt Bông, cười hiền rồi giơ ra hai chiếc áo xinh xắn: "5 phút nữa nhà mình sang thăm ông bà nhé. Hôm nay Bông muốn mặc chiếc áo xanh hình chú cá hay chiếc áo vàng hình ông mặt trời nào?"',
      'Bé Bông sáng mắt lên suy nghĩ một giây rồi chỉ ngay vào chiếc áo vàng rực rỡ: "Con chọn áo ông mặt trời ạ!" Bông tự tay xỏ đôi dép nhỏ, rồi lễ phép khoanh tay nói: "Con cảm ơn bố đã lấy áo cho con ạ!"',
      'Bố vui quá, ôm Bông khen thật rõ: "Bố rất thích cách con tự chọn áo, tự đi dép và nói lời cảm ơn thật lịch sự!" Hóa ra khi được bố mẹ tôn trọng cho chọn giữa hai điều hay, em bé nào cũng thấy mình thật lớn và hào hứng hợp tác!',
    ],
    kidQuizzes: [
      {
        id: 'l8-q1',
        question: 'Khi bố giơ ra chiếc áo xanh và chiếc áo vàng để bé Bông chọn trước khi đi sang nhà ông bà, Bông làm thế nào thật ngoan nhỉ?',
        options: [
          {
            id: 'l8-q1-a',
            emoji: '🙅',
            label: 'Nằm lăn ra sàn không chịu mặc áo nào cả',
            isRecommended: false,
            kidFeedback:
              'Không mặc áo thì sẽ bị lạnh và lỡ cuộc vui sang thăm ông bà mất! Bố đã chọn sẵn 2 chiếc áo rất đẹp để con tự quyết định rồi đấy!',
          },
          {
            id: 'l8-q1-b',
            emoji: '👕',
            label: 'Vui vẻ chọn 1 chiếc áo mình thích và tự đi dép',
            isRecommended: true,
            kidFeedback:
              'Hoan hô em bé tự chủ! Tự chọn áo và tự xỏ dép chứng tỏ con đã lớn và rất khéo tay rồi đấy!',
          },
          {
            id: 'l8-q1-c',
            emoji: '🏃',
            label: 'Chạy trốn vào gầm bàn để bố phải đuổi theo',
            isRecommended: false,
            kidFeedback:
              'Chơi trốn tìm lúc khác sẽ vui hơn nha con! Lúc sắp đi ra ngoài, tự chọn chiếc áo mình thích sẽ giúp cả nhà đi chơi thật sớm!',
          },
        ],
      },
      {
        id: 'l8-q2',
        question: 'Khi nhận được món quà hoặc sự giúp đỡ từ ông bà, bố mẹ hay bạn bè, câu nói phép màu nào làm mọi người mỉm cười?',
        options: [
          {
            id: 'l8-q2-a',
            emoji: '🙏',
            label: '"Dạ, con cảm ơn ông bà / bố mẹ / bạn nhiều ạ!"',
            isRecommended: true,
            kidFeedback:
              'Ngọt ngào quá đi thôi! Những lời nói lịch sự "Dạ, Cảm ơn, Xin lỗi" giống như mật ngọt làm trái tim ai nghe cũng thấy ấm áp!',
          },
          {
            id: 'l8-q2-b',
            emoji: '😒',
            label: 'Cầm lấy ngay rồi quay mặt bỏ đi không nói gì',
            isRecommended: false,
            kidFeedback:
              'Nói thêm một tiếng "Cảm ơn" nhỏ xíu sẽ làm người tặng quà vui gấp mười lần đấy con ạ!',
          },
          {
            id: 'l8-q2-c',
            emoji: '😤',
            label: 'Nói "Sao chỉ có thế này thôi?"',
            isRecommended: false,
            kidFeedback:
              'Ôi nói thế sẽ làm người tặng buồn lắm con ơi! Mình luôn trân trọng tình cảm của mọi người và nói lời cảm ơn nha!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Trò chơi Làm theo người dẫn đầu (Follow the Leader)',
      duration: '5 phút',
      materials: 'Không gian thoáng trong phòng khách hoặc ngoài sân (không cần đạo cụ)',
      steps: [
        'Bố/mẹ làm "Người dẫn đầu" trước: đi diễu hành giơ cao gối, nhảy lò cò, làm mặt cười, vẫy tay nói "Xin chào – Cảm ơn" để bé quan sát và bắt chước theo.',
        'Đổi vai cho bé làm "Người dẫn đầu" để bố/mẹ vui vẻ làm theo từng động tác sáng tạo của con (giúp trẻ hiểu rằng mọi người học từ tấm gương của nhau!).',
        'Áp dụng ngay trong ngày: thay câu hỏi Có/Không bằng quy tắc "2 lựa chọn chấp nhận được" kèm báo trước 5 phút trước giờ tắm, ăn cơm hoặc đi ngủ.',
      ],
    },
    parentCorner: {
      unicefSource:
        'Sách Hành vi (Behaviour) — Mục "Định hướng hành vi", "Khen ngợi & Khích lệ", "Làm tấm gương tốt" & "Trẻ hay nói Không!" (UNICEF Việt Nam)',
      keyInsight:
        'Trẻ học lễ phép, trung thực và hợp tác nhiều nhất qua tấm gương hàng ngày của cha mẹ, lời khích lệ cụ thể và quyền tự chọn trong ranh giới an toàn.',
      corePoints: [
        'Giải mã giai đoạn hay nói "Không!" (1,5–2,5 tuổi): con không chống đối mà đang học tách mình thành cá thể độc lập (muốn tự làm, muốn chơi nốt, muốn tự chọn).',
        'Kỹ thuật "2 lựa chọn" & "Báo trước 5 phút": thay vì hỏi Có/Không ("Con có muốn đi tắm không?"), hãy nói "5 phút nữa mình đi tắm nhé, con muốn mang theo vịt vàng hay thuyền đỏ?"',
        'Phân biệt Khen ngợi (cho kết quả tốt) và Khích lệ (cho nỗ lực nhỏ nhất dù chưa hoàn hảo) — luôn khen cụ thể hành động bạn muốn thấy lặp lại.',
        'Làm tấm gương tốt mỗi ngày: trẻ sẽ tự nhiên nói có chủ ngữ, "dạ/vâng", "làm ơn", "cảm ơn", "xin lỗi" khi nghe chính cha mẹ dùng những lời ấy với con và mọi người.',
      ],
      doList: [
        'Nói điều con NÊN làm ("Con đi bộ nhẹ nhàng nhé") thay vì liên tục ra lệnh cấm ("Đừng chạy!").',
        'Dành ít nhất 2–3 lời khích lệ cụ thể cho nỗ lực nhỏ của con mỗi ngày.',
        'Dùng lời nói lịch sự (cảm ơn, xin lỗi, xin phép) ngay cả khi giao tiếp với chính con nhỏ của mình.',
      ],
      dontList: [
        'Không hỏi câu Có/Không khi việc đó bắt buộc phải làm (như giờ đi ngủ, đi học, sang nhà ông bà).',
        'Không đợi con làm thật hoàn hảo mới khen, và không khen chung chung qua loa.',
        'Không áp dụng hệ quả vô lý hay trừng phạt nặng nề (chỉ dùng hệ quả hợp lý, công bằng, an toàn cho trẻ từ 3+ tuổi).',
      ],
      samplePhrase:
        'Còn 5 phút nữa mình cất đồ chơi để đi tắm nhé. Con muốn tự cất ô tô trước hay cất gấu bông trước nào? Cảm ơn con đã hợp tác rất nhanh cùng bố!',
    },
  },

  // =========================================================================
  // PHẦN C — SÁCH SỨC KHỎE (BÀI 9 – BÀI 12)
  // =========================================================================
  {
    id: 'bai-9-dia-com-cau-vong',
    lessonNumber: 9,
    bookId: 'suc-khoe',
    title: 'Đĩa cơm cầu vồng 4 màu & Giấc ngủ ngon',
    kidSubtitle: 'Cơm trắng, cá trứng, rau xanh, bí đỏ — ăn thật vui rồi ngủ sớm cao lớn nhanh!',
    ageRange: '6 tháng – 8 tuổi',
    illustrationPath: './illustrations/lesson-09-com-cau-vong.svg',
    illustrationAlt:
      'Bữa cơm gia đình Việt Nam ấm cúng với đĩa thức ăn 4 nhóm màu, bé tự xúc ăn hào hứng không có điện thoại',
    stickerEmoji: '🥦',
    stickerName: 'Huy hiệu Đầu Bếp Cầu Vồng',
    storyTitle: 'Bữa cơm cầu vồng của siêu nhân bé Bi',
    storyParagraphs: [
      'Đến giờ cơm tối, trên bàn ăn thơm phức của gia đình bé Bi có một "Đĩa cơm cầu vồng" thật bắt mắt! Màu trắng dẻo thơm của cơm giúp chân chạy thật khỏe; màu vàng nâu của trứng và cá giúp cơ bắp cứng cáp; màu xanh mướt của rau muống cùng màu cam rực rỡ của bí đỏ giúp đôi mắt sáng long lanh; và thêm chút dầu mè thơm béo cho bộ não thông minh.',
      'Bé Bi ngồi ngay ngắn tự cầm thìa xúc ăn thật vui vẻ, không cần xem điện thoại mà vẫn ríu rít kể chuyện lớp học cùng bố mẹ. Có một miếng cà rốt luộc là món mới Bi hơi ngại thử, mẹ mỉm cười nhẹ nhàng: "Không sao đâu con, hôm nay con cứ ngửi thử hoặc nếm một góc xíu thôi, bao giờ bụng no con bảo mẹ nhé!"',
      'Được ăn trong không khí vui vẻ không ai thúc ép, bé Bi thấy thích thú quá nên cắn thử một miếng cà rốt — ôi, hóa ra ngọt lịm luôn! Ăn xong, bụng Bi no tròn vừa vặn.',
      'Đúng 9 giờ tối, cả nhà bật đèn ngủ dịu nhẹ để bé Bi lên giường đúng giờ. Bé Bi biết rằng ngủ đủ giấc mỗi đêm giúp cơ thể cao vút lên giống như mầm cây uống nước mưa vậy đó!',
    ],
    kidQuizzes: [
      {
        id: 'l9-q1',
        question: 'Để có một "Đĩa cơm cầu vồng" giúp cơ thể khỏe mạnh và mắt sáng tinh anh, bé nên ăn thế nào nhỉ?',
        options: [
          {
            id: 'l9-q1-a',
            emoji: '🍭',
            label: 'Chỉ ăn toàn kẹo ngọt và bánh snack thay cơm',
            isRecommended: false,
            kidFeedback:
              'Kẹo ngọt ăn nhiều sẽ làm sâu răng và bụng thiếu năng lượng chạy chơi đấy con ạ. Đĩa cơm đủ màu mới giúp con khỏe như siêu nhân!',
          },
          {
            id: 'l9-q1-b',
            emoji: '🍱',
            label: 'Ăn đa dạng 4 nhóm: cơm/đậu, thịt/cá/trứng, rau xanh–củ cam và chút chất béo tốt',
            isRecommended: true,
            kidFeedback:
              'Đỉnh cao Đầu Bếp Cầu Vồng luôn! Đủ 4 nhóm chất giúp cả cơ thể lẫn trí não của con lớn nhanh vùn vụt đấy!',
          },
          {
            id: 'l9-q1-c',
            emoji: '🍚',
            label: 'Chỉ ăn mỗi cơm trắng, không ăn rau hay cá thịt',
            isRecommended: false,
            kidFeedback:
              'Cơm trắng rất ngon, nhưng thêm cá trứng và rau củ nhiều màu sẽ giúp mắt con sáng hơn và ít bị ốm hơn nhiều đấy!',
          },
        ],
      },
      {
        id: 'l9-q2',
        question: 'Buổi tối đến giờ đi ngủ cố định, thói quen nào giúp bé cao lớn và sáng mai dậy thật vui khỏe?',
        options: [
          {
            id: 'l9-q2-a',
            emoji: '🌙',
            label: 'Đi ngủ đúng giờ mỗi tối để ngủ đủ giấc (10–14 tiếng mỗi ngày)',
            isRecommended: true,
            kidFeedback:
              'Tuyệt vời! Khi bé ngủ say đúng giờ, cơ thể sẽ lặng lẽ lớn cao lên và bộ não cũng thông minh hơn đó!',
          },
          {
            id: 'l9-q2-b',
            emoji: '📱',
            label: 'Thức thật khuya xem hoạt hình cho đến khi mệt lả',
            isRecommended: false,
            kidFeedback:
              'Thức khuya làm mắt mỏi và sáng mai dậy dễ cáu kỉnh lắm con ạ. Mình tắt màn hình sớm để ngủ ngon nha!',
          },
          {
            id: 'l9-q2-c',
            emoji: '🏃',
            label: 'Chạy nhảy la hét thật mạnh ngay trên giường trước khi ngủ',
            isRecommended: false,
            kidFeedback:
              'Chơi vận động ban ngày thì siêu tốt, nhưng buổi tối mình chọn đọc truyện êm ái để dễ chìm vào giấc ngủ hơn con nhé!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Thử thách "Đầu bếp ghép đĩa cơm cầu vồng 4 màu"',
      duration: '5 phút',
      materials: 'Các món ăn trong bữa cơm gia đình hôm nay (hoặc tranh/đồ chơi rau củ)',
      steps: [
        'Trước bữa cơm, mời bé làm "Đầu bếp trưởng" kiểm tra xem mâm cơm nhà mình đã đủ 4 màu chưa: Tinh bột–họ đậu (trắng/nâu), Đạm (cá, thịt, trứng, sữa), Rau xanh–củ vàng/đỏ (rau muống, cải, bí đỏ, cà rốt), và Chất béo (dầu ăn/mỡ tốt).',
        'Lấy cho bé phần ăn nhỏ vừa sức để bé tự xúc ăn (chấp nhận bé 1–3 tuổi ăn hơi vung vãi vì đó là cách bé học) và giữ bữa ăn vui vẻ, không màn hình, không ép ăn.',
        'Buổi tối, cùng bé dán lịch "Giờ đi ngủ siêu nhân" cố định trong phòng để cả nhà cùng giữ thói quen ngủ đủ 10–14 tiếng/ngày.',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Sức khỏe — Mục "Dinh dưỡng — Giúp trẻ ăn tốt", "Tăng trưởng" & "Giấc ngủ" (UNICEF Việt Nam)',
      keyInsight:
        'Nguyên tắc vàng của UNICEF: Cha mẹ chọn món ăn đủ chất và giờ ăn hợp lý — trẻ tự quyết định có ăn không và ăn bao nhiêu, tuyệt đối không ép ăn.',
      corePoints: [
        '0–6 tháng: cho bé bú sữa non trong 1 giờ đầu sau sinh và bú mẹ hoàn toàn theo nhu cầu (không cần thêm thức ăn hay đồ uống nào, kể cả nước lọc).',
        '6–12 tháng: ăn bổ sung từ 6 tháng với thức ăn mềm giàu sắt (2–3 bữa, tăng 3–4 bữa từ 9 tháng), tiếp tục bú mẹ đến 2 tuổi hoặc lâu hơn; 8–9 tháng tập bốc ăn; 1 tuổi ăn cơm gia đình ít/không muối đường.',
        '1–8 tuổi: đa dạng 4 nhóm thực phẩm mỗi ngày; trẻ có thể cần tiếp xúc với 1 món mới tới 20 lần mới chịu ăn thử — hãy kiên nhẫn và không dùng thức ăn làm phần thưởng hay hình phạt.',
        'Giấc ngủ & Tăng trưởng: trẻ cần ngủ 10–14 tiếng/ngày (gồm giấc ngắn ban ngày) và giờ đi ngủ tối cố định; không so sánh cân nặng giữa các trẻ mà theo dõi đều trên biểu đồ tăng trưởng.',
      ],
      doList: [
        'Chuẩn bị bữa cơm đủ 4 nhóm chất với khẩu phần nhỏ vừa sức để con tự ăn hào hứng.',
        'Kiên nhẫn giới thiệu lại món mới nhiều lần trong không khí vui vẻ, không áp lực.',
        'Duy trì giờ đi ngủ cố định buổi tối và khuyến khích vận động ngoài trời mỗi ngày.',
      ],
      dontList: [
        'Không ép ăn, dọa nạt hoặc mở điện thoại/TV để dụ bé nuốt hết bát cơm.',
        'Không dùng bánh kẹo làm phần thưởng để đổi lấy việc ăn rau hay ngoan ngoãn.',
        'Không cho trẻ dưới 3 tuổi ăn hạt cứng, miếng thức ăn to tròn dễ gây hóc nghẹn.',
      ],
      samplePhrase:
        'Hôm nay đĩa cơm cầu vồng nhà mình có cơm, cá, rau xanh và bí đỏ thật đẹp! Con tự xúc ăn phần vừa bụng mình nhé, món mới con muốn thử một miếng nhỏ cũng được nè!',
      medicalNotice:
        'Lưu ý y khoa: Đưa trẻ đi cân đo định kỳ tại trạm y tế/bệnh viện để theo dõi trên biểu đồ tăng trưởng. Nếu trẻ sụt cân, trông mệt mỏi kéo dài, hoặc đường tăng trưởng đi ngang/đi xuống, hãy đưa trẻ đi khám bác sĩ dinh dưỡng hoặc nhi khoa.',
    },
  },

  {
    id: 'bai-10-sieu-nhan-rua-tay',
    lessonNumber: 10,
    bookId: 'suc-khoe',
    title: 'Siêu nhân Rửa tay 6 bước & Răng trắng xinh',
    kidSubtitle: 'Xà phòng thơm đánh bay vi khuẩn, bàn chải mềm giữ 20 chiếc răng sữa trắng tinh!',
    ageRange: '1–8 tuổi',
    illustrationPath: './illustrations/lesson-10-rua-tay-rang-xinh.svg',
    illustrationAlt:
      'Em bé đứng trên ghế nhỏ rửa tay đầy bọt xà phòng thơm cùng mẹ bên bồn rửa sáng bóng, cạnh chiếc bàn chải đánh răng dễ thương',
    stickerEmoji: '🫧',
    stickerName: 'Huy hiệu Siêu Nhân Sạch Khuẩn',
    storyTitle: 'Cuộc phiêu lưu đánh bay vi khuẩn của bé Bông',
    storyParagraphs: [
      'Đi chơi ngoài sân và vuốt ve chú cún con xong, bé Bông chạy ùa vào nhà định bốc ngay miếng xoài chín trên bàn. Mẹ cười nháy mắt hỏi nhỏ: "Khoan đã Siêu Nhân Bông ơi! Trên bàn tay mình có các bạn vi khuẩn tí hon tàng hình đang trốn đấy, mình phải làm gì trước khi ăn nhỉ?"',
      'Bé Bông reo lên nhớ ngay: "A! Phải biến hình thành Siêu Nhân Rửa Tay!" Bông đứng lên chiếc ghế nhỏ chắc chắn trước bồn rửa, làm ướt tay, xoa xà phòng thơm phức rồi cùng mẹ nhảy Điệu Nhảy Rửa Tay 6 Bước: xoa lòng bàn tay, mu bàn tay, kẽ ngón tay, mặt ngoài các ngón, xoay ngón cái và chụm năm đầu ngón tay xoay tròn thật kỹ dưới vòi nước sạch.',
      'Thế là lũ vi khuẩn tàng hình bị cuốn trôi sạch sẽ! Còn buổi tối trước khi lên giường, bé Bông lại cầm chiếc bàn chải lông siêu mềm cùng mẹ đánh sạch cả 20 chiếc răng sữa trắng xinh, rồi hắt hơi hay ho cũng nhớ che bằng khuỷu tay áo chứ không dùng bàn tay.',
      'Mẹ khen Bông: "Tay sạch, răng thơm, nhà lại chẳng có khói thuốc lá — cơ thể Siêu Nhân Bông khỏe mạnh thế này thì vi khuẩn chẳng bao giờ làm phiền được đâu!"',
    ],
    kidQuizzes: [
      {
        id: 'l10-q1',
        question: 'Những lúc nào Siêu Nhân Rửa Tay nhất định phải rửa tay thật sạch bằng xà phòng nhỉ?',
        options: [
          {
            id: 'l10-q1-a',
            emoji: '🧼',
            label: 'Trước khi ăn và sau khi đi vệ sinh, chơi ngoài trời hay chơi với thú cưng',
            isRecommended: true,
            kidFeedback:
              'Chuẩn không cần chỉnh! Siêu Nhân Rửa Tay nhớ siêu giỏi, lũ vi khuẩn tàng hình chạy mất dép hết rồi!',
          },
          {
            id: 'l10-q1-b',
            emoji: '👀',
            label: 'Chỉ khi nào nhìn thấy tay dính đầy bùn đất đen mới cần rửa',
            isRecommended: false,
            kidFeedback:
              'Vi khuẩn nhỏ xíu mắt thường không nhìn thấy được đâu con ơi! Dù tay trông sạch, trước khi ăn và sau khi đi vệ sinh mình vẫn rửa xà phòng nha!',
          },
          {
            id: 'l10-q1-c',
            emoji: '💧',
            label: 'Chỉ nhúng qua nước lã 1 giây không cần xà phòng',
            isRecommended: false,
            kidFeedback:
              'Nước lã không đuổi hết vi khuẩn được đâu con ạ. Phải có bọt xà phòng thơm và 6 bước xoa kỹ mới sạch bong kin kít!',
          },
        ],
      },
      {
        id: 'l10-q2',
        question: 'Muốn giữ cho hàm răng sữa trắng xinh không bị sâu răng, bé Bông nên làm gì mỗi ngày?',
        options: [
          {
            id: 'l10-q2-a',
            emoji: '🍬',
            label: 'Ăn thêm một viên kẹo ngọt ngay trên giường trước khi ngủ',
            isRecommended: false,
            kidFeedback:
              'Ôi, kẹo ngọt bám lại trên răng qua đêm là bạn sâu răng thích lắm đấy! Mình đánh răng sạch sẽ rồi đi ngủ nhé!',
          },
          {
            id: 'l10-q2-b',
            emoji: '🪥',
            label: 'Đánh răng nhẹ nhàng bằng bàn chải mềm mỗi sáng và mỗi tối cùng bố mẹ',
            isRecommended: true,
            kidFeedback:
              'Hoan hô nụ cười tỏa nắng! Đánh răng sáng và tối giúp 20 chiếc răng sữa của con luôn chắc khỏe trắng tinh!',
          },
          {
            id: 'l10-q2-c',
            emoji: '🙈',
            label: 'Chỉ cần súc miệng một tuần một lần là đủ rồi',
            isRecommended: false,
            kidFeedback:
              'Mỗi ngày mình ăn biết bao món ngon nên phải chải răng đều đặn cả sáng lẫn tối mới sạch thơm con nhé!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Điệu nhảy Rửa tay 6 bước & Thi đua đánh răng sáng–tối',
      duration: '5 phút',
      materials: 'Xà phòng rửa tay, nước sạch, khăn lau riêng; bàn chải lông mềm phù hợp lứa tuổi của bé',
      steps: [
        'Cùng con thực hành đủ 6 bước rửa tay bằng xà phòng theo Bộ Y tế (mỗi bước xoa ít nhất 5 lần, tổng 20–30 giây — có thể vừa rửa vừa hát bài "Chúc mừng sinh nhật" 2 lần): (1) Chà hai lòng bàn tay; (2) Chà mu bàn tay & kẽ ngoài; (3) Chà lòng bàn tay & kẽ trong; (4) Chà mặt ngoài các ngón tay; (5) Xoay ngón cái; (6) Chụm 5 đầu ngón tay xoay vào lòng bàn tay kia rồi xả sạch dưới vòi nước.',
        'Luyện động tác "Cánh tay Siêu Nhân" khi ho hoặc hắt hơi: che miệng bằng khuỷu tay áo để không phát tán giọt bắn.',
        'Tối nay hai bố con / mẹ con cùng đứng soi gương thi đua đánh răng nhẹ nhàng đủ mặt ngoài, mặt trong và mặt nhai.',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Sức khỏe — Mục "Chăm sóc dự phòng: Tiêm chủng, Rửa tay, Răng miệng & Không khói thuốc" (UNICEF Việt Nam)',
      keyInsight:
        '4 lá chắn phòng bệnh hiệu quả nhất cho trẻ 0–8 tuổi là: tiêm chủng & Vitamin A đầy đủ, rửa tay 6 bước bằng xà phòng, chăm sóc răng miệng sớm và ngôi nhà không khói thuốc.',
      corePoints: [
        'Rửa tay bằng xà phòng đúng thời điểm: trước khi ăn, chế biến thức ăn, cho bé bú; sau khi đi vệ sinh, thay tã, lau mũi, chạm thịt cá sống, chăm người ốm, chơi ngoài trời hoặc chơi với vật nuôi.',
        'Chăm sóc răng miệng sớm: trẻ có khoảng 20 răng sữa lúc 3 tuổi. Trước khi mọc răng, rơ lợi trên–dưới mỗi ngày bằng khăn sạch ẩm; khi mọc răng, chải nhẹ bằng bàn chải lông mềm và duy trì đánh răng sáng–tối.',
        'Tiêm chủng mở rộng & Vitamin A: tiêm đủ và đúng lịch (phòng bạch hầu, ho gà, uốn ván, sởi, quai bị, rubella, bại liệt, Hib, thủy đậu, phế cầu, não mô cầu...) và bổ sung Vitamin A mỗi 6 tháng từ 6 tháng đến 5 tuổi.',
        'Môi trường 100% không khói thuốc: trẻ thở nhanh hơn người lớn nên hít lượng độc tố cao hơn nhiều. Cấm hút thuốc trong nhà và quanh trẻ; người hút thuốc phải ra ngoài và rửa tay sạch trước khi bế trẻ.',
      ],
      doList: [
        'Làm gương trực tiếp rửa tay 6 bước bằng xà phòng và đánh răng sáng–tối cùng con.',
        'Giữ sổ tiêm chủng cẩn thận và đưa con đi tiêm nhắc, uống Vitamin A đúng hẹn tại trạm y tế.',
        'Dạy con ho hoặc hắt hơi vào khuỷu tay/áo thay vì vào lòng bàn tay.',
      ],
      dontList: [
        'Không hút thuốc lá trong nhà, trong ô tô hay ở bất kỳ nơi nào có trẻ nhỏ.',
        'Không chủ quan bỏ qua chăm sóc răng sữa vì nghĩ "răng sữa rồi cũng thay".',
        'Không tự ý cho trẻ dưới 2 tuổi uống si-rô trị ho hoặc dùng kháng sinh khi chưa có chỉ định của bác sĩ.',
      ],
      samplePhrase:
        'Siêu Nhân ơi, tay mình vừa chơi ngoài sân xong có nhiều vi khuẩn tàng hình lắm! Hai mẹ con mình cùng nhảy điệu rửa tay 6 bước bằng xà phòng thơm rồi mới ăn cơm nhé!',
      medicalNotice:
        'Lưu ý y khoa: Kiểm tra định kỳ lịch tiêm chủng mở rộng và lịch uống Vitamin A (6 tháng – 5 tuổi) tại trạm y tế địa phương. Nếu trẻ bị sốt (≥38°C ở trẻ <6 tháng hoặc sốt >48 giờ ở trẻ >6 tháng), khó thở, thở rít/khò khè, tiêu chảy mất nước hoặc li bì, cần đưa trẻ đến cơ sở y tế khám ngay.',
    },
  },

  {
    id: 'bai-11-tham-tu-an-toan',
    lessonNumber: 11,
    bookId: 'suc-khoe',
    title: 'Thám tử An toàn trong nhà & Ngoài trời',
    kidSubtitle: 'Mắt tinh phát hiện nơi nguy hiểm, nghe hiệu lệnh "Đứng yên!" là dừng ngay tức khắc!',
    ageRange: '1–8 tuổi',
    illustrationPath: './illustrations/lesson-11-tham-tu-an-toan.svg',
    illustrationAlt:
      'Em bé nắm chặt tay bố đi bộ an toàn trên vỉa hè, đội mũ bảo hiểm gọn gàng, tránh xa bếp nóng và ổ điện có nắp che',
    stickerEmoji: '🕵️',
    stickerName: 'Huy hiệu Thám Tử An Toàn',
    storyTitle: 'Chuyến tuần tra của Thám tử bé Bi và bố',
    storyParagraphs: [
      'Hôm nay bố trao cho bé Bi một chiếc kính lúp bằng bìa giấy để hai bố con cùng chơi "Thám Tử An Toàn". Bố bảo: "Có những thứ trong nhà trông nhỏ bé thôi nhưng nếu lại gần sẽ làm mình bị đau đấy. Thám tử Bi giúp bố tìm xem nhé!"',
      'Đi qua phòng khách, Bi phát hiện ngay chiếc ổ điện đã được bố lắp nắp che an toàn và reo lên: "A, ổ điện không bao giờ được thọc ngón tay hay đồ chơi vào!". Vào gần bếp, thấy nồi canh đang sôi bốc khói nghi ngút, Bi dừng bước từ xa bảo: "Khu vực bếp nóng là vùng cấm của trẻ nhỏ ạ!"',
      'Buổi chiều đi dạo công viên, bé Bi đội mũ bảo hiểm gọn gàng khi ngồi xe, xuống đi bộ thì luôn nắm chặt bàn tay bố trên vỉa hè. Trước khi sang đường, Bi nhớ nhìn sang trái, nhìn sang phải rồi nhìn lại một lần nữa cùng bố, tuyệt đối không chạy ra gần ao hồ hay đường tàu.',
      'Thú vị nhất là trò chơi "Đứng yên & Di chuyển": hễ nghe bố hô vang "Đứng yên!", dù đang bước vui đến đâu bé Bi cũng lập tức đứng im phăng phắc như bức tượng! Nhờ phản xạ siêu nhanh ấy, Thám tử Bi luôn đi chơi thật vui và thật an toàn.',
    ],
    kidQuizzes: [
      {
        id: 'l11-q1',
        question: 'Khi làm Thám tử tuần tra trong nhà, phát hiện nào sau đây là ĐIỂM NGUY HIỂM bé cần tránh xa và báo ngay cho bố mẹ?',
        options: [
          {
            id: 'l11-q1-a',
            emoji: '🧸',
            label: 'Chú gấu bông mềm đặt gọn trong rổ đồ chơi',
            isRecommended: false,
            kidFeedback:
              'Gấu bông mềm mại và sạch sẽ thì an toàn để bé ôm chơi lắm! Thám tử thử tìm xem vật nào dễ gây bỏng hoặc giật điện nha!',
          },
          {
            id: 'l11-q1-b',
            emoji: '🔥',
            label: 'Nồi canh đang sôi trên bếp, ổ điện hở và chai nước tẩy rửa',
            isRecommended: true,
            kidFeedback:
              'Mắt Thám Tử tinh quá trời luôn! Bếp nóng, ổ điện và hóa chất/thuốc là những vùng nguy hiểm tuyệt đối không chạm vào con nhé!',
          },
          {
            id: 'l11-q1-c',
            emoji: '📖',
            label: 'Cuốn sách tranh nhiều màu đặt trên thảm',
            isRecommended: false,
            kidFeedback:
              'Sách tranh là người bạn hiền lành giúp mình học bao điều hay đấy! Còn bếp nóng, ổ điện và hóa chất mới là nơi cần tránh xa nha!',
          },
        ],
      },
      {
        id: 'l11-q2',
        question: 'Khi đi bộ ngoài đường cùng bố mẹ, quy tắc an toàn nào Thám tử nhí cần nhớ kỹ nhất?',
        options: [
          {
            id: 'l11-q2-a',
            emoji: '🏃',
            label: 'Chạy vút sang đường thật nhanh trước cả bố mẹ',
            isRecommended: false,
            kidFeedback:
              'Úi, chạy một mình ra đường có nhiều xe cộ nguy hiểm lắm con ơi! Luôn nắm chặt tay bố mẹ và nhìn hai bên trước khi sang đường nha!',
          },
          {
            id: 'l11-q2-b',
            emoji: '🌊',
            label: 'Tự ý chạy lại gần mép ao hồ chơi nước một mình',
            isRecommended: false,
            kidFeedback:
              'Ao hồ rất trơn và sâu, tuyệt đối không bao giờ đến gần nước một mình khi không có người lớn ở ngay sát bên con nhé!',
          },
          {
            id: 'l11-q2-c',
            emoji: '🤝',
            label: 'Luôn nắm chặt tay bố mẹ trên vỉa hè, nhìn hai bên và dừng ngay khi nghe "Đứng yên!"',
            isRecommended: true,
            kidFeedback:
              'Xuất sắc 10 điểm an toàn! Thám Tử An Toàn nhớ kỹ luật giao thông và nghe hiệu lệnh "Đứng yên!" giỏi quá!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Trò chơi "Đứng yên & Di chuyển" + Tuần tra ngang tầm mắt',
      duration: '5 phút',
      materials: 'Không gian an toàn trong phòng khách hoặc sân nhà',
      steps: [
        'Bố mẹ và con chơi trò "Đứng yên & Di chuyển" từ sách Sức khỏe: khi bố mẹ hô "Di chuyển!", bé đi bộ hoặc nhảy vui quanh phòng; khi hô "Đứng yên!", bé lập tức đóng băng như bức tượng (giữ 3 giây rồi khen thật vui).',
        'Đổi vai để bé hô hiệu lệnh cho bố mẹ đóng băng nhằm tạo tiếng cười, sau đó nhắc bé: "Ngoài đường khi nghe bố mẹ hô Đứng yên là mình dừng ngay lập tức để bảo vệ bản thân nhé!"',
        'Kết thúc bằng 2 phút bố mẹ ngồi xổm xuống ngang tầm mắt con đi một vòng quanh nhà để phát hiện và cất gọn 3 vật tiềm ẩn nguy hiểm (dây điện thòng, thuốc/hóa chất, đồ vật nhỏ dễ hóc).',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Sức khỏe — Mục "An toàn và phòng chống thương tích" & "Đứng yên và Di chuyển" (UNICEF Việt Nam)',
      keyInsight:
        'Chỉ trong một tích tắc trẻ có thể bị thương — nhưng gần như mọi tai nạn thương tích đều phòng tránh được khi người lớn chủ động nhìn ngôi nhà qua tầm mắt của trẻ.',
      corePoints: [
        '5 vùng an toàn trong nhà: (1) Chặn đầu–chân cầu thang, khóa kín thuốc/vitamin/chất tẩy rửa ngoài tầm mắt–tầm với, bịt ổ điện; (2) Tắm: luôn trong tầm mắt và TẦM VỚI TAY, không rời đi dù chỉ vài giây; (3) Ăn: xa bếp nóng, không để canh nóng ở mép bàn, cắt nhỏ chống hóc cho trẻ <3 tuổi; (4) Ngủ: không khói thuốc, cũi gọn không đồ chơi/túi nilon/chăn lùng bùng; (5) Chơi: tách riêng đồ chơi mảnh nhỏ/nam châm khỏi trẻ <3 tuổi.',
        'An toàn ngoài trời: trẻ dưới 6 tuổi không đi bộ một mình; từ 3 tuổi dạy quy tắc nắm tay và nhìn 2 bên khi sang đường; đội mũ bảo hiểm khi đi xe; tránh xa ao hồ–sông suối, đường ray tàu hỏa, máy móc nông nghiệp, thuốc trừ sâu và gia súc lớn.',
        'Trẻ ham khám phá, phát triển kỹ năng vận động rất nhanh nhưng chưa phân biệt được giữa "vui" và "nguy hiểm" nên giám sát của người lớn là không thể thay thế.',
        'Trò chơi "Đứng yên & Di chuyển" rèn phản xạ dừng khẩn cấp cực hữu ích khi đi gần đường giao thông.',
      ],
      doList: [
        'Ngồi xổm xuống ngang tầm mắt con kiểm tra định kỳ các mối nguy bỏng, điện, ngã, hóc và hóa chất trong nhà.',
        'Luôn chuẩn bị sẵn Túi Sơ cứu cơ bản và lưu danh sách số điện thoại cấp cứu/cơ sở y tế gần nhất.',
        'Tập trò chơi "Đứng yên & Di chuyển" ở nhà để tạo phản xạ an toàn tự nhiên khi ra ngoài trời.',
      ],
      dontList: [
        'Không bao giờ để trẻ một mình cạnh chậu, xô nước, bồn tắm hay ao hồ dù chỉ vài giây (nếu cần nghe điện thoại hay mở cửa, hãy bế trẻ theo).',
        'Không để trẻ dưới 3 tuổi chơi chung với đồ chơi chi tiết nhỏ, pin cúc áo hay nam châm của anh chị lớn.',
        'Không để trẻ dưới 6 tuổi tự đi bộ hay sang đường một mình.',
      ],
      samplePhrase:
        'Khi nghe bố hô "Đứng yên!", con dừng ngay như bức tượng siêu anh hùng nhé! Ở trong nhà mình tránh xa bếp nóng và ổ điện, ra ngoài đường luôn nắm chặt tay bố mẹ nha!',
      medicalNotice:
        'Lưu ý an toàn khẩn cấp: Luôn lưu sẵn số Cấp cứu Y tế 115 và số cơ sở y tế gần nhà. Nếu trẻ bị hóc dị vật, bỏng nặng, đuối nước, nuốt phải thuốc/hóa chất hoặc chấn thương đầu sau ngã, cần sơ cứu đúng cách và đưa đi cấp cứu ngay lập tức.',
    },
  },

  {
    id: 'bai-12-ba-buoc-bao-ve',
    lessonNumber: 12,
    bookId: 'suc-khoe',
    title: '3 Bước bảo vệ bản thân: KHÔNG – BỎ ĐI – KỂ LẠI',
    kidSubtitle: 'Cơ thể con là của riêng con — luôn nhớ "KHÔNG – BỎ ĐI – KỂ LẠI" và số 111!',
    ageRange: '3–8 tuổi (cha mẹ bảo vệ xuyên suốt 0–8 tuổi)',
    illustrationPath: './illustrations/lesson-12-bao-ve-ban-than.svg',
    illustrationAlt:
      'Em bé tự tin giơ tay nói KHÔNG mạnh mẽ, chạy về phía vòng tay tin cậy của bố mẹ cùng biểu tượng chiếc khiên bảo vệ thân thiện',
    stickerEmoji: '🛡️',
    stickerName: 'Huy hiệu Khiên Bảo Vệ Dũng Cảm',
    storyTitle: 'Chiếc khiên phép màu của bé Bông và bé Bi',
    storyParagraphs: [
      'Tối hôm đó, bố mẹ tặng cho bé Bông và bé Bi một "Chiếc Khiên Bảo Vệ Vô Hình". Mẹ giải thích dịu dàng: "Cơ thể con là báu vật của riêng con! Những vùng được che kín bởi đồ bơi là bộ phận riêng tư — không một ai được chạm vào, trừ khi bố mẹ vệ sinh cho con lúc nhỏ hoặc bác sĩ khám bệnh khi có bố mẹ đứng ngay bên cạnh."',
      'Bố dạy hai anh em câu thần chú 3 bước siêu mạnh mẽ: "Nếu có bất kỳ ai chạm vào khiến con thấy khó chịu, sợ hãi, hoặc bắt con chạm vào vùng riêng tư của họ, con hãy bật ngay Chiếc Khiên lên: Bước 1 nói to dứt khoát KHÔNG! Bước 2 nhanh chóng BỎ ĐI đến nơi đông người an toàn! Bước 3 KỂ LẠI ngay cho bố mẹ hoặc thầy cô tin cậy!"',
      'Bé Bi hỏi rất thông minh: "Thế nếu người đó dặn con phải giữ bí mật, không được nói với bố mẹ thì sao ạ?" Mẹ ôm Bi trả lời chắc chắn: "Nhà mình KHÔNG bao giờ giữ bí mật với người lớn khiến con lo lắng! Chỉ có \'điều bất ngờ\' vui vẻ như gói quà sinh nhật rồi sẽ sớm mở ra cho cả nhà cùng cười thôi."',
      'Cuối cùng, cả nhà cùng đọc vang dãy số bảo vệ trẻ em dễ nhớ nhất Việt Nam: một – một – một (111)! Hai anh em Bông và Bi cảm thấy tự tin và mạnh mẽ hơn bao giờ hết vì biết mình luôn có bố mẹ lắng nghe, tin tưởng và bảo vệ!',
    ],
    kidQuizzes: [
      {
        id: 'l12-q1',
        question: 'Nếu có ai đó chạm vào vùng riêng tư hoặc làm điều khiến con thấy khó chịu, sợ hãi, 3 bước thần chú bảo vệ là gì nhỉ?',
        options: [
          {
            id: 'l12-q1-a',
            emoji: '🤐',
            label: 'Im lặng chịu đựng và giấu kín không kể với ai',
            isRecommended: false,
            kidFeedback:
              'Không bao giờ giấu kín con yêu nhé! Đó không phải lỗi của con — con hãy nói KHÔNG, chạy đi ngay và kể cho bố mẹ liền nha!',
          },
          {
            id: 'l12-q1-b',
            emoji: '😢',
            label: 'Chỉ đứng im khóc một mình ở đó',
            isRecommended: false,
            kidFeedback:
              'Con hoàn toàn có quyền bảo vệ mình đấy! Hãy giơ tay nói thật to KHÔNG, chạy thật nhanh tới chỗ bố mẹ hoặc người lớn tin cậy rồi kể lại ngay nhé!',
          },
          {
            id: 'l12-q1-c',
            emoji: '🛡️',
            label: 'Nói to KHÔNG – Chạy BỎ ĐI ngay – KỂ LẠI cho bố mẹ / người tin cậy',
            isRecommended: true,
            kidFeedback:
              'Quá dũng cảm và chuẩn xác 100%! Con đã nhận được Huy hiệu Khiên Bảo Vệ Dũng Cảm rồi đấy! Bố mẹ luôn tin và bảo vệ con!',
          },
        ],
      },
      {
        id: 'l12-q2',
        question: 'Đâu là "Điều bất ngờ vui vẻ" còn đâu là "Bí mật không an toàn" cần kể ngay cho bố mẹ?',
        options: [
          {
            id: 'l12-q2-a',
            emoji: '🎁',
            label: 'Cùng bố chuẩn bị bó hoa sinh nhật tặng mẹ tối nay là "Điều bất ngờ" vui vẻ',
            isRecommended: true,
            kidFeedback:
              'Đúng rồi! Điều bất ngờ chỉ giấu một chút cho vui rồi sẽ kể sớm. Còn ai dặn "đừng kể với bố mẹ" làm con sợ hay khó chịu thì PHẢI kể ngay lập tức nha!',
          },
          {
            id: 'l12-q2-b',
            emoji: '🤫',
            label: 'Một người lớn cho kẹo rồi dặn "Đừng nói với bố mẹ nhé" là điều nên giữ kín',
            isRecommended: false,
            kidFeedback:
              'Ồ không đâu con ơi! Bất kỳ ai dặn con giữ bí mật không cho bố mẹ biết đều là tín hiệu cảnh báo — con phải kể ngay cho bố mẹ nhé!',
          },
          {
            id: 'l12-q2-c',
            emoji: '📱',
            label: 'Xem hình ảnh kỳ lạ trên điện thoại người khác rồi giấu bố mẹ',
            isRecommended: false,
            kidFeedback:
              'Nếu ai đưa con xem hình kỳ lạ làm con ngại hay sợ, con nói KHÔNG, bỏ đi và kể ngay với bố mẹ — bố mẹ không bao giờ mắng con đâu!',
          },
        ],
      },
    ],
    realLifePlay: {
      title: 'Thực hành 3 bước "KHÔNG – BỎ ĐI – KỂ LẠI" & Nhớ số 111',
      duration: '5 phút',
      materials: 'Đôi bàn tay của bố mẹ và con để tập đóng vai + điện thoại của bố mẹ để lưu sẵn số 111',
      steps: [
        'Cùng con đọc to và làm động tác cho 3 bước: Giơ lòng bàn tay ra trước hô dứt khoát "KHÔNG!" → Chạy bước nhỏ về phía bố mẹ "BỎ ĐI!" → Chụm tay nói "KỂ LẠI ngay cho bố mẹ!".',
        'Luyện phân biệt bằng 2 ví dụ ngắn: "Giấu chiếc bánh sinh nhật chờ tối tặng bà" (Điều bất ngờ vui vẻ) vs "Người lớn dặn đừng nói với bố mẹ chuyện họ chạm vào người con" (Bí mật không an toàn → Kể ngay!).',
        'Cùng con đọc thuộc 3 chữ số của Tổng đài Quốc gia Bảo vệ Trẻ em: "Một – Một – Một (111)" (miễn phí 24/7) và liệt kê 3 người lớn đáng tin cậy con luôn có thể tìm đến (bố, mẹ, ông bà/thầy cô).',
      ],
    },
    parentCorner: {
      unicefSource: 'Sách Sức khỏe — Mục "Bạo lực gia đình và Xâm hại trẻ em" (UNICEF Việt Nam)',
      keyInsight:
        'Không ai đáng bị xâm hại — dạy con gọi đúng tên bộ phận riêng tư, quy tắc "KHÔNG – BỎ ĐI – KỂ LẠI" và lắng nghe không đổ lỗi là chiếc khiên vững chắc nhất.',
      corePoints: [
        '4 hình thức xâm hại trẻ em cần nhận diện sớm: xâm hại thể chất (đánh, lắc, cứa, đốt), xâm hại tinh thần (sỉ nhục, mắng chửi, bắt chứng kiến bạo lực gia đình), xâm hại tình dục (xảy ra với CẢ trẻ trai và trẻ gái), và bỏ mặc/sao nhãng.',
        '5 bài học tự bảo vệ cơ thể dạy con càng sớm càng tốt (từ 3 tuổi): (1) Gọi tên đúng bộ phận kín/riêng tư (vùng che bởi đồ lót/đồ bơi); (2) Phân biệt động chạm phù hợp và không phù hợp; (3) Không ai được chạm vùng kín của con hay bắt con chạm vùng kín của họ; (4) Thuộc 3 bước "KHÔNG – BỎ ĐI – KỂ LẠI"; (5) Không giữ "bí mật" với người lớn — chỉ có "điều bất ngờ" ngắn hạn.',
        'Ứng xử chuẩn khi trẻ tiết lộ bị xâm hại: giữ bình tĩnh → lắng nghe trọn vẹn không ngắt lời hay sửa lời trẻ → khen con đã dũng cảm kể lại → khẳng định KHÔNG PHẢI LỖI CỦA CON và bố mẹ không giận con → hứa bảo vệ con → báo cáo cơ quan chức năng ngay.',
        'Chứng kiến bạo lực gia đình cũng gây tổn thương sâu sắc cho sự phát triển não bộ và tâm lý trẻ — hãy tìm nguồn hỗ trợ an toàn cho cả cha mẹ và trẻ.',
      ],
      doList: [
        'Trò chuyện tự nhiên, nhẹ nhàng về "quy tắc đồ lót" và 3 bước bảo vệ trong sinh hoạt hàng ngày (như lúc tắm, thay đồ từ 3 tuổi).',
        'Luôn giữ bình tĩnh, tin tưởng và khẳng định "không phải lỗi của con" nếu trẻ kể chuyện bị động chạm hay bắt nạt.',
        'Lưu sẵn số Tổng đài Quốc gia Bảo vệ Trẻ em 111 vào điện thoại gia đình và dạy con danh sách người lớn tin cậy.',
      ],
      dontList: [
        'Không ép trẻ phải ôm, hôn hay ngồi lên lòng người khác (kể cả họ hàng) nếu trẻ tỏ ra khó chịu hoặc từ chối.',
        'Không gạt đi, nghi ngờ hay trách mắng trẻ ("tại sao con không chạy sớm hơn") khi trẻ tiết lộ chuyện bất thường.',
        'Không im lặng giấu giếm hoặc tự thỏa hiệp khi phát hiện dấu hiệu trẻ bị bạo lực hay xâm hại.',
      ],
      samplePhrase:
        'Cơ thể con là của riêng con. Nếu bất kỳ ai làm con thấy khó chịu hay dặn con giữ bí mật, con hãy nói KHÔNG, bỏ đi và kể ngay cho bố mẹ. Bố mẹ luôn tin con, không bao giờ giận con và sẽ luôn bảo vệ con!',
      medicalNotice:
        'ĐƯỜNG DÂY NÓNG KHẨN CẤP BẢO VỆ TRẺ EM: Khi phát hiện hoặc nghi ngờ trẻ em bị bạo lực gia đình, xâm hại thể chất, tinh thần, tình dục hoặc bỏ mặc, hãy GỌI NGAY Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7 trên toàn quốc), hoặc báo ngay cho Công an, UBND xã/phường, cán bộ bảo vệ trẻ em gần nhất.',
    },
  },
];

export const CO_LEARNING_LESSONS: CoLearningLesson[] = BASE_CO_LEARNING_LESSONS.map(
  (lesson) => {
    const enrichment = CO_LEARNING_ENRICHMENTS[lesson.id];
    if (!enrichment) return lesson;
    const hasExtraQuiz = lesson.kidQuizzes.some(
      (q) => q.id === enrichment.extraKidQuiz.id
    );
    return {
      ...lesson,
      lessonPlan: enrichment.lessonPlan,
      kidQuizzes: hasExtraQuiz
        ? lesson.kidQuizzes
        : [...lesson.kidQuizzes, enrichment.extraKidQuiz],
      parentCorner: {
        ...lesson.parentCorner,
        unicefSource: enrichment.parentCornerEnrichment.unicefSourceWithPages,
        corePoints: [
          ...lesson.parentCorner.corePoints,
          ...enrichment.parentCornerEnrichment.additionalCorePoints,
        ],
        additionalSamplePhrases:
          enrichment.parentCornerEnrichment.additionalSamplePhrases,
      },
    };
  }
);
