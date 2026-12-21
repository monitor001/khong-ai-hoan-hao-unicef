import type { WarningSign, HealthCondition } from '../types';

export const MEDICAL_DISCLAIMER =
  'Lưu ý y khoa quan trọng: Nội dung trong Cẩm nang Sức khỏe được biên soạn tham khảo từ bộ tài liệu "Không Ai Hoàn Hảo" (cuốn Sức khỏe — UNICEF Việt Nam & Bộ LĐ-TB&XH) nhằm mục đích giáo dục và hướng dẫn chăm sóc ban đầu. Thông tin này KHÔNG thay thế chẩn đoán, tư vấn hay chỉ định điều trị của bác sĩ và nhân viên y tế. Tuyệt đối không tự ý dùng kháng sinh hoặc thuốc ngoài hướng dẫn chuyên môn; hãy đưa trẻ đến cơ sở y tế ngay khi có dấu hiệu cảnh báo hoặc khi bạn cảm thấy bất an.';

export const WARNING_SIGNS: WarningSign[] = [
  {
    id: 'ws-1',
    title: 'Phản vệ — Khó thở hoặc sưng môi, lưỡi, mắt, mặt',
    detail:
      'Trẻ đột ngột khó thở, có vấn đề về đường thở, sưng phù môi, miệng, lưỡi, mắt hoặc mặt sau khi ăn, uống thuốc hay bị côn trùng đốt. Đây là tình huống CẤP CỨU NGAY LẬP TỨC.',
    urgency: 'immediate'
  },
  {
    id: 'ws-2',
    title: 'Phản vệ — Chóng mặt, ngất xỉu, da lạnh ướt, tê ngứa miệng',
    detail:
      'Tim đập nhanh, nhịp thở nhanh và nông bất thường, da lạnh và ẩm ướt, trẻ kêu tê/ngứa trong miệng, chóng mặt hoặc ngất xỉu. Cần đưa đi cấp cứu khẩn cấp ngay.',
    urgency: 'immediate'
  },
  {
    id: 'ws-3',
    title: 'Khó thở hoặc có âm thanh lạ khi thở',
    detail:
      'Trẻ thở rất khó khăn, cánh mũi phập phồng, rút lõm lồng ngực, hoặc phát ra tiếng ồn bất thường khi thở (thở rít, khò khè mạnh).',
    urgency: 'immediate'
  },
  {
    id: 'ws-4',
    title: 'Sốt kèm co giật, li bì, cứng cổ hoặc phát ban',
    detail:
      'Trẻ sốt đi kèm bất kỳ dấu hiệu nguy hiểm nào: co giật, lơ mơ khó đánh thức (li bì), cứng cổ, nôn nhiều, đau tai dữ dội hoặc nổi phát ban bất thường.',
    urgency: 'immediate'
  },
  {
    id: 'ws-5',
    title: 'Trẻ dưới 6 tháng tuổi bị sốt (từ 38°C trở lên)',
    detail:
      'Ở trẻ dưới 6 tháng tuổi, hệ miễn dịch còn rất non yếu và bệnh có thể diễn tiến nhanh. Khi cặp nhiệt độ thấy từ 38°C trở lên, cần liên hệ ngay cơ sở y tế để được thăm khám.',
    urgency: 'immediate'
  },
  {
    id: 'ws-6',
    title: 'Trẻ dưới 6 tháng tuổi bị tiêu chảy',
    detail:
      'Trẻ nhỏ dưới 6 tháng tuổi mất nước rất nhanh khi đi ngoài phân lỏng. Cần đưa trẻ đến bác sĩ/trạm y tế khám sớm ngay khi xuất hiện tiêu chảy.',
    urgency: 'immediate'
  },
  {
    id: 'ws-7',
    title: 'Dấu hiệu mất nước nặng khi tiêu chảy hoặc nôn',
    detail:
      'Mắt trũng sâu, da khô nhăn, môi và miệng khô, khóc ít nước mắt, trẻ đi tiểu rất ít hoặc nước tiểu màu vàng đậm.',
    urgency: 'immediate'
  },
  {
    id: 'ws-8',
    title: 'Phân màu đen hoặc có máu kèm sốt trên 38,5°C',
    detail:
      'Tiêu chảy ra phân lẫn máu, phân đen bất thường hoặc kèm sốt cao trên 38,5°C là dấu hiệu nhiễm trùng đường tiêu hóa cần được bác sĩ xử trí ngay.',
    urgency: 'immediate'
  },
  {
    id: 'ws-9',
    title: 'Ho dữ dội không ngủ được hoặc nôn nhiều lần khi ho',
    detail:
      'Trẻ ho liên tục, ho dữ dội đến mức không thể ngủ hay sinh hoạt bình thường, hoặc bị nôn nhiều hơn 1 lần trong cơn ho.',
    urgency: 'soon'
  },
  {
    id: 'ws-10',
    title: 'Trẻ trên 6 tháng tuổi sốt kéo dài quá 48 giờ',
    detail:
      'Nếu trẻ trên 6 tháng tuổi vẫn tiếp tục sốt kéo dài hơn 2 ngày (48 giờ) dù đã chăm sóc hạ nhiệt tại nhà, cần đưa trẻ đi khám bác sĩ để tìm nguyên nhân.',
    urgency: 'soon'
  },
  {
    id: 'ws-11',
    title: 'Tiêu chảy kéo dài quá 24 giờ, kèm nôn hoặc bỏ ăn uống',
    detail:
      'Trẻ trên 6 tháng đi ngoài phân lỏng kéo dài hơn 1 ngày, kèm nôn mửa, trở nên rất uể oải hoặc từ chối bú, ăn và uống nước.',
    urgency: 'soon'
  },
  {
    id: 'ws-12',
    title: 'Trẻ sụt cân, mệt mỏi kéo dài hoặc không tăng trưởng',
    detail:
      'Khi theo dõi biểu đồ cân nặng – chiều cao thấy trẻ sụt cân, đứng cân kéo dài, ăn kém kéo dài hoặc luôn trông uể oải, thiếu sức sống.',
    urgency: 'soon'
  }
];

export const HEALTH_CONDITIONS: HealthCondition[] = [
  {
    id: 'colic',
    name: 'Khóc dạ đề (Hội chứng quấy khóc ở trẻ sơ sinh)',
    shortDesc:
      'Tình trạng bé sơ sinh khỏe mạnh nhưng quấy khóc dữ dội kéo dài nhiều giờ, thường bắt đầu khoảng 2 tuần tuổi, đạt đỉnh lúc 2 tháng tuổi rồi tự giảm dần. Đây KHÔNG phải lỗi của cha mẹ hay của bé.',
    signs: [
      'Bé khóc lớn, kéo dài liên tục (thường vào chiều tối hoặc ban đêm) dù đã bú no, thay tã sạch và không bị nóng/lạnh.',
      'Bé có thể co chân lên bụng, nắm chặt tay, mặt đỏ ửng khi khóc.',
      'Ngoài cơn khóc, bé vẫn bú tốt, tăng cân đều và khỏe mạnh.'
    ],
    homeCare: [
      'Kiểm tra lại các nhu cầu cơ bản: đói, tã ướt, nóng/lạnh, quần áo chật hay môi trường quá ồn/sáng.',
      'Thử các cách xoa dịu nhẹ nhàng: ôm da kề da, bế đi lại chậm rãi, đung đưa dịu nhẹ, hát ru, xoa bụng nhẹ theo chiều kim đồng hồ hoặc cho bé bú.',
      'Nhờ chồng/vợ, ông bà hoặc người thân thay phiên bế bé để bạn được nghỉ ngơi ngắn.',
      'Nếu bạn quá kiệt sức hoặc cảm thấy cơn giận dâng lên: đặt bé nằm ngửa an toàn trong cũi trống thoáng rồi bước ra ngoài phòng vài phút để hít thở bình tĩnh lại.'
    ],
    avoidList: [
      'TUYỆT ĐỐI KHÔNG RUNG LẮC TRẺ SƠ SINH — rung lắc gây bầm dập, xuất huyết não, dẫn đến tổn thương não vĩnh viễn hoặc tử vong.',
      'Không quát mắng, đánh bé hay tự trách móc bản thân là cha mẹ tồi.',
      'Không tự ý cho bé sơ sinh uống thuốc an thần, thuốc thảo mộc hay mẹo dân gian chưa có chỉ định của bác sĩ.'
    ],
    whenToSeeDoctor: [
      'Bé khóc kèm sốt (≥ 38°C), nôn trớ nhiều, tiêu chảy hoặc có máu trong phân.',
      'Bé bỏ bú, lờ đờ, khó đánh thức hoặc tiếng khóc yếu ớt bất thường.',
      'Bạn cảm thấy quá kiệt sức, buồn bã kéo dài hoặc lo sợ mình không thể kiểm soát cơn giận.'
    ]
  },
  {
    id: 'diarrhea',
    name: 'Tiêu chảy & Hướng dẫn bù nước Oresol chuẩn',
    shortDesc:
      'Trẻ đi ngoài phân lỏng từ 3 lần trở lên trong 24 giờ. Nguy hiểm lớn nhất của tiêu chảy là mất nước — vì vậy ưu tiên số 1 tại nhà là bù nước và chất điện giải kịp thời.',
    signs: [
      'Đi ngoài phân lỏng hoặc toàn nước từ 3 lần trở lên trong vòng 24 giờ.',
      'Trẻ có thể đau bụng, quấy khóc, mệt mỏi hoặc ăn uống kém hơn bình thường.',
      'Theo dõi sát dấu hiệu mất nước: môi/miệng khô, mắt trũng, khát nhiều, ít tiểu hoặc nước tiểu vàng sậm.'
    ],
    homeCare: [
      'Cho trẻ bú mẹ thường xuyên hơn (nếu đang bú mẹ) và khuyến khích uống từng ngụm nhỏ nước hoặc dung dịch Oresol liên tục.',
      'Nếu dùng gói Oresol pha sẵn: pha ĐÚNG tỷ lệ nước ghi trên bao bì (không chia nhỏ gói, không pha đặc hoặc loãng hơn).',
      'Công thức tự pha Oresol chuẩn tại nhà theo sách Sức khỏe UNICEF (khi chưa có sẵn gói): 1 lít nước đun sôi để nguội + 4 thìa cà phê đường (20 ml) + 1/2 thìa cà phê muối (2 ml), khuấy tan hoàn toàn và dùng trong vòng 24 giờ.',
      'Cho trẻ ăn thức ăn mềm, lỏng, dễ tiêu, chia thành nhiều bữa nhỏ; rửa tay 6 bước bằng xà phòng sau mỗi lần thay tã và trước khi chế biến thức ăn.'
    ],
    avoidList: [
      'Tránh cho trẻ uống nước hoa quả đóng hộp, nước ngọt có đường hoặc đồ ăn nhiều đường vì làm tiêu chảy nặng hơn.',
      'Không tự ý cho trẻ uống thuốc cầm tiêu chảy hoặc kháng sinh khi chưa có đơn của bác sĩ.',
      'Không kiêng khem quá mức làm trẻ suy kiệt, nhưng tránh đồ chiên rán nhiều dầu mỡ.'
    ],
    whenToSeeDoctor: [
      'Trẻ dưới 6 tháng tuổi bị tiêu chảy.',
      'Tiêu chảy kéo dài hơn 24 giờ, hoặc tiêu chảy kèm nôn mửa.',
      'Phân có màu đen hoặc có máu trong phân, đặc biệt khi kèm sốt trên 38,5°C.',
      'Trẻ rất uể oải, từ chối ăn uống hoặc có dấu hiệu mất nước (mắt trũng, da/miệng khô, ít tiểu, nước tiểu vàng đậm).'
    ]
  },
  {
    id: 'fever',
    name: 'Sốt ở trẻ nhỏ',
    shortDesc:
      'Trẻ được xác định là sốt khi nhiệt độ cơ thể từ 38°C trở lên. Sốt là phản ứng bảo vệ của cơ thể, nhưng cần chăm sóc hạ nhiệt an toàn và theo dõi sát các dấu hiệu nguy hiểm.',
    signs: [
      'Nhiệt kế đo được từ 38°C trở lên (nên đo bằng nhiệt kế thay vì chỉ ước lượng bằng tay).',
      'Da trẻ nóng ấm, má đỏ, có thể mệt mỏi, quấy khóc, khó chịu hoặc ngủ nhiều hơn bình thường.',
      'Nhịp thở và nhịp tim có thể nhanh hơn một chút khi thân nhiệt tăng.'
    ],
    homeCare: [
      'Mặc quần áo mỏng, rộng, thấm mồ hôi và giữ phòng thoáng mát vừa phải (tránh gió lùa trực tiếp).',
      'Tăng cường cho trẻ bú mẹ hoặc uống nhiều nước lọc, nước canh, sinh tố để tránh mất nước.',
      'Chườm khăn thấm nước ẤM (nhiệt độ gần bằng nước tắm dễ chịu) vào hai bên nách và bẹn để hỗ trợ tỏa nhiệt.',
      'Chỉ cân nhắc dùng thuốc hạ sốt khi trẻ sốt TRÊN 38,5°C và cảm thấy khó chịu/cáu kỉnh, tuân thủ đúng loại thuốc và liều lượng theo cân nặng theo hướng dẫn của bác sĩ/dược sĩ.',
      'Ghi lại nhiệt độ và thời điểm đo vào giấy để tiện theo dõi và cung cấp cho bác sĩ nếu cần đi khám.'
    ],
    avoidList: [
      'TUYỆT ĐỐI KHÔNG chườm đá lạnh, lau bằng nước lạnh hoặc tắm nước lạnh vì gây co mạch, run rẩy và làm trẻ sốt cao nguy hiểm hơn.',
      'Không quấn nhiều lớp chăn dày hoặc mặc quá kín khiến thân nhiệt không thoát ra được.',
      'Không lau người trẻ bằng cồn/rượu và không tự ý dùng Aspirin hay kết hợp nhiều loại thuốc hạ sốt khi chưa có chỉ định y tế.'
    ],
    whenToSeeDoctor: [
      'Trẻ dưới 6 tháng tuổi bị sốt (≥ 38°C) — cần liên hệ cơ sở y tế ngay.',
      'Trẻ trên 6 tháng tuổi sốt kéo dài hơn 48 giờ.',
      'Sốt đi kèm bất kỳ triệu chứng nguy hiểm nào: co giật, li bì khó đánh thức, cứng cổ, nôn, tiêu chảy, đau tai hoặc phát ban.'
    ]
  },
  {
    id: 'cough',
    name: 'Ho & Chăm sóc đường hô hấp',
    shortDesc:
      'Ho là phản xạ tự nhiên có ích giúp cơ thể tống chất nhầy và dị vật ra khỏi đường thở. Mục tiêu chăm sóc tại nhà là giữ đường thở thông thoáng, môi trường sạch khói và theo dõi nhịp thở.',
    signs: [
      'Ho khan hoặc ho có đờm, đôi khi kèm sổ mũi nhẹ hoặc khàn tiếng.',
      'Ho nhiều hơn khi thời tiết thay đổi, không khí khô hoặc lúc nằm ngủ.',
      'Trẻ vẫn tỉnh táo, ăn chơi và thở bình thường giữa các cơn ho.'
    ],
    homeCare: [
      'Cho trẻ bú mẹ nhiều hơn hoặc uống đủ nước ấm giúp làm loãng đờm và dịu cổ họng.',
      'Giữ không gian sống sạch sẽ, thoáng khí, hoàn toàn không có khói thuốc lá và khói bếp than/củi.',
      'Rửa mũi nhẹ nhàng bằng nước muối sinh lý nếu trẻ bị nghẹt mũi, sổ mũi.',
      'Dạy trẻ từ 2–3 tuổi thói quen lịch sự và vệ sinh: che miệng khi ho/hắt hơi vào khuỷu tay hoặc tay áo (không ho vào lòng bàn tay rồi chạm đồ chơi), sau đó rửa tay bằng xà phòng.'
    ],
    avoidList: [
      'TUYỆT ĐỐI KHÔNG tự ý cho trẻ dưới 2 tuổi uống si-rô trị ho hay thuốc cảm ho không kê đơn.',
      'Với trẻ trên 2 tuổi, vẫn cần hỏi ý kiến bác sĩ hoặc dược sĩ trước khi dùng bất kỳ loại si-rô ho nào.',
      'Không hút thuốc lá gần trẻ, trong nhà hoặc trên xe; không tự ý mua kháng sinh khi trẻ mới ho thông thường.'
    ],
    whenToSeeDoctor: [
      'Trẻ khó thở, thở nhanh hoặc gắng sức rút lõm ngực.',
      'Nghe thấy âm thanh lạ hoặc tiếng ồn khi trẻ thở (thở rít, khò khè).',
      'Ho liên tục, ho dữ dội khiến trẻ không thể ngủ hay vui chơi.',
      'Trẻ bị nôn nhiều hơn 1 lần khi ho, hoặc ho kèm sốt cao/mệt lả.'
    ]
  },
  {
    id: 'allergy',
    name: 'Dị ứng & Phản vệ cấp cứu',
    shortDesc:
      'Dị ứng xảy ra khi hệ miễn dịch phản ứng quá mức với một số thực phẩm, thuốc hoặc tác nhân môi trường. Phản ứng dị ứng nặng (sốc phản vệ) có thể đe dọa tính mạng trong vài phút và cần cấp cứu ngay.',
    signs: [
      'Dị ứng nhẹ – trung bình: nổi mề đay, mẩn đỏ ngứa trên da, hắt hơi, chảy nước mũi, ngứa mắt hoặc đau bụng nhẹ sau khi tiếp xúc dị nguyên.',
      '6 DẤU HIỆU SỐC PHẢN VỆ (CẤP CỨU NGAY LẬP TỨC): (1) Khó thở / vấn đề đường thở; (2) Sưng môi, miệng, lưỡi, mắt hoặc mặt; (3) Tim đập nhanh, thở nhanh và nông bất thường; (4) Chóng mặt hoặc ngất xỉu; (5) Da lạnh và ướt; (6) Trẻ nói miệng thấy tê, ngứa.'
    ],
    homeCare: [
      'Ghi chép lại những thực phẩm, thuốc hoặc yếu tố môi trường nghi ngờ gây dị ứng (thường gặp: đậu phộng/lạc, trứng, sữa, hải sản, bụi nhà, phấn hoa, lông thú cưng, thuốc...).',
      'Đưa trẻ đi khám bác sĩ để xác định chính xác tác nhân dị ứng và nhận kế hoạch xử trí dự phòng.',
      'Tránh tuyệt đối tác nhân đã được xác định; đọc kỹ nhãn thực phẩm và thông báo rõ tiền sử dị ứng của trẻ cho ông bà, nhà trường và người trông trẻ.',
      'Nếu xuất hiện bất kỳ dấu hiệu nào của sốc phản vệ: NGƯNG ngay nguồn tiếp xúc và đưa trẻ đi cấp cứu NGAY LẬP TỨC.'
    ],
    avoidList: [
      'Không chủ quan chờ đợi "xem một lúc có tự hết không" khi trẻ có dấu hiệu sưng mặt/môi/lưỡi hoặc khó thở.',
      'Không tự ý thử cho trẻ ăn lại món từng gây phản ứng nặng để "tập quen" khi chưa có hướng dẫn và giám sát của bác sĩ.',
      'Không bôi lá cây hay dùng thuốc chống dị ứng của người lớn cho trẻ nhỏ.'
    ],
    whenToSeeDoctor: [
      'CẤP CỨU NGAY LẬP TỨC khi có 1 trong 6 dấu hiệu sốc phản vệ: khó thở; sưng môi/miệng/lưỡi/mắt/mặt; tim đập nhanh, thở nhanh nông; chóng mặt/ngất; da lạnh ướt; tê ngứa miệng.',
      'Đưa trẻ đi khám sớm khi phát hiện trẻ nổi ban, ngứa, nôn hoặc khó chịu lặp lại sau khi ăn một loại thực phẩm hay dùng thuốc mới.'
    ]
  }
];

export const BEFORE_DOCTOR_TIPS: string[] = [
  'Đo và ghi lại nhiệt độ cơ thể trẻ kèm thời điểm đo gần nhất (và các thuốc hạ sốt/thuốc khác đã dùng, ghi rõ giờ uống và liều lượng).',
  'Ghi nhớ lượng sữa, nước và thức ăn trẻ đã nạp trong 24 giờ qua — trẻ có chịu bú/uống nước hay từ chối ăn uống không.',
  'Đếm số lần và quan sát đặc điểm nôn mửa hoặc tiêu chảy (phân lỏng nước, nhầy, có màu đen hay lẫn máu không?) cũng như số lần trẻ đi tiểu và màu nước tiểu.',
  'Lắng nghe tình trạng ho và nhịp thở của trẻ: ho khan hay có đờm, có tiếng thở rít, khò khè hay thở gắng sức không.',
  'Quan sát kỹ toàn thân trẻ xem có nổi phát ban, mẩn đỏ, sưng vùng nào, hay trẻ có hay kéo/gãi tai, kêu đau bụng, đau họng không.',
  'Ghi nhận những thay đổi bất thường về trạng thái tinh thần và hành vi (trẻ có li bì khó đánh thức, quá uể oải, quấy khóc liên tục hay cáu kỉnh lạ thường không).',
  'Chuẩn bị sẵn sổ khám bệnh, sổ tiêm chủng, đơn thuốc cũ và danh sách tiền sử dị ứng (nếu có) mang theo khi đi khám.'
];

export const CHILD_PROTECTION_GUIDE: {
  title: string;
  subtitle: string;
  hotline: string;
  ruleSteps: { step: string; desc: string }[];
  secretVsSurprise: string;
  listeningTips: string[];
} = {
  title: 'Bảo vệ trẻ khỏi Bạo lực & Xâm hại',
  subtitle:
    'Không ai đáng bị xâm hại và không ai có quyền xâm hại trẻ em (cả trẻ trai lẫn trẻ gái). Dạy con quyền làm chủ cơ thể ngay từ 3 tuổi giúp con an toàn và tự tin chia sẻ với cha mẹ.',
  hotline: '111',
  ruleSteps: [
    {
      step: '1. NÓI "KHÔNG!"',
      desc: 'Dạy con dứt khoát nói to "KHÔNG!" hoặc "Con không thích!" nếu bất kỳ ai có động chạm không phù hợp vào "bộ phận kín / riêng tư" (vùng được che bởi đồ lót/đồ bơi — trừ bác sĩ khám bệnh có mặt cha mẹ hoặc cha mẹ làm vệ sinh) hay yêu cầu con chạm vào vùng kín của họ.'
    },
    {
      step: '2. BỎ ĐI NGAY',
      desc: 'Nhanh chóng rời khỏi người đó hoặc tình huống khiến con thấy sợ hãi, bối rối hay không thoải mái, chạy ngay đến nơi có đông người hoặc đến bên người lớn đáng tin cậy.'
    },
    {
      step: '3. KỂ LẠI CHO NGƯỜI LỚN TIN CẬY',
      desc: 'Kể ngay chuyện vừa xảy ra cho bố, mẹ, thầy cô hoặc người lớn con tin tưởng. Nếu người đầu tiên chưa tin hoặc chưa giúp được, hãy tiếp tục kể cho người lớn đáng tin cậy khác cho đến khi con được bảo vệ.'
    }
  ],
  secretVsSurprise:
    'Phân biệt "Bí mật" và "Điều bất ngờ": Dạy con rằng người lớn KHÔNG BAO GIỜ được yêu cầu trẻ giữ "bí mật" về những động chạm cơ thể hay hành vi khiến trẻ thấy sợ, ngại ngùng — trẻ tuyệt đối không giữ những bí mật này và luôn được phép kể với cha mẹ. Gia đình chỉ có "những điều bất ngờ" vui vẻ trong thời gian ngắn (như giấu món quà sinh nhật cho bà) và điều bất ngờ đó sẽ luôn được bật mí sớm.',
  listeningTips: [
    'Giữ bình tĩnh tối đa: phản ứng hoảng loạn hay la hét có thể khiến trẻ sợ hãi và đóng lòng, không dám kể tiếp.',
    'Lắng nghe trọn vẹn, không ngắt lời, không chất vấn dồn dập và không sửa lời diễn đạt của trẻ.',
    'Khen ngợi con đã rất dũng cảm và làm rất đúng khi kể lại với bố mẹ.',
    'Khẳng định rõ ràng và nhắc đi nhắc lại: "Đây KHÔNG PHẢI lỗi của con. Bố mẹ hoàn toàn tin con và không hề giận con."',
    'Chấp nhận mọi cảm xúc của con (sợ hãi, xấu hổ, tức giận, buồn bã) và hứa chắc chắn rằng bố mẹ sẽ làm mọi cách để bảo vệ con an toàn.',
    'Báo cáo NGAY LẬP TỨC tới Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7), công an địa phương, UBND xã/phường hoặc cán bộ bảo vệ trẻ em để được can thiệp và hỗ trợ pháp lý – tâm lý kịp thời.'
  ]
};
