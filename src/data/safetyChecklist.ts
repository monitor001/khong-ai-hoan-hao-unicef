import type { SafetyCategoryId, SafetyCheckItem } from '../types';

export const SAFETY_CATEGORIES: {
  id: SafetyCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: 'burns',
    label: 'Phòng bỏng & Vật sắc nhọn',
    description:
      'Kiểm soát khu vực bếp nấu, nước sôi, đồ ăn nóng, bật lửa và dao kéo xa tầm với của trẻ.'
  },
  {
    id: 'choking',
    label: 'Phòng hóc dị vật & Ngạt thở',
    description:
      'Đảm bảo an toàn thức ăn, đồ chơi và không gian ngủ thoáng gọn — đặc biệt với trẻ dưới 3 tuổi.'
  },
  {
    id: 'drowning',
    label: 'Phòng đuối nước',
    description:
      'Giám sát trong tầm với tay khi tắm và loại bỏ nguy cơ từ xô, chậu, giếng, ao hồ quanh nhà.'
  },
  {
    id: 'falls',
    label: 'Phòng té ngã',
    description:
      'Che chắn cầu thang, ban công, cửa sổ và giữ bề mặt sinh hoạt an toàn cho trẻ tập lật, tập đi, leo trèo.'
  },
  {
    id: 'electric-chemicals',
    label: 'Điện, Thuốc & Hóa chất',
    description:
      'Khóa kín thuốc men, chất tẩy rửa, thuốc trừ sâu và bảo vệ toàn bộ ổ cắm, dây điện trong nhà.'
  },
  {
    id: 'outdoors',
    label: 'An toàn Ngoài trời & Giao thông',
    description:
      'Đồng hành khi đi bộ, sang đường, đội mũ bảo hiểm và tránh xa khu vực nguy hiểm ngoài trời.'
  }
];

export const SAFETY_CHECKLIST: SafetyCheckItem[] = [
  // 1. Phòng bỏng & Vật sắc nhọn (burns)
  {
    id: 'sf-burns-1',
    categoryId: 'burns',
    categoryLabel: 'Phòng bỏng & Vật sắc nhọn',
    text: 'Giữ trẻ tránh xa bếp gas, bếp từ, nồi cơm điện đang thoát hơi và xoay cán chảo/xoong vào phía trong bếp.',
    ageNote: 'Mọi lứa tuổi (đặc biệt 0–5 tuổi)'
  },
  {
    id: 'sf-burns-2',
    categoryId: 'burns',
    categoryLabel: 'Phòng bỏng & Vật sắc nhọn',
    text: 'Không đặt bát canh nóng, ấm nước sôi, phích nước hay cốc trà/cà phê nóng ở mép bàn hoặc trên khăn trải bàn trẻ có thể kéo xuống.',
    ageNote: '0–4 tuổi'
  },
  {
    id: 'sf-burns-3',
    categoryId: 'burns',
    categoryLabel: 'Phòng bỏng & Vật sắc nhọn',
    text: 'Cất kín bật lửa, diêm, nến, bàn là đang nóng và dao kéo, vật sắc nhọn trên cao hoặc trong ngăn kéo có khóa.',
    ageNote: '1–8 tuổi'
  },
  {
    id: 'sf-burns-4',
    categoryId: 'burns',
    categoryLabel: 'Phòng bỏng & Vật sắc nhọn',
    text: 'Luôn kiểm tra nhiệt độ nước tắm bằng khuỷu tay hoặc cổ tay trước khi cho trẻ xuống chậu/bồn (pha nước lạnh trước, nước nóng sau).',
    ageNote: '0–5 tuổi'
  },

  // 2. Phòng hóc dị vật & Ngạt thở (choking)
  {
    id: 'sf-choking-1',
    categoryId: 'choking',
    categoryLabel: 'Phòng hóc dị vật & Ngạt thở',
    text: 'Cắt nhỏ, nấu mềm thức ăn và tránh các loại hạt cứng, miếng tròn trơn (lạc/đậu phộng, nho nguyên quả, thạch, kẹo cứng, xương nhỏ) cho trẻ nhỏ.',
    ageNote: 'Đặc biệt quan trọng dưới 3 tuổi'
  },
  {
    id: 'sf-choking-2',
    categoryId: 'choking',
    categoryLabel: 'Phòng hóc dị vật & Ngạt thở',
    text: 'Cho trẻ ngồi yên trên ghế ăn khi ăn uống; không để trẻ vừa chạy nhảy, cười đùa mạnh hay nằm ngửa vừa nhai thức ăn.',
    ageNote: '6 tháng – 5 tuổi'
  },
  {
    id: 'sf-choking-3',
    categoryId: 'choking',
    categoryLabel: 'Phòng hóc dị vật & Ngạt thở',
    text: 'Kiểm tra đồ chơi không có chi tiết nhỏ dễ tháo rời, nam châm, pin cúc áo hay cạnh sắc; tách riêng đồ chơi của anh chị lớn khỏi tầm với của trẻ nhỏ.',
    ageNote: 'Dưới 3 tuổi'
  },
  {
    id: 'sf-choking-4',
    categoryId: 'choking',
    categoryLabel: 'Phòng hóc dị vật & Ngạt thở',
    text: 'Giữ giường/cũi ngủ gọn gàng, chắc chắn — không để đồ chơi nhồi bông lớn, túi nilon, dây rút hay chăn màn lùng bùng quanh mặt bé.',
    ageNote: '0–2 tuổi'
  },
  {
    id: 'sf-choking-5',
    categoryId: 'choking',
    categoryLabel: 'Phòng hóc dị vật & Ngạt thở',
    text: 'Đảm bảo không gian ngủ và cả ngôi nhà 100% không khói thuốc lá để bảo vệ đường thở non nớt của trẻ.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },

  // 3. Phòng đuối nước (drowning)
  {
    id: 'sf-drowning-1',
    categoryId: 'drowning',
    categoryLabel: 'Phòng đuối nước',
    text: 'Khi tắm cho trẻ, luôn giữ trẻ trong tầm mắt VÀ trong tầm với tay; nếu cần ra lấy khăn hay nghe điện thoại, phải bế trẻ đi cùng — không bao giờ để trẻ một mình dù chỉ vài giây.',
    ageNote: '0–5 tuổi'
  },
  {
    id: 'sf-drowning-2',
    categoryId: 'drowning',
    categoryLabel: 'Phòng đuối nước',
    text: 'Đổ hết nước trong chậu tắm, xô lau nhà ngay sau khi dùng; luôn đậy nắp chắc chắn thùng chứa nước, chum vại và đóng kín cửa nhà vệ sinh.',
    ageNote: '6 tháng – 4 tuổi'
  },
  {
    id: 'sf-drowning-3',
    categoryId: 'drowning',
    categoryLabel: 'Phòng đuối nước',
    text: 'Làm rào chắn hoặc che đậy an toàn giếng nước, bể cá cảnh, ao hồ, mương rãnh quanh nhà và luôn giám sát trực tiếp khi trẻ chơi gần nguồn nước.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-drowning-4',
    categoryId: 'drowning',
    categoryLabel: 'Phòng đuối nước',
    text: 'Không để trẻ nhỏ tự ý ra khu vực sông suối, kênh rạch hay hồ bơi nếu không có người lớn biết bơi đi kèm sát bên.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },

  // 4. Phòng té ngã (falls)
  {
    id: 'sf-falls-1',
    categoryId: 'falls',
    categoryLabel: 'Phòng té ngã',
    text: 'Lắp cửa chắn an toàn chắc chắn ở cả đầu cầu thang và chân cầu thang trong nhà.',
    ageNote: '6 tháng – 4 tuổi'
  },
  {
    id: 'sf-falls-2',
    categoryId: 'falls',
    categoryLabel: 'Phòng té ngã',
    text: 'Không bao giờ để trẻ sơ sinh một mình trên giường người lớn, ghế sofa hay bàn thay tã không có thanh chắn — luôn giữ một tay chạm bé hoặc đặt bé vào cũi an toàn.',
    ageNote: '0–1 tuổi'
  },
  {
    id: 'sf-falls-3',
    categoryId: 'falls',
    categoryLabel: 'Phòng té ngã',
    text: 'Lắp lưới/song bảo vệ an toàn cho cửa sổ và ban công tầng cao; không kê ghế, giường hoặc bàn sát ban công khiến trẻ có thể trèo lên.',
    ageNote: '1–8 tuổi'
  },
  {
    id: 'sf-falls-4',
    categoryId: 'falls',
    categoryLabel: 'Phòng té ngã',
    text: 'Lau khô ngay nước đổ trên sàn gạch, lót thảm chống trơn trong nhà tắm và cất gọn đồ chơi vương vãi trên lối đi để tránh vấp ngã.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-falls-5',
    categoryId: 'falls',
    categoryLabel: 'Phòng té ngã',
    text: 'Với em bé dưới 1 tuổi, luôn ở bên cạnh giám sát trực tiếp — trừ khi bé đang ở trong không gian an toàn như cũi trẻ em có thanh chắn chắc chắn (Trang 37 sách Sức khỏe).',
    ageNote: 'Dưới 1 tuổi'
  },

  // 5. Điện, Thuốc & Hóa chất (electric-chemicals)
  {
    id: 'sf-elec-1',
    categoryId: 'electric-chemicals',
    categoryLabel: 'Điện, Thuốc & Hóa chất',
    text: 'Lắp nút bịt an toàn cho tất cả ổ cắm điện tầm thấp và buộc gọn dây điện, dây sạc, dây quạt khỏi tầm kéo giật của trẻ.',
    ageNote: '6 tháng – 5 tuổi'
  },
  {
    id: 'sf-elec-2',
    categoryId: 'electric-chemicals',
    categoryLabel: 'Điện, Thuốc & Hóa chất',
    text: 'Khóa kín toàn bộ thuốc men, vitamin, dầu gió, nước rửa bát, nước lau sàn, thuốc tẩy và mỹ phẩm ngoài tầm mắt và tầm với của trẻ.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-elec-3',
    categoryId: 'electric-chemicals',
    categoryLabel: 'Điện, Thuốc & Hóa chất',
    text: 'Tuyệt đối không chiết hóa chất, dầu hỏa, thuốc tẩy hay thuốc trừ sâu vào chai nước suối/nước ngọt khiến trẻ uống nhầm.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-elec-4',
    categoryId: 'electric-chemicals',
    categoryLabel: 'Điện, Thuốc & Hóa chất',
    text: 'Chuẩn bị sẵn một Túi Sơ cứu gia đình (để xa tầm với trẻ) kèm danh sách số điện thoại khẩn cấp (115, 111, bác sĩ/trạm y tế gần nhất) dán ở nơi dễ nhìn.',
    ageNote: 'Cho cả gia đình'
  },

  // 6. An toàn Ngoài trời & Giao thông (outdoors)
  {
    id: 'sf-outdoors-1',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Không để trẻ dưới 6 tuổi đi bộ ngoài đường một mình; luôn nắm tay trẻ và dạy quy tắc dừng lại, nhìn hai bên trái – phải trước khi sang đường (tập từ 3 tuổi).',
    ageNote: 'Dưới 6 tuổi & luyện từ 3 tuổi'
  },
  {
    id: 'sf-outdoors-2',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Luyện trò chơi "Đứng yên và Di chuyển" tại nhà để tạo phản xạ dừng khẩn cấp ngay lập tức khi nghe hiệu lệnh ngoài đường.',
    ageNote: '2–6 tuổi'
  },
  {
    id: 'sf-outdoors-3',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Đội mũ bảo hiểm vừa vặn, cài quai đúng cách cho trẻ khi đi xe đạp hoặc ngồi xe máy (từ tuổi quy định), và dùng đai an toàn phù hợp.',
    ageNote: '3–8 tuổi'
  },
  {
    id: 'sf-outdoors-4',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Tuyệt đối không cho trẻ chơi đùa gần đường ray tàu hỏa, mặt đường giao thông đông xe hoặc bãi đậu xe lùi.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-outdoors-5',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Ở khu vực nông thôn/vườn rẫy: giữ trẻ tránh xa máy móc nông nghiệp (máy cày, máy gặt — đặc biệt mùa thu hoạch), kho phân bón/thuốc trừ sâu và gia súc lớn.',
    ageNote: 'Mọi lứa tuổi (0–8 tuổi)'
  },
  {
    id: 'sf-outdoors-6',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Luôn giám sát và dạy trẻ cách sử dụng an toàn các thiết bị tại khu vui chơi (xích đu, cầu trượt, khung leo trèo — Trang 39 sách Sức khỏe).',
    ageNote: '2–8 tuổi'
  },
  {
    id: 'sf-outdoors-7',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Tuyệt đối không cho trẻ ngồi hoặc trèo lên máy kéo, máy móc lớn; không vận hành công cụ/máy móc quanh trẻ và luôn kiểm tra không có trẻ trước khi bật máy (Trang 40–41 sách Sức khỏe).',
    ageNote: 'Khu vực nông thôn / vườn rẫy'
  },
  {
    id: 'sf-outdoors-8',
    categoryId: 'outdoors',
    categoryLabel: 'An toàn Ngoài trời & Giao thông',
    text: 'Bố trí một khu vực vui chơi có hàng rào an toàn tách biệt với vườn rẫy, cánh đồng, ao hồ, nguồn nước, máy móc và gia súc lớn (Trang 40 sách Sức khỏe).',
    ageNote: 'Khu vực nông thôn / vườn rẫy'
  }
];
