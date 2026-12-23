// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N3: TỪ VỰNG PHẦN 1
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
  const RAW_VOCAB_N3_1 = `
#Công việc & Sự nghiệp N3
業務|ぎょうむ|NGHIỆP VỤ|Nghiệp vụ, công việc chuyên môn|新しい業務にもだいぶ慣れてきました。|Tôi đã quen dần với nghiệp vụ mới.
勤務|きんむ|CẦN VỤ|Làm việc, công tác|東京の本社に勤務しています。|Tôi đang công tác tại trụ sở chính ở Tokyo.
出勤|しゅっきん|XUẤT CẦN|Đi làm, có mặt ở công ty|毎朝8時半に出勤します。|Mỗi sáng tôi đến công ty lúc 8 rưỡi.
退勤|たいきん|THOÁI CẦN|Tan làm, rời công ty|今日は定時に退勤する予定です。|Hôm nay tôi dự định tan làm đúng giờ.
研修|けんしゅう|NGHIÊN TU|Đào tạo, tập huấn|新入社員は一か月間研修を受けます。|Nhân viên mới tham gia đào tạo 1 tháng.
指導|しどう|CHỈ ĐẠO|Chỉ đạo, hướng dẫn|先輩の丁寧な指導に感謝しています。|Tôi biết ơn sự hướng dẫn tận tình của tiền bối.
指示|しじ|CHỈ THỊ|Chỉ thị, mệnh lệnh|部長の指示に従って資料を修正した。|Sửa tài liệu theo chỉ thị của trưởng phòng.
上司|じょうし|THƯỢNG TI|Cấp trên|困ったことがあればすぐ上司に報告します。|Nếu có khó khăn hãy báo ngay cho cấp trên.
部下|ぶか|BỘ HẠ|Cấp dưới|彼は部下の意見をよく聞く課長だ。|Anh ấy là tổ trưởng rất lắng nghe cấp dưới.
経営|けいえい|KINH DOANH|Quản trị, điều hành doanh nghiệp|将来は自分で会社を経営したい。|Tương lai tôi muốn tự điều hành công ty.
営業|えいぎょう|DOANH NGHIỆP|Kinh doanh, bán hàng (Sales)|営業の仕事は人とのつながりが大切だ。|Công việc kinh doanh coi trọng mối quan hệ.
開発|かいはつ|KHAI PHÁT|Phát triển (sản phẩm, phần mềm)|新しいアプリの開発チームに参加した。|Tham gia nhóm phát triển ứng dụng mới.
製造|せいぞう|CHẾ TẠO|Sản xuất, chế tạo|この工場では自動車部品を製造している。|Nhà máy này sản xuất linh kiện ô tô.
品質|ひんしつ|PHẨM CHẤT|Chất lượng sản phẩm|品質管理を徹底して信頼を守る。|Kiểm soát chất lượng triệt để để giữ uy tín.
作業|さぎょう|TÁC NGHIỆP|Thao tác, công việc kỹ thuật|安全第一で作業を進めてください。|Hãy tiến hành công việc với an toàn trên hết.
手順|てじゅん|THỦ THUẬN|Quy trình, trình tự các bước|マニュアル通りに手順を確認する。|Kiểm tra quy trình theo sổ tay hướng dẫn.
見積もり|みつもり|KIẾN TÍCH|Báo giá, dự toán|工事費の見積もりを依頼しました。|Tôi đã yêu cầu báo giá chi phí thi công.
請求|せいきゅう|THỈNH CẦU|Yêu cầu thanh toán, đòi quyền lợi|月末に取引先へ請求書を送る。|Cuối tháng gửi hóa đơn thanh toán cho đối tác.
報酬|ほうしゅう|BÁO THÙ|Thù lao, tiền công|成果に見合った報酬を受け取る。|Nhận thù lao xứng đáng với thành quả.
有給休暇|ゆうきゅうきゅうか|HỮU CẤP HƯU HẠ|Nghỉ phép có lương|来週有給休暇を取って帰省します。|Tuần sau tôi xin nghỉ phép có lương về quê.
採用|さいよう|THÁI DỤNG|Tuyển dụng, áp dụng ý tưởng|私の提案がプロジェクトに採用された。|Đề xuất của tôi đã được áp dụng cho dự án.
志望|しぼう|CHÍ VỌNG|Nguyện vọng (ứng tuyển, thi cử)|面接で志望動機をはっきり伝えた。|Trình bày rõ lý do ứng tuyển khi phỏng vấn.
適性|てきせい|THÍCH TÍNH|Năng khiếu, sự phù hợp nghề nghiệp|自分の適性に合った仕事を選びたい。|Muốn chọn việc phù hợp năng khiếu bản thân.
独立|どくりつ|ĐỘC LẬP|Độc lập, tự mở công ty riêng|経験を積んで30歳で独立した。|Tích lũy kinh nghiệm rồi ra làm riêng năm 30 tuổi.
協力|きょうりょく|HIỆP LỰC|Hợp tác, chung sức|部署を超えて協力し合うことが重要だ。|Hợp tác liên phòng ban rất quan trọng.
在宅勤務|ざいたくきんむ|TẠI TRẠCH CẦN VỤ|Làm việc tại nhà (WFH)|週に二回は在宅勤務ができます。|Một tuần có thể làm việc tại nhà 2 lần.
正社員|せいしゃいん|CHÍNH XÃ VIÊN|Nhân viên chính thức|アルバイトから正社員になった。|Từ làm thêm trở thành nhân viên chính thức.
定年|ていねん|ĐỊNH NIÊN|Tuổi nghỉ hưu|父は来年定年を迎えます。|Bố tôi sang năm đến tuổi nghỉ hưu.
業績|ぎょうせき|NGHIỆP TÍCH|Kết quả kinh doanh|今期は会社の業績が大きく伸びた。|Kỳ này kết quả kinh doanh tăng mạnh.
売上|うりあげ|MẠI THƯỢNG|Doanh số, doanh thu|新商品の売上が好調です。|Doanh số sản phẩm mới rất tốt.
経費|けいひ|KINH PHÍ|Kinh phí, chi phí công tác|出張の経費を精算します。|Thanh toán chi phí chuyến công tác.
顧客|こきゃく|CỐ KHÁCH|Khách hàng (trang trọng)|顧客満足度を高めることが目標だ。|Mục tiêu là nâng cao sự hài lòng khách hàng.
要望|ようぼう|YẾU VỌNG|Nguyện vọng, yêu cầu của khách|お客様の要望を丁寧に聞き取ります。|Lắng nghe kỹ yêu cầu của khách hàng.
苦情|くじょう|KHỔ TÌNH|Khiếu nại, phàn nàn|商品の不具合について苦情が入った。|Có khiếu nại về lỗi sản phẩm.
宣伝|せんでん|TUYÊN TRUYỀN|Quảng bá, tuyên truyền|SNSを使って新製品を宣伝する。|Dùng mạng xã hội quảng bá sản phẩm mới.
議事録|ぎじろく|NGHỊ SỰ LỤC|Biên bản cuộc họp|会議の議事録をまとめて全員に送る。|Tổng hợp biên bản họp gửi cho mọi người.
日程|にってい|NHẬT TRÌNH|Lịch trình, ngày giờ|出張の日程を調整しています。|Đang điều chỉnh lịch trình công tác.
役割|やくわり|DỊCH CÁT|Vai trò, phần việc|チーム内での自分の役割を果たす。|Hoàn thành tốt vai trò trong nhóm.
#Xã hội & Kinh tế N3
景気|けいき|CẢNH KHÍ|Tình hình kinh tế, thị trường|景気の回復にはまだ時間がかかる。|Việc phục hồi kinh tế vẫn cần thời gian.
貿易|ぼうえき|MẬU DỊCH|Ngoại thương, mậu dịch|両国の貿易額が過去最高になった。|Kim ngạch thương mại hai nước đạt kỷ lục.
金融|きんゆう|KIM DUNG|Tài chính, ngân hàng|金融機関で口座を開設します。|Mở tài khoản tại tổ chức tài chính.
資金|しきん|TƯ KIM|Nguồn vốn, kinh phí|起業するための資金を集めている。|Đang huy động vốn để khởi nghiệp.
税金|ぜいきん|THUẾ KIM|Tiền thuế|税金は公共サービスのために使われる。|Tiền thuế dùng cho các dịch vụ công.
政策|せいさく|CHÍNH SÁCH|Chính sách|子育て支援の新しい政策が始まった。|Chính sách mới hỗ trợ nuôi con đã bắt đầu.
議論|ぎろん|NGHỊ LUẬN|Tranh luận, thảo luận|長時間にわたって激しい議論が続いた。|Cuộc thảo luận sôi nổi kéo dài nhiều giờ.
解決策|かいけつさく|GIẢI QUYẾT SÁCH|Giải pháp|根本的な解決策を見つける必要がある。|Cần tìm ra giải pháp tận gốc.
人権|じんけん|NHÂN QUYỀN|Quyền con người|すべての人の人権が尊重されるべきだ。|Quyền con người cần được tôn trọng.
差別|さべつ|SAI BIỆT|Sự phân biệt đối xử|性別や国籍による差別をなくそう。|Hãy xóa bỏ phân biệt giới tính và quốc tịch.
治安|ちあん|TRỊ AN|An ninh trật tự|この地域は治安が良くて住みやすい。|Khu vực này an ninh tốt nên dễ sống.
被害|ひがい|BỊ HẠI|Thiệt hại|台風による大きな被害が出た。|Đã xảy ra thiệt hại lớn do bão.
救助|きゅうじょ|CỨU TRỢ|Cứu hộ, cứu trợ|救助隊がすぐに現場へ駆けつけた。|Đội cứu hộ lập tức có mặt tại hiện trường.
復興|ふっこう|PHỤC HƯNG|Tái thiết, phục hồi|被災地の復興を心から応援している。|Hết lòng ủng hộ tái thiết vùng thiên tai.
普及|ふきゅう|PHỔ CẬP|Phổ biến rộng rãi|キャッシュレス決済が急速に普及した。|Thanh toán không tiền mặt phổ biến nhanh.
減少|げんしょう|GIẢM THIỂU|Suy giảm|紙の新聞を読む人が減少している。|Người đọc báo giấy đang giảm dần.
拡大|かくだい|KHUẾCH ĐẠI|Mở rộng, phóng to|海外市場への販売を拡大する。|Mở rộng bán hàng ra thị trường nước ngoài.
縮小|しゅくしょう|SÚC TIỂU|Thu hẹp, thu nhỏ|経費を削減して規模を縮小した。|Cắt giảm chi phí và thu hẹp quy mô.
安定|あんてい|AN ĐỊNH|Ổn định|収入が安定して安心しました。|Thu nhập ổn định nên tôi yên tâm rồi.
発展|はってん|PHÁT TRIỂN|Phát triển|観光産業が地域の経済を発展させた。|Du lịch đã giúp kinh tế địa phương phát triển.
公共|こうきょう|CÔNG CỘNG|Công cộng|公共の場所ではマナーを守りましょう。|Hãy giữ phép lịch sự ở nơi công cộng.
住民|じゅうみん|TRÚ DÂN|Cư dân địa phương|地元住民の意見を聞いて計画を決める。|Lắng nghe ý kiến cư dân để chốt kế hoạch.
都市部|としぶ|ĐÔ THỊ BỘ|Khu vực đô thị|都市部に人口が集中しています。|Dân số đang tập trung vào khu đô thị.
農村|のうそん|NÔNG THÔN|Nông thôn|美しい農村の風景が広がっている。|Phong cảnh nông thôn xinh đẹp trải dài.
移民|いみん|DI DÂN|Người nhập cư, di dân|多くの国で移民政策が議論されている。|Chính sách nhập cư được bàn ở nhiều nước.
観光業|かんこうぎょう|QUAN QUANG NGHIỆP|Ngành du lịch|ダナンは観光業がとても盛んです。|Ngành du lịch ở Đà Nẵng rất phát triển.
賃金|ちんぎん|NHẪM KIM|Tiền công, tiền lương|最低賃金が引き上げられました。|Mức lương tối thiểu đã được nâng lên.
条約|じょうやく|ĐIỀU ƯỚC|Hiệp ước quốc tế|両国間で平和条約が結ばれた。|Hiệp ước hòa bình được ký kết giữa hai nước.
外交|がいこう|NGOẠI GIAO|Ngoại giao|外交関係を強化するために訪問した。|Đến thăm để tăng cường quan hệ ngoại giao.
統計|とうけい|THỐNG KÊ|Thống kê, số liệu|最新の統計データをもとに分析する。|Phân tích dựa trên số liệu thống kê mới nhất.
割合|わりあい|CÁT HỢP|Tỷ lệ, phần trăm|高齢者の割合が年々増えている。|Tỷ lệ người cao tuổi tăng qua từng năm.
#Tư duy & Cảm xúc N3
判断|はんだん|PHÁN ĐOÁN|Phán đoán, quyết định|状況を正確に見て判断してください。|Hãy nhìn chính xác tình huống rồi phán đoán.
予想|よそう|DỰ TƯỞNG|Dự đoán, dự tính|予想以上にテストが難しかった。|Bài kiểm tra khó hơn dự đoán.
推測|すいそく|SUY TRẮC|Suy đoán|前後の文脈から単語の意味を推測する。|Suy đoán nghĩa từ qua ngữ cảnh trước sau.
発見|はっけん|PHÁT KIẾN|Phát hiện, khám phá|散歩中に素敵なカフェを発見した。|Phát hiện quán cà phê đẹp khi đi dạo.
発想|はっそう|PHÁT TƯỞNG|Ý tưởng, lối tư duy|自由な発想から名案が生まれる。|Ý tưởng hay nảy sinh từ tư duy tự do.
集中|しゅうちゅう|TẬP TRUNG|Tập trung tinh thần|静かな部屋で勉強に集中します。|Tập trung học bài trong phòng yên tĩnh.
意欲|いよく|Ý DỤC|Động lực, tinh thần hăng hái|学習意欲を高めるために目標を決める。|Đặt mục tiêu để tăng động lực học tập.
情熱|じょうねつ|TÌNH NHIỆT|Đam mê, nhiệt huyết|彼は音楽に強い情熱を注いでいる。|Anh ấy dồn nhiệt huyết lớn cho âm nhạc.
勇気|ゆうき|DŨNG KHÍ|Dũng khí, can đảm|勇気を出して日本語で話しかけてみた。|Lấy can đảm thử bắt chuyện bằng tiếng Nhật.
誇り|ほこり|KHOA|Niềm tự hào|自分の仕事に誇りを持っています。|Tôi rất tự hào về công việc của mình.
憧れる|あこがれる|SUNG|Ngưỡng mộ, khao khát|有名な建築家に憧れてこの道を選んだ。|Ngưỡng mộ kiến trúc sư nổi tiếng nên chọn nghề này.
羨む|うらやむ|TIỆN|Ghen tị, ao ước|他人を羨むより自分を磨こう。|Thay vì ghen tị người khác hãy rèn bản thân.
焦る|あせる|TIÊU|Sốt ruột, cuống cuồng|時間が足りなくなって焦ってしまった。|Thiếu thời gian nên tôi bị cuống lên.
迷う|まよう|MÊ|Phân vân, lạc đường|どの参考書を買うか迷っています。|Đang phân vân không biết mua sách nào.
悩む|なやむ|NÃO|Phiền não, trăn trở|将来の進路について深く悩んでいる。|Đang trăn trở sâu sắc về tương lai.
落ち込む|おちこむ|LẠC NHẬP|Suy sụp, chán nản|テストが悪くて少し落ち込んでいる。|Bài thi điểm kém nên hơi chán nản.
励ます|はげます|LỆ|Động viên, khích lệ|落ち込んでいる友達を優しく励ました。|Dịu dàng động viên bạn đang buồn.
慰める|なぐさめる|ÚY|An ủi|泣いている子供を慰めてあげた。|An ủi đứa trẻ đang khóc.
疑う|うたがう|NGHI|Nghi ngờ|あまりにうまい話なので少し疑っている。|Câu chuyện quá ngon ăn nên hơi nghi ngờ.
確信|かくしん|XÁC TÍN|Tin chắc, xác tín|必ず成功すると確信しています。|Tôi tin chắc nhất định sẽ thành công.
後悔|こうかい|HẬU HỐI|Sự hối hận|後悔しないように全力を尽くします。|Cố gắng hết sức để không phải hối hận.
反省|はんせい|PHẢN TỈNH|Sự tự kiểm điểm|失敗を反省して次に活かします。|Kiểm điểm thất bại để rút kinh nghiệm.
恐怖|きょうふ|KHỦNG BỐ|Nỗi sợ hãi|高いところに立つと恐怖を感じる。|Đứng ở nơi cao tôi cảm thấy sợ hãi.
驚き|おどろき|KINH|Sự ngạc nhiên|そのニュースはみんなに大きな驚きを与えた。|Tin tức đó làm mọi người rất bất ngờ.
喜び|よろこび|HỈ|Niềm vui mừng|合格の喜びを家族と分かち合った。|Chia sẻ niềm vui thi đỗ cùng gia đình.
悲しみ|かなしみ|BI|Nỗi buồn|時間が経てば悲しみも少しずつ和らぐ。|Thời gian trôi qua nỗi buồn cũng dần nguôi.
怒り|いかり|NỘ|Cơn tức giận|怒りを抑えて冷静に話し合った。|Kìm nén cơn giận để nói chuyện bình tĩnh.
気分転換|きぶんてんかん|KHÍ PHÂN CHUYỂN HOÁN|Thay đổi không khí, thư giãn|勉強の合間に散歩して気分転換する。|Đi dạo giữa giờ học để thay đổi không khí.
達成感|たっせいかん|ĐẠT THÀNH CẢM|Cảm giác thành tựu|難しい課題をやり終えて達成感がある。|Hoàn thành bài khó thấy có cảm giác thành tựu.
#Giao tiếp & Đời sống N3
挨拶|あいさつ|AI TẠT|Lời chào hỏi, phát biểu|引っ越しの挨拶に隣人を訪ねた。|Sang thăm chào hỏi hàng xóm khi mới chuyển nhà.
礼儀|れいぎ|LỄ NGHI|Lễ nghi, phép lịch sự|礼儀正しい態度は良い印象を与える。|Thái độ lễ phép tạo ấn tượng tốt.
評判|ひょうばん|BÌNH PHÁN|Danh tiếng, lời khen chê|駅前の新しいパン屋は評判がいい。|Tiệm bánh mới trước ga được khen lắm.
噂|うわさ|TÔN|Tin đồn|噂をそのまま信じてはいけない。|Không nên tin nguyên xi vào tin đồn.
秘密|ひみつ|BÍ MẬT|Bí mật|二人の間の秘密を守ります。|Giữ kín bí mật giữa hai người.
言い訳|いいわけ|NGÔN DỊCH|Lời biện minh, viện cớ|遅刻したのに言い訳ばかりしている。|Đã đi muộn mà còn toàn viện cớ.
文句|もんく|VĂN CÚ|Lời phàn nàn, càu nhàu|文句を言わずに最後まで頑張った。|Không phàn nàn lời nào mà cố gắng đến cùng.
悪口|わるぐち|ÁC KHẨU|Nói xấu sau lưng|人の悪口は言わないようにしよう。|Đừng nói xấu người khác.
自慢|じまん|TỰ MẠN|Khoe khoang, tự hào|母の料理は私の自慢です。|Món ăn mẹ nấu là niềm tự hào của tôi.
お世辞|おせじ|THẾ TỪ|Lời khen xã giao|お世辞でも褒められると嬉しい。|Dù là lời khen xã giao nhưng nghe vẫn vui.
仲直り|なかなおり|TRỌNG TRỰC|Làm lành, giảng hòa|喧嘩した友達とすぐ仲直りした。|Đã nhanh chóng làm lành với bạn.
待ち合わせ|まちあわせ|ĐÃI HỢP|Hẹn gặp ở điểm hẹn|待ち合わせの場所に10分前に着いた。|Đến điểm hẹn trước 10 phút.
同窓会|どうそうかい|ĐỒNG SONG HỘI|Họp lớp|10年ぶりに高校の同窓会が開かれた。|Sau 10 năm buổi họp lớp cấp 3 được tổ chức.
歓迎会|かんげいかい|HOAN NGHÊNH HỘI|Tiệc chào đón|新入社員の歓迎会を企画しました。|Lên kế hoạch tiệc chào đón nhân viên mới.
送別会|そうべつかい|TỐNG BIỆT HỘI|Tiệc chia tay|転勤する先輩の送別会に参加した。|Tham dự tiệc chia tay tiền bối chuyển công tác.
忘年会|ぼうねんかい|VONG NIÊN HỘI|Tiệc tất niên cuối năm|12月は会社の忘年会で忙しい。|Tháng 12 bận rộn với tiệc tất niên công ty.
新年会|しんねんかい|TÂN NIÊN HỘI|Tiệc tân niên đầu năm|1月に親戚と新年会を開きます。|Tháng 1 mở tiệc tân niên cùng họ hàng.
家計|かけい|GIA KẾ|Tài chính gia đình|家計簿をつけて支出を管理している。|Ghi sổ chi tiêu để quản lý tài chính gia đình.
日用品|にちようひん|NHẬT DỤNG PHẨM|Đồ dùng thiết yếu hằng ngày|ドラッグストアで日用品をまとめ買いする。|Mua gộp đồ dùng thiết yếu ở cửa hàng tiện ích.
家電|かでん|GIA ĐIỆN|Đồ điện gia dụng|引っ越しに合わせて新しい家電を買った。|Mua đồ điện gia dụng mới dịp chuyển nhà.
#Động từ N3 cốt lõi
実施する|じっしする|THỰC THI|Thực thi, tiến hành|来週アンケート調査を実施します。|Tuần sau sẽ tiến hành khảo sát.
実行する|じっこうする|THỰC HÀNH|Thực hiện (kế hoạch)|立てた計画をすぐ実行に移す。|Đưa kế hoạch đã lập vào thực hiện ngay.
検討する|けんとうする|KIỂM THẢO|Xem xét, cân nhắc kỹ|ご提案いただいた件を社内で検討します。|Chúng tôi sẽ xem xét đề xuất trong nội bộ.
修正する|しゅうせいする|TU CHÍNH|Chỉnh sửa (lỗi, văn bản)|図面の細かいミスを修正しました。|Đã chỉnh sửa các lỗi nhỏ trên bản vẽ.
変更する|へんこうする|BIẾN CANH|Thay đổi (lịch trình, thiết kế)|急用で会議の時間を変更した。|Đổi giờ họp do có việc đột xuất.
統一する|とういつする|THỐNG NHẤT|Thống nhất, đồng bộ|資料のフォントと色を統一します。|Thống nhất phông chữ và màu sắc tài liệu.
省略する|しょうりゃくする|TỈNH LƯỢC|Lược bớt, viết tắt|時間がないので細かい説明は省略します。|Không có thời gian nên lược bớt giải thích.
重視する|じゅうしする|TRỌNG THỊ|Coi trọng|量より質を重視して選びます。|Coi trọng chất lượng hơn số lượng khi chọn.
無視する|むしする|VÔ THỊ|Phớt lờ, làm ngơ|警告を無視してはいけない。|Không được phớt lờ lời cảnh báo.
影響する|えいきょうする|ẢNH HƯỞNG|Gây ảnh hưởng|睡眠不足は集中力に大きく影響する。|Thiếu ngủ ảnh hưởng lớn đến sự tập trung.
関係する|かんけいする|QUAN HỆ|Có liên quan đến|この部署の仕事に関係する資料です。|Đây là tài liệu liên quan đến công việc phòng này.
独立する|どくりつする|ĐỘC LẬP|Tự lập, tách riêng|大学卒業と同時に親から独立した。|Tự lập khỏi bố mẹ ngay khi tốt nghiệp đại học.
成長する|せいちょうする|THÀNH TRƯỞNG|Trưởng thành, lớn mạnh|失敗を乗り越えて人として成長した。|Vượt qua thất bại và trưởng thành hơn.
上達する|じょうたつする|THƯỢNG ĐẠT|Tiến bộ, giỏi lên (kỹ năng)|毎日話せば会話がどんどん上達します。|Nói mỗi ngày thì giao tiếp tiến bộ vùn vụt.
発揮する|はっきする|PHÁT HUY|Phát huy (năng lực)|本番で日頃の実力を発揮できた。|Đã phát huy được thực lực khi thi thật.
活用する|かつようする|HOẠT DỤNG|Vận dụng hiệu quả|通勤時間を活用して単語を覚える。|Tận dụng thời gian đi làm để học từ vựng.
応用する|おうようする|ỨNG DỤNG|Ứng dụng kiến thức|基礎を固めてから応用問題に挑戦する。|Củng cố nền tảng rồi làm bài ứng dụng.
証明する|しょうめいする|CHỨNG MINH|Chứng minh|データを使って自分の主張を証明する。|Dùng dữ liệu để chứng minh quan điểm.
説明する|せつめいする|THUYẾT MINH|Giải thích rõ|相手が納得するように丁寧に説明する。|Giải thích cặn kẽ để đối phương hiểu và đồng tình.
要約する|ようやくする|YẾU ƯỚC|Tóm tắt|長い記事を三行に要約してください。|Hãy tóm tắt bài báo dài trong 3 dòng.
引用する|いんようする|DẪN DỤNG|Trích dẫn|レポートに専門家の言葉を引用する。|Trích dẫn lời chuyên gia vào báo cáo.
記録する|きろくする|KÝ LỤC|Ghi chép, lưu kỷ lục|毎日の勉強時間をアプリに記録する。|Ghi lại thời gian học vào ứng dụng.
整理する|せいりする|CHỈNH LÝ|Sắp xếp ngăn nắp, hệ thống hóa|頭の中の考えを紙に書いて整理する。|Viết ra giấy để sắp xếp lại suy nghĩ.
管理する|かんりする|QUẢN LÝ|Quản lý|スケジュールをしっかり管理します。|Quản lý lịch trình thật chặt chẽ.
交換する|こうかんする|GIAO HOÁN|Trao đổi, thay thế|初対面の相手と名刺を交換する。|Trao đổi danh thiếp với người mới gặp lần đầu.
共有する|きょうゆうする|CỘNG HỮU|Chia sẻ dùng chung|最新データをクラウドでチームと共有する。|Chia sẻ dữ liệu mới nhất qua đám mây.
接続する|せつぞくする|TIẾP TỤC|Kết nối (mạng, thiết bị)|Wi-Fiに接続してデータを同期します。|Kết nối Wi-Fi để đồng bộ dữ liệu.
操作する|そうさする|THAO TÁC|Thao tác, điều khiển máy|スマホを片手で簡単に操作できます。|Có thể thao tác điện thoại bằng một tay.
設置する|せっちする|THIẾT TRÍ|Lắp đặt, bố trí|駅に新しい案内板が設置された。|Bảng hướng dẫn mới đã được lắp ở ga.
撤去する|てっきょする|TRIỆT KHỨ|Tháo dỡ, di dời|古い建物を安全に撤去します。|Tháo dỡ tòa nhà cũ một cách an toàn.
目指す|めざす|MỤC CHỈ|Hướng tới (mục tiêu)|今年の12月にN3合格を目指しています。|Hướng tới mục tiêu đỗ N3 tháng 12 này.
取り組む|とりくむ|THỦ TỔ|Bắt tay vào giải quyết nghiêm túc|新しい課題に前向きに取り組む。|Tích cực bắt tay vào giải quyết bài toán mới.
やり遂げる|やりとげる|TOẠI|Hoàn thành trọn vẹn đến cùng|どんなに大変でも最後までやり遂げたい。|Dù vất vả thế nào cũng muốn hoàn thành đến cùng.
受け継ぐ|うけつぐ|THỤ KẾ|Kế thừa, tiếp nối|職人の技を若い世代が受け継ぐ。|Thế hệ trẻ kế thừa tay nghề nghệ nhân.
気づく|きづく|KHÍ PHÓ|Nhận ra, phát hiện ra|自分の発音の癖にやっと気づいた。|Cuối cùng cũng nhận ra lỗi phát âm của mình.
#Tính từ & Phó từ N3
前向き（な）|まえむき|TIỀN HƯỚNG|Tích cực, lạc quan|何事にも前向きに挑戦する姿勢が好きだ。|Thích thái độ lạc quan thử thách mọi việc.
客観的（な）|きゃっかんてき|KHÁCH QUAN ĐÍCH|Khách quan|客観的な視点から物事を分析する。|Phân tích sự việc từ góc nhìn khách quan.
主観的（な）|しゅかんてき|CHỦ QUAN ĐÍCH|Chủ quan|主観的な感想だけでなくデータも載せる。|Đưa cả dữ liệu chứ không chỉ cảm nhận chủ quan.
効率的（な）|こうりつてき|HIỆU SUẤT ĐÍCH|Có hiệu suất cao, hiệu quả|効率的な暗記法を身につけました。|Đã nắm được phương pháp ghi nhớ hiệu quả.
効果的（な）|こうかてき|HIỆU QUẢ ĐÍCH|Có hiệu quả rõ rệt|シャドーイングはリスニングに効果的だ。|Shadowing rất hiệu quả cho kỹ năng nghe.
実用的（な）|じつようてき|THỰC DỤNG ĐÍCH|Thực tế, thiết thực|実用的で使いやすいデザインですね。|Thiết kế thực tế và dễ sử dụng nhỉ.
基本的（な）|きほんてき|CƠ BẢN ĐÍCH|Cơ bản, nền tảng|基本的なマナーをまず覚えましょう。|Trước tiên hãy nhớ phép lịch sự cơ bản.
一般的（な）|いっぱんてき|NHẤT BAN ĐÍCH|Phổ thông, nói chung|これは日本で一般的な挨拶です。|Đây là câu chào phổ biến ở Nhật Bản.
専門的（な）|せんもんてき|CHUYÊN MÔN ĐÍCH|Mang tính chuyên môn|専門的な知識を分かりやすく説明する。|Giải thích kiến thức chuyên môn dễ hiểu.
国際的（な）|こくさいてき|QUỐC TẾ ĐÍCH|Mang tầm quốc tế|国際的な舞台で活躍したいです。|Tôi muốn hoạt động trên sân khấu quốc tế.
魅力的（な）|みりょくてき|MỊ LỰC ĐÍCH|Hấp dẫn, lôi cuốn|京都は何度行っても魅力的な街だ。|Kyoto đi bao nhiêu lần vẫn rất cuốn hút.
健康的（な）|けんこうてき|KIỆN KHANG ĐÍCH|Lành mạnh, tốt cho sức khỏe|早寝早起きの健康的な生活を送る。|Sống lành mạnh ngủ sớm dậy sớm.
穏やか（な）|おだやか|ỔN|Điềm đạm, ôn hòa|彼はいつも穏やかな話し方をする。|Anh ấy lúc nào cũng nói chuyện điềm đạm.
盛ん（な）|さかん|THỊNH|Phát triển rầm rộ, sôi nổi|この地域は農業がとても盛んです。|Khu vực này nông nghiệp phát triển mạnh.
重大（な）|じゅうだい|TRỌNG ĐẠI|Trọng đại, nghiêm trọng|小さなミスが重大な事故につながる。|Lỗi nhỏ có thể dẫn tới tai nạn nghiêm trọng.
急激（な）|きゅうげき|CẤP KÍCH|Đột ngột, nhanh chóng mặt|気温の急激な変化で体調を崩した。|Nhiệt độ thay đổi đột ngột nên bị mệt.
極めて|きわめて|CỰC|Cực kỳ, hết sức|このデータは極めて信頼性が高い。|Dữ liệu này có độ tin cậy cực kỳ cao.
わずかに|わずかに|CẬN|Một chút ít, vỏn vẹn|去年に比べて売上がわずかに増えた。|So với năm ngoái doanh thu tăng nhẹ.
あらかじめ|あらかじめ|DỰ|Trước, sẵn từ trước|会議の資料はあらかじめ読んでおきます。|Đọc sẵn tài liệu cuộc họp từ trước.
ただちに|ただちに|TRỰC|Ngay lập tức (trang trọng)|問題が見つかったらただちに報告する。|Phát hiện vấn đề phải báo cáo ngay lập tức.
再び|ふたたび|TÁI|Một lần nữa, lại lần nữa|来年再び日本を訪れたいと思っています。|Năm sau muốn lại sang thăm Nhật lần nữa.
滅多に|めったに|DIỆT ĐA|Hiếm khi (đi với phủ định)|ダナンでは滅多に雪が降らない。|Ở Đà Nẵng hầu như không bao giờ có tuyết.
つい|つい||Lỡ, vô tình (không kìm được)|面白くてつい夜更かししてしまった。|Hay quá nên tôi lỡ thức khuya mất.
思わず|おもわず|TƯ|Bất giác, theo phản xạ|綺麗な景色を見て思わず声を上げた。|Thấy cảnh đẹp bất giác thốt lên.
要するに|ようするに|YẾU|Tóm lại là, nói ngắn gọn là|要するに毎日続けることが一番大事だ。|Tóm lại là duy trì mỗi ngày quan trọng nhất.
#Khoa học & Môi trường N3
技術革新|ぎじゅつかくしん|KỸ THUẬT CÁCH TÂN|Đổi mới công nghệ|技術革新によって生活が便利になった。|Nhờ đổi mới công nghệ mà cuộc sống tiện lợi.
自動化|じどうか|TỰ ĐỘNG HÓA|Sự tự động hóa|工場の生産ラインを自動化する。|Tự động hóa dây chuyền sản xuất nhà máy.
通信網|つうしんもう|THÔNG TÍN VÕNG|Mạng lưới viễn thông|高速な通信網が全国に広がっている。|Mạng lưới viễn thông tốc độ cao phủ toàn quốc.
個人情報|こじんじょうほう|CÁ NHÂN TÌNH BÁO|Thông tin cá nhân|個人情報の取り扱いには厳重に注意する。|Hết sức cẩn trọng khi xử lý thông tin cá nhân.
セキュリティ|セキュリティ||Bảo mật, an ninh mạng|パスワードを複雑にしてセキュリティを高める。|Đặt mật khẩu phức tạp để tăng bảo mật.
電力|でんりょく|ĐIỆN LỰC|Điện năng, điện lực|太陽光発電で電力をまかなう。|Đáp ứng điện năng bằng điện mặt trời.
省エネ|しょうエネ|TỈNH|Tiết kiệm năng lượng|省エネタイプの冷蔵庫に買い替えた。|Đổi sang tủ lạnh loại tiết kiệm điện.
二酸化炭素|にさんかたんそ|NHỊ TOAN HÓA THÁN TỐ|Khí CO2|二酸化炭素の排出量を減らす取り組み。|Nỗ lực cắt giảm lượng khí thải CO2.
生態系|せいたいけい|SINH THÁI HỆ|Hệ sinh thái|森の生態系を守る活動をしている。|Hoạt động bảo vệ hệ sinh thái rừng.
異常気象|いじょうきしょう|DỊ THƯỜNG KHÍ TƯỢNG|Thời tiết cực đoan, bất thường|世界各地で異常気象が報告されている。|Thời tiết bất thường xảy ra khắp thế giới.
耐震|たいしん|NẠI CHẤN|Chống động đất|日本の新しいビルは耐震基準が厳しい。|Tòa nhà mới ở Nhật có chuẩn chống động đất chặt.
素材|そざい|TỐ TÀI|Chất liệu, vật liệu|軽くて丈夫な新しい素材が開発された。|Vật liệu mới vừa nhẹ vừa bền được phát triển.
設計図|せっけいず|THIẾT KẾ ĐỒ|Bản vẽ thiết kế|設計図をもとに模型を制作します。|Chế tạo mô hình dựa trên bản vẽ thiết kế.
精度|せいど|TINH ĐỘ|Độ chính xác|音声認識の精度が年々上がっている。|Độ chính xác nhận diện giọng nói tăng từng năm.
実験室|じっけんしつ|THỰC NGHIỆM THẤT|Phòng thí nghiệm|大学の実験室で新しい薬を研究する。|Nghiên cứu thuốc mới ở phòng thí nghiệm.
#Con người & Quan hệ xã hội N3
知人|ちじん|TRI NHÂN|Người quen|知人の紹介で今の会社に入りました。|Nhờ người quen giới thiệu tôi vào công ty này.
親友|しんゆう|THÂN HỮU|Bạn thân|彼とは小学校からの親友です。|Anh ấy là bạn thân của tôi từ hồi tiểu học.
仲間|なかま|TRỌNG GIAN|Bạn bè đồng hành, đồng đội|同じ目標を持つ仲間と勉強しています。|Đang học cùng những người bạn chung mục tiêu.
相手|あいて|TƯƠNG THỦ|Đối phương, người đối diện|相手の立場になって考えることが大切だ。|Đặt mình vào vị trí đối phương rất quan trọng.
他人|たにん|THA NHÂN|Người ngoài, người khác|他人の意見を素直に聞く姿勢が大事だ。|Thái độ lắng nghe ý kiến người khác rất quan trọng.
個人|こじん|CÁ NHÂN|Cá nhân|これはあくまで個人の意見です。|Đây chỉ thuần túy là ý kiến cá nhân.
個性|こせい|CÁ TÍNH|Cá tính, nét riêng|一人ひとりの個性を大切にしたい。|Muốn trân trọng cá tính của từng người.
性格|せいかく|TÍNH CÁCH|Tính cách|明るくて前向きな性格の人です。|Là người có tính cách vui vẻ, lạc quan.
人柄|ひとがら|NHÂN BÍNH|Nhân cách, tính nết|彼女はその優しい人柄で皆に好かれている。|Cô ấy được mọi người yêu quý nhờ nhân cách hiền hậu.
長男|ちょうなん|TRƯỞNG NAM|Con trai cả|彼は三人兄弟の長男です。|Anh ấy là con trai cả trong nhà có 3 anh em.
次男|じなん|THỨ NAM|Con trai thứ hai|次男は大学で建築を学んでいます。|Con trai thứ hai đang học kiến trúc ở đại học.
長女|ちょうじょ|TRƯỞNG NỮ|Con gái cả|長女は来年結婚する予定です。|Con gái cả dự định kết hôn vào năm sau.
末っ子|すえっこ|MẠT TỬ|Con út|私は四人兄弟の末っ子です。|Tôi là con út trong gia đình 4 anh chị em.
双子|ふたご|SONG TỬ|Sinh đôi|二人は声までそっくりな双子だ。|Hai người họ là cặp sinh đôi giống nhau đến cả giọng nói.
親戚|しんせき|THÂN THÍCH|Họ hàng, bà con|お正月には親戚が実家に集まります。|Dịp Tết họ hàng tụ họp đông đủ ở nhà quê.
義理|ぎり|NGHĨA LÝ|Nghĩa tình, bổn phận / Bên nhà vợ-chồng|義理の兄はとても親切な人です。|Anh rể (anh vợ/chồng) là người rất tốt bụng.
婚約|こんやく|HÔN ƯỚC|Đính hôn|先週、彼女と婚約しました。|Tuần trước tôi đã đính hôn với cô ấy.
新婚|しんこん|TÂN HÔN|Mới cưới|新婚旅行で京都へ行く予定です。|Dự định đi tuần trăng mật ở Kyoto.
離婚|りこん|LY HÔN|Ly hôn|価値観の違いで離婚する夫婦もいる。|Cũng có vợ chồng ly hôn vì khác biệt quan điểm sống.
独身|どくしん|ĐỘC THÂN|Độc thân|独身のうちに世界中を旅したい。|Muốn đi du lịch khắp thế giới khi còn độc thân.
主婦|しゅふ|CHỦ PHỤ|Người nội trợ|母は専業主婦として家族を支えた。|Mẹ làm nội trợ toàn thời gian chăm lo cho gia đình.
世帯|せたい|THẾ ĐẠI|Hộ gia đình|最近、一人暮らしの世帯が増えている。|Gần đây số hộ gia đình sống một mình đang tăng.
若者|わかもの|NHƯỢC GIẢ|Giới trẻ, thanh niên|この音楽は若者の間で大流行している。|Bản nhạc này đang cực hot trong giới trẻ.
高齢者|こうれいしゃ|CAO LINH GIẢ|Người cao tuổi|高齢者が安心して暮らせる町を目指す。|Hướng tới thành phố nơi người cao tuổi sống an tâm.
障害者|しょうがいしゃ|CHƯỚNG NGẠI GIẢ|Người khuyết tật|障害者のための設備を整えています。|Đang hoàn thiện trang thiết bị cho người khuyết tật.
専門家|せんもんか|CHUYÊN MÔN GIA|Chuyên gia|専門家のアドバイスを参考にして決める。|Tham khảo lời khuyên của chuyên gia rồi quyết định.
指導者|しどうしゃ|CHỈ ĐẠO GIẢ|Người hướng dẫn, nhà lãnh đạo|優れた指導者のもとで練習に励む。|Chăm chỉ luyện tập dưới sự dẫn dắt của thầy giỏi.
代表|だいひょう|ĐẠI BIỂU|Đại diện|クラスを代表してスピーチをしました。|Tôi đại diện lớp lên phát biểu.
委員|いいん|ỦY VIÊN|Ủy viên, thành viên ban|実行委員として祭りの準備を進める。|Tiến hành chuẩn bị lễ hội với tư cách thành viên ban tổ chức.
会員|かいいん|HỘI VIÊN|Hội viên, thành viên|ジムの会員になって毎日通っている。|Đăng ký hội viên phòng gym và đi tập mỗi ngày.
観客|かんきゃく|QUAN KHÁCH|Khán giả|スタジアムは満員の観客で埋まった。|Sân vận động chật kín khán giả.
通行人|つうこうにん|THÔNG HÀNH NHÂN|Người đi đường|親切な通行人に道を教えてもらった。|Được người đi đường tốt bụng chỉ đường cho.
歩行者|ほこうしゃ|BỘ HÀNH GIẢ|Người đi bộ|歩行者優先で安全運転を心がける。|Lái xe an toàn ưu tiên người đi bộ.
運転手|うんてんしゅ|VẬN CHUYỂN THỦ|Tài xế|バスの運転手さんに感謝を伝えた。|Gửi lời cảm ơn tới bác tài xế xe buýt.
乗客|じょうきゃく|THỪA KHÁCH|Hành khách|乗客の安全を最優先に運行します。|Vận hành với sự an toàn của hành khách lên hàng đầu.
記者|きしゃ|KÝ GIẢ|Phóng viên, nhà báo|新聞記者が現場で取材を行っている。|Phóng viên báo chí đang tác nghiệp tại hiện trường.
作家|さっか|TÁC GIA|Nhà văn, tác giả|好きな作家の新刊を予約しました。|Tôi đã đặt trước sách mới của nhà văn yêu thích.
職人|しょくにん|CHỨC NHÂN|Nghệ nhân, thợ lành nghề|熟練の職人が一つずつ手作りしている。|Nghệ nhân lành nghề làm thủ công từng chiếc một.
大工|だいく|ĐẠI CÔNG|Thợ mộc|祖父は腕のいい大工でした。|Ông nội tôi từng là một người thợ mộc giỏi.
農家|のうか|NÔNG GIA|Nhà nông, hộ nông dân|地元の農家から新鮮な野菜を直接買う。|Mua rau tươi trực tiếp từ hộ nông dân địa phương.
漁師|りょうし|NGƯ SƯ|Ngư dân|漁師が朝早く海へ船を出す。|Ngư dân cho tàu ra khơi từ sáng sớm.
#Nhà cửa & Sinh hoạt N3
住宅|じゅうたく|TRÚ TRẠCH|Nhà ở, khu dân cư|静かな住宅街に引っ越しました。|Tôi đã chuyển tới khu dân cư yên tĩnh.
一戸建て|いっこだて|NHẤT HỘ KIẾN|Nhà riêng nguyên căn|将来は庭付きの一戸建てを建てたい。|Tương lai muốn xây nhà riêng có sân vườn.
賃貸|ちんたい|NHẪM THẢI|Cho thuê (nhà, phòng)|駅前の賃貸マンションを探している。|Đang tìm căn hộ chung cư cho thuê trước ga.
物件|ぶっけん|VẬT KIỆN|Bất động sản, căn hộ cho thuê|条件に合う物件がやっと見つかった。|Cuối cùng cũng tìm thấy căn nhà hợp điều kiện.
間取り|まどり|GIAN THỦ|Bố cục mặt bằng phòng|日当たりが良くて間取りも気に入った。|Nhiều ánh sáng và bố cục phòng cũng rất ưng.
日当たり|ひあたり|NHẬT ĐƯƠNG|Độ đón nắng|南向きの部屋は日当たりが抜群だ。|Phòng hướng Nam đón nắng tuyệt vời.
風通し|かぜとおし|PHONG THÔNG|Độ thoáng gió|窓を二か所開けると風通しがいい。|Mở hai cửa sổ thì gió lùa rất thoáng.
廊下|ろうか|LANG HẠ|Hành lang|廊下を走らないでください。|Xin đừng chạy ngoài hành lang.
階段|かいだん|GIAI ĐOẠN|Cầu thang|健康のために階段を使うようにしている。|Vì sức khỏe nên tôi cố gắng đi cầu thang bộ.
ベランダ|ベランダ||Ban công|晴れた日にベランダで布団を干す。|Ngày nắng phơi chăn ngoài ban công.
物置|ものおき|VẬT TRÍ|Nhà kho nhỏ, chỗ cất đồ|冬用のタイヤを物置にしまっておく。|Cất lốp xe mùa đông vào nhà kho.
家具|かぐ|GIA CỤ|Đồ nội thất|シンプルなデザインの家具で統一した。|Đồng bộ bằng đồ nội thất thiết kế tối giản.
照明|しょうめい|CHIẾU MINH|Hệ thống chiếu sáng, đèn|部屋の照明をLEDに変えて節電する。|Đổi đèn phòng sang LED để tiết kiệm điện.
冷暖房|れいだんぼう|LÃNH NOÃN PHÒNG|Điều hòa hai chiều nóng lạnh|この部屋は冷暖房が完備されている。|Phòng này trang bị đầy đủ điều hòa hai chiều.
換気|かんき|HOÁN KHÍ|Thông gió, lưu thông không khí|一時間ごとに窓を開けて換気します。|Mỗi tiếng mở cửa sổ thông gió một lần.
掃除機|そうじき|TẢO TRỪ CƠ|Máy hút bụi|週末に部屋全体に掃除機をかける。|Cuối tuần hút bụi toàn bộ căn phòng.
洗濯機|せんたくき|TẨY TRẠC CƠ|Máy giặt|洗濯機を回している間に料理を作る。|Tranh thủ nấu ăn trong lúc máy giặt đang chạy.
乾燥機|かんそうき|CÀN TÁO CƠ|Máy sấy quần áo|梅雨の時期は乾燥機が大活躍する。|Mùa mưa phùn máy sấy quần áo cực kỳ hữu dụng.
炊飯器|すいはんき|XÚY PHẠN CƠ|Nồi cơm điện|朝起きる時間に合わせて炊飯器をセットする。|Hẹn giờ nồi cơm điện khớp với giờ thức dậy.
冷蔵庫|れいぞうこ|LÃNH TẠNG KHỐ|Tủ lạnh|冷蔵庫の中を整理して食材を確認する。|Sắp xếp tủ lạnh và kiểm tra nguyên liệu.
冷凍庫|れいとうこ|LÃNH ĐÔNG KHỐ|Ngăn đá, tủ đông|冷凍庫に作り置きのおかずを保存する。|Bảo quản thức ăn nấu sẵn trong ngăn đá.
電子レンジ|でんしレンジ|ĐIỆN TỬ|Lò vi sóng|お弁当を電子レンジで二分温める。|Hâm nóng cơm hộp 2 phút bằng lò vi sóng.
水道代|すいどうだい|THỦY ĐẠO ĐẠI|Tiền nước|今月の水道代は先月より安かった。|Tiền nước tháng này rẻ hơn tháng trước.
電気代|でんきだい|ĐIỆN KHÍ ĐẠI|Tiền điện|こまめにスイッチを切って電気代を抑える。|Tắt công tắc thường xuyên để giảm tiền điện.
ガス代|ガスだい|ĐẠI|Tiền ga|冬はお湯を多く使うのでガス代が高い。|Mùa đông dùng nhiều nước nóng nên tiền ga cao.
停電|ていでん|ĐÌNH ĐIỆN|Mất điện|台風の影響で一時的に停電した。|Bị mất điện tạm thời do ảnh hưởng của bão.
断水|だんすい|ĐOẠN THỦY|Mất nước, cắt nước|工事のため明日の午前中は断水します。|Sáng mai cắt nước để thi công công trình.
水漏れ|みずもれ|THỦY LẬU|Rò rỉ nước|台所の蛇口から水漏れしている。|Vòi nước ở nhà bếp đang bị rò rỉ.
蛇口|じゃぐち|XÀ KHẨU|Vòi nước|使い終わったら蛇口をしっかり締める。|Dùng xong nhớ vặn chặt vòi nước.
排水口|はいすいこう|BÀI THỦY KHẨU|Lỗ thoát nước|排水口を定期的に掃除して詰まりを防ぐ。|Vệ sinh lỗ thoát nước định kỳ để chống tắc.
鍵穴|かぎあな|KIỆN HUYỆT|Ổ khóa, lỗ tra chìa|暗くて鍵穴がよく見えなかった。|Tối quá nên không nhìn rõ ổ khóa.
防犯|ぼうはん|PHÒNG PHẠM|Phòng chống trộm cắp|防犯カメラが入口に設置されている。|Camera chống trộm được lắp ở lối vào.
騒音|そうおん|TAO ÂM|Tiếng ồn|夜遅くの騒音は近所迷惑になる。|Tiếng ồn lúc khuya làm phiền hàng xóm.
分別|ぶんべつ|PHÂN BIỆT|Phân loại (rác)|ルールに従ってゴミを正しく分別する。|Phân loại rác đúng theo quy định.
粗大ごみ|そだいごみ|THÔ ĐẠI|Rác cồng kềnh (bàn, tủ, xe đạp)|古い机を粗大ごみとして申し込む。|Đăng ký vứt chiếc bàn cũ diện rác cồng kềnh.
領収書|りょうしゅうしょ|LĨNH THU THƯ|Hóa đơn, biên lai|会社に提出するので領収書をください。|Cho tôi hóa đơn để nộp về công ty.
保証人|ほしょうにん|BẢO CHỨNG NHÂN|Người bảo lãnh|部屋を借りるとき保証人が必要だった。|Khi thuê phòng cần phải có người bảo lãnh.
名義|めいぎ|DANH NGHĨA|Tên đứng tên (tài khoản, hợp đồng)|契約の名義を本人に変更しました。|Đã đổi tên đứng hợp đồng sang chính chủ.
手続き|てつづき|THỦ TỤC|Thủ tục|転出と転入の手続きを市役所で済ませた。|Hoàn tất thủ tục chuyển đi và chuyển đến ở ủy ban.
#Ẩm thực & Sức khỏe N3
食材|しょくざい|THỰC TÀI|Nguyên liệu thực phẩm|地元の旬の食材を使って料理する。|Nấu ăn bằng nguyên liệu đúng mùa địa phương.
旬|しゅん|TUẦN|Đúng mùa (thực phẩm ngon nhất)|秋はさんまや栗が旬を迎えます。|Mùa thu là chính vụ của cá thu đao và hạt dẻ.
栄養|えいよう|DINH DƯỠNG|Dinh dưỡng|栄養バランスの良い食事を心がける。|Chú ý ăn uống cân bằng dinh dưỡng.
成分|せいぶん|THÀNH PHẦN|Thành phần (dinh dưỡng, hóa học)|食品の裏面で栄養成分を確認する。|Kiểm tra thành phần dinh dưỡng ở mặt sau bao bì.
賞味期限|しょうみきげん|THƯỞNG VỊ KỲ HẠN|Hạn sử dụng ngon nhất|牛乳の賞味期限が明日で切れる。|Hạn sử dụng của sữa hết vào ngày mai.
消費期限|しょうひきげん|TIÊU PHÍ KỲ HẠN|Hạn sử dụng an toàn|生ものは消費期限内に食べきりましょう。|Đồ tươi sống hãy ăn hết trong hạn sử dụng.
調味料|ちょうみりょう|ĐIỀU VỊ LIỆU|Gia vị|基本の調味料を台所に揃えている。|Sắm đầy đủ các gia vị cơ bản trong bếp.
味付け|あじつけ|VỊ PHÓ|Nêm nếm gia vị|薄めの味付けの方が健康にいい。|Nêm nếm nhạt một chút tốt cho sức khỏe hơn.
食欲|しょくよく|THỰC DỤC|Cảm giác thèm ăn|夏バテで最近あまり食欲がない。|Gần đây mệt vì nắng nóng nên không thấy thèm ăn.
満腹|まんぷく|MÃN PHÚC|No bụng|たくさん食べてすっかり満腹になった。|Ăn nhiều nên no căng bụng rồi.
空腹|くうふく|KHÔNG PHÚC|Đói bụng|空腹の状態でコーヒーを飲むと胃に悪い。|Uống cà phê lúc đói không tốt cho dạ dày.
消化|しょうか|TIÊU HÓA|Tiêu hóa|よく噛んで食べると消化が良くなる。|Nhai kỹ khi ăn thì tiêu hóa sẽ tốt hơn.
食中毒|しょくちゅうどく|THỰC TRÚNG ĐỘC|Ngộ độc thực phẩm|夏場は食中毒に十分気をつけよう。|Mùa hè hãy hết sức đề phòng ngộ độc thực phẩm.
アレルギー|アレルギー||Dị ứng|私はそばアレルギーがあるので食べられません。|Tôi bị dị ứng kiều mạch nên không ăn được.
花粉症|かふんしょう|HOA PHẤN CHỨNG|Dị ứng phấn hoa|春になると花粉症でくしゃみが止まらない。|Đến mùa xuân bị dị ứng phấn hoa hắt hơi liên tục.
症状|しょうじょう|CHỨNG TRẠNG|Triệu chứng bệnh|医者に今の症状を詳しく説明した。|Giải thích chi tiết triệu chứng hiện tại cho bác sĩ.
診断|しんだん|CHẨN ĐOÁN|Chẩn đoán, khám|年に一度は健康診断を受けています。|Mỗi năm tôi đi khám sức khỏe định kỳ một lần.
治療|ちりょう|TRỊ LIỆU|Điều trị, chữa trị|虫歯を早めに治療してもらいましょう。|Hãy đi chữa răng sâu sớm đi nhé.
手術|しゅじゅつ|THỦ THUẬT|Phẫu thuật|手術は無事に成功し、回復に向かっている。|Ca phẫu thuật thành công tốt đẹp và đang hồi phục.
回復|かいふく|HỒI PHỤC|Hồi phục (sức khỏe, kinh tế)|十分な睡眠をとって体力を回復する。|Ngủ đủ giấc để hồi phục thể lực.
予防|よぼう|DỰ PHÒNG|Phòng ngừa (bệnh tật)|インフルエンザの予防接種を受けた。|Tôi đã đi tiêm vắc-xin phòng cúm.
感染|かんせん|CẢM NHIỄM|Lây nhiễm|マスクと手洗いで感染を予防する。|Đeo khẩu trang và rửa tay để phòng lây nhiễm.
ウイルス|ウイルス||Vi-rút|ウイルス対策をしっかり行いましょう。|Hãy thực hiện tốt các biện pháp phòng chống vi-rút.
内科|ないか|NỘI KHOA|Khoa nội|熱が出たので近所の内科へ行った。|Bị sốt nên tôi đến phòng khám khoa nội gần nhà.
外科|げか|NGOẠI KHOA|Khoa ngoại|怪我をして外科で診察を受けた。|Bị thương nên đi khám ở khoa ngoại.
歯科|しか|XỈ KHOA|Nha khoa|半年に一度、歯科で定期検診を受ける。|Nửa năm một lần đi kiểm tra răng định kỳ ở nha khoa.
処方箋|しょほうせん|XỬ PHƯƠNG TIÊN|Đơn thuốc của bác sĩ|薬局に処方箋を出して薬を受け取る。|Nộp đơn thuốc ở hiệu thuốc để nhận thuốc.
副作用|ふくさよう|PHÓ TÁC DỤNG|Tác dụng phụ của thuốc|この薬は眠くなる副作用があります。|Thuốc này có tác dụng phụ gây buồn ngủ.
体温|たいおん|THỂ ÔN|Thân nhiệt|毎朝起きてすぐ体温を測っています。|Mỗi sáng dậy tôi đo thân nhiệt ngay.
血圧|けつあつ|HUYẾT ÁP|Huyết áp|塩分を控えて血圧を安定させる。|Hạn chế muối để ổn định huyết áp.
脈拍|みゃくはく|MẠCH PHÁCH|Nhịp mạch|運動後は脈拍が速くなります。|Sau khi vận động nhịp mạch sẽ nhanh hơn.
呼吸|こきゅう|HÔ HẤP|Hô hấp, hơi thở|深呼吸をすると緊張が和らぐ。|Hít thở sâu giúp giảm bớt căng thẳng.
姿勢|しせい|TƯ THẾ|Tư thế|パソコン作業中は正しい姿勢を保つ。|Giữ đúng tư thế khi làm việc máy tính.
視力|しりょく|THỊ LỰC|Thị lực|スマホの見すぎで視力が落ちてきた。|Xem điện thoại nhiều quá nên thị lực giảm dần.
聴力|ちょうりょく|THÍNH LỰC|Thính lực|健康診断で視力と聴力を検査した。|Kiểm tra thị lực và thính lực khi khám sức khỏe.
体力|たいりょく|THỂ LỰC|Thể lực|毎日のジョギングで体力がついてきた。|Nhờ chạy bộ mỗi ngày mà thể lực tốt lên.
疲労|ひろう|BÌ LAO|Sự mệt mỏi tích tụ|溜まった疲労を温泉で癒やします。|Xua tan mệt mỏi tích tụ bằng suối nước nóng.
睡眠不足|すいみんぶそく|THỤY MIÊN BẤT TÚC|Thiếu ngủ|睡眠不足が続くと免疫力が下がる。|Thiếu ngủ kéo dài sẽ làm giảm sức đề kháng.
不眠|ふみん|BẤT MIÊN|Mất ngủ|ストレスのせいで不眠に悩んでいる。|Đang khổ sở vì mất ngủ do áp lực.
ストレス|ストレス||Áp lực, căng thẳng (Stress)|運動して日頃のストレスを発散する。|Tập thể dục để giải tỏa căng thẳng hằng ngày.
禁煙|きんえん|CẤM YÊN|Cai thuốc / Cấm hút thuốc|健康のために去年から禁煙している。|Vì sức khỏe tôi đã cai thuốc từ năm ngoái.
節酒|せっしゅ|TIẾT TỬU|Hạn chế uống rượu bia|医者に勧められて節酒を始めました。|Theo lời khuyên bác sĩ tôi bắt đầu hạn chế rượu bia.
#Giao thông & Du lịch N3
交通網|こうつうもう|GIAO THÔNG VÕNG|Mạng lưới giao thông|東京は鉄道の交通網が非常に発達している。|Mạng lưới đường sắt ở Tokyo cực kỳ phát triển.
路線|ろせん|LỘ TUYẾN|Tuyến đường (tàu, xe buýt)|乗り換えアプリで最適な路線を調べる。|Dùng ứng dụng tra tuyến tàu tối ưu nhất.
時刻表|じこくひょう|THỜI KHẮC BIỂU|Bảng giờ tàu xe|駅の時刻表を見て次の電車を確認する。|Xem bảng giờ ở ga để biết chuyến tàu tiếp theo.
定刻|ていこく|ĐỊNH KHẮC|Đúng giờ quy định|新幹線は定刻通りに東京駅を発車した。|Tàu Shinkansen rời ga Tokyo đúng giờ quy định.
運休|うんきゅう|VẬN HƯU|Ngừng chạy (tàu, xe)|大雪の影響で一部の路線が運休している。|Một số tuyến tàu ngừng chạy do ảnh hưởng tuyết dày.
欠航|けっこう|KHUYẾT HÀNG|Hủy chuyến (máy bay, tàu thủy)|台風のため午後の便はすべて欠航になった。|Do bão nên mọi chuyến bay buổi chiều đều bị hủy.
迂回|うかい|VU HỒI|Đi đường vòng, chuyển hướng|事故渋滞を避けて別の道へ迂回する。|Đi đường vòng sang lối khác để tránh tắc đường tai nạn.
合流|ごうりゅう|HỢP LƯU|Nhập làn đường / Gặp mặt nhập nhóm|高速道路に安全に合流してください。|Hãy nhập làn đường cao tốc một cách an toàn.
車線|しゃせん|XA TUYẾN|Làn xe|左側の車線をゆっくり走行します。|Chạy chậm ở làn xe bên trái.
歩道橋|ほどうきょう|BỘ ĐẠO KIỀU|Cầu vượt đi bộ|交通量が多いので歩道橋を渡ります。|Xe cộ đông nên đi qua cầu vượt bộ hành.
交差点|こうさてん|GIAO XOA ĐIỂM|Ngã tư, giao lộ|次の交差点を左に曲がると駅があります。|Rẽ trái ở ngã tư tiếp theo sẽ thấy nhà ga.
踏切|ふみきり|ĐẠP THIẾT|Đường ngang giao đường sắt|踏切の手前で必ず一時停止します。|Nhất định dừng tạm trước đường ngang xe lửa.
検問|けんもん|KIỂM VẤN|Kiểm tra giao thông, chốt kiểm soát|夜間に警察の検問が行われていた。|Ban đêm cảnh sát có lập chốt kiểm tra.
定期券|ていきけん|ĐỊNH KỲ KHOÁN|Vé tháng (tàu điện, xe buýt)|通勤用の定期券を駅で更新しました。|Tôi đã gia hạn vé tháng đi làm ở nhà ga.
回数券|かいすうけん|HỒI SỐ KHOÁN|Tập vé đi nhiều lượt|回数券を買うと運賃が少しお得になる。|Mua tập vé nhiều lượt sẽ rẻ hơn một chút.
片道|かたみち|PHIẾN ĐẠO|Một chiều|空港まで片道一時間ほどかかります。|Đi sân bay một chiều mất khoảng 1 tiếng.
往復|おうふく|VÃNG PHỤC|Khứ hồi (đi và về)|往復チケットの方が割安です。|Vé khứ hồi có giá ưu đãi hơn.
乗車|じょうしゃ|THỪA XA|Lên xe, đi tàu|整理券を取ってからご乗車ください。|Vui lòng lấy phiếu số rồi mới lên xe.
下車|げしゃ|HẠ XA|Xuống xe, xuống tàu|次の駅で下車してバスに乗り換えます。|Xuống tàu ở ga tiếp theo rồi đổi sang xe buýt.
乗務員|じょうむいん|THỪA VỤ VIÊN|Tiếp viên, phi hành đoàn|乗務員の案内に従って避難してください。|Hãy sơ tán theo hướng dẫn của tiếp viên.
搭乗|とうじょう|ĐÁP THỪA|Lên máy bay|搭乗ゲートは出発30分前に閉まります。|Cổng lên máy bay đóng trước giờ bay 30 phút.
離陸|りりく|LY LỤC|Cất cánh|飛行機が定刻通りに離陸しました。|Máy bay đã cất cánh đúng giờ.
着陸|ちゃくりく|TRƯỚC LỤC|Hạ cánh|あと20分で成田空港に着陸します。|20 phút nữa sẽ hạ cánh xuống sân bay Narita.
入国|にゅうこく|NHẬP QUỐC|Nhập cảnh|入国審査でパスポートを提示します。|Xuất trình hộ chiếu tại quầy kiểm tra nhập cảnh.
出国|しゅっこく|XUẤT QUỐC|Xuất cảnh|出国手続きは出発二時間前に済ませよう。|Hoàn tất thủ tục xuất cảnh trước giờ bay 2 tiếng.
滞在|たいざい|TRỆ TẠI|Lưu trú, ở lại|日本に二週間滞在する予定です。|Dự định lưu trú tại Nhật 2 tuần.
宿泊|しゅくはく|TÚC BẠC|Ở trọ, lưu trú khách sạn|温泉旅館に一泊宿泊しました。|Tôi đã nghỉ lại một đêm ở lữ quán suối nước nóng.
名所|めいしょ|DANH SỞ|Danh lam thắng cảnh|ガイドブックを見て京都の名所を巡る。|Xem sách hướng dẫn để đi các danh thắng Kyoto.
史跡|しせき|SỬ TÍCH|Di tích lịch sử|古い史跡を見学して歴史を学ぶ。|Tham quan di tích lịch sử để học về lịch sử.
絶景|ぜっけい|TUYỆT CẢNH|Cảnh đẹp tuyệt mỹ|山頂からの絶景に思わず息をのんだ。|Bất giác nín thở trước cảnh đẹp tuyệt mỹ từ đỉnh núi.
お土産|おみやげ|THỔ SẢN|Quà lưu niệm|空港で家族や同僚へのお土産を買う。|Mua quà lưu niệm cho gia đình và đồng nghiệp ở sân bay.
両替|りょうがえ|LƯỠNG THẾ|Đổi tiền ngoại tệ|銀行で日本円に両替しておきます。|Đổi sẵn sang tiền Yên Nhật ở ngân hàng.
#Học tập & Giáo dục N3
講義|こうぎ|GIẢNG NGHĨA|Bài giảng đại học|大学の建築デザインの講義はとても面白い。|Bài giảng thiết kế kiến trúc ở đại học rất thú vị.
ゼミ|ゼミ||Nhóm nghiên cứu chuyên đề (Seminar)|毎週水曜日に教授のゼミに参加します。|Mỗi thứ Tư tham gia lớp chuyên đề của giáo sư.
単位|たんい|ĐƠN VỊ|Tín chỉ học phần / Đơn vị đo|卒業に必要な単位をすべて取得した。|Đã đạt đủ toàn bộ tín chỉ cần thiết để tốt nghiệp.
専攻|せんこう|CHUYÊN KHẢO|Chuyên ngành đại học|大学では建築学を専攻していました。|Ở đại học tôi học chuyên ngành kiến trúc.
論文|ろんぶん|LUẬN VĂN|Luận văn, bài nghiên cứu|卒業論文のテーマを教授と相談して決めた。|Bàn với giáo sư để chốt đề tài luận văn tốt nghiệp.
教材|きょうざい|GIÁO TÀI|Tài liệu giảng dạy, giáo trình|自分に合った教材を選ぶことが大切だ。|Chọn giáo trình phù hợp với bản thân rất quan trọng.
問題集|もんだいしゅう|VẤN ĐỀ TẬP|Sách bài tập, bộ đề luyện|試験前に問題集を三周解きました。|Giải sách luyện đề 3 vòng trước kỳ thi.
過去問|かこもん|QUÁ KHỨ VẤN|Đề thi các năm trước|過去問を解いて出題傾向をつかむ。|Giải đề thi cũ để nắm xu hướng ra đề.
模擬試験|もぎしけん|MÔ NGHĨ THÍ NGHIỆM|Kỳ thi thử|本番前に模擬試験で時間配分を練習する。|Thi thử trước kỳ thi thật để luyện phân bổ thời gian.
出題|しゅつだい|XUẤT ĐỀ|Ra đề thi|この文法はN3でよく出題されます。|Mẫu ngữ pháp này rất hay ra trong đề N3.
解答|かいとう|GIẢI ĐÁP|Đáp án, lời giải|解答を見て間違えた理由を確認する。|Xem đáp án để kiểm tra lý do mình làm sai.
採点|さいてん|THÁI ĐIỂM|Chấm điểm|テストが終わったらすぐに自動で採点される。|Thi xong là được chấm điểm tự động ngay.
平均点|へいきんてん|BÌNH QUÂN ĐIỂM|Điểm trung bình|今回の平均点は前回より高かった。|Điểm trung bình lần này cao hơn lần trước.
満点|まんてん|MÃN ĐIỂM|Điểm tối đa, điểm tuyệt đối|漢字テストで満点を目指して頑張る。|Cố gắng đạt điểm tuyệt đối trong bài kiểm tra Kanji.
合格率|ごうかくりつ|HỢP CÁCH SUẤT|Tỷ lệ đỗ|この資格試験は合格率が30パーセントだ。|Kỳ thi chứng chỉ này có tỷ lệ đỗ là 30%.
復習|ふくしゅう|PHỤC TẬP|Ôn tập bài cũ|習ったその日のうちに復習すると忘れにくい。|Ôn tập ngay trong ngày học thì rất khó quên.
予習|よしゅう|DỰ TẬP|Soạn bài trước|明日の授業の単語を予習しておきます。|Soạn sẵn từ vựng cho tiết học ngày mai.
暗記|あんき|ÁM KÝ|Học thuộc lòng|丸暗記ではなく例文で覚えるのがコツだ。|Bí quyết là học theo câu ví dụ chứ không học vẹt.
音読|おんどく|ÂM ĐỘC|Đọc to thành tiếng|毎日10分間音読すると発音が良くなる。|Đọc to 10 phút mỗi ngày giúp phát âm tốt hơn.
黙読|もくどく|MẶC ĐỘC|Đọc thầm bằng mắt|図書館では静かに黙読してください。|Ở thư viện vui lòng đọc thầm yên lặng.
読解|どっかい|ĐỘC GIẢI|Đọc hiểu|長文読解のスピードを上げたい。|Tôi muốn tăng tốc độ đọc hiểu đoạn văn dài.
聴解|ちょうかい|THÍNH GIẢI|Nghe hiểu|シャドーイングで聴解力がぐんと伸びた。|Năng lực nghe hiểu tăng vọt nhờ Shadowing.
語彙|ごい|NGỮ VỊ|Từ vựng, vốn từ|N3合格には豊富な語彙力が欠かせない。|Để đỗ N3 không thể thiếu vốn từ vựng phong phú.
文法|ぶんぽう|VĂN PHÁP|Ngữ pháp|似た意味の文法の違いを整理する。|Hệ thống lại sự khác biệt giữa các mẫu ngữ pháp gần nghĩa.
敬語|けいご|KÍNH NGỮ|Kính ngữ|ビジネスシーンで正しい敬語を使い分ける。|Sử dụng chuẩn xác kính ngữ trong môi trường công sở.
方言|ほうげん|PHƯƠNG NGÔN|Tiếng địa phương|地方の方言には独特の温かみがある。|Tiếng địa phương mang nét ấm áp rất riêng.
標準語|ひょうじゅんご|TIÊU CHUẨN NGỮ|Tiếng phổ thông chuẩn|アナウンサーは美しい標準語で話す。|Phát thanh viên nói bằng tiếng phổ thông chuẩn mực.
母語|ぼご|MẪU NGỮ|Tiếng mẹ đẻ|母語と外国語の表現の違いが面白い。|Sự khác nhau trong cách diễn đạt giữa tiếng mẹ đẻ và ngoại ngữ rất thú vị.
翻訳|ほんやく|PHIÊN DỊCH|Biên dịch (dịch viết)|日本の技術書をベトナム語に翻訳する。|Dịch sách kỹ thuật Nhật sang tiếng Việt.
通訳|つうやく|THÔNG DỊCH|Phiên dịch (dịch nói)|会議で日越の通訳を担当しました。|Phụ trách phiên dịch Nhật-Việt trong cuộc họp.
奨学金|しょうがくきん|TƯỞNG HỌC KIM|Học bổng|奨学金をもらって大学院へ進学した。|Nhận học bổng để học lên cao học.
学費|がくひ|HỌC PHÍ|Học phí|アルバイトをしながら学費を払っている。|Vừa đi làm thêm vừa tự đóng học phí.
留学先|りゅうがくさき|LƯU HỌC TIÊN|Nơi đi du học|留学先で世界中の友達ができた。|Kết bạn được với bạn bè khắp thế giới ở nơi du học.
卒業生|そつぎょうせい|TỐT NGHIỆP SINH|Cựu học sinh, người tốt nghiệp|卒業生が後輩のために講演を行った。|Cựu sinh viên về diễn thuyết cho đàn em.
進学|しんがく|TIẾN HỌC|Học lên bậc cao hơn|高校卒業後、工学部へ進学しました。|Sau cấp 3 tôi học lên khoa Kỹ thuật.
#Động từ N3 mở rộng (Phần 2)
求める|もとめる|CẦU|Tìm kiếm, đòi hỏi, yêu cầu|より高い品質を求めて改良を重ねる。|Liên tục cải tiến để hướng tới chất lượng cao hơn.
与える|あたえる|DỮ|Trao cho, gây ra (ảnh hưởng)|良い習慣は人生に大きな影響を与える。|Thói quen tốt mang lại ảnh hưởng lớn cho cuộc đời.
得る|える|ĐẮC|Đạt được, thu được|貴重な経験を得ることができました。|Tôi đã có thể thu được kinh nghiệm quý báu.
失う|うしなう|THẤT|Đánh mất|一度失った信頼を取り戻すのは大変だ。|Lấy lại niềm tin một khi đã mất rất vất vả.
奪う|うばう|ĐOẠT|Cướp đoạt, chiếm lấy|美しい景色に心を奪われた。|Bị phong cảnh tuyệt đẹp làm say đắm lòng người.
含む|ふくむ|HÀM|Bao gồm, chứa đựng|この料金には消費税が含まれています。|Mức giá này đã bao gồm thuế tiêu dùng.
除く|のぞく|TRỪ|Loại trừ, trừ ra|日曜日を除いて毎日営業しています。|Mở cửa hằng ngày ngoại trừ Chủ nhật.
加える|くわえる|GIA|Thêm vào|スープに少し塩を加えて味を調える。|Thêm chút muối vào súp cho vừa vị.
増やす|ふやす|TĂNG|Làm tăng thêm|毎日10語ずつ新しい語彙を増やす。|Mỗi ngày tăng thêm 10 từ vựng mới.
減らす|へらす|GIẢM|Cắt giảm|無駄な支出を減らして貯金に回す。|Cắt giảm chi tiêu lãng phí để bỏ tiết kiệm.
広げる|ひろげる|QUẢNG|Mở rộng ra, trải ra|読書を通じて視野を広げたい。|Muốn mở rộng tầm nhìn thông qua đọc sách.
深める|ふかめる|THÂM|Làm sâu sắc thêm|異文化への理解を深めることが大切だ。|Làm sâu sắc thêm sự thấu hiểu đa văn hóa rất quan trọng.
高める|たかめる|CAO|Nâng cao (chất lượng, ý thức)|練習を重ねて日本語の運用力を高める。|Luyện tập nhiều để nâng cao năng lực vận dụng tiếng Nhật.
強める|つよめる|CƯỜNG|Tăng cường, củng cố|台風が勢力を強めながら近づいている。|Cơn bão đang mạnh lên và tiến lại gần.
弱める|よわめる|NHƯỢC|Làm yếu đi, giảm nhỏ|沸騰したら火を弱めて10分煮ます。|Khi sôi thì vặn nhỏ lửa đun thêm 10 phút.
確かめる|たしかめる|XÁC|Kiểm tra xác nhận lại|出発前に戸締まりを確かめました。|Kiểm tra lại cửa nẻo trước khi xuất phát.
見つける|みつける|KIẾN|Tìm thấy, phát hiện ra|自分に合った学習法を見つけました。|Tôi đã tìm thấy cách học hợp với mình.
見直す|みなおす|KIẾN TRỰC|Xem lại, đánh giá lại|提出前に誤字脱字がないか見直す。|Xem lại xem có lỗi chính tả không trước khi nộp.
見送る|みおくる|KIẾN TỐNG|Tiễn đưa / Hoãn lại chưa làm|空港のゲートまで友達を見送った。|Tiễn bạn ra tận cổng sân bay.
見舞う|みまう|KIẾN VŨ|Thăm hỏi người ốm / Gặp thiên tai|入院中の同僚を病院へ見舞いに行った。|Đi bệnh viện thăm đồng nghiệp đang nằm viện.
見守る|みまもる|KIẾN THỦ|Dõi theo, trông nom|両親は私の挑戦を温かく見守ってくれた。|Bố mẹ luôn ấm áp dõi theo thử thách của tôi.
見抜く|みぬく|KIẾN BẠT|Nhìn thấu, phát hiện bản chất|彼の表情から嘘をすぐに見抜いた。|Nhìn nét mặt anh ta là nhận ra ngay lời nói dối.
聞き逃す|ききのがす|VĂN ĐÀO|Nghe sót, bỏ lỡ không nghe thấy|大事なアナウンスを聞き逃してしまった。|Tôi lỡ nghe sót thông báo quan trọng mất rồi.
言い換える|いいかえる|NGÔN HOÁN|Diễn đạt lại bằng từ khác|分かりやすく言い換えて説明します。|Diễn đạt lại bằng cách nói khác cho dễ hiểu.
話し合う|はなしあう|THOẠI HỢP|Thảo luận cùng nhau|問題点をチーム全員で話し合おう。|Cả nhóm hãy cùng thảo luận về điểm vướng mắc.
呼びかける|よびかける|HÔ|Kêu gọi, gọi với theo|節電への協力を市民に呼びかける。|Kêu gọi người dân chung tay tiết kiệm điện.
申し込む|もうしこむ|THÂN NHẬP|Đăng ký|オンラインでJLPTの試験に申し込む。|Đăng ký thi JLPT trực tuyến.
申し出る|もうしでる|THÂN XUẤT|Đề nghị, tự nguyện đề xuất|彼が自分から手伝いを申し出てくれた。|Anh ấy tự chủ động đề nghị giúp đỡ tôi.
断る|ことわる|ĐOẠN|Từ chối / Xin phép trước|急用ができたので誘いを丁寧に断った。|Có việc gấp nên tôi từ chối khéo lời mời.
受け入れる|うけいれる|THỤ NHẬP|Chấp nhận, tiếp nhận|多様な価値観を受け入れる柔軟さが大事だ。|Sự linh hoạt chấp nhận nhiều quan điểm sống rất quan trọng.
受け止める|うけとめる|THỤ CHỈ|Đón nhận nghiêm túc, bắt lấy|厳しい意見も真摯に受け止めます。|Tôi xin tiếp thu nghiêm túc cả những ý kiến khắt khe.
取り入れる|とりいれる|THỦ NHẬP|Đưa vào áp dụng, tiếp thu|最新の技術を設計に取り入れている。|Đưa công nghệ mới nhất vào khâu thiết kế.
取り消す|とりけす|THỦ TIÊU|Hủy bỏ (đặt chỗ, quyết định)|予定が変わったのでホテルの予約を取り消す。|Thay đổi lịch nên hủy đặt phòng khách sạn.
取り戻す|とりもどす|THỦ LỆ|Lấy lại, khôi phục lại|休養して元の元気を取り戻しました。|Nghỉ ngơi và đã lấy lại sức khỏe như cũ.
組み立てる|くみたてる|TỔ LẬP|Lắp ráp, xây dựng cấu trúc|論理的に文章を組み立てて書く。|Xây dựng bố cục đoạn văn một cách logic.
組み合わせる|くみあわせる|TỔ HỢP|Kết hợp lại với nhau|二つの機能を組み合わせてさらに便利にする。|Kết hợp hai tính năng cho tiện lợi hơn nữa.
結びつく|むすびつく|KẾT PHÓ|Gắn kết với, dẫn tới|日々の努力が大きな成果に結びつく。|Nỗ lực hằng ngày gắn liền với thành quả lớn.
つながる|つながる||Kết nối, dẫn đến|ちょっとした不注意が事故につながる。|Chút bất cẩn nhỏ có thể dẫn đến tai nạn.
重ねる|かさねる|TRỌNG|Xếp chồng, lặp lại nhiều lần|練習を重ねることで自信がついてくる。|Lặp lại việc luyện tập sẽ giúp tự tin hơn.
積む|つむ|TÍCH|Chất lên, tích lũy (kinh nghiệm)|現場で豊富な経験を積みたい。|Muốn tích lũy kinh nghiệm dày dặn tại hiện trường.
蓄える|たくわえる|SÚC|Tích trữ, dự trữ|万一に備えて水と食料を蓄えておく。|Dự trữ sẵn nước và lương thực phòng bất trắc.
費やす|ついやす|PHÍ|Tiêu tốn (thời gian, tiền bạc)|この設計に三か月の時間を費やした。|Tôi đã dành 3 tháng cho bản thiết kế này.
稼ぐ|かせぐ|GIÁ|Kiếm tiền|アルバイトで生活費を稼いでいる。|Đang đi làm thêm để kiếm chi phí sinh hoạt.
支払う|しはらう|CHI PHẤT|Chi trả, thanh toán|クレジットカードで代金を支払う。|Thanh toán tiền hàng bằng thẻ tín dụng.
振り込む|ふりこむ|CHẤN NHẬP|Chuyển khoản|期日までに受講料を振り込みます。|Chuyển khoản học phí trước thời hạn.
預ける|あずける|DỰ|Gửi giữ (tiền, hành lý)|駅のロッカーに重い荷物を預けた。|Gửi hành lý nặng vào tủ khóa ở nhà ga.
届ける|とどける|GIỚI|Giao hàng, trình báo|落とし物を交番に届けました。|Đem đồ nhặt được nộp tại bốt cảnh sát.
配る|くばる|PHỐI|Phân phát|会議の参加者に資料を配ります。|Phát tài liệu cho người tham dự cuộc họp.
包む|つつむ|BAO|Gói bọc|プレゼントを綺麗な包装紙で包む。|Gói quà bằng giấy gói thật đẹp.
飾る|かざる|SỨC|Trang trí|玄関に季節の花を飾っています。|Trang trí hoa theo mùa ở lối vào nhà.
磨く|みがく|MA|Đánh bóng, mài giũa (kỹ năng)|毎日欠かさず日本語の腕を磨く。|Mài giũa trình độ tiếng Nhật không nghỉ ngày nào.
鍛える|きたえる|ĐOÁN|Rèn luyện (thể chất, ý chí)|ジムに通って体力を鍛えています。|Đi tập gym để rèn luyện thể lực.
育てる|そだてる|DỤC|Nuôi dưỡng, trồng trọt, đào tạo|若い人材を育てることも上司の仕事だ。|Đào tạo nhân sự trẻ cũng là việc của cấp trên.
甘える|あまえる|CAM|Làm nũng, ỷ lại|先輩の優しさに甘えて手伝ってもらった。|Nhờ vào sự tốt bụng của tiền bối nên được giúp.
許す|ゆるす|HỨA|Tha thứ, cho phép|些細なミスなら笑顔で許してあげる。|Nếu là lỗi nhỏ thì mỉm cười bỏ qua cho.
責める|せめる|TRÁCH|Trách móc, đổ lỗi|失敗した自分をあまり責めないで。|Đừng tự trách bản thân quá vì đã thất bại.
信じる|しんじる|TÍN|Tin tưởng|自分の可能性を信じて前に進もう。|Hãy tin vào khả năng của mình và tiến bước.
願う|ねがう|NGUYỆN|Cầu mong, ước nguyện|家族全員の健康と幸せを願っています。|Cầu chúc sức khỏe và hạnh phúc cho cả gia đình.
祈る|いのる|KỲ|Cầu nguyện|皆さんのご成功を心よりお祈りします。|Chân thành cầu chúc thành công cho mọi người.
祝う|いわう|CHÚC|Chúc mừng, ăn mừng|友達の合格をみんなでお祝いした。|Mọi người cùng ăn mừng bạn thi đỗ.
招く|まねく|CHIÊU|Mời gọi / Gây ra (hậu quả)|油断は大きな失敗を招くことがある。|Sự chủ quan đôi khi dẫn đến thất bại lớn.
避ける|さける|TỊ|Né tránh|混雑を避けて早朝に出発しました。|Khởi hành sáng sớm để tránh đông đúc.
逃す|にがす|ĐÀO|Bỏ lỡ (cơ hội, chuyến tàu)|せっかくのチャンスを逃さないようにしよう。|Đừng để lỡ cơ hội quý giá này nhé.
遅れる|おくれる|TRÌ|Trễ, chậm tiến độ|交通渋滞で約束に10分遅れてしまった。|Trễ hẹn 10 phút vì tắc đường.
急ぐ|いそぐ|CẤP|Vội vàng, khẩn trương|締め切りが近いので急いで仕上げます。|Gần hạn chót rồi nên làm gấp cho xong.
慌てる|あわてる|HOẢNG|Cuống quýt, hốt hoảng|慌てるとミスが増えるから落ち着いて。|Cuống lên sẽ dễ sai nên hãy bình tĩnh.
落ち着く|おちつく|LẠC TRƯỚC|Bình tĩnh lại, ổn định|深呼吸をして気持ちを落ち着かせた。|Hít thở sâu để tâm trạng bình tĩnh lại.
慣れる|なれる|QUÁN|Quen với|最初は難しかったが、すぐ操作に慣れた。|Ban đầu hơi khó nhưng nhanh chóng quen thao tác.
飽きる|あきる|BÃO|Chán ngán|同じ作業ばかりだとすぐに飽きてしまう。|Toàn làm một việc giống nhau rất dễ chán.
#Tính từ & Từ láy N3
優秀（な）|ゆうしゅう|ƯU TÚ|Ưu tú, xuất sắc|彼女は語学が堪能な優秀な社員だ。|Cô ấy là nhân viên xuất sắc giỏi ngoại ngữ.
正確（な）|せいかく|CHÍNH XÁC|Chính xác|正確な発音を身につけるため毎日聴く。|Nghe mỗi ngày để nắm được phát âm chính xác.
確実（な）|かくじつ|XÁC THỰC|Chắc chắn, đảm bảo|毎日コツコツ続ければ確実に伸びる。|Kiên trì mỗi ngày chắc chắn sẽ tiến bộ.
適切（な）|てきせつ|THÍCH THIẾT|Thích hợp, chuẩn xác|場面に応じた適切な言葉遣いをする。|Dùng từ ngữ phù hợp theo từng hoàn cảnh.
妥当（な）|だとう|THỎA ĐƯƠNG|Hợp lý, thỏa đáng|品質を考えると妥当な値段だと思う。|Xét về chất lượng thì đây là mức giá hợp lý.
十分（な）|じゅうぶん|THẬP PHÂN|Đầy đủ|テストに向けて十分な準備ができた。|Đã chuẩn bị đầy đủ hướng tới kỳ thi.
豊富（な）|ほうふ|PHONG PHÚ|Phong phú, dồi dào|このアプリは例文がとても豊富です。|Ứng dụng này có kho câu ví dụ rất phong phú.
貴重（な）|きちょう|QUÝ TRỌNG|Quý báu|貴重なご意見をありがとうございます。|Cảm ơn ý kiến đóng góp quý báu của ngài.
新鮮（な）|しんせん|TÂN TIÊN|Tươi mới, tươi ngon|新しい環境に身を置くと毎日が新鮮だ。|Ở trong môi trường mới mỗi ngày đều thật tươi mới.
快適（な）|かいてき|KHOÁI THÍCH|Thoải mái, dễ chịu|風通しが良くてとても快適な部屋です。|Căn phòng thoáng gió và rất thoải mái.
清潔（な）|せいけつ|THANH KHIẾT|Sạch sẽ, hợp vệ sinh|いつも清潔な状態を保つようにしている。|Luôn giữ gìn trạng thái sạch sẽ.
丁寧（な）|ていねい|ĐINH NINH|Lịch sự, cẩn thận tỉ mỉ|丁寧な対応でお客様から信頼を得た。|Nhờ cách ứng xử lịch sự mà được khách tin tưởng.
親切（な）|しんせつ|THÂN THIẾT|Tốt bụng, chu đáo|道に迷ったとき親切な人が案内してくれた。|Khi lạc đường có người tốt bụng dẫn đi giúp.
素直（な）|すなお|TỐ TRỰC|Thẳng thắn, ngoan ngoãn|注意されたら素直に受け入れることが大事だ。|Khi bị nhắc nhở thì thẳng thắn tiếp thu rất quan trọng.
正直（な）|しょうじき|CHÍNH TRỰC|Trung thực|正直に言うとまだ少し不安があります。|Nói thật lòng là tôi vẫn còn hơi lo lắng.
真面目（な）|まじめ|CHÂN DIỆN MỤC|Nghiêm túc, chăm chỉ|彼はどんな仕事にも真面目に取り組む。|Anh ấy làm việc nào cũng nghiêm túc.
器用（な）|きよう|KHÍ DỤNG|Khéo tay, tài hoa|手先が器用なので模型作りが得意だ。|Khéo tay nên rất giỏi làm mô hình.
頑固（な）|がんこ|NGOAN CỐ|Cứng đầu, bảo thủ|頑固な性格だが根はとても優しい人だ。|Tính hơi cứng đầu nhưng bản chất rất hiền.
慎重（な）|しんちょう|THẬN TRỌNG|Thận trọng|高価な買い物なので慎重に選びたい。|Vì là món đồ đắt tiền nên muốn chọn thật kỹ.
大胆（な）|だいたん|ĐẠI ĐẢM|Táo bạo, mạnh dạn|思い切って大胆なアイデアを提案した。|Mạnh dạn đề xuất một ý tưởng táo bạo.
単純（な）|たんじゅん|ĐƠN THUẦN|Đơn giản, đơn thuần|仕組みは意外と単純で分かりやすい。|Cơ chế bất ngờ đơn giản và dễ hiểu.
複雑（な）|ふくざつ|PHỨC TẠP|Phức tạp|複雑な敬語も整理すれば覚えられる。|Kính ngữ phức tạp nếu hệ thống lại cũng sẽ nhớ được.
微妙（な）|びみょう|VI DIỆU|Tinh tế, mong manh, khó nói|二つの言葉には微妙なニュアンスの違いがある。|Hai từ có sự khác biệt sắc thái rất tinh tế.
華やか（な）|はなやか|HOA|Lộng lẫy, rực rỡ|春の公園は桜で華やかな雰囲気になる。|Công viên mùa xuân rực rỡ hẳn lên nhờ hoa anh đào.
爽やか（な）|さわやか|SẢNG|Sảng khoái, mát mẻ|朝の爽やかな風を感じながら散歩する。|Đi dạo cảm nhận làn gió sáng mát lành.
鮮やか（な）|あざやか|TIÊN|Rực rỡ, sắc nét|鮮やかな赤色に染まった紅葉が美しい。|Lá thu nhuộm màu đỏ rực rỡ thật đẹp.
懐かしい|なつかしい|HOÀI|Hoài niệm, nhớ nhung|昔よく聴いた曲を聴くと懐かしい気分になる。|Nghe lại bài hát xưa thấy bồi hồi hoài niệm.
羨ましい|うらやましい|TIỆN|Đáng ngưỡng mộ, ghen tị|流暢に日本語を話せる人が羨ましい。|Thật ngưỡng mộ những người nói tiếng Nhật trôi chảy.
悔しい|くやしい|HỐI|Tiếc nuối, cay cú|あと少しで合格だったのに本当に悔しい。|Chỉ thiếu chút nữa là đỗ, thật sự rất tiếc.
情けない|なさけない|TÌNH|Đáng xấu hổ, chán nản|簡単な単語を忘れてしまって情けない。|Quên mất từ đơn giản thế này thật đáng xấu hổ.
相応しい|ふさわしい|TƯƠNG ỨNG|Xứng đáng, phù hợp|この役職に相応しい実力をつけたい。|Muốn trau dồi thực lực xứng đáng với vị trí này.
親しい|したしい|THÂN|Thân thiết, gần gũi|親しい友人とゆっくり食事を楽しんだ。|Thưởng thức bữa ăn thong thả cùng bạn thân.
等しい|ひとしい|ĐẲNG|Bằng nhau, tương đương|二つの図形の面積はほぼ等しい。|Diện tích hai hình gần như bằng nhau.
激しい|はげしい|KÍCH|Dữ dội, mãnh liệt|激しい雨が降ってきたので中で待とう。|Mưa đổ dữ dội quá, hãy đợi bên trong.
厳しい|きびしい|NGHIÊM|Nghiêm khắc, khắc nghiệt|厳しい条件だがやりがいのある仕事だ。|Điều kiện khắt khe nhưng là công việc đáng làm.
コツコツ|コツコツ||Cần mẫn, từng chút một|毎日コツコツ単語を覚えるのが一番の近道だ。|Mỗi ngày học cần mẫn từng chút là đường tắt tốt nhất.
どんどん|どんどん||Nhanh chóng, liên tục|声に出すうちにどんどん話せるようになる。|Càng đọc thành tiếng sẽ càng nói nhanh hơn.
ぐんぐん|ぐんぐん||Tăng vọt, tiến bộ vượt bậc|練習を続けて聴解力がぐんぐん伸びた。|Luyện tập liên tục giúp nghe hiểu tiến bộ vượt bậc.
すっきり|すっきり||Nhẹ nhõm, sảng khoái, gọn gàng|部屋を片付けて気分もすっきりした。|Dọn phòng xong tâm trạng cũng nhẹ nhõm hẳn.
しっかり|しっかり||Chắc chắn, vững vàng, đàng hoàng|基礎をしっかり固めてから応用へ進もう。|Củng cố chắc nền tảng rồi hãy sang nâng cao.
はっきり|はっきり||Rõ ràng, rành mạch|語尾まではっきり発音すると聞き取りやすい。|Phát âm rõ đến cuối câu thì người nghe dễ hiểu.
ぴったり|ぴったり||Vừa khít, đúng boong|この学習アプリは私の目的にぴったりだ。|Ứng dụng học này hoàn toàn vừa khớp mục tiêu của tôi.
ゆっくり|ゆっくり||Chậm rãi, thong thả|最初はゆっくりなスピードで練習しよう。|Ban đầu hãy luyện tập ở tốc độ chậm thôi.
ぼんやり|ぼんやり||Mơ màng, lơ đãng|疲れていて頭が少しぼんやりしている。|Hơi mệt nên đầu óc hơi mơ màng.
うっかり|うっかり||Lơ đễnh, vô tình quên|うっかり傘を電車に忘れてしまった。|Lỡ lơ đễnh quên mất cái ô trên tàu điện.
じっくり|じっくり||Kỹ lưỡng, thong thả suy nghĩ|大切な決断なので時間をかけてじっくり考える。|Quyết định quan trọng nên dành thời gian nghĩ kỹ.
さっと|さっと||Thoăn thoắt, nhanh gọn|朝出かける前にニュースをさっと確認する。|Xem lướt nhanh tin tức trước khi ra khỏi nhà.
ぱっと|ぱっと||Bừng sáng, ngay lập tức|画面を見てぱっと意味が浮かぶようにする。|Luyện sao cho nhìn chữ là bật ra nghĩa ngay.
ぎっしり|ぎっしり||Chật kín, dày đặc|ノートに日本語のメモがぎっしり書いてある。|Ghi chú tiếng Nhật viết kín đặc cả cuốn vở.
たっぷり|たっぷり||Đầy ắp, dồi dào|休日はたっぷり睡眠をとって疲れをとる。|Ngày nghỉ ngủ thật đẫy giấc để xua tan mệt mỏi.
#Văn hóa, Nghệ thuật & Thể thao N3
芸術|げいじゅつ|NGHỆ THUẬT|Nghệ thuật|京都では多くの伝統芸術に触れることができる。|Ở Kyoto có thể tiếp xúc nhiều loại hình nghệ thuật truyền thống.
作品|さくひん|TÁC PHẨM|Tác phẩm|美術館で有名な建築家の作品を見た。|Xem tác phẩm của kiến trúc sư nổi tiếng tại bảo tàng.
鑑賞|かんしょう|GIÁM THƯỞNG|Thưởng thức (nghệ thuật, phim, nhạc)|週末に映画館で新作を鑑賞しました。|Cuối tuần đi rạp thưởng thức phim mới.
演奏|えんそう|DIỄN TẤU|Biểu diễn nhạc cụ|生演奏を聴いてとても感動しました。|Nghe biểu diễn trực tiếp thấy vô cùng xúc động.
公演|こうえん|CÔNG DIỄN|Buổi công diễn|人気の劇団の東京公演を観に行く。|Đi xem buổi công diễn tại Tokyo của đoàn kịch nổi tiếng.
展示|てんじ|TRIỂN THỊ|Trưng bày, triển lãm|新しい設計モデルが会場に展示されている。|Mô hình thiết kế mới được trưng bày tại hội trường.
撮影|さつえい|TOÁT ẢNH|Chụp ảnh, quay phim|館内は写真撮影が禁止されています。|Bên trong bảo tàng nghiêm cấm chụp ảnh.
演出|えんしゅつ|DIỄN XUẤT|Dàn dựng, đạo diễn sân khấu|光の演出がとても美しいコンサートだった。|Buổi hòa nhạc có phần dàn dựng ánh sáng tuyệt đẹp.
字幕|じまく|TỰ MẠC|Phụ đề phim|日本語の字幕付きでドラマを見て勉強する。|Xem phim có phụ đề tiếng Nhật để học.
吹き替え|ふきかえ|XÚY THẾ|Lồng tiếng|子供向けの映画は吹き替え版で見る。|Phim thiếu nhi thì xem bản lồng tiếng.
原作|げんさく|NGUYÊN TÁC|Nguyên tác (truyện gốc)|原作の小説を読んでから映画を観た。|Đọc tiểu thuyết nguyên tác rồi mới đi xem phim.
名作|めいさく|DANH TÁC|Kiệt tác, tác phẩm nổi tiếng|時代を超えて愛される名作映画です。|Là bộ phim kinh điển được yêu thích vượt thời gian.
優勝|ゆうしょう|ƯU THẮNG|Vô địch, đoạt giải nhất|激しい試合を制して見事に優勝した。|Vượt qua trận đấu kịch tính và giành chức vô địch.
準優勝|じゅんゆうしょう|CHUẨN ƯU THẮNG|Á quân, giải nhì|惜しくも決勝で敗れ、準優勝だった。|Đáng tiếc thua ở chung kết và đạt giải nhì.
決勝|けっしょう|QUYẾT THẮNG|Trận chung kết|今夜、ワールドカップの決勝戦がある。|Tối nay có trận chung kết World Cup.
予選|よせん|DỰ TUYỂN|Vòng loại|厳しい予選を突破して本大会へ進んだ。|Vượt qua vòng loại khốc liệt để vào vòng chung kết.
対戦|たいせん|ĐỐI CHIẾN|Thi đấu đối kháng|次の試合では強いチームと対戦する。|Trận tiếp theo sẽ đối đầu với đội rất mạnh.
得点|とくてん|ĐẮC ĐIỂM|Ghi điểm, điểm số|後半に連続で得点を決めて逆転した。|Ghi điểm liên tiếp ở hiệp hai và lội ngược dòng.
反則|はんそく|PHẢN TẮC|Phạm lỗi, phạm quy|危険なプレーで反則を取られた。|Bị thổi phạt vì pha chơi bóng nguy hiểm.
審判|しんぱん|THẨM PHÁN|Trọng tài|審判の笛で試合が終了しました。|Trận đấu kết thúc sau tiếng còi của trọng tài.
応援|おうえん|ỨNG VIỆN|Cổ vũ, ủng hộ|家族や友達の応援が大きな力になる。|Sự cổ vũ của gia đình và bạn bè là nguồn sức mạnh lớn.
記録更新|きろくこうしん|KÝ LỤC CANH TÂN|Phá kỷ lục|自分の自己ベスト記録を更新しました。|Tôi đã phá kỷ lục cá nhân của chính mình.
大会|たいかい|ĐẠI HỘI|Giải đấu, đại hội|日本語スピーチ大会に出場する予定です。|Dự định tham dự cuộc thi hùng biện tiếng Nhật.
出場|しゅつじょう|XUẤT TRƯỜNG|Ra sân, tham dự giải đấu|全国大会に出場できて光栄です。|Thật vinh dự khi được tham dự giải toàn quốc.
競技|きょうぎ|CẠNH KỸ|Môn thi đấu thể thao|オリンピックには数多くの競技がある。|Thế vận hội có rất nhiều môn thi đấu.
体調管理|たいちょうかんり|THỂ ĐIỀU QUẢN LÝ|Quản lý thể trạng|大会に向けて体調管理を徹底する。|Quản lý thể trạng triệt để hướng tới giải đấu.
初詣|はつもうで|SƠ NGHỆ|Đi lễ đền chùa đầu năm|元日に神社へ初詣に行って健康を祈った。|Mùng 1 đi lễ đầu năm cầu sức khỏe.
七夕|たなばた|THẤT TỊCH|Lễ Thất Tịch (7/7)|短冊に願い事を書いて笹に飾る。|Viết điều ước lên giấy màu treo lên cành trúc.
成人式|せいじんしき|THÀNH NHÂN THỨC|Lễ trưởng thành (20 tuổi ở Nhật)|1月に市役所で成人式が行われます。|Lễ thành nhân được tổ chức vào tháng 1.
お盆|おぼん|BỒN|Lễ Obon (Vu Lan tháng 8 ở Nhật)|お盆休みを利用して家族と旅行する。|Tận dụng kỳ nghỉ Obon đi du lịch cùng gia đình.
大晦日|おおみそか|ĐẠI HỐI NHẬT|Đêm Giao thừa (31/12)|大晦日の夜に年越しそばを食べます。|Tối giao thừa ăn mì Soba đón năm mới.
元日|がんじつ|NGUYÊN NHẬT|Ngày mùng 1 Tết Dương lịch|元日の朝におせち料理をいただく。|Sáng mùng 1 thưởng thức món ăn ngày Tết Osechi.
風習|ふうしゅう|PHONG TẬP|Phong tục tập quán|地域ごとに面白い風習が残っている。|Mỗi địa phương còn lưu giữ những phong tục thú vị.
マナー|マナー||Phép lịch sự, quy tắc ứng xử|電車内では通話しないのが日本のマナーだ。|Không nghe điện thoại trên tàu là phép lịch sự ở Nhật.
おもてなし|おもてなし||Lòng hiếu khách tận tâm kiểu Nhật|日本の旅館の丁寧なおもてなしに感動した。|Rất cảm động trước lòng hiếu khách chu đáo của lữ quán Nhật.
`;

  const vocabOut = [];
  let curTopic = 'Từ vựng N3';
  RAW_VOCAB_N3_1.trim().split('\n').forEach((line) => {
    const t = line.trim();
    if (!t || t.startsWith('//')) return;
    if (t.startsWith('#')) { curTopic = t.slice(1).trim(); return; }
    const p = t.split('|');
    if (p.length >= 4 && p[0]) {
      vocabOut.push({
        id: `v_n3_1_${vocabOut.length + 1}`,
        level: 'N3',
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

  win.EXTERNAL_VOCAB_N3 = (win.EXTERNAL_VOCAB_N3 || []).concat(vocabOut);
})(typeof window !== 'undefined' ? window : globalThis);