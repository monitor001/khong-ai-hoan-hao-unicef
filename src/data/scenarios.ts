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
  }
];
