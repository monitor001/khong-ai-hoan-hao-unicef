import type { Book, BookId } from '../types';

export const BOOKS: Book[] = [
  {
    id: 'tri-tue',
    title: 'Trí tuệ',
    englishTitle: 'Mind',
    subtitle: 'Phát triển tư duy, cảm xúc, ngôn ngữ và vui chơi (0–8 tuổi)',
    description:
      'Cuốn sách giúp cha mẹ thấu hiểu cách bộ não trẻ phát triển từ trong bụng mẹ đến năm 8 tuổi. Thông qua sự gắn bó ấm áp, trò chuyện mỗi ngày, đọc sách, kể chuyện bằng tiếng mẹ đẻ và những trò chơi giản dị từ vật dụng quanh nhà, cha mẹ có thể tạo nên nền tảng học hỏi vững chắc và nuôi dưỡng lòng tự tin cho con.',
    colorKey: 'indigo',
    highlights: [
      'Xây dựng sự gắn bó an toàn ngay từ những tháng đầu đời — đáp ứng khi bé khóc không làm hư bé',
      'Vui chơi chủ động là cách trẻ học sâu sắc nhất: tự khám phá bằng 5 giác quan thay vì để người lớn làm hộ',
      'Phát triển ngôn ngữ qua trò chuyện đời thường, sách tranh, bài vè dân gian và nhận diện "chữ có ở khắp nơi"',
      'Quản lý thời gian trước màn hình khoa học (không khuyến khích dưới 2 tuổi) và tận dụng đồ chơi tự làm an toàn',
      'Đồng hành qua 6 chặng phát triển (0–6 tháng đến 6–8 tuổi), nuôi dưỡng lòng tự trọng và tư duy không sợ sai',
    ],
    officialPdfUrl: 'https://www.unicef.org/vietnam/media/3241/file',
    sourceNote:
      'Chuyển hóa sư phạm tham khảo từ cuốn "Trí tuệ" — bộ tài liệu "Không Ai Hoàn Hảo" (Nobody’s Perfect), UNICEF Việt Nam & Bộ LĐ-TB&XH phát hành miễn phí (bản quyền chương trình gốc: Tổ chức Y tế Công cộng Canada, © 2019).',
    pagesCount: 64,
  },
  {
    id: 'hanh-vi',
    title: 'Hành vi',
    englishTitle: 'Behaviour',
    subtitle: 'Định hướng hành vi, đồng hành cảm xúc & làm cha mẹ tích cực',
    description:
      'Nhiều hành vi khiến người lớn bối rối hay mệt mỏi thực chất là bước phát triển bình thường khi trẻ chưa kịp học đủ kỹ năng diễn đạt cảm xúc và hòa hợp. Cuốn sách trang bị cho cha mẹ nghệ thuật lắng nghe, đặt kỳ vọng đúng độ tuổi, khích lệ nỗ lực, đặt quy tắc tử tế mà vững vàng, cùng quy trình 4 bước giải quyết các tình huống khó khăn hoàn toàn không bạo lực.',
    colorKey: 'amber',
    highlights: [
      'Thấu hiểu tính khí riêng của từng trẻ, tôn trọng mọi cảm xúc và đặt kỳ vọng thực tế theo từng mốc tuổi 0–8',
      'Phân biệt khen ngợi kết quả với khích lệ nỗ lực, đồng thời làm tấm gương lễ phép, trung thực và biết chia sẻ',
      '4 kỹ thuật định hướng không căng thẳng: nói điều NÊN làm, đưa 2 lựa chọn, báo trước 5 phút và áp dụng hệ quả hợp lý',
      'Giữ bình tĩnh qua kỹ thuật Thổi bong bóng, quản lý cơn giận của cha mẹ, vì sao KHÔNG đánh đòn và cảnh báo không rung lắc trẻ',
      'Quy trình 4 bước xử lý 8 tình huống phổ biến: ăn vạ, hay nói "Không!", cắn người, hung hăng, anh chị em đánh nhau và nỗi sợ hãi',
    ],
    officialPdfUrl: 'https://www.unicef.org/vietnam/media/3221/file',
    sourceNote:
      'Chuyển hóa sư phạm từ cuốn "Hành vi" (Behaviour) — bộ tài liệu "Không Ai Hoàn Hảo" (Nobody’s Perfect), UNICEF Việt Nam & Bộ LĐ-TB&XH phát hành miễn phí (bản quyền chương trình gốc: Tổ chức Y tế Công cộng Canada, © 2019).',
    pagesCount: 54,
  },
  {
    id: 'suc-khoe',
    title: 'Sức khỏe',
    englishTitle: 'Health',
    subtitle: 'Tăng trưởng, dinh dưỡng, phòng bệnh, an toàn & bảo vệ trẻ em',
    description:
      'Một cơ thể khỏe mạnh và môi trường sống an toàn là điểm tựa để trẻ tự do khám phá thế giới. Cuốn sách cung cấp kiến thức thiết yếu từ giai đoạn trước sinh đến 8 tuổi: theo dõi tăng trưởng, dinh dưỡng không ép ăn, 4 lá chắn phòng bệnh, chăm sóc ban đầu 5 vấn đề sức khỏe thường gặp, phòng tránh tai nạn thương tích và bảo vệ trẻ khỏi bạo lực, xâm hại.',
    colorKey: 'teal',
    highlights: [
      'Theo dõi biểu đồ tăng trưởng thay vì so sánh trẻ, duy trì vận động mỗi ngày và giấc ngủ 10–14 tiếng chất lượng',
      'Dinh dưỡng khoa học qua từng giai đoạn (sữa non, bú mẹ hoàn toàn 0–6 tháng, ăn dặm 6–12 tháng, 4 nhóm chất 1–8 tuổi) theo nguyên tắc không ép ăn',
      '4 lá chắn dự phòng: tiêm chủng mở rộng & Vitamin A, rửa tay 6 bước bằng xà phòng, chăm sóc răng sữa và nhà không khói thuốc',
      'Nhận biết sớm trẻ ốm, xử trí an toàn 5 bệnh thường gặp (khóc dạ đề, tiêu chảy, sốt, ho, dị ứng/phản vệ) và nhận diện dấu hiệu cờ đỏ đi khám ngay',
      'Thiết lập ngôi nhà an toàn, an toàn ngoài trời và giáo dục trẻ phòng tránh xâm hại (quy tắc "KHÔNG – BỎ ĐI – KỂ LẠI", Tổng đài 111)',
    ],
    officialPdfUrl: 'https://www.unicef.org/vietnam/media/3231/file',
    sourceNote:
      'Chuyển hóa sư phạm tham khảo từ cuốn "Sức khỏe" — bộ tài liệu "Không Ai Hoàn Hảo" (Nobody’s Perfect), UNICEF Việt Nam & Bộ LĐ-TB&XH phát hành miễn phí (bản quyền chương trình gốc: Tổ chức Y tế Công cộng Canada, © 2019). Nội dung mang tính giáo dục, không thay thế tư vấn bác sĩ.',
    pagesCount: 60,
  },
];

export function getBookById(id: BookId): Book | undefined {
  return BOOKS.find((book) => book.id === id);
}
