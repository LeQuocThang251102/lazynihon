// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N4: TỪ VỰNG PHẦN 2 (460 TỪ)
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
  const RAW_VOCAB_N4_2 = `
#Kinh tế & Ngân hàng N4
口座|こうざ|KHẨU TỌA|Tài khoản ngân hàng|銀行で新しい口座を開きます。|Mở tài khoản mới tại ngân hàng.
預金|よきん|DỰ KIM|Tiền gửi tiết kiệm|毎月給料の一部を預金します。|Mỗi tháng gửi tiết kiệm một phần lương.
引き出し|ひきだし|DẪN XUẤT|Sự rút tiền (từ tài khoản)|ATMでお金の引き出しをします。|Rút tiền tại cây ATM.
振り込み|ふりこみ|CHẤN NHẬP|Chuyển khoản ngân hàng|家賃を銀行振り込みで払います。|Trả tiền thuê nhà bằng chuyển khoản.
通帳|つうちょう|THÔNG TRƯỚNG|Sổ tiết kiệm ngân hàng|通帳と印鑑を持って銀行へ行きます。|Mang sổ ngân hàng và con dấu ra ngân hàng.
印鑑|いんかん|ẤN GIÁM|Con dấu cá nhân|書類に印鑑を押します。|Đóng dấu vào giấy tờ.
手数料|てすうりょう|THỦ SỐ LIỆU|Phí giao dịch, lệ phí|振り込みには手数料がかかります。|Chuyển khoản sẽ mất phí giao dịch.
残高|ざんだか|TÀN CAO|Số dư tài khoản|口座の残高を確認します。|Kiểm tra số dư trong tài khoản.
為替|かわせ|VI THẾ|Hối đoái, tỷ giá ngoại tệ|外国為替のレートを調べます。|Tra tỷ giá ngoại hối.
物価|ぶっか|VẬT GIÁ|Giá cả thị trường|最近物価が高くなりました。|Gần đây giá cả thị trường tăng cao.
景気|けいき|CẢNH KHÍ|Tình hình kinh tế|景気が良くなることを願います。|Mong tình hình kinh tế khởi sắc.
不景気|ふけいき|BẤT CẢNH KHÍ|Suy thoái kinh tế|不景気でボーナスが減りました。|Do kinh tế suy thoái nên tiền thưởng giảm.
利益|りえき|LỢI ÍCH|Lợi nhuận|会社の利益が増えました。|Lợi nhuận của công ty đã tăng lên.
赤字|あかじ|XÍCH TỰ|Thâm hụt, thua lỗ|今月は家計が赤字です。|Tháng này chi tiêu gia đình bị thâm hụt.
黒字|くろじ|HẮC TỰ|Thặng dư, có lãi|やっと会社が黒字になりました。|Cuối cùng công ty cũng làm ăn có lãi.
予算|よさん|DỰ TOÁN|Ngân sách, dự toán|旅行の予算を立てます。|Lập dự toán chi phí chuyến du lịch.
費用|ひよう|PHÍ DỤNG|Chi phí|留学の費用を自分で貯めます。|Tự tiết kiệm chi phí du học.
家賃|やちん|GIA NHẪM|Tiền thuê nhà|毎月月末に家賃を払います。|Trả tiền thuê nhà vào cuối mỗi tháng.
光熱費|こうねつひ|QUANG NHIỆT PHÍ|Tiền điện nước ga|冬は光熱費が高くなります。|Mùa đông tiền điện nước ga tăng cao.
食費|しょくひ|THỰC PHÍ|Tiền ăn uống|自炊をして食費を節約します。|Tự nấu ăn để tiết kiệm tiền ăn.
交通費|こうつうひ|GIAO THÔNG PHÍ|Tiền đi lại|会社が交通費を出してくれます。|Công ty chi trả tiền đi lại cho.
節約|せつやく|TIẾT ƯỚC|Tiết kiệm|電気をこまめに消して節約します。|Tắt điện thường xuyên để tiết kiệm.
贅沢|ぜいたく|XA XỈ|Xa xỉ, hoang phí|たまに贅沢な食事をします。|Thỉnh thoảng ăn một bữa sang trọng.
貧乏|びんぼう|BẦN PHẠP|Nghèo khó|学生時代は貧乏でした。|Thời sinh viên tôi rất nghèo.
金持ち|かねもち|KIM TRÌ|Người giàu có|彼は有名な金持ちです。|Ông ấy là người giàu có nổi tiếng.
契約|けいやく|KHẾ ƯỚC|Hợp đồng|アパートの契約を結びます。|Ký hợp đồng thuê căn hộ.
注文|ちゅうもん|CHÚ VĂN|Đặt hàng, gọi món|ネットで本を注文しました。|Tôi đã đặt mua sách trên mạng.
配達|はいたつ|PHỐI ĐẠT|Giao hàng tận nơi|荷物を自宅まで配達してもらいます。|Nhờ giao hàng tận nhà.
送料|そうりょう|TỐNG LIỆU|Phí vận chuyển, phí ship|3000円以上買うと送料が無料です。|Mua trên 3000 yên được miễn phí ship.
返品|へんぴん|PHẢN PHẨM|Trả lại hàng|不良品だったので返品しました。|Vì là hàng lỗi nên tôi đã trả lại.
交換|こうかん|GIAO HOÁN|Đổi trả, trao đổi|大きいサイズに交換してください。|Hãy đổi sang cỡ lớn hơn giúp tôi.
保証書|ほしょうしょ|BẢO CHỨNG THƯ|Giấy bảo hành|保証書を大切に保管します。|Cất giữ cẩn thận giấy bảo hành.
保険|ほけん|BẢO HIỂM|Bảo hiểm|海外旅行保険に入ります。|Mua bảo hiểm du lịch nước ngoài.
企業|きぎょう|XÍ NGHIỆP|Doanh nghiệp|IT企業でエンジニアとして働きます。|Làm kỹ sư tại doanh nghiệp CNTT.
工場長|こうじょうちょう|CÔNG TRƯỜNG TRƯỞNG|Quản đốc nhà máy|工場長が現場を案内します。|Quản đốc nhà máy dẫn đi tham quan hiện trường.
現場|げんば|HIỆN TRƯỜNG|Hiện trường, công trường|建築現場でヘルメットをかぶります。|Đội mũ bảo hộ tại công trường xây dựng.
事務所員|じむしょいん|SỰ VỤ SỞ VIÊN|Nhân viên văn phòng|事務所員が電話に対応します。|Nhân viên văn phòng nghe điện thoại.
取引先|とりひきさき|THỦ DẪN TIÊN|Đối tác làm ăn, khách hàng doanh nghiệp|取引先と打ち合わせをします。|Họp bàn công việc với đối tác.
打ち合わせ|うちあわせ|ĐẢ HỢP|Cuộc họp bàn công việc|午後からデザインの打ち合わせがあります。|Từ chiều có buổi họp bàn về thiết kế.
締切|しめきり|ĐẾ THIẾT|Hạn chót (deadline)|レポートの締切は金曜日です。|Hạn chót nộp báo cáo là thứ Sáu.
延長|えんちょう|DIÊN TRƯỜNG|Gia hạn, kéo dài|ビザの期間を延長します。|Gia hạn thời hạn thị thực.
中止|ちゅうし|TRUNG CHỈ|Hủy bỏ, đình chỉ|台風でイベントが中止になりました。|Sự kiện bị hủy bỏ do bão.
延期|えんき|DIÊN KỲ|Hoãn lại|雨のため試合は来週に延期されました。|Do mưa nên trận đấu được hoãn sang tuần sau.
受付時間|うけつけじかん|THỤ PHÓ THỜI GIAN|Giờ tiếp nhận hồ sơ|窓口の受付時間は5時までです。|Giờ tiếp nhận ở quầy giao dịch đến 5 giờ.
営業時間|えいぎょうじかん|DOANH NGHIỆP THỜI GIAN|Giờ mở cửa kinh doanh|この店の営業時間を調べます。|Tra giờ mở cửa của cửa hàng này.
定休日|ていきゅうび|ĐỊNH HƯU NHẬT|Ngày nghỉ định kỳ|毎週水曜日は定休日です。|Thứ Tư hàng tuần là ngày nghỉ cố định.
開店|かいてん|KHAI ĐIẾM|Mở cửa hàng, khai trương|朝10時に開店します。|Mở cửa hàng lúc 10 giờ sáng.
閉店|へいてん|BẾ ĐIẾM|Đóng cửa hàng|夜9時に閉店します。|Đóng cửa tiệm lúc 9 giờ tối.
売り切れ|うりきれ|MẠI THIẾT|Bán hết sạch hàng|人気のお弁当はもう売り切れです。|Cơm hộp bán chạy đã hết sạch rồi.
在庫|ざいこ|TẠI KHỐ|Hàng tồn kho|店の在庫を確認します。|Kiểm tra hàng còn trong kho.
#Hành chính & Thủ tục N4
市役所|しやくしょ|THỊ DỊCH SỞ|Ủy ban nhân dân thành phố|市役所で住民票をもらいます。|Xin giấy chứng nhận cư trú tại ủy ban thành phố.
区役所|くやくしょ|KHU DỊCH SỞ|Ủy ban nhân dân quận|引っ越したら区役所へ届け出ます。|Chuyển nhà xong thì khai báo với ủy ban quận.
手続き|てつづき|THỦ TỤC|Thủ tục hành chính|入学の手続きを済ませます。|Hoàn tất thủ tục nhập học.
申請|しんせい|THÂN THỈNH|Đăng ký, nộp đơn xin|パスポートの更新を申請します。|Nộp đơn xin gia hạn hộ chiếu.
更新|こうしん|CANH TÂN|Gia hạn, cập nhật mới|在留カードの更新に行きます。|Đi gia hạn thẻ lưu trú.
有効期限|ゆうこうきげん|HỮU HIỆU KỲ HẠN|Thời hạn hiệu lực|パスポートの有効期限を確認します。|Kiểm tra thời hạn hiệu lực của hộ chiếu.
証明書|しょうめいしょ|CHỨNG MINH THƯ|Giấy chứng nhận|大学で在学証明書を発行してもらいます。|Xin cấp giấy chứng nhận đang theo học ở trường.
身分証明書|みぶんしょうめいしょ|THÂN PHẬN CHỨNG MINH THƯ|Giấy tờ tùy thân (CCCD/Hộ chiếu)|身分証明書を提示してください。|Vui lòng xuất trình giấy tờ tùy thân.
登録|とうろく|ĐĂNG LỤC|Đăng ký thông tin|新しい住所を登録します。|Đăng ký địa chỉ mới.
記入|きにゅう|KÝ NHẬP|Điền vào biểu mẫu|申込書に必要事項を記入します。|Điền thông tin cần thiết vào đơn đăng ký.
署名|しょめい|THỰ DANH|Ký tên|書類の最後に署名します。|Ký tên ở cuối văn bản.
提出|ていしゅつ|ĐỀ XUẤT|Nộp, đệ trình|期限までに書類を提出します。|Nộp giấy tờ trước thời hạn.
発行|はっこう|PHÁT HÀNH|Cấp phát, phát hành|新しいカードが発行されました。|Thẻ mới đã được cấp phát.
紛失|ふんしつ|PHÂN THẤT|Làm mất, thất lạc|財布の紛失を警察に届けます。|Báo mất ví với cảnh sát.
再発行|さいはっこう|TÁI PHÁT HÀNH|Cấp lại (thẻ, giấy tờ)|学生証の再発行をお願いします。|Xin cấp lại thẻ sinh viên.
選挙|せんきょ|TUYỂN CỬ|Cuộc bầu cử|日曜日に市長の選挙があります。|Chủ nhật có cuộc bầu cử thị trưởng.
投票|とうひょう|ĐẦU PHIẾU|Bỏ phiếu|選挙に行って投票します。|Đi bầu cử và bỏ phiếu.
国民|こくみん|QUỐC DÂN|Người dân, công dân|国民の祝日です。|Là ngày lễ của toàn dân.
市民|しみん|THỊ DÂN|Người dân thành phố|市民図書館で本を借ります。|Mượn sách ở thư viện thành phố.
住民|じゅうみん|TRÚ DÂN|Cư dân địa phương|地域の住民と協力します。|Hợp tác với cư dân trong khu vực.
地域|ちいき|ĐỊA VỰC|Khu vực, vùng miền|この地域は自然が豊かです。|Khu vực này thiên nhiên trù phú.
地方|ちほう|ĐỊA PHƯƠNG|Địa phương, vùng quê|地方の美味しい食べ物を紹介します。|Giới thiệu đặc sản các địa phương.
都会|とかい|ĐÔ HỘI|Thành thị, đô thị lớn|都会の生活は便利ですが忙しいです。|Cuộc sống đô thị tiện lợi nhưng bận rộn.
田舎|いなか|ĐIỀN XÁ|Nông thôn, quê hương|夏休みに田舎へ帰ります。|Nghỉ hè tôi về quê.
首都|しゅと|THỦ ĐÔ|Thủ đô|日本の首都は東京です。|Thủ đô của Nhật Bản là Tokyo.
政府|せいふ|CHÍNH PHỦ|Chính phủ|政府が新しい政策を発表しました。|Chính phủ công bố chính sách mới.
犯罪|はんざい|PHẠM TỘI|Tội phạm, hành vi phạm tội|犯罪を防ぐためにパトロールします。|Tuần tra để phòng chống tội phạm.
泥棒|どろぼう|NÊ BỔNG|Kẻ trộm|泥棒に入られないように鍵をかけます。|Khóa cửa cẩn thận để không bị trộm vào.
犯人|はんにん|PHẠM NHÂN|Thủ phạm, hung thủ|警察が犯人を捕まえました。|Cảnh sát đã bắt được thủ phạm.
裁判|さいばん|TÀI PHÁN|Phiên tòa, xét xử|裁判所で裁判が行われます。|Phiên tòa được tiến hành tại tòa án.
罰金|ばっきん|PHẠT KIM|Tiền phạt|駐車違反で罰金を払いました。|Nộp tiền phạt vì đỗ xe sai quy định.
違反|いはん|VI PHẢN|Sự vi phạm|交通違反に気をつけます。|Chú ý không vi phạm giao thông.
危険物|きけんぶつ|NGUY HIỂM VẬT|Vật nguy hiểm, chất cấm|飛行機に危険物を持ち込んではいけません。|Không được mang vật nguy hiểm lên máy bay.
非常ベル|ひじょうベル|PHI THƯỜNG|Chuông báo động khẩn cấp|火事の時は非常ベルを押します。|Khi có hỏa hoạn hãy bấm chuông khẩn cấp.
消火器|しょうかき|TIÊU HỎA KHÍ|Bình chữa cháy|廊下に消火器が置いてあります。|Ở hành lang có đặt bình chữa cháy.
防災|ぼうさい|PHÒNG TAI|Phòng chống thiên tai|学校で防災訓練を行います。|Tổ chức diễn tập phòng chống thiên tai ở trường.
訓練|くんれん|HUẤN LUYỆN|Sự huấn luyện, diễn tập|避難訓練に参加します。|Tham gia diễn tập sơ tán.
ボランティア|ボランティア||Tình nguyện viên|地域のボランティア活動に参加します。|Tham gia hoạt động tình nguyện địa phương.
寄付|きふ|KÝ PHÓ|Quyên góp, ủng hộ|被災地にお金を寄付します。|Quyên góp tiền cho vùng bị thiên tai.
福祉|ふくし|PHÚC CHỈ|Phúc lợi xã hội|お年寄りの福祉について考えます。|Suy nghĩ về phúc lợi cho người cao tuổi.
年金|ねんきん|NIÊN KIM|Lương hưu|毎月年金を払っています。|Mỗi tháng đều đóng tiền bảo hiểm hưu trí.
介護|かいご|GIỚI HỘ|Chăm sóc điều dưỡng (người già)|祖母の介護を手伝います。|Giúp đỡ việc chăm sóc bà nội.
少子化|しょうしか|THIỂU TỬ HÓA|Tình trạng giảm tỷ lệ sinh|日本では少子化が進んでいます。|Ở Nhật tình trạng giảm sinh đang gia tăng.
高齢化|こうれいか|CAO LINH HÓA|Già hóa dân số|高齢化社会の問題を話し合います。|Thảo luận về vấn đề xã hội già hóa.
過疎|かそ|QUÁ SƠ|Thưa thớt dân cư (ở nông thôn)|村の過疎化が問題になっています。|Tình trạng thưa dân ở làng đang là vấn đề.
#Động từ ghép & Nâng cao N4
取り替える|とりかえる|THỦ THẾ|Thay thế, đổi cái mới|古い電池を新しいのに取り替えます。|Thay pin cũ bằng pin mới.
引き出す|ひきだす|DẪN XUẤT|Rút ra (tiền, ngăn kéo)|銀行でお金を引き出します。|Rút tiền ở ngân hàng.
申し込む|もうしこむ|THÂN NHẬP|Đăng ký tham gia|日本語の試験に申し込みます。|Đăng ký thi năng lực tiếng Nhật.
振り込む|ふりこむ|CHẤN NHẬP|Chuyển tiền vào tài khoản|学費を銀行に振り込みます。|Chuyển khoản học phí vào ngân hàng.
飛び出す|とびだす|PHI XUẤT|Chạy vọt ra, lao ra bất ngờ|子供が道路に飛び出して危ないです。|Trẻ con lao ra đường rất nguy hiểm.
飛び込む|とびこむ|PHI NHẬP|Nhảy ùm vào, lao vào|プールに飛び込みます。|Nhảy ùm xuống bể bơi.
駆け出す|かけだす|KHU XUẤT|Chạy ùa ra, bắt đầu chạy|ベルが鳴ると子供たちが駆け出しました。|Chuông reo là bọn trẻ chạy ùa ra.
追い越す|おいこす|TRUY VIỆT|Vượt qua, vượt mặt|前の車を追い越します。|Vượt qua chiếc xe phía trước.
追いつく|おいつく|TRUY PHÓ|Đuổi kịp, theo kịp|走って友達に追いつきました。|Chạy theo và đã đuổi kịp bạn.
振り返る|ふりかえる|CHẤN PHẢN|Ngoảnh lại nhìn, nhìn lại|後ろを振り向いて手を振ります。|Quay đầu lại phía sau và vẫy tay.
見直す|みなおす|KIẾN TRỰC|Xem xét lại, kiểm tra lại|提出する前に答えを見直します。|Xem lại đáp án trước khi nộp bài.
見上げる|みあげる|KIẾN THƯỢNG|Ngước nhìn lên|夜空を見上げて星を数えます。|Ngước nhìn bầu trời đêm và đếm sao.
見下ろす|みおろす|KIẾN HẠ|Nhìn xuống từ trên cao|山頂から町を見下ろします。|Từ đỉnh núi nhìn xuống thành phố.
聞き直す|ききなおす|VĂN TRỰC|Nghe lại, hỏi lại|よく聞こえなかったので聞き直しました。|Vì nghe không rõ nên tôi đã hỏi lại.
書き直す|かきなおす|THƯ TRỰC|Viết lại cho đúng/đẹp|字が汚かったので書き直します。|Vì chữ xấu nên tôi viết lại.
やり直す|やりなおす|TRỰC|Làm lại từ đầu|失敗したので最初からやり直します。|Vì thất bại nên làm lại từ đầu.
話し合う|はなしあう|THOẠI HỢP|Thảo luận, bàn bạc cùng nhau|みんなで解決策を話し合います。|Mọi người cùng thảo luận giải pháp.
助け合う|たすけあう|TRỢ HỢP|Giúp đỡ lẫn nhau|困った時はお互いに助け合います。|Lúc khó khăn thì giúp đỡ lẫn nhau.
待ち合わせる|まちあわせる|ĐÃI HỢP|Hẹn gặp nhau (tại một điểm)|改札の前で友達と待ち合わせます。|Hẹn gặp bạn trước cổng soát vé.
問い合わせる|といあわせる|VẤN HỢP|Liên hệ hỏi thông tin|電話で営業時間を問い合わせます。|Gọi điện hỏi giờ mở cửa.
組み立てる|くみたてる|TỔ LẬP|Lắp ráp|説明書を見ながら本棚を組み立てます。|Vừa xem hướng dẫn vừa lắp ráp giá sách.
取り出す|とりだす|THỦ XUẤT|Lấy ra|ポケットからハンカチを取り出します。|Lấy khăn tay từ trong túi ra.
片付く|かたづく|PHIẾN PHÓ|Được dọn gọn gàng, xong xuôi|部屋がすっかり片付きました。|Căn phòng đã được dọn gọn gàng hẳn.
散らかる|ちらかる|TÁN|Bừa bộn, vương vãi|おもちゃが部屋中に散らかっています。|Đồ chơi vương vãi khắp phòng.
散らかす|ちらかす|TÁN|Làm bừa bộn|部屋を散らかさないでください。|Xin đừng làm bừa bộn phòng.
近づく|ちかづく|CẬN PHÓ|Tiến lại gần, đến gần|試験の日が近づいてきました。|Ngày thi đang đến gần rồi.
遠ざかる|とおざかる|VIỄN|Rời xa dần, xa cách|船が港から遠ざかります。|Con tàu rời xa bến cảng dần.
深まる|ふかまる|THÂM|Trở nên sâu sắc hơn|旅行を通して友情が深まりました。|Qua chuyến du lịch tình bạn thêm sâu sắc.
広まる|ひろまる|QUẢNG|Lan rộng, phổ biến|その噂はすぐに広まりました。|Tin đồn đó đã lan rộng ngay lập tức.
広がる|ひろがる|QUẢNG|Mở rộng ra, trải dài|目の前に美しい景色が広がっています。|Trước mắt trải dài phong cảnh tuyệt đẹp.
強まる|つよまる|CƯỜNG|Trở nên mạnh hơn (gió, mưa)|夕方から風が強まりました。|Từ chiều tối gió mạnh lên.
弱まる|よわまる|NHƯỢC|Yếu đi, giảm bớt|やっと雨が弱まりました。|Cuối cùng mưa cũng ngớt đi.
温まる|あたたまる|ÔN|Ấm lên|お風呂に入って体が温まりました。|Tắm bồn xong cơ thể ấm hẳn lên.
固まる|かたまる|CỐ|Đông cứng lại, kiên định|冷蔵庫でゼリーが固まりました。|Thạch đã đông lại trong tủ lạnh.
縮む|ちぢむ|SÚC|Co lại, rút ngắn lại|洗濯したらセーターが縮みました。|Giặt xong chiếc áo len bị co lại.
伸びる|のびる|THÂN|Dài ra, phát triển, kéo dài|髪が伸びたので切りに行きます。|Tóc dài ra rồi nên tôi đi cắt.
伸ばす|のばす|THÂN|Duỗi thẳng, nuôi dài, phát triển|背筋を真っ直ぐ伸ばします。|Duỗi thẳng lưng.
曲がる|まがる|KHÚC|Cong, rẽ|強い風で木が曲がっています。|Cây bị uốn cong vì gió mạnh.
曲げる|まげる|KHÚC|Uốn cong, gập lại|膝を曲げて座ります。|Gập đầu gối lại và ngồi xuống.
揺れる|ゆれる|DAO|Đung đưa, rung chuyển|地震で家が揺れました。|Ngôi nhà rung chuyển vì động đất.
滑る|すべる|HOẠT|Trượt chân, trượt tuyết|雨の日は道が滑りやすいです。|Ngày mưa đường rất dễ trơn trượt.
つまずく|つまずく||Vấp ngã|階段でつまずいて転びそうになりました。|Vấp ở cầu thang suýt thì ngã.
ぶつかる|ぶつかる||Va chạm, đâm sầm vào|角で人とぶつかりました。|Va phải người khác ở góc đường.
抱く|だく|BÃO|Ôm, bế|母親が赤ちゃんを抱いています。|Người mẹ đang bế em bé.
背負う|せおう|BỐI PHỤ|Đeo trên lưng, gánh vác|リュックを背負って山に登ります。|Đeo ba lô trên lưng leo núi.
担ぐ|かつぐ|ĐẢM|Vác trên vai|重い荷物を肩に担ぎます。|Vác hành lý nặng trên vai.
握る|にぎる|ÁC|Nắm chặt, nắm cơm|手すりをしっかり握ってください。|Hãy nắm chặt tay vịn.
叩く|たたく|KHẤU|Gõ, vỗ, đánh|ドアをノックして叩きます。|Gõ cửa.
蹴る|ける|XÚC|Đá (bóng)|ボールを強く蹴ります。|Đá mạnh quả bóng.
投げる|なげる|ĐẦU|Ném, quăng|ゴミをゴミ箱に投げ入れます。|Ném rác vào thùng rác.
捕まえる|つかまえる|BỘ|Bắt lấy, tóm được|虫取り網で蝶を捕まえます。|Bắt bướm bằng vợt.
逃げる|にげる|ĐÀO|Chạy trốn, trốn thoát|鳥がかごから逃げてしまいました。|Con chim bay thoát ra khỏi lồng mất rồi.
追いかける|おいかける|TRUY|Đuổi theo|犬がボールを追いかけます。|Con chó chạy đuổi theo quả bóng.
隠れる|かくれる|ẨN|Trốn, ẩn nấp|雲に太陽が隠れました。|Mặt trời nấp sau đám mây.
隠す|かくす|ẨN|Che giấu|プレゼントを押し入れに隠します。|Giấu món quà vào trong tủ.
現れる|あらわれる|HIỆN|Xuất hiện|霧が晴れて山が現れました。|Sương tan và ngọn núi hiện ra.
表す|あらわす|BIỂU|Biểu thị, thể hiện|言葉で感謝の気持ちを表します。|Thể hiện lòng biết ơn bằng lời nói.
認める|みとめる|NHẬN|Thừa nhận, công nhận|自分の間違いを素直に認めます。|Thẳng thắn thừa nhận lỗi sai của mình.
許す|ゆるす|HỨA|Tha thứ, cho phép|友達の失敗を許します。|Tha thứ cho sai lầm của bạn.
諦める|あきらめる|ĐẾ|Từ bỏ, đầu hàng|最後まで絶対に諦めません。|Tuyệt đối không bỏ cuộc cho đến phút cuối.
我慢する|がまんする|NGÃ MẠN|Nhẫn nhịn, chịu đựng|甘いものを我慢してダイエットします。|Nhịn đồ ngọt để ăn kiêng.
安心する|あんしんする|AN TÂM|Yên tâm|無事な知らせを聞いて安心しました。|Nghe tin bình an nên tôi yên tâm rồi.
緊張する|きんちょうする|KHẨN TRƯƠNG|Căng thẳng, hồi hộp|面接の前はとても緊張します。|Trước buổi phỏng vấn rất hồi hộp.
感動する|かんどうする|CẢM ĐỘNG|Cảm động|映画のラストシーンに感動しました。|Rất cảm động trước cảnh cuối bộ phim.
感謝する|かんしゃする|CẢM TẠ|Biết ơn, cảm tạ|いつも支えてくれる家族に感謝します。|Biết ơn gia đình luôn ủng hộ mình.
後悔する|こうかいする|HẬU HỐI|Hối hận|もっと勉強しておけばよかったと後悔します。|Hối hận vì giá như hồi trước học chăm hơn.
反省する|はんせいする|PHẢN TỈNH|Tự kiểm điểm, suy ngẫm lại|失敗の原因を反省します。|Tự kiểm điểm nguyên nhân thất bại.
満足する|まんぞくする|MÃN TÚC|Hài lòng, mãn nguyện|今の生活に満足しています。|Tôi hài lòng với cuộc sống hiện tại.
期待する|きたいする|KỲ ĐÃI|Kỳ vọng, mong đợi|新しいプロジェクトの成功を期待します。|Kỳ vọng vào thành công của dự án mới.
尊敬する|そんけいする|TÔN KÍNH|Tôn kính, kính trọng|先生を心から尊敬しています。|Kính trọng thầy giáo từ tận đáy lòng.
比較する|ひかくする|TỶ GIÁC|So sánh đối chiếu|二つの製品を比較して選びます。|So sánh hai sản phẩm rồi chọn.
区別する|くべつする|KHU BIỆT|Phân biệt|ゴミを燃えるゴミと燃えないゴミに区別します。|Phân loại rác cháy được và không cháy được.
整理する|せいりする|CHỈNH LÝ|Sắp xếp, chỉnh lý|机の中の書類を整理します。|Sắp xếp lại giấy tờ trong bàn.
利用する|りようする|LỢI DỤNG|Sử dụng, tận dụng|図書館のサービスを利用します。|Sử dụng dịch vụ của thư viện.
参加する|さんかする|THAM GIA|Tham gia|地域のイベントに参加します。|Tham gia sự kiện của khu vực.
#Tính từ & Trạng thái N4+
素直（な）|すなお|TỐ TRỰC|Ngoan ngoãn, thẳng thắn, biết nghe lời|素直に謝ることは大切です。|Thẳng thắn xin lỗi là điều rất quan trọng.
正直（な）|しょうじき|CHÍNH TRỰC|Trung thực, thật thà|正直に話してください。|Hãy nói thật lòng.
立派（な）|りっぱ|LẬP PHÁI|Tuyệt vời, khang trang, xuất sắc|立派な建物が建ちました。|Một tòa nhà khang trang đã được xây lên.
得意（な）|とくい|ĐẮC Ý|Giỏi, sở trường / Tự hào|私は数学が得意です。|Tôi giỏi môn Toán.
苦手（な）|にがて|KHỔ THỦ|Kém, không giỏi, ngại|朝早く起きるのが苦手です。|Tôi rất ngại việc dậy sớm vào buổi sáng.
熱心（な）|ねっしん|NHIỆT TÂM|Nhiệt huyết, say mê|彼女は仕事にとても熱心です。|Cô ấy rất nhiệt huyết với công việc.
器用（な）|きよう|KHÍ DỤNG|Khéo tay, tài hoa|母は手先が器用で服を作れます。|Mẹ tôi khéo tay nên có thể tự may quần áo.
不器用（な）|ぶきよう|BẤT KHÍ DỤNG|Vụng về|不器用なので折り紙が苦手です。|Vì vụng về nên tôi không giỏi gấp giấy.
活発（な）|かっぱつ|HOẠT PHÁT|Hoạt bát, năng động|活発な意見交換が行われました。|Cuộc trao đổi ý kiến sôi nổi đã diễn ra.
穏やか（な）|おだやか|ỔN|Ôn hòa, êm ả, điềm đạm|今日は風がなくて穏やかな天気です。|Hôm nay không có gió, thời tiết êm ả.
爽やか（な）|さわやか|SẢNG|Sảng khoái, tươi mát|朝の爽やかな空気を吸います。|Hít thở bầu không khí buổi sáng tươi mát.
鮮やか（な）|あざやか|TIÊN|Rực rỡ, tươi sáng|紅葉が鮮やかに色づいています。|Lá đỏ đang chuyển màu rực rỡ.
華やか（な）|はなやか|HOA|Lộng lẫy, hoa lệ|会場は華やかな雰囲気です。|Hội trường mang bầu không khí lộng lẫy.
地味（な）|じみ|ĐỊA VỊ|Giản dị, trầm màu|地味な色の服を着ています。|Mặc bộ quần áo màu trầm giản dị.
派手（な）|はで|PHÁI THỦ|Sặc sỡ, lòe loẹt, phô trương|派手なネクタイをしていますね。|Bạn đeo chiếc cà vạt sặc sỡ nhỉ.
贅沢（な）|ぜいたく|XA XỈ|Xa hoa, đắt đỏ|贅沢な暮らしをしています。|Sống cuộc sống xa hoa.
豊か（な）|ゆたか|PHONG|Phong phú, giàu có|緑豊かな公園を散歩します。|Đi dạo trong công viên tràn ngập cây xanh.
便利（な）|べんり|TIỆN LỢI|Thuận tiện|駅に近いのでとても便利です。|Gần ga nên rất thuận tiện.
快適（な）|かいてき|KHOÁI THÍCH|Thoải mái, dễ chịu|エアコンをつけて快適に過ごします。|Bật điều hòa để sinh hoạt thoải mái.
退屈（な）|たいくつ|THOÁI KHUẤT|Buồn chán, tẻ nhạt|雨の日は家で退屈です。|Ngày mưa ở nhà thật buồn chán.
残念（な）|ざんねん|TÀN NIỆM|Đáng tiếc|パーティーに行けなくて残念です。|Không đi dự tiệc được thật đáng tiếc.
不思議（な）|ふしぎ|BẤT TƯ NGHỊ|Kỳ lạ, huyền bí|不思議な夢を見ました。|Tôi đã mơ một giấc mơ kỳ lạ.
奇妙（な）|きみょう|KỲ DIỆU|Kỳ quái, lạ lùng|夜中に奇妙な音が聞こえました。|Nửa đêm nghe thấy tiếng động lạ.
変（な）|へん|BIẾN|Lạ, kỳ quặc, hỏng|パソコンの調子が変です。|Tình trạng máy tính có gì đó lạ.
無駄（な）|むだ|VÔ ĐÀ|Lãng phí, vô ích|時間を無駄にしてはいけません。|Không được lãng phí thời gian.
邪魔（な）|じゃま|TÀ MA|Cản trở, vướng víu|仕事の邪魔をしないでください。|Xin đừng làm phiền công việc.
面倒（な）|めんどう|DIỆN ĐẢO|Phiền phức, rắc rối|手続きがちょっと面倒です。|Thủ tục hơi phiền phức một chút.
無理（な）|むり|VÔ LÝ|Không thể, quá sức|一日で全部覚えるのは無理です。|Nhớ hết trong một ngày là điều không thể.
可能（な）|かのう|KHẢ NĂNG|Có khả năng, khả thi|努力すれば実現可能です。|Nếu nỗ lực thì có thể thực hiện được.
不可能（な）|ふかのう|BẤT KHẢ NĂNG|Bất khả thi|人間が空を飛ぶのは不可能です。|Con người tự bay trên trời là bất khả thi.
重要（な）|じゅうよう|TRỌNG YẾU|Quan trọng, trọng yếu|これは非常に重要な書類です。|Đây là tài liệu vô cùng quan trọng.
主な|おもな|CHỦ|Chủ yếu, chính|日本の主な輸出品は車です。|Mặt hàng xuất khẩu chủ yếu của Nhật là ô tô.
平気（な）|へいき|BÌNH KHÍ|Bình thản, không hề hấn gì|寒さには平気です。|Tôi chịu lạnh bình thường.
夢中（な）|むちゅう|MỘNG TRUNG|Say mê, mải mê|子供がゲームに夢中になっています。|Đứa trẻ đang mải mê chơi game.
熱心（な）|ねっしん|NHIỆT TÂM|Chăm chú, say sưa|熱心に先生の話を聞きます。|Chăm chú lắng nghe lời thầy giảng.
ずるい|ずるい||Xấu tính, gian lận, khôn lỏi|自分だけ先に食べるなんてずるいです。|Chỉ ăn trước một mình như thế thật xấu tính.
けち（な）|けち||Keo kiệt, bủn xỉn|彼はとてもけちな人です。|Anh ta là người rất keo kiệt.
頑固（な）|がんこ|NGOAN CỐ|Bướng bỉnh, cố chấp|祖父は少し頑固なところがあります。|Ông nội tôi có chút tính cố chấp.
我が儘（な）|わがまま|NGÃ TẬN|Ích kỷ, nhõng nhẽo|我が儘を言ってはいけません。|Không được ích kỷ đòi hỏi.
上品（な）|じょうひん|THƯỢNG PHẨM|Thanh lịch, tao nhã|上品な着物を着ています。|Mặc bộ Kimono thanh lịch.
下品（な）|げひん|HẠ PHẨM|Thô lỗ, kém duyên|下品な言葉を使わないでください。|Xin đừng dùng từ ngữ thô lỗ.
新鮮（な）|しんせん|TÂN TIÊN|Tươi ngon, tươi mới|朝市で新鮮な魚を買います。|Mua cá tươi ở chợ sáng.
腐る|くさる|HỦ|Bị ôi thiu, thối rữa|夏は食べ物が腐りやすいです。|Mùa hè thức ăn rất dễ bị ôi thiu.
生（なま）|なま|SINH|Tươi sống, chưa nấu chín|日本では生の魚をよく食べます。|Ở Nhật thường ăn cá sống.
蒸し暑い|むしあつい|CHƯNG THỬ|Oi bức, nóng ẩm|日本の夏は蒸し暑いです。|Mùa hè ở Nhật rất oi bức.
ぬるい|ぬるい||Âm ấm, nguội (nước, trà)|このお茶はぬるくなりました。|Trà này nguội bớt rồi.
鋭い|するどい|NHUỆ|Sắc bén, nhạy bén|鋭い質問が出ました。|Một câu hỏi sắc bén được đưa ra.
鈍い|にぶい|ĐỘN|Cùn, chậm chạp|包丁の切れ味が鈍くなりました。|Con dao bị cùn đi rồi.
緩い|ゆるい|HOÃN|Lỏng lẻo, rộng|このズボンはウエストが緩いです。|Chiếc quần này phần eo bị rộng.
きつい|きつい||Chật chội, khắc nghiệt|靴のサイズが少しきついです。|Cỡ giày hơi chật một chút.
荒い|あらい|HOANG|Dữ dội, thô bạo (sóng, tính tình)|今日は海の波が荒いです。|Hôm nay sóng biển dữ dội.
険しい|けわしい|HIỂM|Hiểm trở, dốc đứng|険しい山道を登ります。|Leo con đường núi hiểm trở.
平ら（な）|たいら|BÌNH|Bằng phẳng|平らな場所にテントを張ります。|Dựng lều ở nơi bằng phẳng.
透明（な）|とうめい|THẤU MINH|Trong suốt|透明なガラスのコップです。|Là chiếc cốc thủy tinh trong suốt.
真っ暗（な）|まっくら|CHÂN ÁM|Tối đen như mực|停電で部屋が真っ暗になりました。|Mất điện nên phòng tối đen như mực.
#Thiên nhiên & Môi trường N4
自然環境|しぜんかんきょう|TỰ NHIÊN HOÀN CẢNH|Môi trường tự nhiên|自然環境を大切にしなければなりません。|Chúng ta phải trân trọng môi trường tự nhiên.
資源|しげん|TƯ NGUYÊN|Tài nguyên|エネルギー資源を大切にします。|Tiết kiệm tài nguyên năng lượng.
リサイクル|リサイクル||Tái chế|ペットボトルをリサイクルに出します。|Đem chai nhựa đi tái chế.
ごみ箱|ごみばこ|TƯƠNG|Thùng rác|ごみを分別してごみ箱に捨てます。|Phân loại rác rồi bỏ vào thùng.
燃えるごみ|もえるごみ|NHIÊN|Rác cháy được|火曜日は燃えるごみの日です。|Thứ Ba là ngày thu gom rác cháy được.
資源ごみ|しげんごみ|TƯ NGUYÊN|Rác tái chế|缶と瓶は資源ごみです。|Lon và chai thủy tinh là rác tái chế.
汚染|おせん|Ô NHIỄM|Sự ô nhiễm|大気汚染が深刻な問題です。|Ô nhiễm không khí là vấn đề nghiêm trọng.
太陽|たいよう|THÁI DƯƠNG|Mặt trời|太陽が明るく輝いています。|Mặt trời đang chiếu sáng rực rỡ.
月|つき|NGUYỆT|Mặt trăng|今夜は満月がとても綺麗です。|Tối nay trăng tròn rất đẹp.
星|ほし|TINH|Ngôi sao|田舎の夜空は星がたくさん見えます。|Bầu trời đêm ở quê nhìn thấy rất nhiều sao.
光|ひかり|QUANG|Ánh sáng|窓から朝の光が差し込みます。|Ánh sáng ban mai chiếu qua cửa sổ.
影|かげ|ẢNH|Cái bóng|木の影で少し休みます。|Nghỉ một lát dưới bóng cây.
波|なみ|BA|Sóng biển|波の音を聞きながら歩きます。|Đi dạo vừa nghe tiếng sóng vỗ.
谷|たに|CỐC|Thung lũng|深い谷に橋が架かっています。|Cây cầu bắc qua thung lũng sâu.
山頂|さんちょう|SƠN ĐỈNH|Đỉnh núi|朝早く山頂に到着しました。|Đã lên tới đỉnh núi từ sáng sớm.
火山|かざん|HỎA SƠN|Núi lửa|富士山は有名な火山です。|Núi Phú Sĩ là ngọn núi lửa nổi tiếng.
洞窟|どうくつ|ĐỘNG QUẬT|Hang động|暗い洞窟の中を探検します。|Thám hiểm bên trong hang động tối.
草原|そうげん|THẢO NGUYÊN|Thảo nguyên, đồng cỏ|広い草原で馬が走っています。|Ngựa đang chạy trên thảo nguyên rộng lớn.
砂漠|さばく|SA MẠC|Sa mạc|砂漠は昼と夜の温度差が激しいです。|Sa mạc có chênh lệch nhiệt độ ngày đêm rất lớn.
植物|しょくぶつ|THỰC VẬT|Thực vật, cây cối|ベランダで色々な植物を育てています。|Trồng nhiều loại cây ở ban công.
枝|えだ|CHI|Cành cây|鳥が木の枝に止まっています。|Con chim đang đậu trên cành cây.
根|ね|CĂN|Rễ cây|木が地面に深く根を張ります。|Cây cắm rễ sâu xuống lòng đất.
種|たね|CHỦNG|Hạt giống|春に花の種を蒔きます。|Gieo hạt giống hoa vào mùa xuân.
実|み|THỰC|Quả, trái (trên cây)|秋になると木に赤い実がなります。|Đến mùa thu cây kết trái đỏ.
桜|さくら|ANH|Hoa anh đào|4月に桜が満開になります。|Tháng 4 hoa anh đào nở rộ.
紅葉|もみじ / こうよう|HỒNG DIỆP|Lá đỏ mùa thu|京都へ紅葉を見に行きます。|Đi Kyoto ngắm lá đỏ.
竹|たけ|TRÚC|Cây tre, trúc|竹林の中を散歩します。|Đi dạo trong rừng trúc.
松|まつ|TÙNG|Cây thông|庭に立派な松の木があります。|Trong vườn có cây thông rất đẹp.
昆虫|こんちゅう|CÔN TRÙNG|Côn trùng|夏休みに昆虫採集をします。|Sưu tầm côn trùng vào kỳ nghỉ hè.
蝶|ちょう|ĐIỆP|Con bướm|花の上に白い蝶が飛んでいます。|Con bướm trắng đang bay trên bông hoa.
蚊|か|VĂN|Con muỗi|窓を開けると蚊が入ってきます。|Mở cửa sổ ra là muỗi bay vào.
蜂|はち|PHONG|Con ong|蜂に刺されないように注意します。|Cẩn thận kẻo bị ong đốt.
蛙|かえる|OA|Con ếch|田んぼで蛙が鳴いています。|Ếch kêu ngoài ruộng.
蛇|へび|XÀ|Con rắn|草むらに蛇がいるかもしれません。|Trong bụi cỏ có thể có rắn.
猿|さる|VIÊN|Con khỉ|山で野生の猿を見ました。|Thấy khỉ hoang dã trên núi.
熊|くま|HÙNG|Con gấu|北海道には熊が生息しています。|Ở Hokkaido có loài gấu sinh sống.
兎|うさぎ|THỐ|Con thỏ|白い兎は耳が長いです。|Chú thỏ trắng có đôi tai dài.
鼠|ねずみ|THỬ|Con chuột|猫が鼠を追いかけます。|Con mèo đuổi theo con chuột.
豚|ぶた|ĐỒN|Con lợn, con heo|豚肉を使った料理を作ります。|Nấu món ăn dùng thịt lợn.
羊|ひつじ|DƯƠNG|Con cừu|牧場で羊の毛を刈ります。|Cắt lông cừu ở trang trại.
象|ぞう|TƯỢNG|Con voi|動物園で大きい象を見ました。|Xem con voi to lớn ở sở thú.
獅子 / ライオン|ライオン|SƯ TỬ|Con sư tử|ライオンは百獣の王です。|Sư tử là chúa tể muôn loài.
鯨|くじら|KÌNH|Cá voi|海で鯨を見るツアーに参加します。|Tham gia tour ngắm cá voi trên biển.
亀|かめ|QUY|Con rùa|亀は長生きする動物です。|Rùa là loài động vật sống thọ.
餌|えさ|NHỊ|Thức ăn cho vật nuôi/động vật|毎朝犬に餌をやります。|Mỗi sáng cho chó ăn.
季節風|きせつふう|QUÝ TIẾT PHONG|Gió mùa|冬は冷たい季節風が吹きます。|Mùa đông có gió mùa lạnh thổi.
梅雨|つゆ|MAI VŨ|Mùa mưa phùn (tháng 6 ở Nhật)|6月は梅雨の季節です。|Tháng 6 là mùa mưa phùn ở Nhật.
夕焼け|ゆうやけ|TỊCH THIÊU|Ráng chiều, hoàng hôn đỏ|今日の夕焼けはとても綺麗です。|Hoàng hôn hôm nay thật rực rỡ.
日の出|ひので|NHẬT XUẤT|Bình minh, mặt trời mọc|山頂から日の出を見ます。|Ngắm mặt trời mọc từ đỉnh núi.
日の入り|ひのいり|NHẬT NHẬP|Hoàng hôn, mặt trời lặn|冬は日の入りの時間が早いです。|Mùa đông mặt trời lặn sớm.
#Nghệ thuật & Thể thao N4
展覧会|てんらんかい|TRIỂN LÃM HỘI|Buổi triển lãm|美術館で写真の展覧会を見ます。|Xem triển lãm ảnh ở bảo tàng mỹ thuật.
コンサート|コンサート||Buổi hòa nhạc|好きな歌手のコンサートに行きます。|Đi xem buổi hòa nhạc của ca sĩ yêu thích.
演奏|えんそう|DIỄN TẤU|Sự biểu diễn nhạc cụ|ピアノの演奏を聴きます。|Nghe biểu diễn đàn piano.
楽器|がっき|NHẠC KHÍ|Nhạc cụ|何か楽器を弾くことができますか。|Bạn có thể chơi nhạc cụ nào không?
歌詞|かし|CA TỪ|Lời bài hát|日本の歌の歌詞を覚えます。|Học thuộc lời bài hát tiếng Nhật.
作曲|さっきょく|TÁC KHÚC|Sáng tác nhạc|自分で作詞と作曲をします。|Tự viết lời và sáng tác nhạc.
劇場|げきじょう|KỊCH TRƯỜNG|Nhà hát|劇場でミュージカルを見ます。|Xem nhạc kịch tại nhà hát.
舞台|ぶたい|VŨ ĐÀI|Sân khấu|舞台の上で踊ります。|Nhảy múa trên sân khấu.
俳優|はいゆう|BÀI ƯU|Diễn viên|彼は有名な映画俳優です。|Anh ấy là diễn viên điện ảnh nổi tiếng.
監督|かんとく|GIÁM ĐỐC|Đạo diễn / Huấn luyện viên trưởng|この映画の監督は誰ですか。|Đạo diễn của bộ phim này là ai?
主人公|しゅじんこう|CHỦ NHÂN CÔNG|Nhân vật chính|この小説の主人公は高校生です。|Nhân vật chính của tiểu thuyết này là học sinh cấp 3.
物語|ものがたり|VẬT NGỮ|Câu chuyện, truyền thuyết|日本の古い物語を読みます。|Đọc truyện cổ Nhật Bản.
詩|し|THI|Bài thơ|美しい詩を作ります。|Sáng tác bài thơ hay.
俳句|はいく|BÀI CÚ|Thơ Haiku (thơ 5-7-5 của Nhật)|季節の言葉を入れて俳句を詠みます。|Sáng tác thơ Haiku có dùng từ chỉ mùa.
書道|しょどう|THƯ ĐẠO|Thư pháp|筆と墨を使って書道を習います。|Học thư pháp bằng bút lông và mực tàu.
茶道|さどう|TRÀ ĐẠO|Trà đạo|茶道の体験教室に参加します。|Tham gia lớp trải nghiệm trà đạo.
華道|かどう|HOA ĐẠO|Nghệ thuật cắm hoa Ikebana|華道で季節の花を活けます。|Cắm hoa theo mùa trong nghệ thuật Hoa đạo.
柔道|じゅうどう|NHU ĐẠO|Võ Judo|道場で柔道の練習をします。|Tập luyện Judo tại võ đường.
剣道|けんどう|KIẾM ĐẠO|Kiếm đạo Kendo|兄は高校で剣道部に入っています。|Anh trai tôi tham gia câu lạc bộ kiếm đạo ở trường.
空手|からて|KHÔNG THỦ|Võ Karate|空手は世界中で人気の武道です。|Karate là môn võ thuật nổi tiếng khắp thế giới.
相撲|すもう|TƯƠNG PHÁC|Đấu vật Sumo|テレビで大相撲の試合を見ます。|Xem giải đấu Sumo trên tivi.
野球|やきゅう|DÃ CẦU|Bóng chày|日本では野球がとても人気です。|Ở Nhật bóng chày rất được yêu thích.
卓球|たっきゅう|TRÁC CẦU|Bóng bàn|体育館で卓球をします。|Chơi bóng bàn ở nhà thi đấu.
水泳|すいえい|THỦY VỊNH|Bơi lội|水泳は全身を使ういい運動です。|Bơi lội là môn thể thao vận động toàn thân rất tốt.
マラソン|マラソン||Chạy việt dã Marathon|市民マラソン大会に参加します。|Tham gia giải chạy Marathon thành phố.
スキー|スキー||Trượt tuyết|冬休みに北海道へスキーに行きます。|Nghỉ đông đi Hokkaido trượt tuyết.
スケート|スケート||Trượt băng|スケートリンクで滑ります。|Trượt băng ở sân trượt băng.
登山|とざん|ĐĂNG SƠN|Leo núi|週末は登山に行く予定です。|Cuối tuần dự định đi leo núi.
キャンプ|キャンプ||Cắm trại|川の近くでキャンプをします。|Cắm trại ở gần bờ sông.
釣り|つり|ĐIẾU|Câu cá|父の趣味は海釣りです。|Sở thích của bố tôi là câu cá biển.
将棋|しょうぎ|TƯỚNG KỲ|Cờ Shogi (cờ tướng Nhật)|祖父と将棋を指します。|Đánh cờ Shogi với ông nội.
囲碁|いご|VI KỲ|Cờ vây|囲碁のルールを覚えます。|Học luật chơi cờ vây.
トランプ|トランプ||Bài tây|みんなでトランプをして遊びます。|Mọi người cùng chơi bài tây.
花火|はなび|HOA HỎA|Pháo hoa|夏の花火大会を見に行きます。|Đi xem lễ hội pháo hoa mùa hè.
祭り|まつり|TẾ|Lễ hội|浴衣を着てお祭りに行きます。|Mặc Yukata đi trẩy hội.
盆踊り|ぼんおどり|BỒN DŨNG|Điệu múa lễ hội Obon|輪になって盆踊りを踊ります。|Xếp thành vòng tròn nhảy điệu Bon.
神社|じんじゃ|THẦN XÃ|Đền thờ Thần đạo|お正月に神社へ初詣に行きます。|Đầu năm mới đi lễ đền Thần đạo.
お寺|おてら|TỰ|Ngôi chùa Phật giáo|京都には古いお寺がたくさんあります。|Ở Kyoto có rất nhiều ngôi chùa cổ.
お守り|おまもり|THỦ|Bùa hộ mệnh, bùa may mắn|合格祈願のお守りを買いました。|Mua bùa cầu thi đỗ.
おみくじ|おみくじ||Quẻ xăm đầu năm|神社でおみくじを引いたら大吉でした。|Rút quẻ xăm ở đền được quẻ Đại Cát.
浴衣|ゆかた|DỤC Y|Trang phục Yukata mùa hè|花火大会に浴衣を着て行きます。|Mặc Yukata đi xem bắn pháo hoa.
着物|きもの|TRƯỚC VẬT|Trang phục Kimono truyền thống|成人式で綺麗な着物を着ます。|Mặc Kimono đẹp trong lễ Thành nhân.
草履|ぞうり|THẢO LÝ|Dép cói truyền thống Nhật|着物に合わせて草履を履きます。|Đi dép Zori cho hợp với bộ Kimono.
下駄|げた|HẠ ĐÀ|Guốc gỗ Geta|浴衣に下駄を履いて歩きます。|Mặc Yukata đi guốc gỗ Geta.
扇子|せんす|PHIẾN TỬ|Quạt xếp giấy|暑いので扇子で風を送ります。|Vì nóng nên dùng quạt xếp quạt mát.
うちわ|うちわ|ĐOÀN PHIẾN|Quạt nan tròn|お祭りでうちわをもらいました。|Được tặng quạt nan tròn ở lễ hội.
風鈴|ふうりん|PHONG LINH|Chuông gió|窓辺に風鈴を吊るします。|Treo chuông gió bên cửa sổ.
人形|にんぎょう|NHÂN HÌNH|Búp bê|伝統的な日本人形を飾ります。|Trang trí búp bê truyền thống Nhật Bản.
折り紙|おりがみ|CHIẾT CHỈ|Nghệ thuật gấp giấy Origami|子供に折り紙で鶴を折ってあげます。|Gấp hạc giấy Origami cho trẻ em.
温泉街|おんせんがい|ÔN TUYỀN NHAI|Khu phố suối nước nóng|浴衣姿で温泉街を散策します。|Mặc Yukata dạo quanh khu phố suối nước nóng.
#Đời sống & Dịch vụ N4
商店街|しょうてんがい|THƯƠNG ĐIẾM NHAI|Khu phố mua sắm|駅前の商店街はいつも賑やかです。|Khu phố mua sắm trước ga lúc nào cũng nhộn nhịp.
専門店|せんもんてん|CHUYÊN MÔN ĐIẾM|Cửa hàng chuyên doanh|ここはカメラの専門店です。|Đây là cửa hàng chuyên bán máy ảnh.
売り場|うりば|MẠI TRƯỜNG|Quầy bán hàng (trong siêu thị/TTTM)|靴売り場は3階にあります。|Quầy bán giày ở tầng 3.
試着室|しちゃくしつ|THÍ TRƯỚC THẤT|Phòng thử đồ|試着室でこのコートを着てみます。|Mặc thử chiếc áo khoác này trong phòng thử đồ.
特売|とくばい|ĐẶC MẠI|Bán giảm giá đặc biệt|今日は卵の特売日です。|Hôm nay là ngày bán trứng giảm giá đặc biệt.
消費税込み|しょうひぜいこみ|TIÊU PHÍ THUẾ NHẬP|Giá đã bao gồm thuế|この値段は消費税込みで1100円です。|Giá này đã bao gồm thuế là 1100 yên.
ポイントカード|ポイントカード||Thẻ tích điểm|レジでポイントカードを出します。|Đưa thẻ tích điểm ở quầy thu ngân.
自動販売機|じどうはんばいき|TỰ ĐỘNG PHIẾN MẠI CƠ|Máy bán hàng tự động|自動販売機で冷たいお茶を買います。|Mua trà lạnh ở máy bán hàng tự động.
宅配便|たくはいびん|TRẠCH PHỐI TIỆN|Dịch vụ chuyển phát nhanh tận nhà|実家から宅配便で果物が届きました。|Trái cây từ quê được gửi chuyển phát nhanh tới.
書留|かきとめ|THƯ LƯU|Thư bảo đảm|大切な書類を書留で送ります。|Gửi giấy tờ quan trọng bằng thư bảo đảm.
航空便|こうくうびん|HÀNG KHÔNG TIỆN|Bưu phẩm đường hàng không|ベトナムへ航空便で荷物を送ります。|Gửi đồ về Việt Nam bằng đường hàng không.
船便|ふなびん|THUYỀN TIỆN|Bưu phẩm đường tàu biển|船便は時間がかかりますが安いです。|Gửi đường biển mất thời gian nhưng rẻ.
宛先|あてさき|UYỂN TIÊN|Địa chỉ người nhận|封筒に宛先と名前を書きます。|Viết địa chỉ và tên người nhận lên phong bì.
差出人|さしだしにん|SAI XUẤT NHÂN|Người gửi|裏面に差出人の住所を書きます。|Viết địa chỉ người gửi ở mặt sau.
郵便番号|ゆうびんばんごう|BƯU TIỆN PHIÊN HIỆU|Mã bưu chính (Zip code)|郵便番号を正しく記入します。|Ghi chính xác mã bưu chính.
不動産屋|ふどうさんや|BẤT ĐỘNG SẢN ỐC|Công ty môi giới nhà đất|不動産屋でアパートを探してもらいます。|Nhờ công ty nhà đất tìm căn hộ.
敷金|しききん|PHU KIM|Tiền đặt cọc thuê nhà|契約時に敷金と礼金を払います。|Trả tiền cọc và tiền lễ khi ký hợp đồng thuê nhà.
礼金|れいきん|LỄ KIM|Tiền lễ cảm ơn chủ nhà (Nhật)|最近は礼金なしの物件も増えています。|Gần đây nhà thuê không mất tiền lễ cũng tăng.
大家さん|おおやさん|ĐẠI GIA|Chủ nhà trọ|大家さんはとても親切な方です。|Bác chủ nhà là người rất tốt bụng.
管理人|かんりにん|QUẢN LÝ NHÂN|Người quản lý tòa nhà|マンションの管理人さんに挨拶します。|Chào hỏi bác quản lý chung cư.
駐車場|ちゅうしゃじょう|TRÚ XA TRƯỜNG|Bãi đỗ xe ô tô|スーパーの駐車場に車を止めます。|Đỗ xe ở bãi đỗ xe của siêu thị.
駐輪場|ちゅうりんじょう|TRÚ LUÂN TRƯỜNG|Bãi gửi xe đạp|駅の駐輪場に自転車を置きます。|Gửi xe đạp ở bãi xe của nhà ga.
自動ドア|じどうドア|TỰ ĐỘNG|Cửa tự động|前に立つと自動ドアが開きます。|Đứng trước cửa là cửa tự động mở.
エスカレーター|エスカレーター||Thang cuốn|エスカレーターで上の階へ行きます。|Đi thang cuốn lên tầng trên.
エレベーター|エレベーター||Thang máy|エレベーターが故障中なので階段を使います。|Thang máy đang hỏng nên dùng cầu thang bộ.
コインランドリー|コインランドリー||Tiệm giặt tự động dùng xu|雨の日はコインランドリーで乾燥させます。|Ngày mưa đem quần áo ra tiệm giặt xu sấy khô.
忘れ物|わすれもの|VONG VẬT|Đồ để quên|電車に忘れ物をしました。|Tôi để quên đồ trên tàu điện.
落とし物|おとしもの|LẠC VẬT|Đồ đánh rơi|落とし物を交番に届けます。|Đem đồ nhặt được nộp cho bốt cảnh sát.
見物|けんぶつ|KIẾN VẬT|Tham quan, ngắm cảnh|東京見物に行きます。|Đi tham quan Tokyo.
見送り|みおくり|KIẾN TỐNG|Sự tiễn đưa|友達の見送りに空港へ行きました。|Ra sân bay tiễn bạn.
出迎え|でむかえ|XUẤT NGHÊNH|Sự đón tiếp|駅まで出迎えに行きます。|Ra nhà ga đón khách.
お祝い金|おいわいきん|CHÚC KIM|Tiền mừng (cưới, tốt nghiệp)|入学のお祝い金を渡します。|Trao tiền mừng nhập học.
お香典|おこうでん|HƯƠNG ĐIỂN|Tiền phúng điếu đám tang|お葬式にお香典を持って行きます。|Mang tiền phúng điếu đến đám tang.
お年玉|おとしだま|NIÊN NGỌC|Tiền lì xì năm mới|お正月に子供にお年玉をあげます。|Tết mừng tuổi lì xì cho trẻ em.
お中元|おちゅうげん|TRUNG NGUYÊN|Quà biếu mùa hè (giữa năm)|お世話になった人にお中元を贈ります。|Gửi quà biếu mùa hè cho người đã giúp đỡ mình.
お歳暮|おせいぼ|TUẾ MỘ|Quà biếu cuối năm|年末にお歳暮を送ります。|Gửi quà biếu dịp cuối năm.
記念日|きねんび|KỶ NIỆM NHẬT|Ngày kỷ niệm|今日は私たちの結婚記念日です。|Hôm nay là ngày kỷ niệm kết hôn của chúng tôi.
記念品|きねんひん|KỶ NIỆM PHẨM|Quà lưu niệm kỷ niệm|卒業の記念品をもらいました。|Nhận quà kỷ niệm tốt nghiệp.
景品|けいひん|CẢNH PHẨM|Giải thưởng, quà tặng kèm|くじ引きで景品が当たりました。|Bốc thăm trúng phần quà thưởng.
賞金|しょうきん|THƯỞNG KIM|Tiền thưởng giải đấu|コンテストで優勝して賞金をもらいました。|Vô địch cuộc thi và nhận được tiền thưởng.
賞状|しょうじょう|THƯỞNG TRẠNG|Giấy khen, bằng khen|校長先生から賞状をもらいます。|Nhận giấy khen từ thầy hiệu trưởng.
住所変更|じゅうしょへんこう|TRÚ SỞ BIẾN CANH|Thay đổi địa chỉ|銀行で住所変更の手続きをします。|Làm thủ tục đổi địa chỉ ở ngân hàng.
暗証|あんしょう|ÁM CHỨNG|Mật mã xác nhận|暗証番号を忘れないようにします。|Ghi nhớ để không quên mã số bí mật.
両替機|りょうがえき|LƯỠNG THẾ CƠ|Máy đổi tiền lẻ tự động|両替機で千円札を百円玉に替えます。|Đổi tờ 1000 yên sang xu 100 yên ở máy đổi tiền.
窓口|まどぐち|SONG KHẨU|Quầy giao dịch (ngân hàng, bưu điện)|3番の窓口でお待ちください。|Xin vui lòng đợi ở quầy giao dịch số 3.
整理券|せいりけん|CHỈNH LÝ KHOÁN|Phiếu số thứ tự|銀行に入ったらまず整理券を取ります。|Vào ngân hàng thì trước tiên lấy phiếu số thứ tự.
順番|じゅんばん|THUẬN PHIÊN|Thứ tự, lượt|順番に並んでください。|Xin hãy xếp hàng theo thứ tự.
混雑|こんざつ|HỖN TẠP|Sự đông đúc, chen chúc|休日は観光地が混雑します。|Ngày nghỉ các điểm du lịch rất đông đúc.
空席|くうせき|KHÔNG TỊCH|Chỗ trống (ghế ngồi)|電車の空席を探して座ります。|Tìm ghế trống trên tàu điện để ngồi.
満席|まんせき|MÃN TỊCH|Kín chỗ, hết ghế trống|人気のレストランはいつも満席です。|Nhà hàng nổi tiếng lúc nào cũng kín bàn.
#Phó từ & Biểu hiện N4+
すっかり|すっかり||Hoàn toàn, hẳn|秋になってすっかり涼しくなりました。|Sang thu trời trở nên mát mẻ hẳn.
ぴったり|ぴったり||Vừa khít, đúng boong|この靴は私の足にぴったりです。|Đôi giày này vừa khít chân tôi.
ぐっすり|ぐっすり||Ngủ say giấc|疲れていたのでぐっすり眠れました。|Vì mệt nên tôi đã ngủ một giấc thật say.
のんびり|のんびり||Thong thả, thư thái|温泉に入ってのんびり過ごします。|Ngâm suối nước nóng và nghỉ ngơi thư thái.
うっかり|うっかり||Lơ đễnh, vô ý, lỡ quên|うっかり約束の時間を忘れていました。|Tôi lơ đễnh quên mất giờ hẹn.
そっと|そっと||Nhẹ nhàng, khẽ khàng|赤ちゃんが起きないようにそっとドアを閉めます。|Đóng cửa khẽ khàng để em bé không thức giấc.
じっと|じっと||Chăm chú, đứng yên bất động|写真撮るからじっとしていてね。|Chụp ảnh đấy nên đứng yên nhé.
さっぱり|さっぱり||Sảng khoái, thanh đạm / Hoàn toàn không|シャワーを浴びてさっぱりしました。|Tắm vòi sen xong thấy sảng khoái hẳn.
にっこり|にっこり||Mỉm cười tươi|彼女は私を見てにっこり笑いました。|Cô ấy nhìn tôi và mỉm cười tươi.
はっきり|はっきり||Rõ ràng, rành mạch|自分の意見をはっきり言います。|Nói rõ ràng quan điểm của bản thân.
ぼんやり|ぼんやり||Mơ màng, lơ đãng, mờ nhạt|窓の外をぼんやり眺めています。|Nhìn lơ đãng ra ngoài cửa sổ.
ぎっしり|ぎっしり||Chật cứng, dày đặc|手帳に予定がぎっしり詰まっています。|Lịch trình ghi kín đặc trong sổ tay.
たっぷり|たっぷり||Đầy ắp, dồi dào, thoải mái|時間はたっぷりありますから焦らないで。|Thời gian còn thoải mái nên đừng vội.
ずいぶん|ずいぶん|TÙY PHÂN|Khá là, đáng kể|日本語がずいぶん上手になりましたね。|Tiếng Nhật của bạn giỏi lên đáng kể rồi nhỉ.
かなり|かなり||Khá, tương đối|この試験はかなり難しいです。|Kỳ thi này khá là khó.
相当|そうとう|TƯƠNG ĐƯƠNG|Khá là, tương đối|彼はこの分野に相当詳しいです。|Anh ấy khá am hiểu về lĩnh vực này.
およそ|およそ||Khoảng chừng, đại khái|駅までおよそ10分かかります。|Ra đến nhà ga mất khoảng 10 phút.
約|やく|ƯỚC|Khoảng chừng|会場には約100人の人が集まりました。|Khoảng 100 người đã tập trung tại hội trường.
少なくとも|すくなくとも|THIỂU|Ít nhất thì|少なくとも毎日30分は勉強します。|Ít nhất mỗi ngày tôi học 30 phút.
できるだけ|できるだけ||Cố gắng hết mức có thể|できるだけ早く返事を書きます。|Tôi sẽ viết hồi âm sớm nhất có thể.
せっかく|せっかく||Cất công, hiếm có dịp|せっかく日本へ来たのですから、富士山に登りたいです。|Đã cất công sang Nhật nên tôi muốn leo núi Phú Sĩ.
わざわざ|わざわざ||Cất công, đặc biệt dành thời gian|わざわざお越しいただきありがとうございます。|Cảm ơn ngài đã cất công đến đây.
とうとう|とうとう||Cuối cùng thì, rốt cuộc|とうとう卒業の日がやって来ました。|Cuối cùng ngày tốt nghiệp cũng đã đến.
結局|けっきょく|KẾT CỤC|Rốt cuộc, kết cục là|色々迷いましたが、結局買いませんでした。|Phân vân mãi nhưng rốt cuộc tôi đã không mua.
一度に|いちどに|NHẤT ĐỘ|Cùng một lúc|一度にたくさん食べるとお腹を壊します。|Ăn quá nhiều cùng một lúc sẽ bị đau bụng.
同時に|どうじに|ĐỒNG THỜI|Đồng thời, cùng lúc|仕事と勉強を同時に頑張ります。|Cố gắng đồng thời cả công việc và học tập.
互いに|たがいに|HỖ|Lẫn nhau, qua lại|お互いに尊重し合うことが大切です。|Tôn trọng lẫn nhau là điều rất quan trọng.
別々に|べつべつに|BIỆT BIỆT|Riêng rẽ, tách biệt|お会計は別々にお願いします。|Tính tiền riêng từng người giúp tôi.
直接|ちょくせつ|TRỰC TIẾP|Trực tiếp|本人に直接会って話します。|Gặp trực tiếp người đó để nói chuyện.
間接|かんせつ|GIÁN TIẾP|Gián tiếp|間接的な表現を使います。|Sử dụng cách diễn đạt gián tiếp.
突然|とつぜん|ĐỘT NHIÊN|Đột ngột, bất thình lình|突然電話がかかってきました。|Đột nhiên có điện thoại gọi tới.
偶然|ぐうぜん|NGẪU NHIÊN|Tình cờ, ngẫu nhiên|駅で偶然高校の同級生に会いました。|Tình cờ gặp bạn học cấp 3 ở nhà ga.
当然|とうぜん|ĐƯƠNG NHIÊN|Đương nhiên, tất nhiên|約束を守るのは当然のことです。|Giữ lời hứa là chuyện đương nhiên.
もちろん|もちろん|VẬT LUẬN|Tất nhiên rồi, dĩ nhiên|「手伝ってくれますか」「はい、もちろんです」|'Bạn giúp tôi nhé?' 'Vâng, tất nhiên rồi.'
決して～ない|けっして～ない|QUYẾT|Quyết không, tuyệt đối không|この秘密は決して誰にも言いません。|Bí mật này tôi tuyệt đối không nói với ai.
めったに～ない|めったに～ない||Hiếm khi, ít khi|忙しくてめったに映画を見ません。|Vì bận nên tôi hiếm khi xem phim.
さほど～ない|さほど～ない||Không... đến mức đó|今日はさほど寒くありません。|Hôm nay trời không lạnh đến mức đó.
まるで|まるで||Cứ như thể là|今日はまるで夏のように暑いです。|Hôm nay nóng cứ như mùa hè vậy.
おかげさまで|おかげさまで|ÂM DẠNG|Nhờ trời, trộm vía (đáp lời hỏi thăm)|おかげさまで元気にしております。|Nhờ trời tôi vẫn khỏe ạ.
お大事に|おだいじに|ĐẠI SỰ|Chúc mau khỏe bệnh|風邪ですか。どうぞお大事に。|Bạn bị cảm à? Chúc bạn mau khỏe nhé.
お疲れ様でした|おつかれさまでした|BÌ DẠNG|Bạn đã vất vả rồi (chào cuối giờ làm)|今日も一日お疲れ様でした。|Hôm nay cả ngày bạn đã vất vả rồi.
ご苦労様|ごくろうさま|KHỔ LAO DẠNG|Vất vả rồi (cấp trên nói với cấp dưới)|遠くまで配達ご苦労様でした。|Giao hàng đi xa vất vả cho cậu rồi.
お世話になります|おせわになります|THẾ THOẠI|Cảm ơn vì đã/sẽ giúp đỡ chăm sóc|これから大変お世話になります。|Từ nay rất mong nhận được sự giúp đỡ của anh/chị.
遠慮なく|えんりょなく|VIỄN LỰ|Đừng ngại ngùng, cứ tự nhiên|どうぞ遠慮なく召し上がってください。|Xin mời cứ tự nhiên dùng bữa đừng ngại.
お先に失礼します|おさきにしつれいします|TIÊN THẤT LỄ|Tôi xin phép về trước ạ|仕事が終わったのでお先に失礼します。|Xong việc rồi nên tôi xin phép về trước ạ.
かしこまりました|かしこまりました||Tôi đã rõ / Xin tuân lệnh (kính ngữ)|はい、かしこまりました。すぐお持ちします。|Vâng, tôi đã rõ ạ. Tôi sẽ mang ra ngay.
申し訳ありません|もうしわけありません|THÂN DỊCH|Thành thật xin lỗi (rất trang trọng)|お待たせして大変申し訳ありません。|Thành thật xin lỗi vì đã để quý khách phải đợi.
お邪魔します|おじゃまします|TÀ MA|Xin phép làm phiền (khi bước vào nhà người khác)|玄関で「お邪魔します」と言って入ります。|Nói 'Xin phép làm phiền' ở cửa rồi bước vào.
お構いなく|おかまいなく|CẤU|Xin đừng khách sáo bận tâm|どうぞお構いなく。|Xin anh/chị đừng bận tâm tiếp đón ạ.
ご無沙汰しています|ごぶさたしています|VÔ SA THẢI|Lâu rồi không liên lạc / hỏi thăm|先生、ご無沙汰しております。|Thưa thầy, lâu rồi em mới lại hỏi thăm thầy ạ.
#Học thuật & Giáo dục N4
学期|がっき|HỌC KỲ|Học kỳ|日本の学校は4月に新学期が始まります。|Trường học Nhật Bản bắt đầu học kỳ mới vào tháng 4.
時間割|じかんわり|THỜI GIAN CÁT|Thời khóa biểu|明日の時間割を確認して教科書を入れます。|Xem thời khóa biểu ngày mai để xếp sách giáo khoa.
教科書|きょうかしょ|GIÁO KHOA THƯ|Sách giáo khoa|教科書の30ページを開いてください。|Hãy mở sách giáo khoa trang 30.
参考書|さんこうしょ|THAM KHẢO THƯ|Sách tham khảo|本屋でJLPTの参考書を買います。|Mua sách tham khảo JLPT ở hiệu sách.
辞典|じてん|TỪ ĐIỂN|Từ điển, bách khoa toàn thư|漢和辞典で漢字の成り立ちを調べます。|Tra nguồn gốc chữ Hán bằng từ điển Hán-Nhật.
黒板|こくばん|HẮC BẢN|Bảng đen|先生が黒板にチョークで字を書きます。|Thầy giáo viết chữ lên bảng đen bằng phấn.
出席|しゅっせき|XUẤT TỊCH|Có mặt, điểm danh đi học|毎日欠かさず授業に出席します。|Đi học đầy đủ không nghỉ buổi nào.
欠席|けっせき|KHUYẾT TỊCH|Vắng mặt, nghỉ học|熱があるので今日の授業を欠席します。|Vì bị sốt nên hôm nay tôi xin nghỉ học.
遅刻|ちこく|TRÌ KHẮC|Đi học muộn, đi làm trễ|寝坊して授業に遅刻しました。|Ngủ quên nên đã đi học muộn.
早退|そうたい|TẢO THOÁI|Về sớm (trước giờ tan học/tan làm)|体調が悪くて早退させていただきました。|Vì trong người không khỏe nên tôi xin phép về sớm.
成績|せいせき|THÀNH TÍCH|Thành tích học tập, điểm số|真面目に勉強して成績が上がりました。|Học hành chăm chỉ nên điểm số đã tăng lên.
点数|てんすう|ĐIỂM SỐ|Điểm số|テストで90点以上の点数を取ります。|Đạt điểm số trên 90 điểm trong bài kiểm tra.
満点|まんてん|MÃN ĐIỂM|Điểm tuyệt đối (100 điểm)|漢字のテストで満点を取りました。|Tôi đã đạt điểm tuyệt đối bài kiểm tra Kanji.
平均|へいきん|BÌNH QUÂN|Trung bình|今回の試験の平均点は75点です。|Điểm trung bình của kỳ thi lần này là 75 điểm.
暗記|あんき|ÁM KÝ|Học thuộc lòng|新しい単語を100個暗記します。|Học thuộc lòng 100 từ mới.
理解|りかい|LÝ GIẢI|Sự thấu hiểu, hiểu bài|文法の仕組みをよく理解します。|Hiểu rõ cấu trúc của ngữ pháp.
知識|ちしき|TRI THỨC|Kiến thức, tri thức|本を読んで専門知識を身につけます。|Đọc sách để trau dồi kiến thức chuyên môn.
能力|のうりょく|NĂNG LỰC|Năng lực, khả năng|日本語能力試験のN4を受けます。|Tôi dự thi kỳ thi Năng lực tiếng Nhật N4.
実力|じつりょく|THỰC LỰC|Thực lực|本番で実力を発揮できるように頑張ります。|Cố gắng để phát huy thực lực khi thi thật.
レベル|レベル||Trình độ, cấp độ|自分のレベルに合った本を選びます。|Chọn sách phù hợp với trình độ của bản thân.
初級|しょきゅう|SƠ CẤP|Sơ cấp|初級の文法をマスターしました。|Đã nắm vững ngữ pháp sơ cấp.
中級|ちゅうきゅう|TRUNG CẤP|Trung cấp|来月から中級のクラスに進みます。|Tháng sau tôi sẽ lên lớp trung cấp.
上級|じょうきゅう|THƯỢNG CẤP|Cao cấp, thượng cấp|上級の日本語を目指しています。|Tôi đang hướng tới trình độ tiếng Nhật cao cấp.
奨学金|しょうがくきん|TƯỞNG HỌC KIM|Học bổng|奨学金をもらって日本の大学へ留学します。|Nhận học bổng để đi du học đại học ở Nhật.
学費|がくひ|HỌC PHÍ|Học phí|アルバイトをして学費を稼ぎます。|Đi làm thêm để kiếm tiền đóng học phí.
学部|がくぶ|HỌC BỘ|Khoa (trong trường đại học)|私は工学部で建築を学びました。|Tôi đã học kiến trúc tại khoa Kỹ thuật.
大学院|だいがくいん|ĐẠI HỌC VIỆN|Cao học, sau đại học|大学卒業後、大学院に進学します。|Sau khi tốt nghiệp đại học sẽ học lên cao học.
論文|ろんぶん|LUẬN VĂN|Luận văn, bài nghiên cứu|卒業論文のテーマを決めます。|Chọn đề tài cho luận văn tốt nghiệp.
発表|はっぴょう|PHÁT BIỂU|Thuyết trình, công bố|ゼミで研究結果を発表します。|Thuyết trình kết quả nghiên cứu trong nhóm.
図書館カード|としょかんカード|ĐỒ THƯ QUÁN|Thẻ thư viện|図書館カードを作って本を借ります。|Làm thẻ thư viện để mượn sách.
返却期限|へんきゃくきげん|PHẢN KHƯỚC KỲ HẠN|Hạn trả sách|本の返却期限を守って返します。|Trả sách đúng hạn quy định.
貸し出し|かしだし|THẢI XUẤT|Sự cho mượn, cho thuê|一人5冊まで貸し出しができます。|Mỗi người có thể mượn tối đa 5 quyển.
自習室|じしゅうしつ|TỰ TẬP THẤT|Phòng tự học|試験前は自習室で夜まで勉強します。|Trước kỳ thi học ở phòng tự học đến tối.
模擬試験|もぎしけん|MÔ NGHĨ THÍ NGHIỆM|Kỳ thi thử|本番の前に模擬試験を受けて実力を試します。|Thi thử trước kỳ thi thật để kiểm tra năng lực.
合格発表|ごうかくはっぴょう|HỢP CÁCH PHÁT BIỂU|Công bố kết quả trúng tuyển|ドキドキしながら合格発表を待ちます。|Hồi hộp chờ đợi công bố kết quả đỗ.
`;

  const vocabOut = [];
  let curTopic = 'Từ vựng N4 mở rộng';
  RAW_VOCAB_N4_2.trim().split('\n').forEach((line) => {
    const t = line.trim();
    if (!t || t.startsWith('//')) return;
    if (t.startsWith('#')) { curTopic = t.slice(1).trim(); return; }
    const p = t.split('|');
    if (p.length >= 4 && p[0]) {
      vocabOut.push({
        id: `v_n4p_${vocabOut.length + 1}`,
        level: 'N4',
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

  win.EXTERNAL_VOCAB_N4 = (win.EXTERNAL_VOCAB_N4 || []).concat(vocabOut);
})(typeof window !== 'undefined' ? window : globalThis);