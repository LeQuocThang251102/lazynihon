// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N5: TRỌN BỘ 774 TỪ VỰNG
// Định dạng bảng nén thống nhất + Tự động sinh Romaji khi nạp
// ============================================================================
(function (win) {
  const KANA_MAP = {
    きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',
    にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',
    りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',
    びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',
    あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',
    さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
    な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
    ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',
    ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',
    が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',
    だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',
    ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po'
  };

  function toRomaji(kana) {
    if (!kana) return '';
    const hira = kana.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    let out = '';
    for (let i = 0; i < hira.length; i++) {
      const ch = hira[i];
      if (ch === 'ー') {
        const m = out.match(/[aeiou]$/i);
        if (m) out += m[0];
        continue;
      }
      if (ch === 'っ' && i + 1 < hira.length) {
        const nextPair = KANA_MAP[hira.slice(i + 1, i + 3)] || KANA_MAP[hira[i + 1]] || '';
        if (nextPair) out += nextPair[0];
        continue;
      }
      const two = KANA_MAP[hira.slice(i, i + 2)];
      if (two) { out += two; i++; continue; }
      out += KANA_MAP[ch] || ch;
    }
    return out;
  }

  // Định dạng: #Chủ đề \n Từ Nhật|Cách đọc|Hán Việt|Nghĩa|Ví dụ Nhật|Dịch Việt
  const RAW_VOCAB_N5 = `
#Chào hỏi & Giao tiếp
おはようございます|おはようございます||Chào buổi sáng (lịch sự)|先生、おはようございます。|Em chào buổi sáng thầy/cô ạ.
こんにちは|こんにちは||Xin chào / Chào buổi trưa|みなさん、こんにちは。|Xin chào tất cả mọi người.
こんばんは|こんばんは||Chào buổi tối|こんばんは、お元気ですか。|Chào buổi tối, bạn có khỏe không?
おやすみなさい|おやすみなさい||Chúc ngủ ngon|お母さん、おやすみなさい。|Con chúc mẹ ngủ ngon ạ.
さようなら|さようなら||Tạm biệt|先生、さようなら。|Em chào tạm biệt thầy/cô.
ありがとうございます|ありがとうございます||Xin cảm ơn rất nhiều|手伝ってくれてありがとうございます。|Cảm ơn bạn đã giúp đỡ tôi.
どういたしまして|どういたしまして||Không có gì (đáp lại lời cảm ơn)|いいえ、どういたしまして。|Không có gì đâu ạ.
すみません|すみません||Xin lỗi / Làm phiền một chút|すみません、駅はどこですか。|Xin lỗi, nhà ga ở đâu vậy ạ?
ごめんなさい|ごめんなさい||Xin lỗi (thân mật)|遅れてごめんなさい。|Xin lỗi vì tôi đã đến muộn.
お願いします|おねがいします|NGUYỆN|Xin vui lòng / Nhờ anh chị giúp|これをコピーしてください。お願いします。|Hãy photo cái này giúp tôi. Xin nhờ bạn.
いただきます|いただきます||Xin phép dùng bữa (trước khi ăn)|ご飯の前に「いただきます」と言います。|Trước bữa ăn nói 'Itadakimasu'.
ごちそうさまでした|ごちそうさまでした||Cảm ơn vì bữa ăn ngon (sau khi ăn)|とても美味しかったです。ごちそうさまでした。|Món ăn rất ngon. Cảm ơn vì bữa ăn.
はじめまして|はじめまして||Rất hân hạnh được gặp mặt|はじめまして、タンと申します。|Rất hân hạnh được gặp, tôi tên là Thắng.
どうぞよろしく|どうぞよろしく||Rất mong được giúp đỡ|ベトナムから来ました。どうぞよろしく。|Tôi đến từ Việt Nam. Rất mong được giúp đỡ.
いってきます|いってきます||Tôi đi đây (ra khỏi nhà)|母さん、学校へいってきます。|Mẹ ơi, con đi học đây ạ.
いってらっしゃい|いってらっしゃい||Bạn đi nhé / Đi thượng lộ bình an|気をつけていってらっしゃい。|Con đi cẩn thận nhé.
ただいま|ただいま||Tôi đã về rồi đây|ただいま帰りました。|Con đã về nhà rồi đây ạ.
おかえりなさい|おかえりなさい||Mừng bạn đã về nhà|おかえりなさい、疲れたでしょう。|Mừng con đã về, chắc mệt rồi nhỉ.
失礼します|しつれいします|THẤT LỄ|Xin phép / Tôi xin thất lễ|お先に失礼します。|Tôi xin phép về trước ạ.
おめでとうございます|おめでとうございます||Xin chúc mừng|お誕生日おめでとうございます。|Chúc mừng sinh nhật bạn.
#Con người & Gia đình
私|わたし|TƯ|Tôi|私はベトナム人です。|Tôi là người Việt Nam.
私たち|わたしたち|TƯ|Chúng tôi, chúng ta|私たちは同じ大学です。|Chúng tôi học cùng trường đại học.
あなた|あなた||Bạn, anh, chị|あなたのお名前は何ですか。|Tên của bạn là gì?
あの人|あのひと|NHÂN|Người kia, người đó|あの人は誰ですか。|Người kia là ai vậy?
皆さん|みなさん|GIAI|Mọi người, quý vị|皆さん、おはようございます。|Chào buổi sáng tất cả mọi người.
先生|せんせい|TIÊN SINH|Giáo viên, thầy/cô giáo|田中先生は優しいです。|Thầy Tanaka rất hiền.
教師|きょうし|GIÁO SƯ|Giáo viên (nghề nghiệp)|私の母は高校の教師です。|Mẹ tôi là giáo viên cấp 3.
学生|がくせい|HỌC SINH|Học sinh, sinh viên|私は大学の学生です。|Tôi là sinh viên đại học.
会社員|かいしゃいん|HỘI XÃ VIÊN|Nhân viên công ty|兄は銀行の会社員です。|Anh trai tôi là nhân viên ngân hàng.
社員|しゃいん|XÃ VIÊN|Nhân viên (của công ty X)|彼はトヨタの社員です。|Anh ấy là nhân viên của Toyota.
銀行員|ぎんこういん|NGÂN HÀNH VIÊN|Nhân viên ngân hàng|姉は銀行員として働いています。|Chị gái tôi làm nhân viên ngân hàng.
医者|いしゃ|Y GIẢ|Bác sĩ|将来医者になりたいです。|Tương lai tôi muốn trở thành bác sĩ.
研究者|けんきゅうしゃ|NGHIÊN CỨU GIẢ|Nhà nghiên cứu|父は大学の研究者です。|Bố tôi là nhà nghiên cứu ở đại học.
家族|かぞく|GIA TỘC|Gia đình|家族は4人です。|Gia đình tôi có 4 người.
両親|りょうしん|LƯỠNG THÂN|Bố mẹ, cha mẹ|両親はダナンに住んでいます。|Bố mẹ tôi đang sống ở Đà Nẵng.
父|ちち|PHỤ|Bố (của mình)|父は50歳です。|Bố tôi 50 tuổi.
お父さん|おとうさん|PHỤ|Bố (của người khác / gọi bố)|お父さんはお元気ですか。|Bố của bạn có khỏe không?
母|はは|MẪU|Mẹ (của mình)|母は料理が上手です。|Mẹ tôi nấu ăn rất giỏi.
お母さん|おかあさん|MẪU|Mẹ (của người khác / gọi mẹ)|お母さんにプレゼントを買いました。|Tôi đã mua quà cho mẹ.
兄|あに|HUYNH|Anh trai (của mình)|兄は東京で働いています。|Anh trai tôi đang làm việc ở Tokyo.
お兄さん|おにいさん|HUYNH|Anh trai (của người khác / gọi anh)|お兄さんは何歳ですか。|Anh trai bạn bao nhiêu tuổi?
姉|あね|TỶ|Chị gái (của mình)|姉は結婚しています。|Chị gái tôi đã kết hôn rồi.
お姉さん|おねえさん|TỶ|Chị gái (của người khác / gọi chị)|お姉さんはとても綺麗です。|Chị gái bạn rất xinh đẹp.
弟|おとうと|ĐỆ|Em trai (của mình)|弟は高校生です。|Em trai tôi là học sinh cấp 3.
妹|いもうと|MUỘI|Em gái (của mình)|妹は音楽が好きです。|Em gái tôi thích âm nhạc.
子ども|こども|TỬ|Trẻ em, con cái|公園で子どもが遊んでいます。|Trẻ em đang chơi ở công viên.
男の人|おとこのひと|NAM NHÂN|Người đàn ông|あの背が高い男の人は誰ですか。|Người đàn ông cao kia là ai vậy?
女の人|おんなのひと|NỮ NHÂN|Người phụ nữ|受付に女の人がいます。|Ở quầy lễ tân có một người phụ nữ.
男の子|おとこのこ|NAM TỬ|Bé trai|男の子が走っています。|Cậu bé đang chạy.
女の子|おんなのこ|NỮ TỬ|Bé gái|可愛い女の子ですね。|Cô bé dễ thương quá nhỉ.
友達|ともだち|HỮU ĐẠT|Bạn bè|日曜日友達と映画を見ます。|Chủ nhật tôi xem phim cùng bạn.
外国人|がいこくじん|NGOẠI QUỐC NHÂN|Người nước ngoài|この町には外国人が多いです。|Thị trấn này có nhiều người nước ngoài.
日本人|にほんじん|NHẬT BẢN NHÂN|Người Nhật Bản|日本人はとても親切です。|Người Nhật rất thân thiện.
ベトナム人|ベトナムじん|NHÂN|Người Việt Nam|私はベトナム人です。|Tôi là người Việt Nam.
誰|だれ|THÙY|Ai (lịch sự: どなた)|あの人は誰ですか。|Người kia là ai?
祖父|そふ|TỔ PHỤ|Ông nội/ngoại (của mình)|祖父は80歳です。|Ông tôi 80 tuổi.
おじいさん|おじいさん||Ông (người khác / gọi ông)|おじいさんは元気ですか。|Ông của bạn có khỏe không?
祖母|そぼ|TỔ MẪU|Bà nội/ngoại (của mình)|祖母は料理が得意です。|Bà tôi nấu ăn rất giỏi.
おばあさん|おばあさん||Bà (người khác / gọi bà)|おばあさんに手紙を書きます。|Tôi viết thư cho bà.
おじさん|おじさん||Chú, bác, cậu|おじさんは東京に住んでいます。|Chú tôi sống ở Tokyo.
おばさん|おばさん||Cô, dì, bác gái|おばさんに会いました。|Tôi đã gặp cô.
兄弟|きょうだい|HUYNH ĐỆ|Anh chị em|兄弟は何人いますか。|Bạn có mấy anh chị em?
夫婦|ふうふ|PHU PHỤ|Vợ chồng|仲がいい夫婦ですね。|Cặp vợ chồng hòa thuận nhỉ.
夫|おっと|PHU|Chồng (của mình)|夫は会社員です。|Chồng tôi là nhân viên công ty.
妻|つま|THÊ|Vợ (của mình)|妻と買い物に行きます。|Tôi đi mua sắm cùng vợ.
ご主人|ごしゅじん|CHỦ NHÂN|Chồng (của người khác)|ご主人はお仕事ですか。|Chồng chị đang đi làm ạ?
奥さん|おくさん|ÁO|Vợ (của người khác)|奥さんによろしくお伝えください。|Cho tôi gửi lời hỏi thăm tới vợ anh.
赤ちゃん|あかちゃん|XÍCH|Em bé sơ sinh|可愛い赤ちゃんですね。|Em bé dễ thương quá nhỉ.
大人|おとな|ĐẠI NHÂN|Người lớn|大人になっても勉強します。|Dù trưởng thành rồi vẫn tiếp tục học.
人々|ひとびと|NHÂN NHÂN|Mọi người, người dân|町の人々は親切です。|Người dân thị trấn rất thân thiện.
お客様|おきゃくさま|KHÁCH DẠNG|Khách hàng, vị khách|お客様が来ました。|Khách hàng đã tới.
店員|てんいん|ĐIẾM VIÊN|Nhân viên cửa hàng|店員に値段を聞きます。|Hỏi giá nhân viên cửa hàng.
駅員|えきいん|DỊCH VIÊN|Nhân viên nhà ga|駅員に切符を見せます。|Đưa vé cho nhân viên nhà ga xem.
運転手|うんてんしゅ|VẬN CHUYỂN THỦ|Tài xế, người lái xe|バスの運転手さんは親切です。|Bác tài xế xe buýt rất tốt bụng.
警官|けいかん|CẢNH QUAN|Cảnh sát|警官に道を尋ねます。|Hỏi đường chú cảnh sát.
#Thời gian & Lịch biểu
今|いま|KIM|Bây giờ|今何時ですか。|Bây giờ là mấy giờ?
今日|きょう|KIM NHẬT|Hôm nay|今日はいい天気ですね。|Hôm nay thời tiết đẹp nhỉ.
昨日|きのう|TẠC NHẬT|Hôm qua|昨日は雨でした。|Hôm qua trời đã mưa.
明日|あした|MINH NHẬT|Ngày mai|明日また会いましょう。|Ngày mai chúng ta gặp lại nhé.
一昨日|おととい|NHẤT TẠC NHẬT|Hôm kia|一昨日東京へ来ました。|Tôi đã đến Tokyo vào hôm kia.
明後日|あさって|MINH HẬU NHẬT|Ngày kia|明後日は日曜日です。|Ngày kia là Chủ nhật.
朝|あさ|TRIỀU|Buổi sáng|毎朝6時に起きます。|Mỗi sáng tôi dậy lúc 6 giờ.
昼|ひる|TRÚ|Buổi trưa|昼ごはんを食べに行きましょう。|Chúng ta đi ăn cơm trưa thôi.
夜|よる|DẠ|Buổi tối, ban đêm|夜は静かです。|Ban đêm thật yên tĩnh.
今朝|けさ|KIM TRIỀU|Sáng nay|今朝パンを食べました。|Sáng nay tôi đã ăn bánh mì.
今晩|こんばん|KIM VÃN|Tối nay|今晩テレビを見ます。|Tối nay tôi sẽ xem tivi.
毎日|まいにち|MỖI NHẬT|Mỗi ngày, hàng ngày|毎日日本語を勉強します。|Mỗi ngày tôi đều học tiếng Nhật.
毎朝|まいあさ|MỖI TRIỀU|Mỗi sáng|毎朝コーヒーを飲みます。|Mỗi sáng tôi uống cà phê.
毎晩|まいばん|MỖI VÃN|Mỗi tối|毎晩11時に寝ます。|Mỗi tối tôi ngủ lúc 11 giờ.
毎週|まいしゅう|MỖI CHU|Mỗi tuần|毎週木曜日にサッカーをします。|Mỗi thứ Năm tôi đều đá bóng.
毎月|まいつき|MỖI NGUYỆT|Mỗi tháng|毎月本を3冊読みます。|Mỗi tháng tôi đọc 3 quyển sách.
毎年|まいとし|MỖI NIÊN|Mỗi năm|毎年日本へ旅行に行きます。|Mỗi năm tôi đều đi du lịch Nhật.
今週|こんしゅう|KIM CHU|Tuần này|今週は忙しいです。|Tuần này tôi bận.
先週|せんしゅう|TIÊN CHU|Tuần trước|先週テストがありました。|Tuần trước có bài kiểm tra.
来週|らいしゅう|LAI CHU|Tuần sau|来週の土曜日は暇です。|Thứ Bảy tuần sau tôi rảnh.
今月|こんげつ|KIM NGUYỆT|Tháng này|今月は出費が多いです。|Tháng này chi tiêu nhiều.
先月|せんげつ|TIÊN NGUYỆT|Tháng trước|先月新しいパソコンを買いました。|Tháng trước tôi mua máy tính mới.
来月|らいげつ|LAI NGUYỆT|Tháng sau|来月試験があります。|Tháng sau có kỳ thi.
今年|ことし|KIM NIÊN|Năm nay|今年は2026年です。|Năm nay là năm 2026.
去年|きょねん|KHỨ NIÊN|Năm ngoái|去年大学を卒業しました。|Năm ngoái tôi đã tốt nghiệp đại học.
来年|らいねん|LAI NIÊN|Năm sau|来年日本へ行く予定です。|Năm sau tôi dự định đi Nhật.
午前|ごぜん|NGỌ TIỀN|Buổi sáng (AM)|午前9時から会議があります。|Từ 9 giờ sáng có cuộc họp.
午後|ごご|NGỌ HẬU|Buổi chiều (PM)|午後3時にお茶を飲みます。|3 giờ chiều tôi uống trà.
曜日|ようび|DIỆU NHẬT|Thứ trong tuần|今日は何曜日ですか。|Hôm nay là thứ mấy?
月曜日|げつようび|NGUYỆT DIỆU NHẬT|Thứ Hai|月曜日から仕事が始まります。|Công việc bắt đầu từ thứ Hai.
火曜日|かようび|HỎA DIỆU NHẬT|Thứ Ba|火曜日に日本語の授業があります。|Thứ Ba có giờ học tiếng Nhật.
水曜日|すいようび|THỦY DIỆU NHẬT|Thứ Tư|水曜日は図書館へ行きます。|Thứ Tư tôi đi thư viện.
木曜日|もくようび|MỘC DIỆU NHẬT|Thứ Năm|木曜日の夜にサッカーをします。|Tối thứ Năm tôi đi đá bóng.
金曜日|きんようび|KIM DIỆU NHẬT|Thứ Sáu|金曜日の夜は映画を見ます。|Tối thứ Sáu tôi xem phim.
土曜日|どようび|THỔ DIỆU NHẬT|Thứ Bảy|土曜日は休みです。|Thứ Bảy được nghỉ.
日曜日|にちようび|NHẬT DIỆU NHẬT|Chủ Nhật|日曜日に買い物に行きます。|Chủ Nhật tôi đi mua sắm.
時間|じかん|THỜI GIAN|Thời gian, tiếng đồng hồ|時間がありません。|Tôi không có thời gian.
誕生日|たんじょうび|ĐẢN SINH NHẬT|Ngày sinh nhật|誕生日は11月25日です。|Sinh nhật của tôi là ngày 25 tháng 11.
休み|やすみ|HƯU|Ngày nghỉ, giải lao|明日は会社の休みです。|Ngày mai là ngày nghỉ của công ty.
昼休み|ひるやすみ|TRÚ HƯU|Giờ nghỉ trưa|昼休みは12時から1時までです。|Giờ nghỉ trưa từ 12 giờ đến 1 giờ.
平日|へいじつ|BÌNH NHẬT|Ngày thường|平日は仕事をします。|Ngày thường tôi đi làm.
週末|しゅうまつ|CHU MẠT|Cuối tuần|週末はゆっくり休みます。|Cuối tuần tôi nghỉ ngơi thư giãn.
休日|きゅうじつ|HƯU NHẬT|Ngày lễ, ngày nghỉ|明日は休日です。|Ngày mai là ngày nghỉ lễ.
祝日|しゅくじつ|CHÚC NHẬT|Ngày quốc lễ|日本には祝日がたくさんあります。|Ở Nhật có nhiều ngày lễ.
最初|さいしょ|TỐI SƠ|Đầu tiên, ban đầu|最初は難しかったです。|Ban đầu thì rất khó.
最後|さいご|TỐI HẬU|Cuối cùng, sau chót|最後まで頑張ります。|Tôi sẽ cố gắng đến cùng.
次|つぎ|THỨ|Tiếp theo, kế tiếp|次の駅で降ります。|Xuống ở ga tiếp theo.
頃|ころ|KHOẢNH|Khoảng, tầm (thời gian)|6時頃に帰ります。|Khoảng 6 giờ tôi về.
先|さき|TIÊN|Trước, phía trước|お先にどうぞ。|Mời bạn đi trước.
後|あと|HẬU|Sau, phía sau|後で電話します。|Tôi sẽ gọi điện sau.
途中|とちゅう|ĐỒ TRUNG|Giữa đường, trên đường đi|学校の途中で友達に会いました。|Trên đường đi học tôi gặp bạn.
急に|きゅうに|CẤP|Đột ngột, bỗng dưng|急に雨が降りました。|Trời đột ngột đổ mưa.
#Số đếm & Thời gian
一月|いちがつ|NHẤT NGUYỆT|Tháng Một|一月は寒いです。|Tháng Một trời lạnh.
二月|にがつ|NHỊ NGUYỆT|Tháng Hai|二月に雪が降ります。|Tháng Hai có tuyết rơi.
三月|さんがつ|TAM NGUYỆT|Tháng Ba|三月に卒業します。|Tốt nghiệp vào tháng Ba.
四月|しがつ|TỨ NGUYỆT|Tháng Tư|四月に新学期が始まります。|Học kỳ mới bắt đầu vào tháng Tư.
五月|ごがつ|NGŨ NGUYỆT|Tháng Năm|五月は暖かいですね。|Tháng Năm ấm áp nhỉ.
六月|ろくがつ|LỤC NGUYỆT|Tháng Sáu|六月は雨が多いです。|Tháng Sáu mưa nhiều.
七月|しちがつ|THẤT NGUYỆT|Tháng Bảy|七月に試験があります。|Tháng Bảy có kỳ thi.
八月|はちがつ|BÁT NGUYỆT|Tháng Tám|八月は夏休みです。|Tháng Tám là kỳ nghỉ hè.
九月|くがつ|CỬU NGUYỆT|Tháng Chín|九月になっても暑いです。|Sang tháng Chín rồi mà vẫn nóng.
十月|じゅうがつ|THẬP NGUYỆT|Tháng Mười|十月は秋です。|Tháng Mười là mùa thu.
十一月|じゅういちがつ|THẬP NHẤT NGUYỆT|Tháng Mười Một|誕生日は十一月です。|Sinh nhật tôi vào tháng Mười Một.
十二月|じゅうにがつ|THẬP NHỊ NGUYỆT|Tháng Mười Hai|十二月は忙しいです。|Tháng Mười Hai bận rộn.
半|はん|BÁN|Rưỡi, một nửa|今、三時半です。|Bây giờ là 3 giờ rưỡi.
分|ふん / ぷん|PHÂN|Phút|十分待ってください。|Hãy đợi 10 phút.
週間|しゅうかん|CHU GIAN|Tuần lễ (khoảng thời gian)|一週間旅行に行きます。|Tôi đi du lịch 1 tuần.
か月|かげつ|NGUYỆT|Tháng (khoảng thời gian)|三か月日本にいました。|Tôi đã ở Nhật 3 tháng.
年間|ねんかん|NIÊN GIAN|Năm (khoảng thời gian)|一年間日本語を勉強しました。|Tôi đã học tiếng Nhật 1 năm.
百|ひゃく|BÁCH|Một trăm|百円ショップへ行きます。|Đi cửa hàng đồng giá 100 yên.
千|せん|THIÊN|Một nghìn|この本は千円です。|Quyển sách này giá 1.000 yên.
万|まん|VẠN|Mười nghìn (1 vạn)|一万円持っています。|Tôi có 10.000 yên.
零 / ゼロ|れい / ゼロ|LINH|Số không|ゼロから始めます。|Bắt đầu từ con số không.
番|ばん|PHIÊN|Số thứ tự|一番後ろに座ります。|Ngồi ở hàng ghế sau cùng.
番号|ばんごう|PHIÊN HIỆU|Số hiệu, con số|部屋の番号は何番ですか。|Số phòng là số mấy vậy?
半分|はんぶん|BÁN PHÂN|Một nửa|ケーキを半分食べました。|Tôi đã ăn một nửa chiếc bánh.
#Số đếm & Lượng từ
一つ|ひとつ|NHẤT|Một cái|りんごを一つください。|Cho tôi xin một quả táo.
二つ|ふたつ|NHỊ|Hai cái|みかんを二つ食べました。|Tôi đã ăn hai quả quýt.
三つ|みっつ|TAM|Ba cái|椅子が三つあります。|Có ba cái ghế.
四つ|よっつ|TỨ|Bốn cái|ケーキを四つ買いました。|Tôi mua bốn cái bánh.
五つ|いつつ|NGŨ|Năm cái|箱が五つあります。|Có năm cái hộp.
六つ|むっつ|LỤC|Sáu cái|卵を六つ買います。|Tôi mua sáu quả trứng.
七つ|ななつ|THẤT|Bảy cái|コップが七つあります。|Có bảy cái cốc.
八つ|やっつ|BÁT|Tám cái|りんごが八つあります。|Có tám quả táo.
九つ|ここのつ|CỬU|Chín cái|紙を九つに切ります。|Cắt giấy làm chín phần.
十|とお|THẬP|Mười cái|全部で十あります。|Tổng cộng có mười cái.
一人|ひとり|NHẤT NHÂN|Một người|一人で行きます。|Tôi đi một mình.
二人|ふたり|NHỊ NHÂN|Hai người|二人で食事します。|Hai người dùng bữa cùng nhau.
三人|さんにん|TAM NHÂN|3 người|家族は三人です。|Gia đình có 3 người.
四人|よにん|TỨ NHÂN|4 người|学生が四人来ました。|4 học sinh đã đến.
一日|ついたち|NHẤT NHẬT|Ngày mùng 1|四月一日に入学します。|Nhập học vào ngày mùng 1 tháng 4.
二日|ふつか|NHỊ NHẬT|Ngày mùng 2 / 2 ngày|二日間休みます。|Tôi nghỉ 2 ngày.
三日|みっか|TAM NHẬT|Ngày mùng 3 / 3 ngày|三日前に帰国しました。|Tôi về nước cách đây 3 ngày.
四日|よっか|TỨ NHẬT|Ngày mùng 4 / 4 ngày|四日に会いましょう。|Gặp nhau vào ngày mùng 4 nhé.
五日|いつか|NGŨ NHẬT|Ngày mùng 5 / 5 ngày|五月五日は子どもの日です。|Mùng 5 tháng 5 là ngày Thiếu nhi.
六日|むいか|LỤC NHẬT|Ngày mùng 6 / 6 ngày|六日に出発します。|Khởi hành vào ngày mùng 6.
七日|なのか|THẤT NHẬT|Ngày mùng 7 / 7 ngày|一週間は七日です。|Một tuần có 7 ngày.
八日|ようか|BÁT NHẬT|Ngày mùng 8 / 8 ngày|八日に試験があります。|Ngày mùng 8 có kỳ thi.
九日|ここのか|CỬU NHẬT|Ngày mùng 9 / 9 ngày|九日まで待ってください。|Hãy đợi đến ngày mùng 9.
十日|とおか|THẬP NHẬT|Ngày mùng 10 / 10 ngày|十日に給料が出ます。|Ngày mùng 10 có lương.
二十日|はつか|NHỊ THẬP NHẬT|Ngày 20 / 20 ngày|二十日に帰ります。|Ngày 20 tôi sẽ về.
二十歳|はたち|NHỊ THẬP TUẾ|20 tuổi|弟は今年二十歳になります。|Em trai tôi năm nay tròn 20 tuổi.
一台|いちだい|NHẤT ĐÀI|1 chiếc (xe, máy móc)|車が一台あります。|Có 1 chiếc ô tô.
一枚|いちまい|NHẤT MAI|1 tờ, 1 cái (vật mỏng)|紙を一枚ください。|Cho tôi xin 1 tờ giấy.
一本|いっぽん|NHẤT BẢN|1 cây, 1 chai (vật dài)|ペンを一本買いました。|Tôi đã mua 1 cây bút.
一冊|いっさつ|NHẤT SÁCH|1 quyển (sách, vở)|本を一冊読みました。|Tôi đã đọc 1 quyển sách.
一杯|いっぱい|NHẤT BÔI|1 cốc, 1 chén|コーヒーを一杯飲みます。|Uống 1 tách cà phê.
一匹|いっぴき|NHẤT THẤT|1 con (động vật nhỏ)|犬が一匹います。|Có 1 con chó.
一回|いっかい|NHẤT HỒI|1 lần|日本へ一回行ったことがあります。|Tôi đã từng đi Nhật 1 lần.
一階|いっかい|NHẤT GIAI|Tầng 1|食堂は一階にあります。|Nhà ăn ở tầng 1.
一歳|いっさい|NHẤT TUẾ|1 tuổi|弟の子供は一歳です。|Con của em trai tôi 1 tuổi.
何人|なんにん|HÀ NHÂN|Mấy người|クラスに何人いますか。|Trong lớp có mấy người?
何枚|なんまい|HÀ MAI|Mấy tờ/cái|写真を何枚撮りましたか。|Bạn đã chụp mấy tấm ảnh?
何本|なんぼん|HÀ BẢN|Mấy cây/chai|傘が何本ありますか。|Có mấy cái ô?
何冊|なんさつ|HÀ SÁCH|Mấy quyển|ノートを何冊買いましたか。|Bạn đã mua mấy quyển vở?
何回|なんかい|HÀ HỒI|Mấy lần|週に何回運動しますか。|Một tuần bạn tập thể dục mấy lần?
何階|なんがい|HÀ GIAI|Tầng mấy|会議室は何階ですか。|Phòng họp ở tầng mấy?
何歳|なんさい|HÀ TUẾ|Mấy tuổi|おいくつですか / 何歳ですか。|Bạn bao nhiêu tuổi?
#Vị trí & Phương hướng
東|ひがし|ĐÔNG|Phía Đông|太陽は東から昇ります。|Mặt trời mọc ở hướng Đông.
西|にし|TÂY|Phía Tây|太陽は西に沈みます。|Mặt trời lặn ở hướng Tây.
南|みなみ|NAM|Phía Nam|南の島へ旅行します。|Du lịch đến hòn đảo phía Nam.
北|きた|BẮC|Phía Bắc|北の地方は寒いです。|Vùng phía Bắc trời lạnh.
右側|みぎがわ|HỮU TRẮC|Phía bên phải|道の右側を歩きます。|Đi bộ phía bên phải đường.
左側|ひだりがわ|TẢ TRẮC|Phía bên trái|駅の左側に銀行があります。|Bên trái nhà ga có ngân hàng.
向こう|むこう|HƯỚNG|Phía bên kia, đối diện|川の向こうに山が見えます。|Bên kia sông nhìn thấy ngọn núi.
そば|そば||Ngay bên cạnh|駅のそばにカフェがあります。|Ngay cạnh nhà ga có quán cà phê.
横|よこ|HOÀNH|Bên ngang, bên cạnh|テレビの横に花瓶があります。|Bên cạnh tivi có lọ hoa.
縦|たて|TUNG|Chiều dọc|縦に線を引きます。|Kẻ đường thẳng đứng.
斜め|ななめ|TÀ|Đường chéo, nghiêng|斜め前にコンビニがあります。|Chếch phía trước có cửa hàng tiện lợi.
真ん中|まんなか|CHÂN TRUNG|Chính giữa|部屋の真ん中に机があります。|Chính giữa phòng có cái bàn.
隅|すみ|NGUNG|Góc phòng, xó|部屋の隅に本棚があります。|Ở góc phòng có giá sách.
奥|おく|ÁO|Phía sâu bên trong|部屋の奥にトイレがあります。|Phía trong cùng của phòng có nhà vệ sinh.
手前|てまえ|THỦ TIỀN|Phía trước mặt, ngay đây|銀行の手前を曲がります。|Rẽ ở ngay trước ngân hàng.
#Địa điểm & Giao thông
学校|がっこう|HỌC HIỆU|Trường học|学校まで歩いて10分です。|Đi bộ đến trường mất 10 phút.
大学|だいがく|ĐẠI HỌC|Trường đại học|大学で建築を勉強しました。|Tôi đã học kiến trúc ở trường đại học.
教室|きょうしつ|GIÁO THẤT|Phòng học, lớp học|教室に誰もいません。|Trong phòng học không có ai.
図書館|としょかん|ĐỒ THƯ QUÁN|Thư viện|図書館で本を借ります。|Tôi mượn sách ở thư viện.
会社|かいしゃ|HỘI XÃ|Công ty|9時に会社へ行きます。|9 giờ tôi đến công ty.
事務所|じむしょ|SỰ VỤ SỞ|Văn phòng|事務所にパソコンがあります。|Trong văn phòng có máy tính.
銀行|ぎんこう|NGÂN HÀNH|Ngân hàng|銀行は3時に閉まります。|Ngân hàng đóng cửa lúc 3 giờ.
郵便局|ゆうびんきょく|BƯU TIỆN CỤC|Bưu điện|郵便局で切手を買います。|Tôi mua tem ở bưu điện.
病院|びょういん|BỆNH VIỆN|Bệnh viện|風邪を引いたので病院へ行きます。|Vì bị cảm nên tôi đi bệnh viện.
駅|えき|DỊCH|Nhà ga|駅の前で友達を待ちます。|Tôi đợi bạn ở trước nhà ga.
空港|くうこう|KHÔNG CẢNG|Sân bay|空港までバスで行きます。|Tôi đi đến sân bay bằng xe buýt.
店|みせ|ĐIẾM|Cửa hàng, tiệm|あの店はパンが美味しいです。|Cửa hàng kia bánh mì rất ngon.
本屋|ほんや|BẢN ỐC|Hiệu sách|駅前の本屋で辞書を買いました。|Tôi mua từ điển ở hiệu sách trước ga.
デパート|デパート||Trung tâm thương mại|デパートで服を買います。|Tôi mua quần áo ở trung tâm thương mại.
スーパー|スーパー||Siêu thị|スーパーで野菜と肉を買います。|Tôi mua rau và thịt ở siêu thị.
コンビニ|コンビニ||Cửa hàng tiện lợi|コンビニでお弁当を買います。|Tôi mua cơm hộp ở cửa hàng tiện lợi.
レストラン|レストラン||Nhà hàng|レストランで晩ごはんを食べます。|Tôi ăn tối ở nhà hàng.
喫茶店|きっさてん|KHIẾT TRÀ ĐIẾM|Quán cà phê|喫茶店でコーヒーを飲みます。|Tôi uống cà phê ở quán cà phê.
食堂|しょくどう|THỰC ĐƯỜNG|Nhà ăn, căng tin|大学の食堂は安いです。|Nhà ăn của trường đại học rất rẻ.
映画館|えいがかん|ÁNH HỌA QUÁN|Rạp chiếu phim|週末映画館へ行きます。|Cuối tuần tôi đi rạp chiếu phim.
公園|こうえん|CÔNG VIÊN|Công viên|公園を散歩します。|Tôi đi dạo ở công viên.
家|いえ / うち|GIA|Ngôi nhà, nhà|私の家は駅の近くです。|Nhà tôi ở gần nhà ga.
部屋|へや|BỘ ỐC|Căn phòng|私の部屋は2階にあります。|Phòng của tôi ở tầng 2.
台所|だいどころ|ĐÀI SỞ|Nhà bếp|母は台所で料理を作っています。|Mẹ đang nấu ăn ở nhà bếp.
トイレ / お手洗い|トイレ / おてあらい|THỦ TẨY|Nhà vệ sinh|すみません、トイレはどこですか。|Xin lỗi, nhà vệ sinh ở đâu ạ?
玄関|げんかん|HUYỀN QUAN|Lối vào cửa chính (nhà Nhật)|玄関で靴を脱ぎます。|Cởi giày ở lối vào cửa chính.
入口|いりぐち|NHẬP KHẨU|Lối vào|入口はあちらです。|Lối vào ở đằng kia.
出口|でぐち|XUẤT KHẨU|Lối ra|東口から出てください。|Hãy đi ra từ cửa Đông.
電車|でんしゃ|ĐIỆN XA|Tàu điện|毎日電車で通勤します。|Mỗi ngày tôi đi làm bằng tàu điện.
地下鉄|ちかてつ|ĐỊA HẠ THIẾT|Tàu điện ngầm|東京の地下鉄は便利です。|Tàu điện ngầm ở Tokyo rất tiện lợi.
新幹線|しんかんせん|TÂN CÁN TUYẾN|Tàu siêu tốc Shinkansen|新幹線で大阪へ行きます。|Tôi đi Osaka bằng tàu Shinkansen.
バス|バス||Xe buýt|バス停はどこですか。|Trạm xe buýt ở đâu vậy?
タクシー|タクシー||Xe taxi|急いでいますから、タクシーで行きます。|Vì đang vội nên tôi đi bằng taxi.
自転車|じてんしゃ|TỰ CHUYỂN XA|Xe đạp|自転車で学校へ通います。|Tôi đi học bằng xe đạp.
飛行機|ひこうき|PHI HÀNH CƠ|Máy bay|飛行機で日本へ行きます。|Tôi đi Nhật Bản bằng máy bay.
船|ふね|THUYỀN|Tàu thủy, thuyền|船で島へ渡ります。|Tôi đi sang đảo bằng tàu thủy.
上|うえ|THƯỢNG|Phía trên|机の上に本があります。|Trên bàn có quyển sách.
下|した|HẠ|Phía dưới|椅子の下に猫がいます。|Dưới ghế có con mèo.
前|まえ|TIỀN|Phía trước|駅前にコンビニがあります。|Trước nhà ga có cửa hàng tiện lợi.
後ろ|うしろ|HẬU|Phía sau|私の後ろに田中さんがいます。|Phía sau tôi là anh Tanaka.
右|みぎ|HỮU|Bên phải|次の角を右へ曲がってください。|Hãy rẽ phải ở góc đường tiếp theo.
左|ひだり|TẢ|Bên trái|銀行は郵便局の左にあります。|Ngân hàng ở bên trái bưu điện.
中|なか|TRUNG|Bên trong|かばんの中に財布があります。|Trong cặp có cái ví.
外|そと|NGOẠI|Bên ngoài|外は寒いです。|Bên ngoài trời lạnh.
隣|となり|LÂN|Bên cạnh|私の隣に友達が座っています。|Bạn tôi đang ngồi bên cạnh tôi.
近く|ちかく|CẬN|Gần, vùng lân cận|家の近くにスーパーがあります。|Gần nhà có siêu thị.
間|あいだ|GIAN|Ở giữa|銀行と郵便局の間に本屋があります。|Giữa ngân hàng và bưu điện có hiệu sách.
建物|たてもの|KIẾN VẬT|Tòa nhà, công trình|あの高い建物は何ですか。|Tòa nhà cao kia là gì vậy?
ビル|ビル||Tòa nhà cao tầng|駅前に新しいビルがあります。|Trước ga có tòa nhà mới.
屋上|おくじょう|ỐC THƯỢNG|Sân thượng, mái nhà|ビルの屋上から町を見ます。|Ngắm thành phố từ sân thượng tòa nhà.
地下|ちか|ĐỊA HẠ|Tầng hầm, dưới lòng đất|地下にレストランがあります。|Dưới tầng hầm có nhà hàng.
階|かい|GIAI|Tầng lầu|私の部屋は3階です。|Phòng tôi ở tầng 3.
入り口|いりぐち|NHẬP KHẨU|Lối vào, cổng vào|入り口はあそこです。|Lối vào ở đằng kia.
非常口|ひじょうぐち|PHI THƯỜNG KHẨU|Lối thoát hiểm|非常口の場所を確認します。|Xác nhận vị trí lối thoát hiểm.
お風呂|おふろ|PHONG LỮ|Bồn tắm, nhà tắm|毎日お風呂に入ります。|Mỗi ngày đều tắm bồn.
寝室|しんしつ|TẨM THẤT|Phòng ngủ|寝室で本を読みます。|Đọc sách trong phòng ngủ.
居間|いま|CƯ GIAN|Phòng khách|家族で居間に集まります。|Gia đình quây quần ở phòng khách.
壁|かべ|BÍCH|Bức tường|壁にカレンダーを掛けます。|Treo lịch lên tường.
天井|てんじょう|THIÊN TỈNH|Trần nhà|天井が高い部屋です。|Căn phòng có trần nhà cao.
床|ゆか|SÀNG|Sàn nhà|床を綺麗に拭きます。|Lau sạch sàn nhà.
屋根|やね|ỐC CĂN|Mái nhà|赤い屋根の家が見えます。|Nhìn thấy ngôi nhà mái đỏ.
門|もん|MÔN|Cái cổng|家の門を閉めます。|Đóng cổng nhà lại.
プール|プール||Bể bơi, hồ bơi|夏はプールで泳ぎます。|Mùa hè bơi ở bể bơi.
動物園|どうぶつえん|ĐỘNG VẬT VIÊN|Sở thú, vườn bách thú|日曜日に動物園へ行きます。|Chủ nhật đi sở thú.
美術館|びじゅつかん|MỸ THUẬT QUÁN|Bảo tàng mỹ thuật|美術館で絵を見ます。|Xem tranh ở bảo tàng mỹ thuật.
博物館|はくぶつかん|BÁC VẬT QUÁN|Bảo tàng|歴史博物館へ行きました。|Tôi đã đi bảo tàng lịch sử.
体育館|たいいくかん|THỂ DỤC QUÁN|Nhà thi đấu thể dục|体育館でバスケットボールをします。|Chơi bóng rổ ở nhà thi đấu.
郵便ポスト|ゆうびんポスト|BƯU TIỆN|Hòm thư bưu điện|ポストに手紙を入れます。|Bỏ thư vào hòm thư.
交番|こうばん|GIAO PHIÊN|Bốt cảnh sát|交番で地図をもらいます。|Xin bản đồ ở bốt cảnh sát.
#Đồ ăn & Mua sắm
食べ物|たべもの|THỰC VẬT|Đồ ăn, thức ăn|日本の食べ物は美味しいです。|Đồ ăn Nhật Bản rất ngon.
飲み物|のみもの|ẨM VẬT|Đồ uống|何か冷たい飲み物をください。|Cho tôi xin chút đồ uống lạnh.
ご飯|ごはん|PHẠN|Cơm, bữa ăn|朝ごはんを食べましたか。|Bạn đã ăn cơm sáng chưa?
パン|パン||Bánh mì|毎朝パンと卵を食べます。|Mỗi sáng tôi ăn bánh mì và trứng.
肉|にく|NHỤC|Thịt|私は肉より魚が好きです。|Tôi thích cá hơn thịt.
魚|さかな|NGƯ|Cá|新鮮な魚を買いました。|Tôi đã mua cá tươi.
野菜|やさい|DÃ THÁI|Rau củ|健康のために野菜を食べます。|Vì sức khỏe tôi ăn nhiều rau.
果物|くだもの|QUẢ VẬT|Trái cây, hoa quả|果物の中でりんごが一番好きです。|Trong các loại trái cây tôi thích táo nhất.
卵|たまご|NOÃN|Trứng|冷蔵庫に卵が5個あります。|Trong tủ lạnh có 5 quả trứng.
牛乳|ぎゅうにゅう|NGƯU NHŨ|Sữa bò|毎日牛乳を飲みます。|Mỗi ngày tôi uống sữa bò.
水|みず|THỦY|Nước lọc|水をもう一杯ください。|Cho tôi xin thêm một ly nước.
お茶|おちゃ|TRÀ|Trà xanh, trà|日本のお茶は香りがいいです。|Trà Nhật Bản có hương thơm rất dễ chịu.
紅茶|こうちゃ|HỒNG TRÀ|Hồng trà, trà đen|レモンティーは紅茶です。|Trà chanh là hồng trà.
コーヒー|コーヒー||Cà phê|ブラックコーヒーを飲みます。|Tôi uống cà phê đen.
ジュース|ジュース||Nước ép trái cây|オレンジジュースをください。|Cho tôi nước ép cam.
お酒|おさけ|TỬU|Rượu|お酒を飲みすぎないでください。|Xin đừng uống quá nhiều rượu.
ビール|ビール||Bia|仕事の後でビールを飲みます。|Sau giờ làm việc tôi uống bia.
りんご|りんご||Quả táo|りんごを3つ買いました。|Tôi đã mua 3 quả táo.
お金|おかね|KIM|Tiền bạc|お金がたくさん欲しいです。|Tôi muốn có nhiều tiền.
財布|さいふ|TÀI BỐ|Cái ví tiền|財布を忘れてしまいました。|Tôi lỡ để quên ví tiền mất rồi.
本|ほん|BẢN|Sách|毎日本を読みます。|Mỗi ngày tôi đều đọc sách.
辞書|じしょ|TỪ THƯ|Từ điển|スマホの辞書を使います。|Tôi dùng từ điển trên điện thoại.
新聞|しんぶん|TÂN VĂN|Báo giấy|父は毎朝新聞を読みます。|Bố tôi mỗi sáng đều đọc báo.
雑誌|ざっし|TẠP CHÍ|Tạp chí|ファッション雑誌を買いました。|Tôi đã mua tạp chí thời trang.
鉛筆|えんぴつ|DUYÊN BÚT|Bút chì|試験は鉛筆で書いてください。|Bài thi hãy viết bằng bút chì.
ボールペン|ボールペン||Bút bi|黒いボールペンを貸してください。|Hãy cho tôi mượn cây bút bi đen.
ノート|ノート||Quyển vở|新しい単語をノートに書きます。|Tôi viết từ mới vào vở.
紙|かみ|CHỈ|Giấy|白い紙を1枚ください。|Cho tôi xin 1 tờ giấy trắng.
手紙|てがみ|THỦ CHỈ|Bức thư|母に手紙を書きます。|Tôi viết thư cho mẹ.
切手|きって|THIẾT THỦ|Con tem|84円の切手を貼ります。|Tôi dán con tem 84 yên.
かばん|かばん||Cái cặp, túi xách|かばんの中に本が入っています。|Trong cặp có để sách.
傘|かさ|TẢN|Cái ô, cái dù|雨が降っていますから、傘を持っていきます。|Vì trời đang mưa nên tôi mang theo ô.
靴|くつ|NGOA|Đôi giày|新しい靴を買いました。|Tôi đã mua đôi giày mới.
靴下|くつした|NGOA HẠ|Đôi tất, vớ|靴下を履きます。|Tôi mang tất vào.
服|ふく|PHỤC|Quần áo|デパートで服を買います。|Tôi mua quần áo ở trung tâm thương mại.
シャツ|シャツ||Áo sơ mi|白いシャツを着ています。|Tôi đang mặc áo sơ mi trắng.
眼鏡|めがね|NHÃN KÍNH|Cái kính mắt|彼は眼鏡をかけています。|Anh ấy đang đeo kính.
時計|とけい|THỜI KẾ|Đồng hồ|この時計は父にもらいました。|Chiếc đồng hồ này tôi được bố tặng.
携帯電話|けいたいでんわ|HUỀ ĐỚI ĐIỆN THOẠI|Điện thoại di động|携帯電話を家に忘れました。|Tôi quên điện thoại di động ở nhà.
カメラ|カメラ||Máy ảnh|カメラで写真を撮ります。|Tôi chụp ảnh bằng máy ảnh.
パソコン|パソコン||Máy tính cá nhân|パソコンで図面を作ります。|Tôi vẽ bản vẽ bằng máy tính.
テレビ|テレビ||Tivi|夜テレビでニュースを見ます。|Tối tôi xem tin tức trên tivi.
机|つくえ|KỶ|Cái bàn|机の上にパソコンがあります。|Trên bàn có máy tính.
椅子|いす|Ỷ TỬ|Cái ghế|椅子に座ってください。|Xin mời ngồi xuống ghế.
鍵|かぎ|KIỆN|Chìa khóa|部屋の鍵を閉めました。|Tôi đã khóa cửa phòng.
お土産|おみやげ|THỔ SẢN|Quà lưu niệm|日本のお土産を買いました。|Tôi đã mua quà lưu niệm Nhật Bản.
荷物|にもつ|HÀ VẬT|Hành lý, đồ đạc|荷物が多いですね。手伝いましょうか。|Nhiều hành lý nhỉ. Tôi giúp bạn nhé?
おにぎり|おにぎり||Cơm nắm|コンビニでおにぎりを買います。|Mua cơm nắm ở cửa hàng tiện lợi.
味噌汁|みそしる|VỊ TĂNG TRẤP|Canh tương Miso|朝ごはんに味噌汁を飲みます。|Uống canh Miso vào bữa sáng.
サラダ|サラダ||Món rau trộn Salad|野菜サラダを食べます。|Ăn salad rau củ.
サンドイッチ|サンドイッチ||Bánh mì kẹp Sandwich|昼ごはんにサンドイッチを食べます。|Ăn bánh mì sandwich vào bữa trưa.
ハンバーガー|ハンバーガー||Bánh Hamburger|ハンバーガーとポテトを注文します。|Gọi bánh hamburger và khoai tây chiên.
ケーキ|ケーキ||Bánh kem, bánh ngọt|美味しいケーキを作ります。|Làm bánh kem ngon.
チョコレート|チョコレート||Sô-cô-la|チョコレートが大好きです。|Tôi rất thích sô-cô-la.
キャンディー|キャンディー||Kẹo cứng|甘いキャンディーを舐めます。|Ngậm viên kẹo ngọt.
ガム|ガム||Kẹo cao su|ガムを噛みます。|Nhai kẹo cao su.
お湯|おゆ|THANG|Nước nóng, nước sôi|お湯を沸かします。|Đun nước sôi.
氷|こおり|BĂNG|Nước đá|ジュースに氷を入れます。|Cho đá vào nước ép.
ワイン|ワイン||Rượu vang|赤いワインを飲みます。|Uống rượu vang đỏ.
日本酒|にほんしゅ|NHẬT BẢN TỬU|Rượu Sake Nhật Bản|父は日本酒が好きです。|Bố tôi thích rượu Sake Nhật.
焼酎|しょうちゅう|THIÊU TRỬU|Rượu Shochu|お湯割りで焼酎を飲みます。|Uống rượu Shochu pha nước nóng.
緑茶|りょくちゃ|LỤC TRÀ|Trà xanh|食事の後で緑茶を飲みます。|Uống trà xanh sau bữa ăn.
烏龍茶|うーろんちゃ|Ô LONG TRÀ|Trà Ô Long|冷たい烏龍茶をください。|Cho tôi trà Ô Long lạnh.
麦茶|むぎちゃ|MẠCH TRÀ|Trà lúa mạch|夏は麦茶をよく飲みます。|Mùa hè thường uống trà lúa mạch.
ミネラルウォーター|ミネラルウォーター||Nước khoáng|ミネラルウォーターを買います。|Mua nước khoáng.
レジ|レジ||Quầy thu ngân|レジでお金を払います。|Trả tiền ở quầy thu ngân.
レシート|レシート||Hóa đơn bán lẻ, biên lai|レシートをもらいます。|Nhận hóa đơn.
クレジットカード|クレジットカード||Thẻ tín dụng|クレジットカードで払えますか。|Có thể thanh toán bằng thẻ tín dụng không?
現金|げんきん|HIỆN KIM|Tiền mặt|現金で払います。|Thanh toán bằng tiền mặt.
小銭|こぜに|TIỂU TIỀN|Tiền lẻ, tiền xu|小銭がありません。|Tôi không có tiền lẻ.
百円玉|ひゃくえんだま|BÁCH VIÊN NGỌC|Đồng xu 100 yên|百円玉を2枚入れます。|Bỏ 2 đồng xu 100 yên vào.
千円札|せんえんさつ|THIÊN VIÊN TRÁT|Tờ tiền 1.000 yên|千円札で払います。|Trả bằng tờ 1.000 yên.
#Đồ vật & Đời sống
ラジオ|ラジオ||Đài phát thanh, radio|ラジオでニュースを聞きます。|Nghe tin tức trên đài.
ステレオ|ステレオ||Dàn âm thanh nổi|ステレオで音楽を聞きます。|Nghe nhạc bằng dàn âm thanh.
テープ|テープ||Băng dính, băng cassette|テープで箱を止めます。|Dán cố định hộp bằng băng dính.
フィルム|フィルム||Cuộn phim chụp ảnh|カメラにフィルムを入れます。|Lắp phim vào máy ảnh.
電池|でんち|ĐIỆN TRÌ|Cục pin|時計の電池が切れました。|Đồng hồ hết pin rồi.
電気スタンド|でんきスタンド|ĐIỆN KHÍ|Đèn bàn|電気スタンドをつけて勉強します。|Bật đèn bàn lên để học bài.
ストーブ|ストーブ||Lò sưởi|冬はストーブをつけます。|Mùa đông bật lò sưởi.
テーブル|テーブル||Bàn ăn, bàn tròn|テーブルの上に花があります。|Trên bàn có hoa.
本箱|ほんばこ|BẢN TƯƠNG|Tủ sách|本箱に本を入れます。|Xếp sách vào tủ sách.
箱|はこ|TƯƠNG|Cái hộp|小さい箱の中に指輪があります。|Trong chiếc hộp nhỏ có chiếc nhẫn.
かご|かご|LUNG|Cái giỏ, cái rổ|かごに果物を入れます。|Đựng trái cây vào giỏ.
袋|ふくろ|ĐẠI|Cái túi, bao bì|紙袋にパンを入れます。|Bỏ bánh mì vào túi giấy.
ひも|ひも|NỮU|Sợi dây|ひもで荷物を結びます。|Buộc hành lý bằng dây.
はさみ|はさみ||Cái kéo|はさみで紙を切ります。|Cắt giấy bằng kéo.
のり|のり||Hồ dán, keo dán|のりで切手を貼ります。|Dán tem bằng hồ dán.
定規|じょうぎ|ĐỊNH QUY|Thước kẻ|定規で真っ直ぐ線を引きます。|Kẻ đường thẳng bằng thước kẻ.
手帳|てちょう|THỦ TRƯỚNG|Sổ tay|手帳に予定を書きます。|Ghi lịch hẹn vào sổ tay.
名刺|めいし|DANH THÍCH|Danh thiếp|会社員と名刺を交換します。|Trao đổi danh thiếp với nhân viên công ty.
切符|きっぷ|THIẾT PHÙ|Vé tàu xe|自動販売機で切符を買います。|Mua vé ở máy bán tự động.
お釣り|おつり|ĐIẾU|Tiền thừa, tiền thối lại|お釣りをもらいます。|Nhận tiền thừa.
値段|ねだん|TRỊ ĐOẠN|Giá cả, giá tiền|この服の値段はいくらですか。|Giá của bộ quần áo này là bao nhiêu?
みんな|みんな||Mọi người, tất cả|みんな元気です。|Mọi người đều khỏe.
自分|じぶん|TỰ PHÂN|Bản thân mình|自分のことは自分でします。|Việc của mình thì tự mình làm.
他|ほか|THA|Khác, chỗ khác|他の店へ行きましょう。|Chúng ta đi cửa hàng khác nhé.
同じ|おなじ|ĐỒNG|Giống nhau, cùng|私たちは同じクラスです。|Chúng tôi học cùng lớp.
違う|ちがう|VI|Khác nhau, sai|答えが違います。|Đáp án sai rồi.
本当|ほんとう|BẢN ĐƯƠNG|Sự thật, thật sự|それは本当ですか。|Chuyện đó có thật không?
嘘|うそ|HƯ|Lời nói dối|嘘をついてはいけません。|Không được nói dối.
意味|いみ|Ý VỊ|Ý nghĩa|この漢字の意味は何ですか。|Ý nghĩa của chữ Hán này là gì?
用事|ようじ|DỤNG SỰ|Việc bận|午後から用事があります。|Từ chiều tôi có việc bận.
仕事|しごと|SĨ SỰ|Công việc|仕事は楽しいです。|Công việc rất vui.
お正月|おしょうがつ|CHÍNH NGUYỆT|Tết Nguyên Đán / Năm mới|お正月に国へ帰ります。|Tết tôi sẽ về nước.
夏休み|なつやすみ|HẠ HƯU|Kỳ nghỉ hè|夏休みに海へ行きます。|Nghỉ hè tôi đi biển.
冬休み|ふゆやすみ|ĐÔNG HƯU|Kỳ nghỉ đông|冬休みは2週間あります。|Kỳ nghỉ đông kéo dài 2 tuần.
春休み|はるやすみ|XUÂN HƯU|Kỳ nghỉ xuân|春休みに友達と旅行します。|Nghỉ xuân tôi đi du lịch với bạn.
結婚|けっこん|KẾT HÔN|Kết hôn|兄は去年結婚しました。|Anh trai tôi đã kết hôn năm ngoái.
旅行|りょこう|LỮ HÀNH|Du lịch|日本へ旅行に行きたいです。|Tôi muốn đi du lịch Nhật Bản.
散歩|さんぽ|TẢN BỘ|Đi dạo|犬と公園を散歩します。|Dắt chó đi dạo ở công viên.
買い物|かいもの|MÃI VẬT|Mua sắm|母と買い物に出かけます。|Tôi đi mua sắm cùng mẹ.
食事|しょくじ|THỰC SỰ|Bữa ăn, dùng bữa|家族と楽しく食事します。|Dùng bữa vui vẻ cùng gia đình.
練習|れんしゅう|LUYỆN TẬP|Luyện tập|毎日日本語を練習します。|Mỗi ngày đều luyện tập tiếng Nhật.
勉強|べんきょう|MIỄN CƯỜNG|Học tập|図書館で勉強します。|Học bài ở thư viện.
質問|しつもん|CHẤT VẤN|Câu hỏi|質問があれば手を挙げてください。|Nếu có câu hỏi hãy giơ tay.
答え|こたえ|ĐÁP|Câu trả lời|答えをノートに書きます。|Viết câu trả lời vào vở.
宿題|しゅくだい|TÚC ĐỀ|Bài tập về nhà|宿題を忘れました。|Tôi quên làm bài tập về nhà rồi.
作文|さくぶん|TÁC VĂN|Bài tập làm văn|夏休みの作文を書きます。|Viết bài văn về kỳ nghỉ hè.
試験|しけん|THÍ NGHIỆM|Kỳ thi|来週大切な試験があります。|Tuần sau có kỳ thi quan trọng.
授業|じゅぎょう|THỤ NGHIỆP|Giờ học|日本語の授業は面白いです。|Giờ học tiếng Nhật rất thú vị.
運動場|うんどうじょう|VẬN ĐỘNG TRƯỜNG|Sân vận động|運動場でサッカーをします。|Đá bóng ở sân vận động.
薬局|やっきょく|DƯỢC CỤC|Hiệu thuốc, nhà thuốc|薬局で風邪薬を買います。|Mua thuốc cảm ở hiệu thuốc.
大使館|たいしかん|ĐẠI SỨ QUÁN|Đại sứ quán|大使館へビザを取りに行きます。|Đến đại sứ quán để lấy visa.
警察署|けいさつしょ|CẢNH SÁT THỰ|Sở cảnh sát|警察署へ届け出ます。|Trình báo lên sở cảnh sát.
消防署|しょうぼうしょ|TIÊU PHÒNG THỰ|Trạm cứu hỏa|消防署の車が通ります。|Xe của trạm cứu hỏa đi qua.
港|みなと|CẢNG|Bến cảng|港に大きい船が止まっています。|Con tàu lớn đang neo đậu ở bến cảng.
自動車|じどうしゃ|TỰ ĐỘNG XA|Xe ô tô|父は自動車の会社で働いています。|Bố tôi làm việc ở công ty ô tô.
風|かぜ|PHONG|Gió|涼しい風が吹いています。|Gió mát đang thổi.
空|そら|KHÔNG|Bầu trời|青い空に白い雲が浮かんでいます。|Những đám mây trắng trôi trên bầu trời xanh.
雲|くも|VÂN|Đám mây|空に黒い雲があります。|Trên trời có đám mây đen.
海|うみ|HẢI|Biển|ダナンの海はとても綺麗です。|Biển Đà Nẵng rất đẹp.
山|やま|SƠN|Núi|日曜日に山へ登ります。|Chủ nhật tôi đi leo núi.
川|かわ|XUYÊN|Sông|川で魚を釣ります。|Câu cá ở sông.
池|いけ|TRÌ|Ao|庭に小さい池があります。|Trong vườn có cái ao nhỏ.
森|もり|SÂM|Rừng rậm|森の中に鳥がいます。|Trong rừng có chim.
林|はやし|LÂM|Rừng thưa|家の後ろに林があります。|Phía sau nhà có rừng cây thưa.
花|はな|HOA|Hoa|綺麗な花を飾ります。|Cắm những bông hoa đẹp.
木|き|MỘC|Cây|公園に大きい木があります。|Trong công viên có cây to.
草|くさ|THẢO|Cỏ|庭の草を抜きます。|Nhổ cỏ trong vườn.
葉|は|DIỆP|Lá cây|秋になると木の葉が赤くなります。|Đến mùa thu lá cây chuyển sang màu đỏ.
#Trang phục & Đồ dùng
ネクタイ|ネクタイ||Cà vạt|青いネクタイをします。|Thắt cà vạt xanh.
ワイシャツ|ワイシャツ||Áo sơ mi nam|白いワイシャツを着ます。|Mặc áo sơ mi trắng.
セーター|セーター||Áo len|暖かいセーターを買いました。|Mua áo len ấm.
ジャケット|ジャケット||Áo khoác vest ngắn|ジャケットを脱ぎます。|Cởi áo khoác.
ジーンズ|ジーンズ||Quần bò, quần jean|ジーンズを履いて出かけます。|Mặc quần jean đi chơi.
サンダル|サンダル||Dép xăng-đan|夏はサンダルを履きます。|Mùa hè đi dép xăng-đan.
スリッパ|スリッパ||Dép đi trong nhà|玄関でスリッパに履き替えます。|Đổi sang dép đi trong nhà ở cửa.
スニーカー|スニーカー||Giày thể thao|新しいスニーカーを買いました。|Tôi đã mua đôi giày thể thao mới.
革靴|かわぐつ|CÁCH NGOA|Giày da|会社へ革靴を履いて行きます。|Đi giày da đến công ty.
ハンカチ|ハンカチ||Khăn tay|ポケットにハンカチを入れます。|Bỏ khăn tay vào túi.
ティッシュ|ティッシュ||Khăn giấy|ティッシュを一枚ください。|Cho tôi xin một tờ khăn giấy.
指輪|ゆびわ|CHỈ LUÂN|Nhẫn đeo tay|綺麗な指輪をしていますね。|Bạn đeo chiếc nhẫn đẹp quá nhỉ.
ネックレス|ネックレス||Dây chuyền, vòng cổ|誕生日にネックレスをもらいました。|Sinh nhật tôi được tặng dây chuyền.
腕時計|うでどけい|OẢN THỜI KẾ|Đồng hồ đeo tay|腕時計を見て時間を確認します。|Nhìn đồng hồ đeo tay để xem giờ.
目覚まし時計|めざましどけい|MỤC GIÁC THỜI KẾ|Đồng hồ báo thức|目覚まし時計を6時にセットします。|Đặt đồng hồ báo thức lúc 6 giờ.
#Cơ thể & Sức khỏe
体|からだ|THỂ|Cơ thể, sức khỏe|お体に気をつけてください。|Xin hãy giữ gìn sức khỏe.
頭|あたま|ĐẦU|Cái đầu|頭が痛いです。|Tôi bị đau đầu.
風邪|かぜ|PHONG TÀ|Bệnh cảm cúm|風邪を引きました。|Tôi bị cảm cúm rồi.
熱|ねつ|NHIỆT|Cơn sốt|熱がありますから病院へ行きます。|Vì bị sốt nên tôi đi bệnh viện.
薬|くすり|DƯỢC|Thuốc|薬を飲んで早く寝ます。|Tôi uống thuốc rồi đi ngủ sớm.
首|くび|THỦ|Cổ|首が痛いです。|Tôi bị đau cổ.
肩|かた|KIÊN|Vai|肩が凝りました。|Tôi bị mỏi vai.
背中|せなか|BỐI TRUNG|Lưng|背中が痒いです。|Tôi bị ngứa lưng.
腰|こし|YÊU|Thắt lưng, hông|腰が痛くて歩けません。|Đau thắt lưng nên không đi bộ được.
胸|むね|HUNG|Ngực|胸がドキドキします。|Tim đập thình thịch.
指|ゆび|CHỈ|Ngón tay, ngón chân|指を切りました。|Tôi bị đứt tay.
爪|つめ|TRẢO|Móng tay, móng chân|爪を切ります。|Cắt móng tay.
髪|かみ|PHÁT|Tóc|髪を切りました。|Tôi đã cắt tóc.
ひげ|ひげ|TU|Râu|毎朝ひげを剃ります。|Mỗi sáng tôi cạo râu.
喉|のど|HẦU|Cổ họng|喉が痛いです。|Tôi bị đau họng.
胃|い|VỊ|Dạ dày|胃の調子が悪いです。|Dạ dày không được khỏe.
病気|びょうき|BỆNH KHÍ|Bệnh tật|病気が治りました。|Bệnh đã khỏi rồi.
怪我|けが|QUÁI NGÃ|Vết thương, chấn thương|サッカーをして怪我をしました。|Chơi bóng đá nên bị chấn thương.
注射|ちゅうしゃ|CHÚ XẠ|Tiêm, chích thuốc|病院で注射をしました。|Tôi đã tiêm thuốc ở bệnh viện.
体温計|たいおんけい|THỂ ÔN KẾ|Nhiệt kế đo thân nhiệt|体温計で熱を測ります。|Đo sốt bằng nhiệt kế.
マスク|マスク||Khẩu trang|風邪を引いたのでマスクをします。|Vì bị cảm nên tôi đeo khẩu trang.
#Thời tiết & Thiên nhiên
天気|てんき|THIÊN KHÍ|Thời tiết|明日の天気はどうですか。|Thời tiết ngày mai thế nào?
晴れ|はれ|TÌNH|Trời nắng, quang đãng|今日は晴れです。|Hôm nay trời nắng đẹp.
雨|あめ|VŨ|Mưa|雨が降っています。|Trời đang mưa.
雪|ゆき|TUYẾT|Tuyết|北海道は雪が多いです。|Hokkaido có nhiều tuyết.
曇り|くもり|ĐÀM|Trời nhiều mây, âm u|午後は曇りでしょう。|Buổi chiều trời có lẽ nhiều mây.
#Học tập & Giao tiếp
クラス|クラス||Lớp học|クラスに20人学生がいます。|Trong lớp có 20 học sinh.
受付|うけつけ|THỤ PHÓ|Quầy tiếp tân|受付で名前を書きます。|Viết tên ở quầy tiếp tân.
会議室|かいぎしつ|HỘI NGHỊ THẤT|Phòng họp|3階の会議室を使います。|Sử dụng phòng họp tầng 3.
寮|りょう|LIÊU|Ký túc xá|大学の寮に住んでいます。|Tôi đang sống ở ký túc xá đại học.
アパート|アパート||Khu nhà trọ, chung cư thấp tầng|駅に近いアパートを探します。|Tìm nhà trọ gần nhà ga.
マンション|マンション||Chung cư cao cấp|新しいマンションに引っ越します。|Chuyển đến chung cư mới.
一軒家|いっけんや|NHẤT HIÊN ỐC|Nhà riêng nguyên căn|庭付きの一軒家に住みたいです。|Tôi muốn sống ở nhà riêng có sân vườn.
問題|もんだい|VẤN ĐỀ|Câu hỏi thi, vấn đề|次の問題を読みます。|Đọc câu hỏi tiếp theo.
丸|まる|HOÀN|Dấu tròn (đúng)|正しい答えに丸をつけます。|Khoanh tròn vào đáp án đúng.
バツ|バツ||Dấu gạch chéo (sai)|間違えた答えにバツをつけます。|Đánh dấu chéo vào câu sai.
例|れい|LỆ|Ví dụ|例を見て書いてください。|Hãy nhìn ví dụ và viết theo.
復習|ふくしゅう|PHỤC TẬP|Ôn tập|家で復習します。|Ôn tập ở nhà.
予習|よしゅう|DỰ TẬP|Chuẩn bị bài mới|明日の授業の予習をします。|Chuẩn bị bài cho buổi học ngày mai.
発音|はつおん|PHÁT ÂM|Phát âm|発音に気をつけます。|Chú ý đến phát âm.
漢字|かんじ|HÁN TỰ|Chữ Hán|漢字を読む練習をします。|Luyện tập đọc chữ Hán.
仮名|かな|GIẢ DANH|Chữ Kana|仮名を振ります。|Ghi chú cách đọc Kana.
文章|ぶんしょう|VĂN CHƯƠNG|Đoạn văn, câu văn|短い文章を読みます。|Đọc đoạn văn ngắn.
日記|にっき|NHẬT KÝ|Nhật ký|毎日日本語で日記を書きます。|Mỗi ngày viết nhật ký bằng tiếng Nhật.
ニュース|ニュース||Tin tức, thời sự|朝のニュースを見ます。|Xem tin tức buổi sáng.
天気予報|てんきよほう|THIÊN KHÍ DỰ BÁO|Dự báo thời tiết|天気予報によると明日は雨です。|Theo dự báo thời tiết thì ngày mai mưa.
番組|ばんぐみ|PHIÊN TỔ|Chương trình truyền hình|好きなテレビ番組を見ます。|Xem chương trình tivi yêu thích.
ドラマ|ドラマ||Phim truyền hình|日本のドラマが面白いです。|Phim truyền hình Nhật rất hay.
アニメ|アニメ||Phim hoạt hình Anime|日本のアニメを見て日本語を勉強します。|Xem Anime Nhật để học tiếng Nhật.
漫画|まんが|MẠN HỌA|Truyện tranh Manga|漫画を読むのが好きです。|Tôi thích đọc truyện tranh.
小説|しょうせつ|TIỂU THUYẾT|Tiểu thuyết|日本の小説を読みます。|Đọc tiểu thuyết Nhật Bản.
インターネット|インターネット||Mạng Internet|インターネットで調べます。|Tìm kiếm trên Internet.
メール|メール||Thư điện tử, email|先生にメールを送ります。|Gửi email cho thầy giáo.
スマホ|スマホ||Điện thoại thông minh|スマホで音楽を聞きます。|Nghe nhạc bằng điện thoại thông minh.
アプリ|アプリ||Ứng dụng (App)|日本語のアプリで勉強します。|Học bằng ứng dụng tiếng Nhật.
写真|しゃしん|TẢ CHÂN|Bức ảnh|スマホで写真を撮ります。|Chụp ảnh bằng điện thoại.
アルバム|アルバム||Cuốn album ảnh|アルバムに写真を貼ります。|Dán ảnh vào album.
ゲーム|ゲーム||Trò chơi điện tử|友達とオンラインゲームをします。|Chơi game trực tuyến cùng bạn.
試合|しあい|THÍ HỢP|Trận đấu|サッカーの試合を見に行きます。|Đi xem trận đấu bóng đá.
勝つ|かつ|THẮNG|Chiến thắng|試合に勝ちました。|Đã thắng trận đấu.
負ける|まける|PHỤ|Thua cuộc|負けて悔しいです。|Thua cuộc nên thấy tiếc nuối.
応援|おうえん|ỨNG VIỆN|Cổ vũ, ủng hộ|チームを応援します。|Cổ vũ cho đội bóng.
優勝|ゆうしょう|ƯU THẮNG|Vô địch, giải nhất|大会で優勝しました。|Đã giành chức vô địch tại đại hội.
趣味|しゅみ|THÚ VỊ|Sở thích|趣味は写真を撮ることです。|Sở thích của tôi là chụp ảnh.
特技|とくぎ|ĐẶC KỸ|Sở trường, tài lẻ|特技は料理です。|Sở trường là nấu ăn.
将来|しょうらい|TƯƠNG LAI|Tương lai|将来の夢は何ですか。|Ước mơ tương lai của bạn là gì?
夢|ゆめ|MỘNG|Giấc mơ, ước mơ|日本へ行くのが夢です。|Ước mơ của tôi là được đi Nhật.
希望|きぼう|HY VỌNG|Hy vọng, nguyện vọng|希望の大学に入りました。|Tôi đã đỗ vào trường đại học nguyện vọng.
計画|けいかく|KẾ HOẠCH|Kế hoạch|週末の計画を立てます。|Lên kế hoạch cuối tuần.
約束|やくそく|ƯỚC THÚC|Lời hứa, cuộc hẹn|友達と約束があります。|Tôi có hẹn với bạn.
準備|じゅんび|CHUẨN BỊ|Sự chuẩn bị|明日の準備をします。|Chuẩn bị cho ngày mai.
出発|しゅっぱつ|XUẤT PHÁT|Khởi hành, xuất phát|朝8時に出発します。|Khởi hành lúc 8 giờ sáng.
到着|とうちゃく|ĐÁO TRƯỚC|Đến nơi, cập bến|空港に到着しました。|Đã đến sân bay.
案内|あんない|ÁN NỘI|Hướng dẫn|駅まで案内します。|Dẫn đường ra đến nhà ga.
思い出|おもいで|TƯ XUẤT|Kỷ niệm, hồi ức|楽しい思い出ができました。|Đã có những kỷ niệm thật vui.
笑顔|えがお|TIẾU NHAN|Nụ cười, khuôn mặt tươi cười|みんなの笑顔が素敵です。|Nụ cười của mọi người thật rạng rỡ.
幸せ|しあわせ|HẠNH|Hạnh phúc|毎日がとても幸せです。|Mỗi ngày đều vô cùng hạnh phúc.
健康|けんこう|KIỆN KHANG|Sức khỏe|健康のために運動します。|Tập thể dục vì sức khỏe.
安全|あんぜん|AN TOÀN|An toàn|安全に気をつけます。|Chú ý đến sự an toàn.
平和|へいわ|BÌNH HÒA|Hòa bình|世界の平和を願います。|Cầu chúc cho hòa bình thế giới.
自然|しぜん|TỰ NHIÊN|Thiên nhiên|自然が豊かな場所です。|Là nơi có thiên nhiên trù phú.
空気|くうき|KHÔNG KHÍ|Không khí|山の空気は綺麗です。|Không khí trên núi rất trong lành.
火|ひ|HỎA|Lửa|火に気をつけてください。|Hãy cẩn thận với lửa.
土|つち|THỔ|Đất|土に種を蒔きます。|Gieo hạt xuống đất.
石|いし|THẠCH|Đá, hòn đá|道に大きい石があります。|Trên đường có hòn đá to.
砂|すな|SA|Cát|砂浜を歩きます。|Đi bộ trên bãi cát.
島|しま|ĐẢO|Hòn đảo|船で小さい島へ行きます。|Đi thuyền ra hòn đảo nhỏ.
湖|みずうみ|HỒ|Cái hồ lớn|湖でボートに乗ります。|Đi thuyền trên hồ.
滝|たき|LUNG|Thác nước|有名な滝を見に行きます。|Đi ngắm thác nước nổi tiếng.
温泉|おんせん|ÔN TUYỀN|Suối nước nóng|冬は温泉に入りたいです。|Mùa đông tôi muốn ngâm mình trong suối nước nóng.
景色|けしき|CẢNH SẮC|Phong cảnh|山からの景色は最高です。|Phong cảnh nhìn từ trên núi thật tuyệt vời.
場所|ばしょ|TRƯỜNG SỞ|Địa điểm, nơi chốn|集合場所を確認します。|Xác nhận địa điểm tập trung.
住所|じゅうしょ|TRÚ SỞ|Địa chỉ nhà|新しい住所を知らせます。|Thông báo địa chỉ mới.
#Động từ N5
起きます|おきます|KHỞI|Thức dậy|毎朝6時半に起きます。|Mỗi sáng tôi dậy lúc 6 rưỡi.
寝ます|ねます|TẨM|Ngủ, đi ngủ|毎晩11時に寝ます。|Mỗi tối tôi đi ngủ lúc 11 giờ.
働きます|はたらきます|ĐỘNG|Làm việc|月曜日から金曜日まで働きます。|Tôi làm việc từ thứ Hai đến thứ Sáu.
休みます|やすみます|HƯU|Nghỉ ngơi, nghỉ học/làm|今日会社を休みます。|Hôm nay tôi xin nghỉ làm.
勉強します|べんきょうします|MIỄN CƯỜNG|Học tập|毎日2時間日本語を勉強します。|Mỗi ngày tôi học tiếng Nhật 2 tiếng.
終わります|おわります|CHUNG|Kết thúc, xong|仕事は5時に終わります。|Công việc kết thúc lúc 5 giờ.
行きます|いきます|HÀNH|Đi|明日京都へ行きます。|Ngày mai tôi đi Kyoto.
来ます|きます|LAI|Đến|友達が家へ来ます。|Bạn tôi sẽ đến nhà chơi.
帰ります|かえります|QUY|Trở về|6時にうちへ帰ります。|6 giờ tôi về nhà.
食べます|たべます|THỰC|Ăn|朝ごはんを食べます。|Tôi ăn bữa sáng.
飲みます|のみます|ẨM|Uống|毎朝コーヒーを飲みます。|Mỗi sáng tôi uống cà phê.
吸います|すいます|HẤP|Hút (thuốc lá)|ここでタバコを吸わないでください。|Xin đừng hút thuốc ở đây.
見ます|みます|KIẾN|Nhìn, xem|週末映画を見ます。|Cuối tuần tôi xem phim.
聞きます|ききます|VĂN|Nghe, hỏi|音楽を聞きます。|Tôi nghe nhạc.
読みます|よみます|ĐỘC|Đọc|寝る前に本を読みます。|Trước khi ngủ tôi đọc sách.
書きます|かきます|THƯ|Viết, vẽ|ノートに漢字を書きます。|Tôi viết chữ Hán vào vở.
買います|かいます|MÃI|Mua|スーパーで肉を買います。|Tôi mua thịt ở siêu thị.
撮ります|とります|TOÁT|Chụp (ảnh)|ここで写真を撮ってもいいですか。|Tôi chụp ảnh ở đây được không?
します|します||Làm, chơi|週末テニスをします。|Cuối tuần tôi chơi quần vợt.
会います|あいます|HỘI|Gặp gỡ|駅で友達に会います。|Tôi gặp bạn ở nhà ga.
切ります|きります|THIẾT|Cắt|はさみで紙を切ります。|Tôi cắt giấy bằng kéo.
送ります|おくります|TỐNG|Gửi đi, tiễn|家族に手紙を送ります。|Tôi gửi thư cho gia đình.
あげます|あげます||Tặng, cho|友達にプレゼントをあげます。|Tôi tặng quà cho bạn.
もらいます|もらいます||Nhận được|父に時計をもらいました。|Tôi được bố tặng đồng hồ.
貸します|かします|THẢI|Cho mượn|友達に傘を貸しました。|Tôi đã cho bạn mượn ô.
借ります|かります|TÁ|Mượn, vay|図書館で本を借ります。|Tôi mượn sách ở thư viện.
教えます|おしえます|GIÁO|Dạy, chỉ bảo|日本語を教えます。|Tôi dạy tiếng Nhật.
習います|ならいます|TẬP|Học (từ ai đó)|先生に日本語を習います。|Tôi học tiếng Nhật từ thầy giáo.
かけます|かけます||Gọi (điện thoại)|母に電話をかけます。|Tôi gọi điện thoại cho mẹ.
わかります|わかります|PHÂN|Hiểu, nắm rõ|日本語が少しわかります。|Tôi hiểu một chút tiếng Nhật.
あります|あります||Có (đồ vật/sự việc)|机の上にペンがあります。|Trên bàn có cây bút.
います|います||Có (người/động vật)|部屋に猫がいます。|Trong phòng có con mèo.
かかります|かかります||Mất, tốn (thời gian/tiền bạc)|家から駅まで15分かかります。|Từ nhà đến ga mất 15 phút.
遊びます|あそびます|DU|Vui chơi|公園で遊びます。|Tôi chơi ở công viên.
泳ぎます|およぎます|VỊNH|Bơi lội|海で泳ぎます。|Tôi bơi ở biển.
迎えます|むかえます|NGHÊNH|Đón tiếp|空港へ友達を迎えに行きます。|Tôi ra sân bay đón bạn.
疲れます|つかれます|BÌ|Mệt mỏi|今日はとても疲れました。|Hôm nay tôi mệt quá.
結婚します|けっこんします|KẾT HÔN|Kết hôn|来年結婚します。|Năm sau tôi sẽ kết hôn.
買い物します|かいものします|MÃI VẬT|Mua sắm|デパートで買い物します。|Tôi mua sắm ở trung tâm thương mại.
食事します|しょくじします|THỰC SỰ|Dùng bữa|レストランで食事します。|Tôi dùng bữa ở nhà hàng.
散歩します|さんぽします|TẢN BỘ|Đi dạo|毎朝公園を散歩します。|Mỗi sáng tôi đi dạo ở công viên.
つけます|つけます||Bật (điện, điều hòa)|暑いのでエアコンをつけます。|Vì nóng nên tôi bật điều hòa.
消します|けします|TIÊU|Tắt (điện), xóa|寝る前に電気を消します。|Trước khi ngủ tôi tắt điện.
開けます|あけます|KHAI|Mở (cửa)|窓を開けてください。|Hãy mở cửa sổ ra.
閉めます|しめます|BẾ|Đóng (cửa)|ドアを閉めてください。|Hãy đóng cửa lại.
急ぎます|いそぎます|CẤP|Vội vàng, gấp|時間がないので急ぎます。|Vì không có thời gian nên tôi vội.
待ちます|まちます|ĐÃI|Chờ đợi|ちょっと待ってください。|Xin hãy đợi một chút.
持ちます|もちます|TRÌ|Cầm, mang theo|パスポートを持っています。|Tôi có mang theo hộ chiếu.
取ります|とります|THỦ|Lấy|塩を取ってください。|Hãy lấy giúp tôi lọ muối.
手伝います|てつだいます|THỦ TRUYỀN|Giúp đỡ|母の料理を手伝います。|Tôi giúp mẹ nấu ăn.
呼びます|よびます|HÔ|Gọi (tên, taxi)|タクシーを呼びます。|Tôi gọi xe taxi.
話します|はなします|THOẠI|Nói chuyện|先生と話します。|Tôi nói chuyện với thầy giáo.
使います|つかいます|SỬ|Sử dụng|パソコンを使います。|Tôi sử dụng máy tính.
止めます|とめます|CHỈ|Dừng, đỗ (xe)|ここに車を止めないでください。|Xin đừng đỗ xe ở đây.
見せます|みせます|KIẾN|Cho xem|パスポートを見せてください。|Vui lòng cho tôi xem hộ chiếu.
座ります|すわります|TỌA|Ngồi xuống|どうぞ座ってください。|Xin mời ngồi xuống.
立ちます|たちます|LẬP|Đứng lên|席を立ちます。|Tôi đứng dậy khỏi chỗ ngồi.
入ります|はいります|NHẬP|Bước vào|喫茶店に入ります。|Tôi bước vào quán cà phê.
出ます|でます|XUẤT|Đi ra, rời khỏi|7時に家を出ます。|7 giờ tôi ra khỏi nhà.
降ります|ふります|GIÁNG|Rơi (mưa, tuyết)|雨が降っています。|Trời đang mưa.
コピーします|コピーします||Photo, sao chép|この書類をコピーします。|Tôi photo tài liệu này.
置きます|おきます|TRÍ|Đặt, để|机の上に鍵を置きます。|Tôi đặt chìa khóa lên bàn.
作ります|つくります|TÁC|Làm, chế tạo, nấu|晩ごはんを作ります。|Tôi nấu bữa tối.
売ります|うります|MẠI|Bán|この店で本を売っています。|Cửa hàng này có bán sách.
知ります|しります|TRI|Biết|彼の電話番号を知っていますか。|Bạn có biết số điện thoại của anh ấy không?
住みます|すみます|TRÚ|Sinh sống, cư trú|ダナンに住んでいます。|Tôi đang sống ở Đà Nẵng.
研究します|けんきゅうします|NGHIÊN CỨU|Nghiên cứu|大学で建築を研究しています。|Tôi đang nghiên cứu kiến trúc ở đại học.
乗ります|のります|THỪA|Lên xe, đi phương tiện|電車に乗ります。|Tôi lên tàu điện.
乗り換えます|のりかえます|THỪA HOÁN|Chuyển tàu, đổi xe|東京駅で地下鉄に乗り換えます。|Tôi chuyển sang tàu điện ngầm ở ga Tokyo.
浴びます|あびます|DỤC|Tắm (vòi sen)|毎朝シャワーを浴びます。|Mỗi sáng tôi tắm vòi sen.
入れます|いれます|NHẬP|Cho vào, bỏ vào|かばんに本を入れます。|Tôi bỏ sách vào cặp.
出します|だします|XUẤT|Lấy ra, nộp (bài), gửi (thư)|レポートを出します。|Tôi nộp báo cáo.
やめます|やめます||Nghỉ việc, từ bỏ|先月会社をやめました。|Tháng trước tôi đã nghỉ việc ở công ty.
押します|おします|ÁP|Ấn, bấm (nút)|このボタンを押してください。|Hãy bấm nút này.
覚えます|おぼえます|GIÁC|Ghi nhớ, thuộc|新しい漢字を覚えます。|Tôi học thuộc chữ Hán mới.
忘れます|わすれます|VONG|Quên|傘を忘れました。|Tôi quên mất cái ô.
なくします|なくします||Đánh mất|財布をなくしました。|Tôi đánh mất ví tiền rồi.
払います|はらいます|PHẤT|Trả tiền, thanh toán|レジでお金を払います。|Tôi trả tiền ở quầy thu ngân.
返します|かえします|PHẢN|Trả lại|図書館に本を返します。|Tôi trả sách cho thư viện.
出かけます|でかけます|XUẤT|Ra ngoài|これから出かけます。|Bây giờ tôi ra ngoài đây.
脱ぎます|ぬぎます|THOÁT|Cởi (quần áo, giày dép)|靴を脱いでください。|Xin hãy cởi giày ra.
心配します|しんぱいします|TÂM PHỐI|Lo lắng|心配しないでください。|Xin đừng lo lắng.
残業します|ざんぎょうします|TÀN NGHIỆP|Làm thêm giờ, tăng ca|毎日2時間残業します。|Mỗi ngày tôi tăng ca 2 tiếng.
出張します|しゅっちょうします|XUẤT TRƯƠNG|Đi công tác|来週東京へ出張します。|Tuần sau tôi đi công tác Tokyo.
洗います|あらいます|TẨY|Rửa, giặt|手を洗います。|Tôi rửa tay.
弾きます|ひきます|ĐÀN|Chơi (nhạc cụ)|ピアノを弾きます。|Tôi chơi đàn piano.
歌います|うたいます|CA|Hát|カラオケで歌います。|Tôi hát ở quán karaoke.
集めます|あつめます|TẬP|Sưu tầm, thu thập|切手を集めています。|Tôi đang sưu tầm tem.
捨てます|すてます|XẢ|Vứt bỏ|ゴミを捨てます。|Tôi vứt rác.
運転します|うんてんします|VẬN CHUYỂN|Lái xe|車を運転します。|Tôi lái ô tô.
予約します|よやくします|DỰ ƯỚC|Đặt trước (vé, phòng)|ホテルを予約します。|Tôi đặt trước khách sạn.
登ります|のぼります|ĐĂNG|Leo (núi)|富士山に登ります。|Tôi leo núi Phú Sĩ.
泊まります|とまります|BẠC|Trọ lại, ở qua đêm|ホテルに泊まります。|Tôi ở trọ tại khách sạn.
掃除します|そうじします|TẢO TRỪ|Dọn dẹp, vệ sinh|部屋を掃除します。|Tôi dọn dẹp phòng.
洗濯します|せんたくします|TẨY TRẠC|Giặt giũ|日曜日に洗濯します。|Tôi giặt đồ vào Chủ nhật.
練習します|れんしゅうします|LUYỆN TẬP|Luyện tập|毎日会話の練習をします。|Mỗi ngày tôi luyện tập hội thoại.
なります|なります||Trở nên, trở thành|医者になりたいです。|Tôi muốn trở thành bác sĩ.
調べます|しらべます|ĐIỀU|Tra cứu, tìm hiểu|インターネットで調べます。|Tôi tra cứu trên Internet.
直します|なおします|TRỰC|Sửa chữa, chỉnh sửa|間違いを直します。|Tôi sửa lại chỗ sai.
修理します|しゅうりします|TU LÝ|Sửa chữa (máy móc)|パソコンを修理します。|Tôi sửa chữa máy tính.
思います|おもいます|TƯ|Suy nghĩ, cho rằng|明日は晴れると思います。|Tôi nghĩ ngày mai trời sẽ nắng.
言います|いいます|NGÔN|Nói|もう一度言ってください。|Xin hãy nói lại một lần nữa.
勝ちます|かちます|THẮNG|Chiến thắng|試合に勝ちました。|Đã thắng trận đấu.
負けます|まけます|PHỤ|Thua cuộc|ゲームに負けました。|Tôi đã thua trò chơi.
役に立ちます|やくにたちます|DỊCH LẬP|Có ích, hữu dụng|この辞書はとても役に立ちます。|Cuốn từ điển này rất hữu ích.
動きます|うごきます|ĐỘNG|Chuyển động, hoạt động|この時計は動きません。|Chiếc đồng hồ này không chạy.
気をつけます|きをつけます|KHÍ|Chú ý, cẩn thận|車に気をつけてください。|Hãy cẩn thận xe cộ.
留学します|りゅうがくします|LƯU HỌC|Du học|来年日本へ留学します。|Năm sau tôi đi du học Nhật Bản.
着きます|つきます|TRƯỚC|Đến nơi|9時に東京に着きます。|9 giờ sẽ đến Tokyo.
#Động từ N5 mở rộng
開きます|あきます|KHAI|Mở (cửa tự mở)|銀行は9時に開きます。|Ngân hàng mở cửa lúc 9 giờ.
閉まります|しまります|BẾ|Đóng (cửa tự đóng)|デパートは8時に閉まります。|Trung tâm thương mại đóng cửa lúc 8 giờ.
始まります|はじまります|THỦY|Bắt đầu|映画は何時に始まりますか。|Phim bắt đầu lúc mấy giờ?
吹きます|ふきます|XÚY|Thổi (gió)|涼しい風が吹きます。|Gió mát thổi.
咲きます|さきます|TIẾU|Nở (hoa)|春に桜が咲きます。|Hoa anh đào nở vào mùa xuân.
鳴きます|なきます|MINH|Kêu, hót (chim, động vật)|朝、鳥が鳴きます。|Buổi sáng chim hót.
飛びます|とびます|PHI|Bay|空を飛行機が飛んでいます。|Máy bay đang bay trên bầu trời.
走ります|はしります|TẨU|Chạy|毎朝公園を走ります。|Mỗi sáng tôi chạy bộ ở công viên.
渇きます|かわきます|KHÁT|Khát (nước)|喉が渇きました。|Tôi khát nước rồi.
空きます|すきます|KHÔNG|Đói (bụng) / Vắng (xe)|お腹が空きました。|Tôi đói bụng rồi.
混みます|こみます|HỖN|Đông đúc, chật chội|朝の電車はいつも混んでいます。|Tàu điện buổi sáng lúc nào cũng đông.
晴れます|はれます|TÌNH|Trời nắng|明日は晴れると思います。|Tôi nghĩ ngày mai trời sẽ nắng.
曇ります|くもります|ĐÀM|Trời nhiều mây|午後は曇ります。|Buổi chiều trời nhiều mây.
消えます|きえます|TIÊU|Tắt (điện)|電気が消えました。|Đèn đã tắt rồi.
つきます|つきます||Bật sáng (điện)|部屋の電気がついています。|Đèn phòng đang bật.
磨きます|みがきます|MA|Đánh (răng), đánh bóng|寝る前に歯を磨きます。|Trước khi ngủ tôi đánh răng.
料理します|りょうりします|LIỆU LÝ|Nấu ăn|母は毎日料理します。|Mẹ tôi nấu ăn mỗi ngày.
質問します|しつもんします|CHẤT VẤN|Đặt câu hỏi|分からないことを質問します。|Hỏi những điều chưa hiểu.
答えます|こたえます|ĐÁP|Trả lời|先生の質問に答えます。|Trả lời câu hỏi của thầy giáo.
仕事します|しごとします|SĨ SỰ|Làm việc|夜8時まで仕事します。|Tôi làm việc đến 8 giờ tối.
旅行します|りょこうします|LỮ HÀNH|Đi du lịch|家族と旅行します。|Tôi đi du lịch cùng gia đình.
電話します|でんわします|ĐIỆN THOẠI|Gọi điện thoại|夜、友達に電話します。|Tối tôi gọi điện cho bạn.
差します|さします|SAI|Che (ô/dù)|雨が降っているので傘を差します。|Vì trời mưa nên tôi che ô.
締めます|しめます|ĐẾ|Thắt (cà vạt, dây an toàn)|ネクタイを締めます。|Thắt cà vạt.
並びます|ならびます|TỊNH|Xếp hàng|切符を買うために並びます。|Xếp hàng để mua vé.
並べます|ならべます|TỊNH|Bày biện, sắp xếp|机の上に皿を並べます。|Bày đĩa lên bàn.
貼ります|はります|THIẾP|Dán|封筒に切手を貼ります。|Dán tem lên phong bì.
折ります|おります|CHIẾT|Gấp, bẻ gãy|折り紙を折ります。|Gấp giấy Origami.
拭きます|ふきます|THỨC|Lau, chùi|テーブルを拭きます。|Lau bàn.
引きます|ひきます|DẪN|Kéo / Tra (từ điển)|辞書を引きます。|Tra từ điển.
回します|まわします|HỒI|Xoay, vặn|鍵を右に回します。|Vặn chìa khóa sang phải.
渡ります|わたります|ĐỘ|Qua (cầu, đường)|信号を渡ります。|Băng qua chỗ đèn giao thông.
曲がります|まがります|KHÚC|Rẽ, quẹo|次の角を右に曲がります。|Rẽ phải ở góc tiếp theo.
#Tính từ đuôi い
大きい|おおきい|ĐẠI|To, lớn|東京は大きい町です。|Tokyo là thành phố lớn.
小さい|ちいさい|TIỂU|Nhỏ, bé|この部屋はちょっと小さいです。|Căn phòng này hơi nhỏ.
新しい|あたらしい|TÂN|Mới|新しいスマホが欲しいです。|Tôi muốn có điện thoại mới.
古い|ふるい|CỔ|Cũ|これは古いお寺です。|Đây là ngôi chùa cổ.
いい / よい|いい / よい|LƯƠNG|Tốt, đẹp, hay|今日は天気がいいです。|Hôm nay thời tiết đẹp.
悪い|わるい|ÁC|Xấu, tồi tệ|体が悪いですから、休みます。|Vì trong người không khỏe nên tôi nghỉ.
暑い|あつい|THỬ|Nóng (thời tiết)|ダナンの夏はとても暑いです。|Mùa hè ở Đà Nẵng rất nóng.
寒い|さむい|HÀN|Lạnh (thời tiết)|冬はとても寒いです。|Mùa đông rất lạnh.
熱い|あつい|NHIỆT|Nóng (cảm giác chạm/đồ ăn)|このお茶は熱いですから、気をつけて。|Trà này nóng đấy, cẩn thận nhé.
冷たい|つめたい|LÃNH|Lạnh, mát (đồ uống/cảm giác)|冷たい水が飲みたいです。|Tôi muốn uống nước lạnh.
難しい|むずかしい|NAN|Khó|漢字は難しいですが、面白いです。|Chữ Hán khó nhưng thú vị.
易しい|やさしい|DỊ|Dễ dàng|この問題は易しいです。|Câu hỏi này dễ.
高い|たかい|CAO|Cao, đắt tiền|このカメラは高いです。|Chiếc máy ảnh này đắt.
安い|やすい|AN|Rẻ tiền|あのスーパーは野菜が安いです。|Siêu thị kia rau rất rẻ.
低い|ひくい|ĐÊ|Thấp|彼は背が低いです。|Anh ấy thấp.
面白い|おもしろい|DIỆN BẠCH|Thú vị, hay|この映画はとても面白いです。|Bộ phim này rất hay.
つまらない|つまらない||Nhàm chán|昨日のテレビはつまらなかったです。|Tivi hôm qua thật nhàm chán.
美味しい|おいしい|MỸ VỊ|Ngon|ベトナムのフォーは美味しいです。|Phở Việt Nam rất ngon.
まずい|まずい||Dở, không ngon|この薬は苦くてまずいです。|Thuốc này đắng và khó uống.
忙しい|いそがしい|MANG|Bận rộn|今週は仕事がとても忙しいです。|Tuần này công việc rất bận.
楽しい|たのしい|LẠC|Vui vẻ|旅行はとても楽しかったです。|Chuyến du lịch đã rất vui.
白い|しろい|BẠCH|Màu trắng|白いシャツを着ています。|Tôi đang mặc áo trắng.
黒い|くろい|HẮC|Màu đen|黒い靴を買いました。|Tôi đã mua đôi giày đen.
赤い|あかい|XÍCH|Màu đỏ|赤いりんごが美味しそうです。|Quả táo đỏ trông ngon quá.
青い|あおい|THANH|Màu xanh dương|空が青いです。|Bầu trời xanh ngắt.
近い|ちかい|CẬN|Gần|駅は家から近いです。|Nhà ga ở gần nhà.
遠い|とおい|VIỄN|Xa|会社は家から遠いです。|Công ty ở xa nhà.
速い / 早い|はやい|TỐC / TẢO|Nhanh / Sớm|新幹線は速いです。|Tàu Shinkansen chạy nhanh.
遅い|おそい|TRÌ|Chậm, muộn|夜遅くまで勉強します。|Tôi học bài đến khuya.
多い|おおい|ĐA|Nhiều|東京は人が多いです。|Tokyo có rất nhiều người.
少ない|すくない|THIỂU|Ít|この町は車が少ないです。|Thị trấn này ít xe cộ.
暖かい|あたたかい|NOÃN|Ấm áp|春は暖かいです。|Mùa xuân thật ấm áp.
涼しい|すずしい|LƯƠNG|Mát mẻ|秋は涼しくて過ごしやすいです。|Mùa thu mát mẻ rất dễ chịu.
甘い|あまい|CAM|Ngọt|甘いケーキが好きです。|Tôi thích bánh ngọt.
辛い|からい|TÂN|Cay|タイ料理は辛いです。|Món ăn Thái rất cay.
重い|おもい|TRỌNG|Nặng|この荷物は重いです。|Hành lý này nặng.
軽い|かるい|KHINH|Nhẹ|このパソコンは軽くて便利です。|Chiếc laptop này nhẹ và tiện.
広い|ひろい|QUẢNG|Rộng rãi|公園は広いです。|Công viên rộng lớn.
狭い|せまい|HIỆP|Chật hẹp|日本の部屋は少し狭いです。|Phòng ở Nhật hơi chật một chút.
欲しい|ほしい|DỤC|Muốn có|新しい車が欲しいです。|Tôi muốn có một chiếc xe mới.
痛い|いたい|THỐNG|Đau|頭が痛いです。|Tôi bị đau đầu.
危ない|あぶない|NGUY|Nguy hiểm|ここは危ないですから、入らないでください。|Ở đây nguy hiểm nên xin đừng vào.
若い|わかい|NHƯỢC|Trẻ tuổi|あの先生はとても若いです。|Thầy giáo kia còn rất trẻ.
長い|ながい|TRƯỜNG|Dài|彼女は髪が長いです。|Cô ấy có mái tóc dài.
短い|みじかい|ĐOẢN|Ngắn|冬は昼が短いです。|Mùa đông ban ngày ngắn.
明るい|あかるい|MINH|Sáng sủa|この部屋は明るいです。|Căn phòng này sáng sủa.
暗い|くらい|ÁM|Tối tăm|外はもう暗いです。|Bên ngoài trời đã tối rồi.
#Tính từ đuôi な
ハンサム（な）|ハンサム||Đẹp trai|あの俳優はハンサムです。|Diễn viên kia rất đẹp trai.
綺麗（な）|きれい|KỲ LỆ|Đẹp, sạch sẽ|部屋を綺麗に掃除します。|Tôi dọn dẹp phòng sạch sẽ.
静か（な）|しずか|TĨNH|Yên tĩnh|図書館は静かです。|Thư viện rất yên tĩnh.
賑やか（な）|にぎやか|CHẨN|Náo nhiệt, nhộn nhịp|東京は賑やかな町です。|Tokyo là thành phố nhộn nhịp.
有名（な）|ゆうめい|HỮU DANH|Nổi tiếng|富士山は世界中で有名です。|Núi Phú Sĩ nổi tiếng khắp thế giới.
親切（な）|しんせつ|THÂN THIẾT|Tốt bụng, thân thiện|日本人は親切な人が多いです。|Người Nhật có nhiều người tốt bụng.
元気（な）|げんき|NGUYÊN KHÍ|Khỏe mạnh, năng động|お元気ですか。はい、元気です。|Bạn khỏe không? Vâng, tôi khỏe.
暇（な）|ひま|HẠ|Rảnh rỗi|日曜日暇なとき、何をしますか。|Chủ nhật lúc rảnh bạn làm gì?
便利（な）|べんり|TIỆN LỢI|Tiện lợi|スマホはとても便利です。|Điện thoại thông minh rất tiện lợi.
不便（な）|ふべん|BẤT TIỆN|Bất tiện|ここは駅が遠くて不便です。|Ở đây xa ga nên bất tiện.
素敵（な）|すてき|TỐ ĐỊCH|Tuyệt vời, đẹp|素敵なネクタイですね。|Chiếc cà vạt đẹp quá nhỉ.
好き（な）|すき|HẢO|Thích|私は日本語が好きです。|Tôi thích tiếng Nhật.
嫌い（な）|きらい|HIỀM|Ghét|私は納豆が嫌いです。|Tôi ghét món Natto.
上手（な）|じょうず|THƯỢNG THỦ|Giỏi, khéo|田中さんは絵が上手です。|Anh Tanaka vẽ tranh rất giỏi.
下手（な）|へた|HẠ THỦ|Kém, vụng về|私は歌が下手です。|Tôi hát kém lắm.
色々（な）|いろいろ|SẮC SẮC|Nhiều loại, đa dạng|店に色々な果物があります。|Trong cửa hàng có nhiều loại trái cây.
簡単（な）|かんたん|GIẢN ĐƠN|Đơn giản, dễ|この料理は簡単に作れます。|Món ăn này có thể nấu một cách đơn giản.
大切（な）|たいせつ|ĐẠI THIẾT|Quan trọng, quý giá|家族は一番大切です。|Gia đình là quan trọng nhất.
大丈夫（な）|だいじょうぶ|ĐẠI TRƯỢNG PHU|Không sao, ổn|大丈夫ですか。はい、大丈夫です。|Bạn có sao không? Vâng, tôi ổn.
危険（な）|きけん|NGUY HIỂM|Nguy hiểm|ここは危険ですから入らないで。|Chỗ này nguy hiểm đừng vào.
#Tính từ & Trạng thái N5
塩辛い|しおからい|DIÊM TÂN|Mặn|このスープは塩辛いです。|Món súp này mặn quá.
酸っぱい|すっぱい|TOAN|Chua|レモンは酸っぱいです。|Quả chanh chua.
苦い|にがい|KHỔ|Đắng|ブラックコーヒーは苦いです。|Cà phê đen đắng.
厚い|あつい|HẬU|Dày (sách, áo)|この辞書は厚いです。|Cuốn từ điển này dày.
薄い|うすい|BẠC|Mỏng, nhạt|この本は薄いです。|Quyển sách này mỏng.
太い|ふとい|THÁI|To, béo, mập|太い鉛筆を使います。|Dùng cây bút chì thân to.
細い|ほそい|TẾ|Nhỏ, mảnh, thon|細い道を歩きます。|Đi bộ trên con đường nhỏ hẹp.
丸い|まるい|HOÀN|Tròn|月が丸いです。|Mặt trăng tròn.
四角い|しかくい|TỨ GIÁC|Vuông|四角いテーブルがあります。|Có chiếc bàn hình vuông.
うるさい|うるさい||Ồn ào, nhức đầu|外がうるさいです。|Bên ngoài ồn ào quá.
可愛い|かわいい|KHẢ ÁI|Dễ thương, đáng yêu|この猫はとても可愛いです。|Con mèo này rất dễ thương.
汚い|きたない|Ô|Bẩn thỉu|靴が汚いです。|Đôi giày bẩn quá.
丈夫（な）|じょうぶ|TRƯỢNG PHU|Chắc chắn, khỏe mạnh|このかばんは丈夫です。|Chiếc cặp này rất bền chắc.
#Phó từ & Từ nối N5
とても|とても||Rất, lắm|日本語はとても面白いです。|Tiếng Nhật rất thú vị.
あまり|あまり||Không... lắm (đi với phủ định)|あまり忙しくないです。|Tôi không bận lắm.
全然|ぜんぜん|TOÀN NHIÊN|Hoàn toàn không (đi với phủ định)|全然分かりません。|Tôi hoàn toàn không hiểu.
たくさん|たくさん||Nhiều|野菜をたくさん食べます。|Tôi ăn nhiều rau.
いつも|いつも||Luôn luôn, lúc nào cũng|いつもありがとうございます。|Lúc nào cũng cảm ơn bạn.
時々|ときどき|THỜI THỜI|Thỉnh thoảng|時々映画を見ます。|Thỉnh thoảng tôi xem phim.
一緒に|いっしょに|NHẤT TỰ|Cùng nhau|一緒に帰りましょう。|Chúng ta cùng về nhé.
一人で|ひとりで|NHẤT NHÂN|Một mình|一人で日本へ行きました。|Tôi đã đi Nhật một mình.
全部|ぜんぶ|TOÀN BỘ|Toàn bộ, tất cả|全部でいくらですか。|Tất cả hết bao nhiêu tiền?
一番|いちばん|NHẤT PHIÊN|Nhất, số một|季節の中で秋が一番好きです。|Trong các mùa tôi thích mùa thu nhất.
真っ直ぐ|まっすぐ|CHÂN TRỰC|Đi thẳng|この道を真っ直ぐ行ってください。|Hãy đi thẳng con đường này.
#Danh từ N5 tổng hợp
言葉|ことば|NGÔN DIỆP|Từ ngữ, lời nói|優しい言葉をかけます。|Nói những lời dịu dàng.
話|はなし|THOẠI|Câu chuyện|面白い話を聞きました。|Tôi đã nghe một câu chuyện thú vị.
声|こえ|THANH|Giọng nói, tiếng kêu|大きい声で話します。|Nói chuyện bằng giọng to.
音|おと|ÂM|Âm thanh, tiếng động|変な音が聞こえます。|Nghe thấy tiếng động lạ.
歌|うた|CA|Bài hát|好きな歌を歌います。|Hát bài hát yêu thích.
絵|え|HỘI|Tranh vẽ|子供が絵を描いています。|Đứa trẻ đang vẽ tranh.
字|じ|TỰ|Chữ viết|綺麗な字ですね。|Chữ viết đẹp quá nhỉ.
はがき|はがき|DIỆP THƯ|Bưu thiếp|旅行先からはがきを出します。|Gửi bưu thiếp từ nơi du lịch.
封筒|ふうとう|PHONG ĐỒNG|Phong bì|白い封筒に入れます。|Bỏ vào phong bì trắng.
プレゼント|プレゼント||Quà tặng|誕生日のプレゼントをもらいました。|Tôi nhận được quà sinh nhật.
春|はる|XUÂN|Mùa xuân|春が来ました。|Mùa xuân đã đến.
夏|なつ|HẠ|Mùa hè|夏は暑いです。|Mùa hè nóng bức.
秋|あき|THU|Mùa thu|秋は涼しいです。|Mùa thu mát mẻ.
冬|ふゆ|ĐÔNG|Mùa đông|冬は寒いです。|Mùa đông lạnh giá.
夕方|ゆうがた|TỊCH PHƯƠNG|Chiều tối, hoàng hôn|夕方に帰ります。|Chiều tối tôi về nhà.
晩|ばん|VÃN|Buổi tối|毎晩テレビを見ます。|Mỗi tối xem tivi.
`;

  const vocabOut = [];
  let curTopic = 'Từ vựng N5';
  RAW_VOCAB_N5.trim().split('\n').forEach((line) => {
    const t = line.trim();
    if (!t || t.startsWith('//')) return;
    if (t.startsWith('#')) { curTopic = t.slice(1).trim(); return; }
    const p = t.split('|');
    if (p.length >= 4 && p[0]) {
      vocabOut.push({
        id: `v_n5_${vocabOut.length + 1}`,
        level: 'N5',
        topic: curTopic,
        jp: p[0],
        reading: p[1] || p[0],
        romaji: toRomaji(p[1] || ''),
        hanViet: p[2] || '',
        meaning: p[3] || '',
        exJp: p[4] || '',
        exVi: p[5] || ''
      });
    }
  });

  win.EXTERNAL_VOCAB_N5 = (win.EXTERNAL_VOCAB_N5 || []).concat(vocabOut);
})(typeof window !== 'undefined' ? window : globalThis);