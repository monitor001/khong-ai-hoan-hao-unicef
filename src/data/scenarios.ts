import type { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'sc-1',
    title: 'Bé 2 tháng tuổi khóc dạ đề không dứt lúc nửa đêm',
    category: 'an-toan',
    ageRange: '0–6 tháng',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'cham-soc-benh-thuong-gap',
    context:
      'Đã 1 giờ sáng, bé 2 tháng tuổi khóc thét gần 2 tiếng đồng hồ dù bạn đã cho bú, thay tã sạch và bế đi khắp phòng. Cơ thể bạn rã rời, đầu đau nhức và cơn tức giận bắt đầu dâng lên — bạn chỉ muốn hét lớn hoặc lắc mạnh cho bé nín.',
    parentFeeling:
      'Kiệt sức, bất lực, sốt ruột và lo sợ mình sắp mất bình tĩnh.',
    whyItHappens:
      'Hội chứng quấy khóc ở trẻ sơ sinh (khóc dạ đề) thường bắt đầu khoảng 2 tuần tuổi, đạt đỉnh vào khoảng 2 tháng tuổi rồi giảm dần. Đây là giai đoạn phát triển bình thường, không phải lỗi của bố mẹ hay của bé. Trẻ sơ sinh chưa thể hiểu lời mắng và cũng rất nhạy cảm với sự căng thẳng từ người bế.',
    options: [
      {
        id: 'sc-1-a',
        label:
          'Bế bé lên lắc mạnh vài cái và quát to "Sao con khóc hoài vậy, nín ngay!" để bé giật mình ngừng khóc.',
        quality: 'reconsider',
        feedbackTitle: 'Dừng lại ngay — Điều này cực kỳ nguy hiểm cho bé!',
        explanation:
          'Sách "Hành vi" và "Sức khỏe" của UNICEF cảnh báo đặc biệt: TUYỆT ĐỐI KHÔNG RUNG LẮC TRẺ SƠ SINH. Cổ bé còn rất yếu, việc rung lắc làm não bé va đập, bầm dập và chảy máu, có thể gây tổn thương não vĩnh viễn hoặc tử vong. Quát mắng cũng chỉ khiến bé sợ hãi và khóc lớn hơn.',
        samplePhrase:
          'Gợi ý tự nhắc bản thân ngay lúc đó: "Mình đang rất nóng giận. Mình cần đặt con xuống cũi an toàn và bước ra ngoài 3 phút để hít thở, giữ an toàn tuyệt đối cho con."'
      },
      {
        id: 'sc-1-b',
        label:
          'Đặt bé nằm ngửa an toàn trong cũi (không chăn gối lùng bùng), bước ra khỏi phòng vài phút hít thở sâu để hạ nhiệt và gọi vợ/chồng hoặc người thân hỗ trợ thay ca.',
        quality: 'optimal',
        feedbackTitle: 'Tuyệt vời! Bạn đã chọn cách bảo vệ con an toàn nhất',
        explanation:
          'Khi bạn cảm thấy kiệt sức hoặc sắp mất kiểm soát, đặt bé ở nơi an toàn (như cũi trống thoáng) và tạm rời phòng vài phút giúp bảo vệ bé an toàn hơn rất nhiều so với cố chịu đựng đến mức làm đau con. Không ai hoàn hảo — nhờ người thân thay ca là lựa chọn sáng suốt và đầy trách nhiệm.',
        samplePhrase:
          'Nói với người thân: "Em/anh đang quá mệt và sắp mất bình tĩnh rồi, anh/em bế giúp bé 15 phút để em/anh hít thở và uống ngụm nước nhé."'
      },
      {
        id: 'sc-1-c',
        label:
          'Tự trách mình chăm con vụng về rồi cắn răng bế bé đi vòng vòng trong trạng thái ức chế, căng thẳng tột độ cho đến sáng.',
        quality: 'partial',
        feedbackTitle: 'Thương bạn rất nhiều, nhưng đừng tự gồng một mình nhé',
        explanation:
          'Bạn không làm gì sai cả — khóc dạ đề không phải lỗi của cha mẹ. Việc tự đổ lỗi và cố chịu đựng khi đã kiệt sức dễ khiến cơn giận bùng nổ về sau. Ngoài ra, bé sơ sinh cảm nhận rất rõ nhịp tim và sự căng thẳng của người bế nên bé càng khó dịu lại.',
        samplePhrase:
          'Gợi ý tự nhủ: "Khóc dạ đề là giai đoạn rồi sẽ qua, không phải lỗi của mình. Mình xứng đáng được nghỉ vài phút và nhờ người hỗ trợ."'
      }
    ]
  },
  {
    id: 'sc-2',
    title: 'Bé 20 tháng tuổi biếng ăn, người nhà muốn mở điện thoại đút cơm',
    category: 'thoi-quen',
    ageRange: '1–2 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'thoi-gian-man-hinh',
    context:
      'Đến bữa tối, bé 20 tháng tuổi ăn được vài thìa cháo rồi bắt đầu nghịch thức ăn, lắc đầu quay đi. Ông bà thấy vậy sốt ruột, định mở video hoạt hình trên điện thoại để "bé dán mắt vào màn hình rồi đút cho nhanh hết bát".',
    parentFeeling:
      'Lo con đói, áp lực trước sự sốt ruột của ông bà và ngại dọn dẹp đồ ăn rơi vãi.',
    whyItHappens:
      'Trẻ 1–2 tuổi tăng trưởng chậm lại so với năm đầu đời nên lượng ăn thực tế thường ít hơn người lớn kỳ vọng. Chạm, bóp và làm vung vãi thức ăn là cách trẻ khám phá đa giác quan và học kỹ năng tự lập. Khi được tự lắng nghe cơn đói – no, trẻ sẽ ăn lành mạnh hơn lâu dài.',
    options: [
      {
        id: 'sc-2-a',
        label:
          'Không mở điện thoại, nhưng giữ tay bé lại, dọa nạt và cố đút bằng hết bát cháo vì sợ con bị đói.',
        quality: 'partial',
        feedbackTitle: 'Tránh màn hình là rất tốt, nhưng ép ăn lại phản tác dụng',
        explanation:
          'Sách "Sức khỏe" nêu rõ nguyên tắc phân chia trách nhiệm: cha mẹ chọn món ăn bổ dưỡng và giờ ăn, còn trẻ quyết định ăn hay không và ăn bao nhiêu. Ép ăn biến bữa cơm thành cuộc chiến căng thẳng, làm trẻ mất khả năng cảm nhận đói – no tự nhiên và ngày càng sợ giờ ăn.',
        samplePhrase:
          'Gợi ý cách nói thay thế với bé: "Con không muốn ăn thêm nữa phải không? Mẹ thấy con đã tự xúc được vài thìa rồi, khi nào con ăn xong mình lau tay nhé."'
      },
      {
        id: 'sc-2-b',
        label:
          'Đồng ý mở điện thoại cho bé xem hoạt hình để đút hết bát cháo thật nhanh, đỡ dây bẩn ra bàn.',
        quality: 'reconsider',
        feedbackTitle: 'Khoan đã nhé — Màn hình lúc ăn mang lại nhiều bất lợi hơn bạn nghĩ',
        explanation:
          'Cả sách "Trí tuệ" và "Sức khỏe" đều khuyến cáo KHÔNG cho trẻ dưới 2 tuổi xem TV hay màn hình điện tử. Vừa ăn vừa xem màn hình làm trẻ ăn thụ động không cảm nhận hương vị, tăng nguy cơ béo phì, hình thành thói quen ăn uống thiếu lành mạnh và đánh mất khoảng thời gian trò chuyện gắn kết gia đình.',
        samplePhrase:
          'Gợi ý cách nói nhẹ nhàng với ông bà: "Con vẫn tăng cân đều và chạy chơi khỏe là đủ rồi ạ. Sách hướng dẫn không nên cho bé dưới 2 tuổi xem điện thoại lúc ăn để con tập trung cảm nhận thức ăn."'
      },
      {
        id: 'sc-2-c',
        label:
          'Nhẹ nhàng cất điện thoại, tôn trọng tín hiệu no của con, lấy phần ăn nhỏ để con tự xúc/bốc dù hơi vung vãi, trò chuyện vui vẻ rồi kết thúc bữa ăn thoải mái.',
        quality: 'optimal',
        feedbackTitle: 'Rất đúng tinh thần "Không ép ăn" và "Bữa ăn không màn hình"!',
        explanation:
          'Bạn đã vừa bảo vệ não bộ trẻ dưới 2 tuổi khỏi màn hình, vừa trao quyền tự chủ phù hợp độ tuổi cho con. Nếu bé vẫn năng động, vui vẻ và tăng trưởng đều trên biểu đồ sức khỏe, bé đã nạp đủ năng lượng cần thiết. Với món mới, đôi khi trẻ cần gặp lại tới 20 lần mới sẵn sàng thử.',
        samplePhrase:
          'Nói với bé: "Con ăn no rồi phải không? Hôm nay con tự xúc rất khéo đấy! Hai mẹ con mình lau tay sạch rồi xuống bàn chơi nhé."'
      }
    ]
  },
  {
    id: 'sc-3',
    title: 'Bé 2 tuổi hét "Không!" khi sắp phải đi ra ngoài',
    category: 'hanh-vi',
    ageRange: '1,5–2,5 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'xu-ly-con-an-va-hay-noi-khong',
    context:
      'Sắp đến giờ sang nhà ông bà ăn cơm, bạn hỏi bé 2 tuổi: "Con có muốn đi sang nhà bà không?". Bé lập tức hét to "Không!" rồi chạy trốn vào góc phòng, dù bình thường bé rất thích sang nhà bà chơi.',
    parentFeeling:
      'Bối rối, mất kiên nhẫn vì sắp trễ giờ và cảm giác con đang cố tình chống đối mình.',
    whyItHappens:
      'Từ khoảng 1,5 đến 2,5 tuổi, chữ "Không!" là một cột mốc phát triển bình thường và tích cực: trẻ đang nhận ra mình là một cá thể độc lập, muốn tự quyết định. Chữ "Không!" lúc này thường có nghĩa là "Con đang chơi dở", "Con muốn tự làm" hoặc "Con muốn được lựa chọn", chứ không phải con ghét bố mẹ.',
    options: [
      {
        id: 'sc-3-a',
        label:
          'Ngồi xuống ngang tầm mắt bé, báo trước 5 phút, nói rõ lịch trình và đưa ra 2 lựa chọn chấp nhận được thay vì hỏi câu Có/Không.',
        quality: 'optimal',
        feedbackTitle: 'Chuẩn kỹ thuật giao tiếp tích cực của sách Hành vi!',
        explanation:
          'Trẻ 2 tuổi rất thích sự ổn định và dễ phản ứng khi bị cắt ngang đột ngột. Báo trước 5 phút giúp con có thời gian chuẩn bị tinh thần, còn đưa ra 2 lựa chọn (đều dẫn tới việc ra khỏi nhà) thỏa mãn nhu cầu tự chủ của con mà không tạo ra cuộc tranh cãi.',
        samplePhrase:
          '"Còn 5 phút nữa nhà mình sang nhà bà nhé. Hôm nay con muốn tự đi đôi dép xanh hay đôi dép đỏ? Con cầm giúp mẹ túi cam hay con ôm bạn gấu bông đi cùng?"'
      },
      {
        id: 'sc-3-b',
        label:
          'Cố hỏi đi hỏi lại và dụ dỗ: "Sao lại không? Sang nhà bà có kẹo ngon mà, ngoan nào đi với mẹ nhé!"',
        quality: 'partial',
        feedbackTitle: 'Nhẹ nhàng là điểm cộng, nhưng hỏi Có/Không dễ làm bé nói "Không!" tiếp',
        explanation:
          'Khi ta tiếp tục hỏi "Sao lại không?" hoặc năn nỉ, ta vô tình biến việc bắt buộc phải làm thành cuộc mặc cả kéo dài. Ngoài ra, sách "Sức khỏe" cũng khuyên không nên dùng kẹo hay đồ ngọt làm phần thưởng để dụ trẻ vâng lời.',
        samplePhrase:
          'Gợi ý cách nói thay thế: "Mẹ biết con đang thích chơi xếp hình. Mình chơi thêm 5 phút nữa rồi cất bạn xe lại để sang nhà bà nhé. Con muốn mặc áo vàng hay áo xanh?"'
      },
      {
        id: 'sc-3-c',
        label:
          'Nổi nóng quát "Lúc nào cũng không với chả không, hư quá!" rồi bế thốc bé ra cửa trong lúc bé gào khóc.',
        quality: 'reconsider',
        feedbackTitle: 'Dễ hiểu khi bạn vội, nhưng quát mắng và gắn nhãn sẽ làm con sợ hãi',
        explanation:
          'Bé 2 tuổi chưa có khả năng tự kiểm soát cảm xúc mạnh. Gọi bé là "hư" và dùng sức mạnh áp đặt làm tổn thương sự gắn bó an toàn, khiến bé cảm thấy bị đe dọa và phản kháng dữ dội hơn ở những lần chuyển tiếp sau.',
        samplePhrase:
          'Gợi ý cách nói bình tĩnh, vững vàng: "Đã đến giờ đi sang nhà bà rồi. Mẹ biết con chưa muốn dừng chơi, mẹ sẽ cầm tay con hoặc bế con ra xe — con chọn cách nào?"'
      }
    ]
  },
  {
    id: 'sc-4',
    title: 'Bé 2,5 tuổi nằm lăn ra ăn vạ giữa siêu thị vì đòi mua đồ chơi',
    category: 'cam-xuc',
    ageRange: '2–3 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'xu-ly-con-an-va-hay-noi-khong',
    context:
      'Đi ngang qua gian hàng đồ chơi trong siêu thị, bé 2,5 tuổi đòi mua một chiếc ô tô cỡ lớn. Khi bạn từ chối vì hôm nay gia đình chỉ mua thực phẩm, bé lập tức nằm lăn ra sàn, đạp chân và gào khóc ầm ĩ trước ánh nhìn của nhiều người xung quanh.',
    parentFeeling:
      'Ngại ngùng, xấu hổ trước ánh mắt người lạ và chỉ muốn mọi chuyện kết thúc thật nhanh.',
    whyItHappens:
      'Cơn ăn vạ thường xuất hiện từ khoảng 18 tháng đến 3–4 tuổi khi trẻ gặp thất vọng lớn hơn khả năng tự điều chỉnh và diễn đạt bằng lời của mình. Đói, mệt hoặc không gian siêu thị nhiều kích thích càng dễ châm ngòi cho cơn bùng nổ.',
    options: [
      {
        id: 'sc-4-a',
        label:
          'Quá ngại với mọi người xung quanh nên mua vội chiếc ô tô cho bé nín, hoặc đánh vào mông bé bắt đứng dậy ngay.',
        quality: 'reconsider',
        feedbackTitle: 'Cảm giác ngại ở nơi công cộng rất thật, nhưng hai cách này đều có hại lâu dài',
        explanation:
          'Nếu nhượng bộ mua đồ chơi, trẻ sẽ học được bài học rằng "cứ gào khóc lăn ra sàn là sẽ có thứ mình muốn". Ngược lại, đánh đòn chỉ dạy trẻ sợ hãi, tăng sự hung hăng và không giúp trẻ học cách vượt qua nỗi thất vọng.',
        samplePhrase:
          'Gợi ý tự nhắc mình: "Người xung quanh nhìn một chút cũng không sao — điều quan trọng nhất là giữ an toàn cho con và giữ vững quy tắc nhẹ nhàng."'
      },
      {
        id: 'sc-4-b',
        label:
          'Giữ bình tĩnh, đưa bé ra một góc an toàn ít người qua lại, đứng gần yên lặng chờ cơn giận đi qua (không mua xe, không giảng giải lúc đang khóc); khi bé dịu lại thì ôm ấp và gọi tên cảm xúc.',
        quality: 'optimal',
        feedbackTitle: 'Bản lĩnh và ấm áp! Đây chính là cách xử lý cơn ăn vạ chuẩn UNICEF',
        explanation:
          'Theo sách "Hành vi", trong đỉnh điểm cơn ăn vạ, bộ não trẻ đang quá tải và không thể nghe lý lẽ. Đảm bảo an toàn, giữ sự hiện diện bình tĩnh, không nhượng bộ đòi hỏi vô lý rồi kết nối – gọi tên cảm xúc sau khi con dịu lại giúp con học kỹ năng tự điều tiết thực sự.',
        samplePhrase:
          'Trong cơn ăn vạ: "Mẹ ở ngay đây với con. Mẹ đợi con bình tĩnh lại nhé." — Sau khi dịu lại: "Lúc nãy con thất vọng lắm vì không mua xe đúng không? Khi con nói bằng lời, mẹ sẽ lắng nghe con."'
      },
      {
        id: 'sc-4-c',
        label:
          'Đứng ngay giữa lối đi cố gắng giảng giải dài dòng: "Ở nhà có bao nhiêu xe rồi, bố mẹ đi làm vất vả lắm con phải thương bố mẹ chứ!" giữa lúc bé đang gào thét.',
        quality: 'partial',
        feedbackTitle: 'Bạn đã không đánh hay nhượng bộ, nhưng lúc này con chưa nghe lọt tai đâu',
        explanation:
          'Trẻ 2,5 tuổi chưa đủ khả năng hiểu khái niệm tiền bạc hay công sức đi làm, đặc biệt khi đang ở giữa cơn bão cảm xúc. Giải thích dài dòng lúc này thường vô tình kéo dài cơn khóc và làm cả hai thêm mệt mỏi.',
        samplePhrase:
          'Gợi ý nói thật ngắn gọn: "Hôm nay nhà mình chỉ mua đồ ăn thôi. Mẹ biết con đang rất giận, mình đứng gọn sang góc này nghỉ một chút nhé."'
      }
    ]
  },
  {
    id: 'sc-5',
    title: 'Bé 2,5 tuổi cắn tay bạn ở công viên khi bị giật đồ chơi',
    category: 'hanh-vi',
    ageRange: '2–3 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'hanh-vi-hung-hang-can-tranh-gianh-so-hai',
    context:
      'Tại khu vui chơi, một bạn nhỏ chạy tới giật chiếc xẻng xúc cát trên tay con bạn. Con bạn không kịp nói gì mà lao tới cắn vào cánh tay bạn kia làm bạn òa khóc nức nở.',
    parentFeeling:
      'Hốt hoảng, áy náy với phụ huynh bạn kia và lo lắng con mình trở nên hung hăng.',
    whyItHappens:
      'Trẻ 2–3 tuổi vốn từ còn hạn chế và chưa biết cách tự thương lượng hay chia sẻ khi chưa có người lớn hướng dẫn. Cắn thường là phản xạ bộc phát khi trẻ quá bức xúc, sợ mất đồ hoặc không biết dùng lời nói để bảo vệ mình.',
    options: [
      {
        id: 'sc-5-a',
        label:
          'Cắn nhẹ lại vào tay con mình để "con cảm nhận bị cắn đau thế nào cho lần sau chừa đi".',
        quality: 'reconsider',
        feedbackTitle: 'Tuyệt đối đừng cắn lại con nhé!',
        explanation:
          'Sách "Hành vi" nhấn mạnh: TUYỆT ĐỐI KHÔNG BAO GIỜ CẮN LẠI TRẺ. Cắn lại không dạy trẻ đồng cảm mà chỉ làm tấm gương sai lệch rằng "người lớn được phép cắn người nhỏ" và "cắn là cách giải quyết xung đột được chấp nhận".',
        samplePhrase:
          'Gợi ý cách nói dứt khoát và không bạo lực: "Không cắn! Cắn làm bạn rất đau. Răng chỉ để ăn thôi."'
      },
      {
        id: 'sc-5-b',
        label:
          'Hét lên mắng con một tràng dài ngay tại chỗ mà quên hỏi thăm bạn bị cắn, rồi lập tức kéo con đi về.',
        quality: 'partial',
        feedbackTitle: 'Tách con ra là cần thiết, nhưng hãy ưu tiên an ủi bạn bị cắn trước',
        explanation:
          'Nếu người lớn tập trung quá nhiều sự chú ý (dù là la mắng) vào trẻ vừa cắn, trẻ có thể bị quá tải và bỏ lỡ bài học quan trọng nhất: nhận thấy nỗi đau mình vừa gây ra cho bạn.',
        samplePhrase:
          'Gợi ý trình tự tốt hơn: Quay sang bạn bị cắn trước ("Cô xem tay con nào, con đau lắm đúng không, cô xin lỗi con nhé!"), rồi mới nói ngắn gọn, rõ ràng với con mình.'
      },
      {
        id: 'sc-5-c',
        label:
          'Tách hai bé ra ngay, quan tâm và an ủi bạn bị cắn trước; sau đó nhìn thẳng con, nói bình tĩnh nhưng dứt khoát "Không cắn. Cắn rất đau. Răng là để ăn" và dạy con câu nói thay thế.',
        quality: 'optimal',
        feedbackTitle: 'Chính xác từng bước theo hướng dẫn sách Hành vi!',
        explanation:
          'Chăm sóc bạn bị cắn trước giúp con quan sát trực tiếp sự đồng cảm và không nhận được "sự chú ý đặc biệt" từ hành vi cắn. Tiếp đó, câu nói ngắn – rõ – vững vàng cùng hướng dẫn cách nhờ người lớn giúp đỡ sẽ giúp con học kỹ năng ứng xử cho lần sau.',
        samplePhrase:
          'Với bạn: "Ôi con đau tay lắm đúng không, cô xem nhé!" — Với con: "Không cắn bạn. Cắn rất đau. Răng để ăn thôi. Khi bạn giật xẻng, con nói \'Đây là của mình\' hoặc gọi mẹ nhé."'
      }
    ]
  },
  {
    id: 'sc-6',
    title: 'Hai anh em (5 tuổi và 3 tuổi) tranh giành xe cứu hỏa và đánh nhau',
    category: 'hanh-vi',
    ageRange: '3–6 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'hanh-vi-hung-hang-can-tranh-gianh-so-hai',
    context:
      'Anh 5 tuổi và em 3 tuổi cùng muốn chơi chiếc xe cứu hỏa duy nhất trong nhà. Sau vài câu tranh cãi, anh đẩy em ngã xuống thảm rồi em vùng dậy giật tóc anh, cả hai cùng la hét và khóc ầm ĩ.',
    parentFeeling:
      'Đau đầu, căng thẳng vì cảnh anh em chí chóe lặp lại mỗi ngày và muốn xử cho xong thật nhanh.',
    whyItHappens:
      'Tị nạnh và tranh giành đồ chơi giữa anh chị em là hiện tượng rất phổ biến ở tuổi 3–6. Chia sẻ và chờ đến lượt là những kỹ năng xã hội khó, cần người lớn làm mẫu công bằng và hướng dẫn từng bước thay vì để trẻ tự đấu sức.',
    options: [
      {
        id: 'sc-6-a',
        label:
          'Yêu cầu anh lớn phải nhường ngay chiếc xe cho em vì "Con là anh thì phải nhường em chứ!".',
        quality: 'partial',
        feedbackTitle: 'Nhiều nhà hay làm vậy, nhưng ép nhường dễ tăng sự tị nạnh đấy',
        explanation:
          'Trẻ 3–6 tuổi rất nhạy cảm với sự công bằng. Nếu anh lớn luôn bị ép nhường vô điều kiện chỉ vì lớn tuổi hơn, con sẽ cảm thấy bất công, ấm ức với em và càng dễ sinh ra hành vi tranh giành hoặc đánh lén em hơn.',
        samplePhrase:
          'Gợi ý cách nói công bằng: "Cả hai con đều thích chiếc xe này. Mình không đẩy hay giật tóc nhau nhé — mẹ cất xe lại một lát để hai con cùng bàn cách chơi thay phiên."'
      },
      {
        id: 'sc-6-b',
        label:
          'Can thiệp tách hai bé ra ngay vì đã đánh nhau, tạm cất chiếc xe cứu hỏa lên cao (không ai được cầm), chờ cả hai bình tĩnh rồi cùng hai con thỏa thuận cách chơi thay phiên công bằng.',
        quality: 'optimal',
        feedbackTitle: 'Công bằng, vững vàng và dạy con kỹ năng giải quyết vấn đề!',
        explanation:
          'Sách "Hành vi" hướng dẫn rất rõ: khi trẻ đánh nhau hoặc làm đau nhau, cha mẹ cần tách trẻ ra ngay; nếu đang tranh giành một món đồ thì cất món đồ đó để không ai lấy được bằng bạo lực. Khi cả hai đã bình tĩnh (có thể hít thở sâu cùng nhau), hướng dẫn con tự đề xuất giải pháp như chia lượt mỗi người 5 phút.',
        samplePhrase:
          '"Dừng lại! Nhà mình không đẩy và không giật tóc nhau. Vì hai con đánh nhau tranh xe, mẹ cất xe lên kệ 5 phút. Mình cùng hít thở sâu, rồi hai con nghĩ xem làm sao để cả hai đều được chơi vui nhé."'
      },
      {
        id: 'sc-6-c',
        label:
          'Quát lớn bắt cả hai đứng úp mặt vào tường và dọa đánh đòn nếu còn tiếp tục cãi nhau.',
        quality: 'reconsider',
        feedbackTitle: 'Trừng phạt có thể làm hai bé im ngay, nhưng không dạy được cách hòa hợp',
        explanation:
          'Đe dọa hay đánh đòn khiến trẻ sợ hãi trước mặt người lớn chứ không học được cách thương lượng, chia sẻ hay diễn đạt sự tức giận không bạo lực. Hơn nữa, quát mắng lại vô tình làm gương cho cách giải quyết mâu thuẫn bằng sự áp đảo.',
        samplePhrase:
          'Gợi ý chuyển hướng bình tĩnh: "Mẹ thấy cả hai con đều đang rất bực. Tách nhau ra ngồi hai góc thảm thở 3 hơi thật sâu đã, xong mẹ giúp hai con giải quyết công bằng."'
      }
    ]
  },
  {
    id: 'sc-7',
    title: 'Bé 4 tuổi hào hứng vẽ tranh và phụ dọn bàn nhưng làm chưa khéo',
    category: 'thoi-quen',
    ageRange: '3–6 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'vui-choi-de-hoc',
    context:
      'Bé 4 tuổi vừa tự vẽ một bức tranh gia đình với những nét nguệch ngoạc, người hơi méo mó, rồi tự bê bát đũa nhựa ra xếp lên bàn ăn nhưng đặt hơi lệch và làm rơi một chiếc thìa. Bé hớn hở chạy lại khoe: "Mẹ ơi, nhìn con làm này!"',
    parentFeeling:
      'Vui vì con thích giúp mẹ, nhưng cũng hơi ngứa tay muốn chỉnh lại bát đũa cho ngay ngắn và góp ý bức tranh cho đẹp hơn.',
    whyItHappens:
      'Trẻ 3–6 tuổi đang ở giai đoạn cực kỳ hào hứng muốn tự làm và đóng góp như người lớn ("Hãy để trẻ giúp bạn"). Sự khéo léo của bàn tay vẫn đang hoàn thiện dần — điều con cần nhất lúc này là cảm giác mình có năng lực và được ghi nhận nỗ lực.',
    options: [
      {
        id: 'sc-7-a',
        label:
          'Mỉm cười lắng nghe con kể về bức tranh, khen cụ thể nỗ lực và chi tiết con làm tốt, giữ nguyên cách con bày bàn mà không vội chỉnh sửa lại trước mặt con.',
        quality: 'optimal',
        feedbackTitle: 'Quá ấm áp! Bạn đang nuôi dưỡng sự tự tin và tinh thần tự lập tuyệt vời',
        explanation:
          'Cả sách "Trí tuệ" (mục "Hãy để trẻ giúp bạn") và sách "Hành vi" (mục "Khen ngợi & Khích lệ") đều nhấn mạnh: hãy khích lệ nỗ lực ngay cả khi kết quả chưa hoàn hảo, khen cụ thể điều con làm được và ĐỪNG vội "sửa chữa" thành quả của con. Chính điều đó giúp trẻ tin vào bản thân và thích học hỏi.',
        samplePhrase:
          '"Mẹ thích màu vàng rực rỡ con tô cho ông mặt trời quá! Con kể cho mẹ nghe ai đang đứng cạnh ai trong tranh nhé? Cảm ơn con đã rất cố gắng tự bê bát đũa giúp mẹ — rơi một chiếc thìa không sao, mình nhặt rửa lại là xong!"'
      },
      {
        id: 'sc-7-b',
        label:
          'Nói qua loa "Ừ đẹp lắm, con giỏi quá" rồi nhanh tay xếp lại hết bát đũa trên bàn cho thẳng hàng ngay trước mắt con.',
        quality: 'partial',
        feedbackTitle: 'Lời khen có thiện ý, nhưng hành động "sửa lại" dễ làm con hụt hẫng',
        explanation:
          'Lời khen chung chung ("giỏi quá") ít giúp trẻ biết chính xác mình làm tốt điểm nào. Quan trọng hơn, việc người lớn lập tức chỉnh lại mọi thứ con vừa làm ngầm gửi đi thông điệp "con làm chưa đủ tốt", khiến trẻ ngại thử giúp lần sau.',
        samplePhrase:
          'Gợi ý điều chỉnh nhỏ: Để nguyên bát đũa như con đã bày (miễn an toàn) và nói cụ thể: "Con đã nhớ lấy đủ 4 cái bát cho cả nhà rồi đấy, mẹ cảm ơn người trợ lý nhỏ của mẹ!"'
      },
      {
        id: 'sc-7-c',
        label:
          'Chê "Vẽ gì mà đầu to hơn cả người thế này? Xếp bát cũng làm rơi thìa, thôi để mẹ làm cho nhanh!"',
        quality: 'reconsider',
        feedbackTitle: 'Lời nói lúc vội có thể vô tình dập tắt niềm vui khám phá của con',
        explanation:
          'Chê bai ngoại hình sản phẩm và làm thay trẻ gửi đi tín hiệu rằng sai sót là điều đáng xấu hổ và con không đủ khả năng. Về lâu dài, trẻ dễ trở nên rụt rè, sợ mắc lỗi và ỷ lại vào người lớn.',
        samplePhrase:
          'Gợi ý cách nói khích lệ: "Con đã rất tập trung vẽ cả nhà mình đấy! Con tự giúp mẹ xếp bát tuy hơi lâu một chút nhưng mẹ rất vui vì hai mẹ con cùng làm việc nhà."'
      }
    ]
  },
  {
    id: 'sc-8',
    title: 'Bé 10 tháng tuổi sốt 38,8°C vào ban đêm',
    category: 'an-toan',
    ageRange: '6–12 tháng',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'cham-soc-benh-thuong-gap',
    context:
      '10 giờ tối, bạn sờ trán bé 10 tháng tuổi thấy nóng bừng, cặp nhiệt độ được 38,8°C, bé quấy khóc và khó chịu. Hàng xóm ghé sang chơi khuyên: "Đắp chăn dày cho ra mồ hôi, rồi lấy khăn bọc đá lạnh chườm trán cho hạ sốt nhanh!"',
    parentFeeling:
      'Lo lắng, hồi hộp khi con sốt vào ban đêm và phân vân trước lời khuyên dân gian từ người xung quanh.',
    whyItHappens:
      'Sốt (≥ 38°C) là phản ứng tự nhiên của cơ thể trẻ khi chống lại tác nhân gây bệnh. Cách hạ nhiệt đúng khoa học là giúp cơ thể tỏa nhiệt dịu dàng, bù đủ dịch và theo dõi sát các dấu hiệu cảnh báo đỏ, thay vì làm lạnh đột ngột hay ủ kín.',
    options: [
      {
        id: 'sc-8-a',
        label:
          'Làm theo lời khuyên của hàng xóm: đắp thêm chăn dày kín gió và lấy khăn bọc đá lạnh chườm lên trán, người bé.',
        quality: 'reconsider',
        feedbackTitle: 'Cảnh báo an toàn y tế — Tuyệt đối không chườm đá hay ủ chăn khi trẻ sốt!',
        explanation:
          'Sách "Sức khỏe" của UNICEF nêu rõ: KHÔNG ĐẮP CHĂN DÀY và KHÔNG CHƯỜM ĐÁ HOẶC TẮM NƯỚC LẠNH khi trẻ sốt. Nước lạnh/đá gây co mạch ngoại vi và run rẩy, khiến nhiệt không thoát ra được và làm thân nhiệt trẻ tăng cao nguy hiểm hơn.',
        samplePhrase:
          'Gợi ý cách đáp lịch sự với hàng xóm: "Cháu cảm ơn cô/bác đã quan tâm ạ, nhưng bác sĩ và sách hướng dẫn dặn chườm lạnh hay ủ chăn dễ làm co mạch khiến bé sốt cao hơn. Cháu cho bé mặc thoáng và chườm khăn ấm thôi ạ."'
      },
      {
        id: 'sc-8-b',
        label:
          'Cứ để bé nằm vậy chờ đến sáng mai xem sao, không cặp lại nhiệt độ, không cho bú thêm hay uống thuốc gì.',
        quality: 'partial',
        feedbackTitle: 'Đừng chủ quan bỏ qua bước chăm sóc hạ nhiệt và theo dõi sát nhé',
        explanation:
          'Trẻ sốt 38,8°C kèm quấy khóc rất dễ mất nước và khó chịu. Việc không theo dõi nhiệt độ định kỳ và không bù dịch có thể khiến bạn bỏ lỡ các dấu hiệu chuyển nặng cần đi khám ngay như co giật, li bì, nôn hoặc phát ban.',
        samplePhrase:
          'Gợi ý tự nhắc: "Mình ghi lại nhiệt độ và giờ đo ra giấy, cho bé bú nhiều lần hơn, mặc đồ mỏng thoáng và kiểm tra lại nhiệt độ thường xuyên."'
      },
      {
        id: 'sc-8-c',
        label:
          'Mặc quần áo mỏng thoáng (không quấn chăn), giữ phòng mát vừa phải, chườm khăn ấm vào nách và bẹn, cho bé bú mẹ nhiều hơn, dùng thuốc hạ sốt đúng liều theo cân nặng (vì >38,5°C và bé khó chịu), đồng thời theo dõi sát các dấu hiệu cần đi khám ngay.',
        quality: 'optimal',
        feedbackTitle: 'Xử trí sốt hoàn toàn chính xác theo hướng dẫn sách Sức khỏe!',
        explanation:
          'Mặc thoáng và chườm khăn ấm ở vùng nách – bẹn giúp thoát nhiệt an toàn; bú mẹ nhiều hơn giúp bù nước; thuốc hạ sốt dùng khi trẻ sốt >38,5°C kèm khó chịu đúng liều theo cân nặng và hướng dẫn y tế. (Lưu ý quan trọng: nếu bé dưới 6 tháng bị sốt ≥38°C, cần liên hệ cơ sở y tế ngay lập tức; trẻ trên 6 tháng cần đi khám nếu sốt >48 giờ hoặc kèm co giật, li bì, cứng cổ, nôn, tiêu chảy, phát ban).',
        samplePhrase:
          'Nói trấn an bé: "Mẹ ôm con đây, người con đang hơi nóng chút thôi. Mình mặc áo mỏng mát, lau khăn ấm rồi bú mẹ cho đỡ mệt nhé."'
      }
    ]
  },
  {
    id: 'sc-9',
    title: 'Bé 4 tuổi sợ bóng tối, nhất quyết không chịu đi ngủ đúng giờ',
    category: 'cam-xuc',
    ageRange: '3–6 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'hanh-vi-hung-hang-can-tranh-gianh-so-hai',
    context:
      'Đã 9 giờ tối là giờ đi ngủ cố định, nhưng bé 4 tuổi ôm chặt chân bạn không chịu vào phòng, mếu máo nói: "Trong góc tủ có con quái vật, con sợ lắm!". Buổi chiều bé vô tình xem một đoạn video hoạt hình có nhân vật đáng sợ.',
    parentFeeling:
      'Hơi sốt ruột vì muốn con ngủ đúng giờ để cả nhà nghỉ ngơi, nhưng cũng thương con đang run rẩy.',
    whyItHappens:
      'Từ 2–6 tuổi, trí tưởng tượng của trẻ phát triển rất mạnh nên ranh giới giữa tưởng tượng và thực tế còn mờ nhạt. Nỗi sợ là phản xạ sinh tồn tự nhiên và rất thật trong cảm nhận của trẻ, đặc biệt khi trẻ vô tình xem phải hình ảnh rùng rợn trên màn hình.',
    options: [
      {
        id: 'sc-9-a',
        label:
          'Trêu chọc "Lớn tướng rồi còn nhát gan thế, làm gì có quái vật!", tắt phụt đèn rồi đóng cửa bắt bé tự ngủ để "tập dũng cảm".',
        quality: 'reconsider',
        feedbackTitle: 'Khoan đã — Chế giễu hay ép đối mặt sẽ khiến nỗi sợ lớn thêm',
        explanation:
          'Sách "Hành vi" (mục "Nỗi sợ hãi") nhấn mạnh: đừng bao giờ trêu chọc, nổi giận hay ép buộc trẻ đối mặt thứ trẻ đang sợ. Làm vậy không giúp trẻ dũng cảm hơn mà chỉ khiến trẻ cảm thấy cô độc, mất niềm tin rằng bố mẹ sẽ bảo vệ mình.',
        samplePhrase:
          'Gợi ý cách nói đồng cảm: "Mẹ biết con đang rất sợ góc tủ đó. Con không nhát gan đâu, ai cũng có lúc sợ mà. Để mẹ cầm tay con cùng đi kiểm tra nhé."'
      },
      {
        id: 'sc-9-b',
        label:
          'Lắng nghe và công nhận nỗi sợ của con, ôm con cùng kiểm tra góc tủ để thấy chỉ có quần áo, bật đèn ngủ dịu nhẹ, giữ nguyên nề nếp đọc truyện êm ái 10 phút trước khi ngủ và tránh cho con xem lại video đáng sợ.',
        quality: 'optimal',
        feedbackTitle: 'Ấm áp, tôn trọng cảm xúc và vẫn giữ vững nề nếp giấc ngủ!',
        explanation:
          'Bạn đã kết hợp trọn vẹn lời khuyên của cả sách "Hành vi" và sách "Sức khỏe": công nhận cảm xúc sợ hãi, mang lại cảm giác an toàn cụ thể, kiểm soát nguồn nội dung màn hình gây lo âu và vẫn duy trì giờ đi ngủ ổn định (trẻ cần 10–14 tiếng ngủ mỗi ngày).',
        samplePhrase:
          '"Mẹ hiểu góc tối làm con thấy sợ. Nào, hai mẹ con mình cầm tay nhau mở tủ kiểm tra nhé — chỉ có áo khoác và chăn thôi! Tối nay mình bật đèn ngủ vàng nhỏ và đọc truyện chú thỏ con rồi đi ngủ nha."'
      },
      {
        id: 'sc-9-c',
        label:
          'Cho con ra phòng khách thức chơi thêm đến khuya muộn, đợi bao giờ con mệt lả thì bế vào giường để con quên cảm giác sợ.',
        quality: 'partial',
        feedbackTitle: 'Bạn rất thương con, nhưng phá vỡ giờ ngủ sẽ làm con mệt hơn vào hôm sau',
        explanation:
          'Trì hoãn giờ ngủ khiến trẻ thiếu ngủ (dễ cáu kỉnh, giảm tập trung hôm sau) mà nỗi sợ trong phòng tối vẫn chưa thực sự được tháo gỡ. Đồng hành trấn an và giữ nhịp điệu êm dịu trước giờ ngủ hiệu quả hơn nhiều.',
        samplePhrase:
          'Gợi ý giữ nề nếp dịu dàng: "Đã đến giờ nghỉ ngơi để cơ thể lớn khỏe rồi. Mẹ sẽ ngồi đọc sách cạnh giường với con thêm 10 phút và để hé đèn ngủ cho con yên tâm nhé."'
      }
    ]
  },
  {
    id: 'sc-10',
    title: 'Trẻ 7 tuổi tự trách "con dốt quá" & định chơi Lego hạt nhỏ cạnh em 14 tháng',
    category: 'cam-xuc',
    ageRange: '6–8 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'nuoi-duong-tu-tin-khong-so-sai',
    context:
      'Làm sai 2 phép tính trong vở, bé 7 tuổi liền vò nhăn giấy, bật khóc và nói: "Con dốt quá, bạn Minh làm đúng hết còn con chẳng làm được gì!". Ngay sau đó, bé bỏ bàn học định đổ bộ Lego nhiều mảnh nhỏ xuống sàn chơi ngay sát cạnh em bé 14 tháng tuổi đang tập bò.',
    parentFeeling:
      'Vừa xót lòng khi thấy con tự ti, vừa giật mình lo em bé 14 tháng có thể bốc mảnh Lego cho vào miệng.',
    whyItHappens:
      'Ở giai đoạn 6–8 tuổi, trẻ tiểu học bắt đầu tự đánh giá bản thân và rất hay so sánh mình với bạn bè nên lòng tự trọng dễ bị tổn thương khi mắc lỗi. Đồng thời, trẻ dưới 3 tuổi vẫn có thói quen khám phá đồ vật bằng miệng nên đồ chơi chi tiết nhỏ của anh chị lớn tiềm ẩn nguy cơ hóc, nghẹt thở nghiêm trọng.',
    options: [
      {
        id: 'sc-10-a',
        label:
          'Trách "Đấy, mẹ bảo không chịu tập trung mà, nhìn bạn Minh xem!", rồi mặc kệ hai anh em tự chơi Lego dưới sàn với nhau cho xong.',
        quality: 'reconsider',
        feedbackTitle: 'Cần tránh cả hai điều: so sánh làm tổn thương con và nguy cơ hóc cho em nhỏ!',
        explanation:
          'So sánh con với bạn Minh sẽ khoét sâu mặc cảm tự ti ở trẻ 6–8 tuổi. Đồng thời, sách "Sức khỏe" cảnh báo nghiêm ngặt: KHÔNG BAO GIỜ để đồ chơi có chi tiết nhỏ của trẻ lớn trong tầm với trẻ dưới 3 tuổi vì chỉ trong tích tắc bé có thể nuốt và bị nghẹt thở.',
        samplePhrase:
          'Gợi ý cách nói ấm áp và an toàn: "Con không hề dốt đâu, sai 2 bài chỉ là cơ hội để mình học kỹ hơn thôi. Còn hộp Lego hạt nhỏ này dễ làm em bị hóc, mình cất lên bàn cao nhé!"'
      },
      {
        id: 'sc-10-b',
        label:
          'Vội làm hộ 2 phép tính cho con đỡ khóc, đồng ý cho con chơi Lego dưới sàn miễn là dặn "anh nhớ trông em đừng cho em nuốt nhé".',
        quality: 'partial',
        feedbackTitle: 'Ý tốt muốn an ủi con, nhưng làm hộ bài và giao trẻ 7 tuổi trông em đều chưa ổn',
        explanation:
          'Làm bài hộ không giúp con tin rằng mình đủ khả năng vượt qua lỗi sai. Hơn nữa, trẻ 7 tuổi khi mải chơi không thể giám sát an toàn tuyệt đối cho em 14 tháng — trách nhiệm loại bỏ nguy cơ hóc luôn thuộc về người lớn.',
        samplePhrase:
          'Gợi ý thay thế: "Mình nghỉ giải lao 15 phút rồi mẹ ngồi cùng con kiểm tra lại 2 phép tính đó nhé. Bây giờ con lên bàn cao chơi Lego hoặc chơi lăn bóng mềm dưới sàn với em cho an toàn nha."'
      },
      {
        id: 'sc-10-c',
        label:
          'Dịu dàng lắng nghe nỗi buồn của con, ghi nhận những bài con đã làm đúng, chia sẻ rằng bố mẹ cũng từng mắc lỗi khi học điều mới; đồng thời hướng dẫn con chơi Lego trên bàn cao ngoài tầm với của em hoặc chọn bóng mềm chơi chung cùng em.',
        quality: 'optimal',
        feedbackTitle: 'Trọn vẹn cả 3 trụ cột: Nâng đỡ lòng tự trọng và Bảo vệ an toàn tuyệt đối!',
        explanation:
          'Sách "Trí tuệ" và "Hành vi" (6–8 tuổi) khuyên cha mẹ luôn ghi nhận điểm mạnh cụ thể và dạy con rằng mắc lỗi là một phần tự nhiên của học hỏi, không có gì đáng xấu hổ. Song song đó, bạn đã áp dụng đúng nguyên tắc tách đồ chơi mảnh nhỏ khỏi trẻ dưới 3 tuổi trong sách "Sức khỏe" mà vẫn tôn trọng nhu cầu nghỉ ngơi của anh lớn.',
        samplePhrase:
          '"Mẹ thấy con đang rất buồn vì sai 2 bài. Nhưng nhìn xem, 8 bài đầu con tính cẩn thận và đúng hết rồi! Ai học cái mới cũng có lúc nhầm, hồi nhỏ mẹ cũng thế. Mình nghỉ 15 phút cho thoải mái nhé — vì Lego có hạt nhỏ dễ làm em hóc, con lên bàn cao lắp Lego hoặc hai anh em mình lăn bóng mềm dưới sàn nhé!"'
      }
    ]
  },
  {
    id: 'sc-11',
    title: 'Bé 14 tháng tuổi bị tiêu chảy 4 lần trong ngày — xử trí bù nước thế nào?',
    category: 'an-toan',
    ageRange: '1–2 tuổi',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'cham-soc-benh-thuong-gap',
    context:
      'Từ sáng tới chiều, bé 14 tháng đi ngoài phân lỏng 4 lần và trông hơi mệt. Bà nội sốt ruột định ra tiệm thuốc mua thuốc cầm tiêu chảy cho bé uống ngay, còn người thân khác lại bảo pha nước cam đóng hộp thật ngọt cho bé dễ uống.',
    parentFeeling:
      'Lo lắng con bị mất sức nhanh, rối bời trước nhiều lời khuyên khác nhau của người thân trong nhà.',
    whyItHappens:
      'Sách "Sức khỏe" (Trang 28–29) nhấn mạnh nguy cơ lớn nhất của tiêu chảy là MẤT NƯỚC. Trẻ cần bù nước và điện giải đúng chuẩn (sữa mẹ, Oresol), tránh tuyệt đối đồ uống ngọt/nước hoa quả vì làm tiêu chảy nặng hơn và không tự ý dùng thuốc cầm tiêu chảy chưa có đơn bác sĩ.',
    options: [
      {
        id: 'sc-11-a',
        label:
          'Nghe theo lời khuyên mua ngay thuốc cầm tiêu chảy ở hiệu thuốc và cho bé uống nước cam đóng hộp có đường để bù năng lượng.',
        quality: 'reconsider',
        feedbackTitle: 'Nguy cơ cao làm tiêu chảy kéo dài và che lấp dấu hiệu nguy hiểm!',
        explanation:
          'Sách "Sức khỏe" (Trang 29) lưu ý rõ: KHÔNG cho trẻ uống nước hoa quả hay bất kỳ thức uống/đồ ăn ngọt nào khi đang tiêu chảy vì đường làm tăng kéo nước vào ruột khiến phân lỏng hơn; đồng thời không tự ý dùng thuốc cầm tiêu chảy hay kháng sinh khi chưa có chỉ định của bác sĩ.',
        samplePhrase:
          'Gợi ý trao đổi dịu dàng với người thân: "Bác sĩ và sách UNICEF dặn lúc tiêu chảy không uống nước ngọt hay tự mua thuốc cầm đâu ạ, con chỉ cần bú mẹ nhiều hơn và uống Oresol đúng tỷ lệ thôi."'
      },
      {
        id: 'sc-11-b',
        label:
          'Chỉ cho bé uống nước lọc cầm chừng, kiêng toàn bộ sữa mẹ và cháo thịt cho tới khi hết tiêu chảy hẳn.',
        quality: 'partial',
        feedbackTitle: 'Tránh được đồ ngọt, nhưng kiêng ăn và dừng sữa mẹ sẽ khiến bé nhanh kiệt sức',
        explanation:
          'Nước lọc đơn thuần không bù đủ điện giải đã mất, và nhịn ăn/ngừng bú làm cơ thể bé thiếu dưỡng chất để phục hồi niêm mạc ruột. Bé vẫn cần bú mẹ thường xuyên hơn và ăn thức ăn mềm dễ tiêu chia nhỏ bữa.',
        samplePhrase:
          'Gợi ý điều chỉnh: "Con vẫn tiếp tục bú mẹ và ăn cháo mềm loãng từng ít một, kèm uống từng ngụm Oresol pha đúng chuẩn để bù đủ nước và muối khoáng nhé."'
      },
      {
        id: 'sc-11-c',
        label:
          'Cho bé bú mẹ nhiều hơn, bù nước bằng gói Oresol pha ĐÚNG tỷ lệ bao bì (hoặc tự pha chuẩn 1 lít nước sôi nguội + 4 thìa cà phê đường + 1/2 thìa cà phê muối), ăn mềm dễ tiêu, tránh đồ ngọt và theo dõi 5 dấu hiệu mất nước/cờ đỏ để đi khám ngay.',
        quality: 'optimal',
        feedbackTitle: 'Xử trí chuẩn xác 100% theo hướng dẫn y khoa sách Sức khỏe UNICEF!',
        explanation:
          'Bạn đã bảo vệ con đúng nguyên tắc vàng (Trang 28–29): bù điện giải chuẩn tỷ lệ, duy trì sữa mẹ & bữa mềm, tránh đồ ngọt và thuốc tự mua, đồng thời cảnh giác cờ đỏ (tiêu chảy >24h, nôn nhiều, phân đen/có máu, sốt >38,5°C hoặc mắt trũng, môi khô, ít tiểu).',
        samplePhrase:
          '"Cảm ơn bà đã lo cho cháu ạ. Sách y tế hướng dẫn khi tiêu chảy mình ưu tiên bú mẹ và uống từng ngụm Oresol pha đúng chuẩn, tránh nước ngọt và thuốc cầm tự mua. Cháu theo dõi sát — nếu quá 24 giờ, bé nôn hay ít tiểu là nhà mình đưa đi bác sĩ ngay ạ!"'
      }
    ]
  },
  {
    id: 'sc-12',
    title: 'Bé 3 tuổi sưng môi, kêu ngứa miệng và thở nhanh sau khi ăn lạc/tôm',
    category: 'an-toan',
    ageRange: '3–6 tuổi',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'cham-soc-benh-thuong-gap',
    context:
      'Khoảng 10 phút sau khi nếm thử món gỏi có lạc (đậu phộng) và tôm, bé 3 tuổi bỗng gãi liên tục, kêu "miệng con ngứa tê lắm", môi trên sưng phồng nhanh chóng và nhịp thở bắt đầu nhanh, nông hơn bình thường.',
    parentFeeling:
      'Hoảng hốt nhưng hơi phân vân không biết nên chờ thêm xem có dịu không hay lập tức gọi cấp cứu.',
    whyItHappens:
      'Sách "Sức khỏe" (Trang 34–35) cảnh báo đây là các dấu hiệu điển hình của SỐC PHẢN VỆ (1 trong 6 dấu hiệu nguy hiểm: khó thở, sưng môi/miệng/lưỡi/mặt, tim đập nhanh & thở nhanh nông, chóng mặt/ngất, da lạnh ướt, tê ngứa miệng) — có thể đe dọa tính mạng chỉ trong vài phút.',
    options: [
      {
        id: 'sc-12-a',
        label:
          'Cho bé uống cốc nước mát rồi nằm nghỉ chờ khoảng 1 tiếng xem vết sưng môi có tự xẹp không.',
        quality: 'reconsider',
        feedbackTitle: 'CỰC KỲ NGUY HIỂM — Không bao giờ chờ đợi khi có dấu hiệu sốc phản vệ!',
        explanation:
          'Sưng môi kèm tê ngứa miệng và thở nhanh là báo động đỏ đường thở đang bị ảnh hưởng. Việc chần chừ theo dõi tại nhà có thể làm mất thời gian vàng cấp cứu.',
        samplePhrase:
          'Hành động khẩn cấp: Ngừng ngay thức ăn nghi ngờ và đưa trẻ tới phòng cấp cứu gần nhất hoặc gọi 115 NGAY LẬP TỨC!'
      },
      {
        id: 'sc-12-b',
        label:
          'Tự lấy viên thuốc chống dị ứng của người lớn bẻ nhỏ cho bé uống và bôi dầu gió vào chỗ ngứa.',
        quality: 'reconsider',
        feedbackTitle: 'Không tự dùng thuốc người lớn — ưu tiên số 1 là cấp cứu y tế ngay!',
        explanation:
          'Thuốc chống dị ứng người lớn sai liều không xử lý được sốc phản vệ đường thở và còn làm chậm thời gian cấp cứu chuyên môn.',
        samplePhrase:
          'Hành động khẩn cấp: "Con có dấu hiệu phản vệ (sưng môi, tê miệng, thở nhanh) — gọi 115 / đưa con đi cấp cứu ngay lập tức và mang theo thông tin món bé vừa ăn!"'
      },
      {
        id: 'sc-12-c',
        label:
          'Ngừng ngay món ăn đó, gọi cấp cứu 115 hoặc đưa trẻ đến cơ sở y tế gần nhất NGAY LẬP TỨC, giữ bình tĩnh trấn an con và báo rõ cho bác sĩ thực phẩm con vừa ăn.',
        quality: 'optimal',
        feedbackTitle: 'Phản xạ sống còn chuẩn xác tuyệt đối!',
        explanation:
          'Đúng theo sách "Sức khỏe" (Trang 35): bất kỳ khi nào xuất hiện 1 trong 6 dấu hiệu sốc phản vệ, phải đưa trẻ đi cấp cứu ngay lập tức. Sau khi qua cơn nguy hiểm, cần khám xác định dị nguyên và báo tiền sử dị ứng cho ông bà, nhà trường và người chăm sóc.',
        samplePhrase:
          '"Bố/mẹ ở ngay bên con rồi, mình đến bác sĩ ngay bây giờ nhé! — Bác sĩ ơi, bé 3 tuổi vừa ăn lạc và tôm cách đây 10 phút, hiện đang sưng môi, tê ngứa miệng và thở nhanh ạ!"'
      }
    ]
  },
  {
    id: 'sc-13',
    title: 'Đang tắm cho bé 18 tháng thì chuông cửa và điện thoại reo liên hồi',
    category: 'an-toan',
    ageRange: '1–2 tuổi',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'ngoi-nha-an-toan-phong-tai-nan',
    context:
      'Bạn đang tắm cho bé 18 tháng trong chậu nước ấm, bé đang vỗ nước cười rất vui. Bỗng điện thoại ở phòng khách đổ chuông gấp và có tiếng người giao hàng gõ cửa liên tục bên ngoài.',
    parentFeeling:
      'Sốt ruột sợ lỡ cuộc gọi quan trọng hoặc để người giao hàng chờ lâu, nghĩ thầm "chắc chạy ra 10 giây rồi quay lại ngay không sao đâu".',
    whyItHappens:
      'Sách "Sức khỏe" (Trang 38) nhấn mạnh trẻ nhỏ có thể đuối nước trong tích tắc và hoàn toàn im lặng ngay trong vài centimet nước chậu tắm. Mọi nguyên tắc phòng đuối nước đều đòi hỏi trẻ luôn ở trong tầm mắt VÀ tầm với tay của người lớn.',
    options: [
      {
        id: 'sc-13-a',
        label:
          'Dặn bé "Ngồi yên chơi vịt vàng nhé, mẹ ra mở cửa 10 giây rồi vào ngay!" rồi chạy nhanh ra phòng khách.',
        quality: 'reconsider',
        feedbackTitle: 'TUYỆT ĐỐI KHÔNG — 10 giây cũng đủ để xảy ra tai nạn đuối nước!',
        explanation:
          'Trẻ 18 tháng chưa có khả năng tự đứng dậy nếu trượt ngã úp mặt trong chậu nước và hoàn toàn không thể tuân theo lời dặn ngồi yên. Không bao giờ để trẻ nhỏ một mình gần nước dù chỉ vài giây.',
        samplePhrase:
          'Gợi ý tự nhắc: "Cuộc gọi hay đơn hàng đều có thể gọi lại sau — an toàn của con không bao giờ được đánh cược dù chỉ 5 giây!"'
      },
      {
        id: 'sc-13-b',
        label:
          'Gọi anh trai 5 tuổi đang xem tranh ở phòng khách chạy vào đứng trông em hộ một lát để mẹ ra nghe điện thoại.',
        quality: 'partial',
        feedbackTitle: 'Cẩn trọng hơn nhưng trẻ 5 tuổi KHÔNG THỂ thay người lớn giám sát an toàn nước',
        explanation:
          'Trẻ 5 tuổi dễ mất tập trung hoặc hoảng loạn không biết cách xử lý nếu em trượt ngã. Trách nhiệm giữ an toàn khi tắm luôn thuộc về người lớn.',
        samplePhrase:
          'Gợi ý an toàn tuyệt đối: Quấn khăn bế bé theo ra ngoài hoặc để điện thoại reo rồi gọi lại sau khi tắm xong và đổ sạch nước chậu.'
      },
      {
        id: 'sc-13-c',
        label:
          'Nhanh chóng nhấc bé ra, quấn khăn tắm ấm bế bé đi cùng ra mở cửa (hoặc bỏ qua điện thoại để tắm xong và đổ hết nước chậu rồi mới gọi lại).',
        quality: 'optimal',
        feedbackTitle: 'Quy tắc vàng phòng đuối nước chuẩn sách Sức khỏe UNICEF!',
        explanation:
          'Đúng nguyên tắc Trang 38: luôn giữ trẻ trong tầm mắt và tầm với tay khi tắm; nếu bắt buộc phải rời phòng tắm, hãy quấn khăn bế bé đi cùng và luôn đổ cạn nước trong chậu, xô ngay sau khi sử dụng.',
        samplePhrase:
          '"Mẹ quấn khăn ấm bế con ra mở cửa cùng mẹ luôn nhé — mẹ không bao giờ để con ngồi một mình cạnh chậu nước đâu!"'
      }
    ]
  },
  {
    id: 'sc-14',
    title: 'Bé 6 tuổi ngập ngừng kể bị người quen chạm vào vùng đồ bơi và dặn "giữ bí mật"',
    category: 'an-toan',
    ageRange: '3–6 tuổi',
    relatedBookId: 'suc-khoe',
    relatedLessonId: 'an-toan-bao-ve-tre-111',
    context:
      'Buổi tối trước khi đi ngủ, bé 6 tuổi ôm chặt mẹ rồi rụt rè kể nhỏ: "Mẹ ơi, hôm qua lúc bố mẹ đi vắng, chú hàng xóm bảo chơi trò bác sĩ rồi chạm vào chỗ đồ bơi của con. Chú cho kẹo và dặn con giữ bí mật, đừng kể với mẹ kẻo mẹ mắng...".',
    parentFeeling:
      'Bàng hoàng, đau đớn, phẫn nộ tột độ và run rẩy — chỉ muốn hét lên hoặc lập tức chạy sang đối chất.',
    whyItHappens:
      'Sách "Sức khỏe" (Trang 48–52) chỉ rõ kẻ xâm hại thường là người quen và dùng quà tặng hoặc lời đe dọa "giữ bí mật" để khiến trẻ sợ hãi. Trẻ đã vô cùng dũng cảm khi vượt qua nỗi sợ để kể lại; phản ứng đầu tiên của cha mẹ quyết định cảm giác an toàn và quá trình hồi phục của con.',
    options: [
      {
        id: 'sc-14-a',
        label:
          'Gạt đi hoặc chất vấn gắt: "Con nói lung tung gì thế, chú ấy hiền lắm mà! Sao lúc đó con không hét lên bỏ chạy đi, lại còn cầm kẹo của chú nữa?"',
        quality: 'reconsider',
        feedbackTitle: 'Tuyệt đối tránh nghi ngờ hay đổ lỗi — điều này làm trẻ tổn thương nặng nề hơn!',
        explanation:
          'Nghi ngờ hoặc trách móc khiến trẻ tin rằng đây là lỗi của mình và thu mình im lặng, tạo điều kiện cho hành vi xâm hại tiếp diễn. Về mặt pháp lý và tâm lý (Trang 48), trẻ em KHÔNG BAO GIỜ có lỗi.',
        samplePhrase:
          'Hãy hít sâu giữ bình tĩnh và nói ngay: "Mẹ tin con 100%. Đó hoàn toàn KHÔNG PHẢI lỗi của con — con đã làm rất đúng khi kể với mẹ!"'
      },
      {
        id: 'sc-14-b',
        label:
          'Tin con và dặn con từ nay tránh xa chú ấy, nhưng ngại mang tiếng với hàng xóm nên im lặng giấu kín không báo cho ai.',
        quality: 'partial',
        feedbackTitle: 'Tin con là bước đầu quý giá, nhưng im lặng sẽ đặt con và trẻ khác vào nguy hiểm!',
        explanation:
          'Sách "Sức khỏe" (Trang 51–52) khẳng định hành vi xâm hại trẻ em là vi phạm pháp luật nghiêm trọng cần được báo cáo ngay tới Tổng đài 111 / Công an / cơ quan bảo vệ trẻ em để ngăn chặn tái diễn và hỗ trợ tâm lý cho con.',
        samplePhrase:
          'Bước tiếp theo bắt buộc: Khen con dũng cảm, hứa bảo vệ con, rồi gọi ngay Tổng đài Quốc gia Bảo vệ Trẻ em 111 (miễn phí 24/7) hoặc báo Công an gần nhất.'
      },
      {
        id: 'sc-14-c',
        label:
          'Cố gắng giữ bình tĩnh, ôm con lắng nghe trọn vẹn không ngắt lời, khen con rất dũng cảm, khẳng định KHÔNG PHẢI lỗi của con và bố mẹ không hề giận, hứa bảo vệ con — sau đó báo ngay Tổng đài 111 / Công an và tìm hỗ trợ tâm lý cho con.',
        quality: 'optimal',
        feedbackTitle: 'Quy trình 4 bước bảo vệ trẻ chuẩn mực và dũng cảm nhất!',
        explanation:
          'Bạn đã thực hiện trọn vẹn hướng dẫn Trang 51–52 sách "Sức khỏe": giữ bình tĩnh để trẻ không hoảng sợ, lắng nghe không sửa lời, khẳng định không phải lỗi của trẻ, chấp nhận mọi cảm xúc, báo ngay tới Tổng đài 111 / Công an / UBND xã phường và cân nhắc nhân viên tư vấn tâm lý giúp con hồi phục.',
        samplePhrase:
          '"Cảm ơn con đã rất dũng cảm kể lại với mẹ. Mẹ tin con hoàn toàn! Chuyện đó KHÔNG PHẢI lỗi của con, người lớn kia đã làm sai. Mẹ không hề giận con và bố mẹ sẽ làm mọi cách để bảo vệ con an toàn."'
      }
    ]
  },
  {
    id: 'sc-15',
    title: 'Bé 8 tháng khóc nức nở khi mẹ chuẩn bị đi làm — người nhà khuyên "cứ lén đi"',
    category: 'cam-xuc',
    ageRange: '0–1 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'su-gan-bo',
    context:
      'Sáng nào mẹ chuẩn bị đi làm, bé 8 tháng cũng bám chặt cổ áo mẹ và khóc nức nở. Người nhà sốt ruột nói: "Bế dỗ mãi thế này nó bện hơi hư mất! Đưa đây tao đánh lạc hướng rồi mày lén chuồn nhanh đi cho nó khỏi khóc."',
    parentFeeling:
      'Thắt ruột khi nghe tiếng con khóc, vừa sợ muộn giờ làm vừa lo lắng không biết bế dỗ có làm con hư thật không.',
    whyItHappens:
      'Ở giai đoạn 6–12 tháng (Sách "Trí tuệ", Trang 3–4, 20–24), bé bắt đầu nhận ra sự tồn tại của người quen và xuất hiện lo âu xa cách — đây là dấu hiệu gắn bó lành mạnh. Bế dỗ KHÔNG làm hư bé; ngược lại, lén trốn đi khiến bé hoang mang mất niềm tin vì mẹ đột ngột "biến mất".',
    options: [
      {
        id: 'sc-15-a',
        label:
          'Nhờ người nhà chỉ tay ra cửa sổ đánh lạc hướng rồi lén chạy nhanh ra khỏi nhà không chào con.',
        quality: 'reconsider',
        feedbackTitle: 'Lén trốn đi có thể khiến bé lo âu và bám chặt hơn vào những lần sau',
        explanation:
          'Khi quay lại không thấy mẹ đâu mà không được báo trước, bé 8 tháng sẽ sợ hãi bất an và lần sau càng cảnh giác bám mẹ chặt hơn vì sợ mẹ lại biến mất bất ngờ.',
        samplePhrase:
          'Gợi ý tốt hơn: Luôn chào tạm biệt rõ ràng, ngắn gọn, ấm áp — dù bé có khóc một chút, bé sẽ dần học được niềm tin rằng mẹ chào đi rồi sẽ quay lại.'
      },
      {
        id: 'sc-15-b',
        label:
          'Đứng dỗ kéo dài thêm 30 phút, mỗi lần bé khóc to lại quay vào bế tiếp rồi chần chừ mãi không dứt ra được.',
        quality: 'partial',
        feedbackTitle: 'Rất yêu thương con, nhưng kéo dài lời tạm biệt khiến cả hai mẹ con mệt mỏi hơn',
        explanation:
          'Lời chào tạm biệt nên ấm áp nhưng ngắn gọn, dứt khoát và lặp lại như một nghi thức đều đặn mỗi sáng để bé dễ dự đoán và yên tâm hơn.',
        samplePhrase:
          'Gợi ý nghi thức ngắn gọn: "Mẹ ôm con 1 cái thật chặt, hôn má con rồi mẹ đi làm nhé. Chiều nay mẹ về lại chơi Ú òa với con!"'
      },
      {
        id: 'sc-15-c',
        label:
          'Ôm bé dịu dàng, nhìn vào mắt bé chào tạm biệt rõ ràng ("Mẹ đi làm rồi chiều mẹ về ôm con nhé"), trao bé cho người nhà với giọng bình tĩnh; buổi tối chơi thêm trò Ú òa / Trốn tìm để củng cố niềm tin mẹ luôn quay lại.',
        quality: 'optimal',
        feedbackTitle: 'Xây nền gắn bó an toàn chuẩn sách Trí tuệ UNICEF!',
        explanation:
          'Sách "Trí tuệ" (Trang 3–4, 20–24) giải oan rõ ràng: ôm ấp và phản hồi khi bé khóc KHÔNG làm hư bé. Chào tạm biệt nhất quán kết hợp trò chơi Ú òa và "Nó đâu rồi nhỉ?" giúp bộ não bé hiểu rằng dù mẹ tạm khuất mắt, mẹ vẫn luôn quay về bên con.',
        samplePhrase:
          '"Mẹ biết con nhớ mẹ. Mẹ ôm con một cái thật chặt nhé! Mẹ đi làm đây, chiều mẹ về mình lại chơi Ú òa nha — bye bye con yêu!"'
      }
    ]
  },
  {
    id: 'sc-16',
    title: 'Gia đình ít sách đẹp & nghĩ "bé 5 tháng chưa hiểu chữ, đọc làm gì sớm?"',
    category: 'thoi-quen',
    ageRange: '0–1 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'noi-chuyen-doc-sach-ke-chuyen',
    context:
      'Một người mẹ có con 5 tháng tuổi muốn tập thói quen đọc sách và kể chuyện cho con, nhưng chồng và hàng xóm cười bảo: "Nó mới 5 tháng đã biết chữ đâu mà đọc! Nhà mình cũng chẳng có tiền mua mấy bộ sách tranh đắt tiền đâu."',
    parentFeeling:
      'Hơi chạnh lòng và băn khoăn liệu có nên đợi đến khi con 3–4 tuổi biết nói sõi rồi mới đọc sách kể chuyện không.',
    whyItHappens:
      'Sách "Trí tuệ" (Trang 8–10, 17, 24, 36) khẳng định: "Nói chuyện và lắng nghe là những bước đầu tiên để trẻ học đọc và viết", và "Bạn không cần sách để kể chuyện". Ngay từ 0–6 tháng, đọc/kể chuyện bằng giọng nói ấm áp và tiếng mẹ đẻ giúp gắn kết tình cảm và kích thích mạnh vùng ngôn ngữ của não bộ.',
    options: [
      {
        id: 'sc-16-a',
        label:
          'Đồng tình chờ đến lúc con 4–5 tuổi vào mẫu giáo lớn mới bắt đầu mua sách và dạy con đọc chuyện.',
        quality: 'reconsider',
        feedbackTitle: 'Bỏ lỡ mất giai đoạn vàng phát triển ngôn ngữ và gắn bó từ 0–3 tuổi!',
        explanation:
          'Bộ não trẻ phát triển thần tốc nhất trong 3 năm đầu đời. Việc trò chuyện, hát ru, đọc vè và xem tranh từ những tháng đầu tiên xây dựng nền tảng ngôn ngữ vững chắc mà không cần tốn kém.',
        samplePhrase:
          'Gợi ý chia sẻ nhẹ nhàng: "Bé chưa hiểu chữ nhưng nghe giọng bố mẹ vui vẻ và ôm ấp lúc đọc sách là cách tốt nhất để não bé lớn khỏe từ sớm đấy!"'
      },
      {
        id: 'sc-16-b',
        label:
          'Mở các video hoạt hình dạy chữ cái trên YouTube cho bé 5 tháng xem thay vì bố mẹ trực tiếp kể chuyện.',
        quality: 'reconsider',
        feedbackTitle: 'Không khuyến khích cho trẻ dưới 2 tuổi xem bất kỳ màn hình nào!',
        explanation:
          'Sách "Trí tuệ" (Trang 11) nêu rõ: trẻ dưới 2 tuổi KHÔNG nên xem TV hay điện thoại. Trẻ học ngôn ngữ từ tương tác trực tiếp mặt đối mặt với con người, không phải từ màn hình thụ động.',
        samplePhrase:
          'Thay thế miễn phí & hiệu quả gấp bội: Ôm bé vào lòng, kể chuyện về ngày hôm nay hoặc đọc bài vè "Chi chi chành chành" bằng tiếng mẹ đẻ.'
      },
      {
        id: 'sc-16-c',
        label:
          'Ôm bé trong lòng đọc một cuốn tranh đơn giản (hoặc xem album ảnh gia đình) với giọng vui vẻ, đồng thời kể chuyện truyền miệng, hát ru và đọc bài vè dân gian bằng tiếng mẹ đẻ từ kho tàng của ông bà, cộng đồng.',
        quality: 'optimal',
        feedbackTitle: 'Chuẩn tinh thần "Không cần sách đắt tiền vẫn nuôi dưỡng trí tuệ vàng"!',
        explanation:
          'Đúng theo sách "Trí tuệ" (Trang 10, 17, 24, 36): ngay từ 0–6 tháng, ôm con đọc sách là thời gian vàng gắn bó; kể chuyện về gia đình, tổ tiên và bài vè từ ông bà bằng tiếng mẹ đẻ còn giúp con giàu trí tưởng tượng và tự hào cội nguồn văn hóa.',
        samplePhrase:
          '"Tuy bé chưa hiểu chữ nhưng nghe giọng bố mẹ kể chuyện và hát ru bằng tiếng mẹ đẻ là món quà trí tuệ tuyệt vời nhất mà chẳng tốn đồng nào — tối nay hai vợ chồng mình cùng kể chuyện hồi nhỏ cho con nghe nhé!"'
      }
    ]
  },
  {
    id: 'sc-17',
    title: 'Bé 2 tuổi mê xúc cát, nghịch nước & hộp các-tông nhưng người lớn ngại bẩn',
    category: 'thoi-quen',
    ageRange: '1–2 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'do-choi-tu-lam-choi-ngoai-troi',
    context:
      'Ra sân chiều mát, bé 2 tuổi hào hứng xúc cát đổ vào xô nhựa, gõ thìa gỗ vào hộp các-tông và vọc chậu nước nhỏ. Người nhà thấy quần áo bé lấm lem liền bảo: "Bẩn hết người rồi! Cất hết đồ đồng nát này đi, vào nhà mua cho cái ô tô điện tử tự chạy mà ngồi chơi cho sạch."',
    parentFeeling:
      'Vừa ngại công giặt giũ, vừa thấy mắt con sáng rực khi được tự tay xúc cát và khám phá ngoài sân.',
    whyItHappens:
      'Sách "Trí tuệ" (Trang 9, 12–13, 30–31) dành riêng mục "Đồ chơi để chơi lộn xộn" (cát, nước, xô xẻng, đất nặn) và "Chơi ngoài trời" vì chúng kích thích toàn diện 5 giác quan, vận động tinh và tư duy sáng tạo vượt xa đồ chơi điện tử đắt tiền chỉ cần bấm nút.',
    options: [
      {
        id: 'sc-17-a',
        label:
          'Lập tức dọn sạch cát, nước và thùng giấy, đưa bé vào nhà đóng kín cửa chơi đồ chơi điện tử để giữ quần áo luôn tinh tươm.',
        quality: 'reconsider',
        feedbackTitle: 'Tiếc quá — bé sẽ mất đi "phòng thí nghiệm giác quan" tự nhiên quý giá nhất!',
        explanation:
          'Đồ chơi tự làm từ vật dụng sẵn có và trò chơi lộn xộn ngoài trời (messy play) cho phép trẻ tự thao tác, thử nghiệm và lắng nghe âm thanh thiên nhiên — điều mà đồ chơi bấm nút chạy sẵn không thể mang lại.',
        samplePhrase:
          'Gợi ý thay đổi góc nhìn: "Mặc một bộ đồ cũ đi chơi là thoải mái nhất — quần áo bẩn có thể giặt, còn cơ hội khám phá ngoài trời giúp não con phát triển rất nhanh!"'
      },
      {
        id: 'sc-17-b',
        label:
          'Cho bé chơi thêm 5 phút nhưng liên tục đứng cạnh nhắc "Cẩn thận đừng làm đổ nước! Đừng để cát dính áo nhé!"',
        quality: 'partial',
        feedbackTitle: 'Có cho con chơi ngoài trời, nhưng nhắc nhở quá sát khiến con mất tự nhiên',
        explanation:
          'Khi bị nhắc giữ sạch từng giây, trẻ sẽ căng thẳng không dám tự do thử nghiệm. Chuẩn bị sẵn 1 bộ đồ "chuyên chơi lộn xộn" giúp cả người lớn lẫn trẻ cùng thư giãn.',
        samplePhrase:
          'Gợi ý nhẹ nhõm hơn: "Mình mặc bộ áo chơi cát này rồi — con cứ thoải mái xúc cát, lắng nghe tiếng gió và chơi xong mình cùng rửa tay sạch bong nhé!"'
      },
      {
        id: 'sc-17-c',
        label:
          'Mặc cho bé bộ quần áo cũ thoải mái, đảm bảo khu vực chơi cát/nước an toàn có người giám sát, cùng bé lắng nghe âm thanh thiên nhiên (gió, lá, gà gáy) và biến việc tắm rửa sau giờ chơi thành trò vui.',
        quality: 'optimal',
        feedbackTitle: 'Tuyệt vời! Tận dụng trọn vẹn sức mạnh của Đồ chơi tự làm & Chơi ngoài trời!',
        explanation:
          'Đúng nguyên tắc vàng Trang 9, 13, 30–31 sách "Trí tuệ": đồ chơi tốt nhất chỉ cần AN TOÀN và VUI VẺ, có sẵn ngay trong nhà; "chơi lộn xộn" ngoài trời giúp trẻ giải phóng năng lượng, học hỏi sâu sắc qua giác quan và ngủ ngon hơn vào buổi tối.',
        samplePhrase:
          '"Mình thay bộ đồ chuyên chơi ngoài sân rồi! Con nghe thấy tiếng gió thổi lá xào xạc không? Xúc thêm 2 xô cát nữa rồi hai mẹ con mình đi rửa tay 6 bước thật sạch nhé!"'
      }
    ]
  },
  {
    id: 'sc-18',
    title: 'Trẻ 7 tuổi lầm lì đi học về, nghi bị bạn bắt nạt & lịch học thêm kín mít',
    category: 'cam-xuc',
    ageRange: '6–8 tuổi',
    relatedBookId: 'tri-tue',
    relatedLessonId: 'nuoi-duong-tu-tin-khong-so-sai',
    context:
      'Tuần này bé 7 tuổi đi học về thường im lặng, ngại nhắc tới lớp và tỏ ra sợ giờ ra chơi vì bị nhóm bạn trêu chọc, giấu hộp bút. Trong khi đó, lịch buổi chiều và cuối tuần của bé đã kín đặc các lớp học thêm chữ, toán, tiếng Anh, hầu như không còn thời gian chơi tự do.',
    parentFeeling:
      'Lo lắng vừa sợ con thua kém điểm số bạn bè nếu giảm học thêm, vừa xót xa thấy con thu mình khi nhắc đến trường lớp.',
    whyItHappens:
      'Sách "Trí tuệ" (Trang 48, 51–52) nhấn mạnh ở tuổi 6–8: trẻ rất nhạy cảm với đánh giá của người khác, cần cha mẹ trò chuyện trong bữa tối không màn hình để phát hiện sớm dấu hiệu bắt nạt, đồng thời BẮT BUỘC cần có thời gian chơi tự do để tự chọn cách chơi và hồi phục tinh thần.',
    options: [
      {
        id: 'sc-18-a',
        label:
          'Bảo con "Có chuyện trêu chọc nhỏ xíu mà cũng buồn, kệ bạn đi lo học cho giỏi vào!" rồi vẫn giữ nguyên lịch học thêm kín tuần.',
        quality: 'reconsider',
        feedbackTitle: 'Coi nhẹ nỗi sợ bị bắt nạt và cắt hết giờ chơi tự do dễ làm trẻ tổn thương sâu!',
        explanation:
          'Trẻ 6–8 tuổi khi bị gạt bỏ cảm xúc sẽ không dám tìm bố mẹ cầu cứu nữa, và lịch học dày đặc thiếu giờ chơi tự do làm trẻ căng thẳng, giảm cả khả năng học lẫn sự tự tin.',
        samplePhrase:
          'Gợi ý lắng nghe ấm áp: "Bố/mẹ để ý mấy hôm nay con có vẻ buồn khi đi học về. Ở lớp có chuyện gì làm con không vui à? Kể bố/mẹ nghe, mình cùng giải quyết nhé."'
      },
      {
        id: 'sc-18-b',
        label:
          'Hứa hôm sau sẽ ra cổng trường mắng cho nhóm bạn kia một trận ngay trước lớp, nhưng không bàn cách xử lý cùng cô giáo và con.',
        quality: 'partial',
        feedbackTitle: 'Rất thương và muốn bảo vệ con, nhưng cách làm nóng vội có thể khiến con càng ngại ở lớp',
        explanation:
          'Đối đầu gay gắt với trẻ khác ở cổng trường có thể làm bé xấu hổ hoặc đẩy mâu thuẫn căng thẳng hơn. Cần lắng nghe con trước, phối hợp nhẹ nhàng với giáo viên chủ nhiệm và dạy con kỹ năng tự bảo vệ, tìm người lớn giúp.',
        samplePhrase:
          'Gợi ý phối hợp bình tĩnh: "Cảm ơn con đã tin tưởng kể cho bố mẹ. Mình cùng bàn với cô giáo để bảo vệ con và tập cách nói dứt khoát khi bị trêu nhé."'
      },
      {
        id: 'sc-18-c',
        label:
          'Tạo không gian trò chuyện êm ấm không màn hình trong bữa tối để lắng nghe con, phối hợp bình tĩnh với giáo viên xử lý hành vi bắt nạt, tập cho con cách ứng phó an toàn và sắp xếp lại lịch để trả cho con quỹ thời gian chơi tự do mỗi ngày.',
        quality: 'optimal',
        feedbackTitle: 'Điểm tựa vững chắc cho lòng tự trọng và sức khỏe tinh thần tuổi tiểu học!',
        explanation:
          'Sách "Trí tuệ" (Trang 48, 51–52) khuyên cha mẹ luôn lắng nghe chuyện trường lớp, phát hiện sớm hành vi bắt nạt để đồng hành giải quyết, ghi nhận điểm mạnh của con và bảo vệ thời gian chơi tự do (đá bóng, nhảy dây, vẽ tranh) để trẻ lớn lên khỏe mạnh và tự tin.',
        samplePhrase:
          '"Cảm ơn con đã kể cho bố mẹ nghe chuyện ở lớp — bị bạn giấu hộp bút và trêu chọc chắc chắn làm con rất buồn và lo. Bố mẹ sẽ trao đổi nhẹ nhàng với cô giáo để giúp con. Tuần này mình cũng cắt bớt 1 lớp học thêm để mỗi chiều con có 45 phút tự chọn chơi trò con thích nhé!"'
      }
    ]
  },
  {
    id: 'sc-19',
    title: 'Bé 4 tuổi hay đánh, xô ngã bạn mỗi khi đói, mệt và bắt chước phim bạo lực',
    category: 'hanh-vi',
    ageRange: '3–6 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'hanh-vi-hung-hang-can-tranh-gianh-so-hai',
    context:
      'Gần đây, bé 4 tuổi rất hay xem các clip siêu nhân đánh đấm trên điện thoại. Buổi chiều đi lớp về lúc đang đói và mệt, bé liền xô ngã em họ 3 tuổi xuống thảm chỉ vì em lỡ chạm vào chiếc xe đồ chơi của bé.',
    parentFeeling:
      'Giận dữ và lo sợ con mình lớn lên sẽ trở thành đứa trẻ hung hăng, không biết thương người.',
    whyItHappens:
      'Sách "Hành vi" (Trang 34–35) chỉ ra hành vi hung hãn ở trẻ nhỏ thường bắt nguồn từ việc trẻ đang đói, mệt, sợ hãi, chưa đủ từ ngữ diễn đạt cảm xúc hoặc đang bắt chước các cảnh đánh nhau trên TV, video, trò chơi điện tử.',
    options: [
      {
        id: 'sc-19-a',
        label:
          'Đánh vào tay bé và mắng lớn: "Đồ hung dữ, sao mày cứ thích đánh em thế hả? Đánh thế này cho chừa!"',
        quality: 'reconsider',
        feedbackTitle: 'Dùng đòn roi để dạy trẻ "không được đánh nhau" là thông điệp trái ngược!',
        explanation:
          'Sách "Hành vi" (Trang 30, 34) chỉ rõ: trẻ bị đánh đòn có xu hướng đánh người khác nhiều hơn vì trẻ học rằng "người lớn hơn có quyền dùng bạo lực khi tức giận". Gắn nhãn "đồ hung dữ" cũng làm tổn thương hình ảnh bản thân của con.',
        samplePhrase:
          'Gợi ý thay thế phi bạo lực: Can thiệp tách nhẹ giữ an toàn, hỏi thăm em trước rồi nói bình tĩnh nhưng cương quyết: "Mẹ không để con xô em vì em sẽ đau."'
      },
      {
        id: 'sc-19-b',
        label:
          'Để mặc hai bé tự chơi trong phòng khác với hy vọng "trẻ con xô xát một lúc rồi tự biết cách hòa giải với nhau".',
        quality: 'reconsider',
        feedbackTitle: 'Không an toàn — trẻ đang có xu hướng hung hãn cần người lớn giám sát sát sao!',
        explanation:
          'Sách "Hành vi" (Trang 34–35) khuyến cáo rõ: KHÔNG để trẻ đang có hành vi hung hãn ở một mình với các trẻ khác; người lớn cần ở gần sẵn sàng can thiệp để bảo vệ an toàn cho cả hai bé.',
        samplePhrase:
          'Gợi ý đúng chuẩn: Luôn ở gần quan sát, chăm sóc nhu cầu đói/mệt của bé và cắt nguồn video có cảnh đánh đấm.'
      },
      {
        id: 'sc-19-c',
        label:
          'Bình tĩnh ngăn hành vi xô đẩy, an ủi em nhỏ trước, giữ ranh giới ngắn gọn ("Đôi tay để dịu dàng, không đánh em"), giải quyết cơn đói/mệt của bé, ngừng các clip đánh đấm và thể hiện tình yêu thương kèm luyện cách nói lời khi bực.',
        quality: 'optimal',
        feedbackTitle: 'Giải quyết tận gốc nguyên nhân theo đúng sách Hành vi UNICEF!',
        explanation:
          'Bạn đã áp dụng trọn vẹn Trang 34–35 sách "Hành vi": giữ an toàn bằng giám sát gần, không dùng bạo lực đáp trả, xử lý nguyên nhân gốc (đói, mệt, nội dung màn hình bạo lực), dạy cách diễn đạt bằng lời và thể hiện thật nhiều yêu thương giúp trẻ yên tâm.',
        samplePhrase:
          '"Dừng tay lại con nhé — đẩy sẽ làm em ngã đau. (An ủi em trước) ... Mẹ biết con đang đói và mệt nên dễ bực khi em đụng vào xe. Lần sau con nói to \'Em ơi anh đang chơi xe này\' nhé. Mình ăn chút bánh cho đỡ đói rồi cất clip đánh nhau, hai anh em chơi lăn bóng dịu dàng với mẹ nào!"'
      }
    ]
  },
  {
    id: 'sc-20',
    title: 'Trẻ 7 tuổi phản ứng gay gắt khi bị bố mẹ áp đặt quy định giờ học & giờ chơi',
    category: 'hanh-vi',
    ageRange: '6–8 tuổi',
    relatedBookId: 'hanh-vi',
    relatedLessonId: 'quy-tac-hop-ly-dan-dat-hanh-vi',
    context:
      'Mỗi lần bố mẹ nhắc tắt máy tính bảng để vào bàn làm bài tập, bé 7 tuổi lại phụng phịu cãi: "Sao bố mẹ cứ tự đặt luật bắt con làm theo, trong khi bố mẹ vẫn ngồi lướt điện thoại suốt tối!"',
    parentFeeling:
      'Vừa bực mình vì thấy con "cãi lại người lớn", vừa hơi chột dạ khi nghe câu nói thật lòng của con.',
    whyItHappens:
      'Sách "Hành vi" (Trang 6, 14–15, 24) giải thích trẻ 6–8 tuổi đã độc lập hơn, rất coi trọng sự công bằng và có tiếng nói riêng. Quy định gia đình hiệu quả nhất khi áp dụng cho MỌI thành viên, trẻ được tham gia thảo luận đặt quy định và cha mẹ tránh lạm dụng lời nói làm tổn thương con.',
    options: [
      {
        id: 'sc-20-a',
        label:
          'Quát lớn: "Trẻ con biết gì mà cãi! Nhà này bố mẹ là người đặt luật, không nói nhiều — vào bàn học ngay không thì cấm chơi cả tuần!"',
        quality: 'reconsider',
        feedbackTitle: 'Áp đặt và lạm dụng lời nói dễ tạo khoảng cách và sự chống đối ngầm ở tuổi 6–8',
        explanation:
          'Sách "Hành vi" (Trang 15, 24) cảnh báo việc mắng nhiếc hay áp đặt một chiều khiến trẻ phục tùng vì sợ hãi thay vì hiểu lý do và tự giác rèn kỷ luật bên trong.',
        samplePhrase:
          'Gợi ý mở đối thoại tôn trọng: "Con nói cũng có lý đấy — quy định cất điện thoại nên áp dụng cho cả nhà. Mình ngồi lại 5 phút cùng thống nhất lịch tối nay nhé!"'
      },
      {
        id: 'sc-20-b',
        label:
          'Thấy ngại vì mình cũng đang cầm điện thoại nên cho qua luôn, để con tự xem máy tính bảng đến khi nào chán thì học.',
        quality: 'partial',
        feedbackTitle: 'Tránh được căng thẳng lúc đó, nhưng trẻ 6–8 tuổi vẫn cần giới hạn rõ ràng và nhất quán',
        explanation:
          'Bỏ lỏng giới hạn khiến trẻ mất nề nếp sinh hoạt và giấc ngủ. Điểm cân bằng tốt nhất là giữ giới hạn vững vàng NHƯNG cùng con bàn bạc cách thực hiện công bằng cho cả nhà.',
        samplePhrase:
          'Gợi ý cân bằng: "Tối nay nhà mình vẫn cần xong bài trước 8 giờ, nhưng bố mẹ cũng sẽ cất điện thoại vào rổ chung cùng con để làm gương nhé!"'
      },
      {
        id: 'sc-20-c',
        label:
          'Bình tĩnh ghi nhận góp ý công bằng của con, mời con cùng bố mẹ viết 3 quy định buổi tối áp dụng chung cho cả nhà (kèm giờ cất điện thoại của bố mẹ), thống nhất trước hệ quả hợp lý và dùng câu hỏi đồng cảm khi thảo luận.',
        quality: 'optimal',
        feedbackTitle: 'Kỷ luật tích cực, công bằng và làm gương chuẩn mực cho tuổi 6–8!',
        explanation:
          'Bạn đã vận dụng xuất sắc sách "Hành vi" (Trang 6, 14–15, 24): cho trẻ đủ lớn tham gia đặt quy định gia đình áp dụng cho mọi thành viên, thống nhất hệ quả công bằng – an toàn trước khi xảy ra xung đột, lắng nghe tiếng nói của con và làm tấm gương nhất quán.',
        samplePhrase:
          '"Cảm ơn con đã nhắc bố mẹ rất thẳng thắn! Đúng là quy định gia đình nên công bằng cho tất cả mọi người. Nào, hai bố con/mẹ con mình cùng lập bảng 3 quy định buổi tối: giờ nào cả nhà cùng cất điện thoại, giờ nào học bài và giờ nào con chơi tự do — theo con sắp xếp thế nào là hợp lý nhất?"'
      }
    ]
  }
];
