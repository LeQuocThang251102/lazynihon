// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N4: TỪ VỰNG PHẦN 1 (771 TỪ)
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
  const RAW_VOCAB_N4_1 = `
#Công việc & Kinh doanh N4
仕事|しごと|SĨ SỰ|Công việc|新しい仕事に慣れましたか。|Bạn đã quen với công việc mới chưa?
会議|かいぎ|HỘI NGHỊ|Cuộc họp|10時から会議が始まります。|Cuộc họp bắt đầu từ 10 giờ.
会議室|かいぎしつ|HỘI NGHỊ THẤT|Phòng họp|会議室を予約しておきます。|Tôi đặt trước phòng họp.
部長|ぶちょう|BỘ TRƯỞNG|Trưởng phòng|部長に資料を提出します。|Tôi nộp tài liệu cho trưởng phòng.
課長|かちょう|KHÓA TRƯỞNG|Tổ trưởng, trưởng bộ phận|課長は今外出しています。|Trưởng bộ phận hiện đang đi ra ngoài.
社長|しゃちょう|XÃ TRƯỞNG|Giám đốc công ty|社長はもうお帰りになりました。|Giám đốc đã về rồi ạ.
重役|じゅうやく|TRỌNG DỊCH|Ban giám đốc, lãnh đạo cấp cao|重役会議に出席します。|Tham dự cuộc họp ban giám đốc.
社員|しゃいん|XÃ VIÊN|Nhân viên công ty|新入社員を歓迎します。|Chào đón nhân viên mới.
店員|てんいん|ĐIẾM VIÊN|Nhân viên cửa hàng|店員にサイズを聞きます。|Hỏi nhân viên cửa hàng về kích cỡ.
駅員|えきいん|DỊCH VIÊN|Nhân viên nhà ga|駅員に道を尋ねます。|Hỏi đường nhân viên nhà ga.
公務員|こうむいん|CÔNG VỤ VIÊN|Công chức nhà nước|兄は市役所の公務員です。|Anh trai tôi là công chức ủy ban thành phố.
先輩|せんぱい|TIÊN BỐI|Tiền bối, người đi trước|先輩に仕事のやり方を教わりました。|Tôi được tiền bối chỉ cho cách làm việc.
後輩|こうはい|HẬU BỐI|Hậu bối, đàn em|後輩の面倒を見ます。|Tôi chăm sóc, hướng dẫn đàn em.
同僚|どうりょう|ĐỒNG LIÊU|Đồng nghiệp|同僚と飲みに行きます。|Tôi đi uống với đồng nghiệp.
お客様|おきゃくさま|KHÁCH DẠNG|Khách hàng, quý khách|お客様をご案内します。|Tôi hướng dẫn quý khách.
アルバイト|アルバイト||Việc làm thêm|コンビニでアルバイトをしています。|Tôi đang làm thêm ở cửa hàng tiện lợi.
パート|パート||Việc làm bán thời gian|スーパーでパートをしています。|Làm bán thời gian ở siêu thị.
給料|きゅうりょう|CẤP LIỆU|Tiền lương|毎月25日に給料が出ます。|Lương được trả vào ngày 25 hàng tháng.
ボーナス|ボーナス||Tiền thưởng|夏のボーナスで旅行に行きます。|Tôi đi du lịch bằng tiền thưởng mùa hè.
残業|ざんぎょう|TÀN NGHIỆP|Làm thêm giờ, tăng ca|今週は残業が多いです。|Tuần này phải tăng ca nhiều.
出張|しゅっちょう|XUẤT TRƯƠNG|Đi công tác|来週大阪へ出張します。|Tuần sau tôi đi công tác Osaka.
転勤|てんきん|CHUYỂN CẦN|Chuyển công tác|東京本社へ転勤になりました。|Tôi đã có quyết định chuyển công tác lên trụ sở Tokyo.
就職|しゅうしょく|TỰU CHỨC|Tìm việc, đi làm chính thức|日本の建築会社に就職します。|Tôi vào làm tại công ty kiến trúc Nhật Bản.
退職|たいしょく|THOÁI CHỨC|Nghỉ việc, nghỉ hưu|今年で定年退職します。|Năm nay sẽ nghỉ hưu đúng tuổi.
失業|しつぎょう|THẤT NGHIỆP|Thất nghiệp|不景気で失業する人が増えました。|Do suy thoái nên người thất nghiệp tăng lên.
面接|めんせつ|DIỆN TIẾP|Phỏng vấn|明日会社の面接があります。|Ngày mai tôi có buổi phỏng vấn ở công ty.
履歴書|りれきしょ|LÝ LỊCH THƯ|Sơ yếu lý lịch, CV|履歴書を書いて送ります。|Viết sơ yếu lý lịch rồi gửi đi.
経験|けいけん|KINH NGHIỆM|Kinh nghiệm|日本で働いた経験があります。|Tôi có kinh nghiệm làm việc ở Nhật.
技術|ぎじゅつ|KỸ THUẬT|Kỹ thuật, công nghệ|日本の建築技術は素晴らしいです。|Kỹ thuật xây dựng của Nhật rất tuyệt vời.
専門|せんもん|CHUYÊN MÔN|Chuyên môn, chuyên ngành|大学での専門は建築です。|Chuyên ngành ở đại học của tôi là kiến trúc.
計画|けいかく|KẾ HOẠCH|Kế hoạch|夏休みの計画を立てます。|Tôi lên kế hoạch cho kỳ nghỉ hè.
予定|よてい|DỰ ĐỊNH|Dự định, lịch trình|来週の予定を教えてください。|Hãy cho tôi biết lịch trình tuần sau.
準備|じゅんび|CHUẨN BỊ|Sự chuẩn bị|会議の準備ができました。|Việc chuẩn bị cho cuộc họp đã xong.
用意|ようい|DỤNG Ý|Chuẩn bị sẵn sàng|食事の用意ができました。|Bữa ăn đã chuẩn bị sẵn sàng rồi.
連絡|れんらく|LIÊN LẠC|Liên lạc|遅れるときは必ず連絡してください。|Khi đến muộn nhất định phải liên lạc nhé.
相談|そうだん|TƯƠNG ĐÀM|Thảo luận, bàn bạc, tư vấn|先生に進路について相談します。|Tôi bàn bạc với thầy giáo về định hướng.
報告|ほうこく|BÁO CÁO|Báo cáo|結果を部長に報告します。|Tôi báo cáo kết quả cho trưởng phòng.
確認|かくにん|XÁC NHẬN|Xác nhận, kiểm tra lại|メールの内容を確認してください。|Hãy xác nhận lại nội dung email.
失敗|しっぱい|THẤT BẠI|Thất bại, sai sót|失敗しても諦めないでください。|Dù thất bại cũng xin đừng bỏ cuộc.
成功|せいこう|THÀNH CÔNG|Thành công|実験が成功しました。|Thí nghiệm đã thành công.
貿易|ぼうえき|MẬU DỊCH|Thương mại, mậu dịch|貿易会社で働いています。|Tôi làm việc tại công ty thương mại.
輸出|ゆしゅつ|DU XUẤT|Xuất khẩu|日本は車を輸出しています。|Nhật Bản xuất khẩu ô tô.
輸入|ゆにゅう|DU NHẬP|Nhập khẩu|日本は石油を輸入しています。|Nhật Bản nhập khẩu dầu mỏ.
産業|さんぎょう|SẢN NGHIỆP|Công nghiệp, ngành sản xuất|観光業は大切な産業です。|Du lịch là ngành công nghiệp quan trọng.
工場|こうじょう|CÔNG TRƯỜNG|Nhà máy, công xưởng|自動車の工場を見学しました。|Tôi đã tham quan nhà máy ô tô.
支店|してん|CHI ĐIẾM|Chi nhánh|大阪支店へ転勤します。|Tôi chuyển công tác đến chi nhánh Osaka.
本店|ほんてん|BẢN ĐIẾM|Trụ sở chính|東京に本店があります。|Trụ sở chính đặt tại Tokyo.
受付|うけつけ|THỤ PHÓ|Quầy lễ tân, tiếp tân|受付で名前を言ってください。|Hãy báo tên ở quầy lễ tân.
書類|しょるい|THƯ LOẠI|Tài liệu, giấy tờ|大事な書類をコピーします。|Tôi photo tài liệu quan trọng.
資料|しりょう|TƯ LIỆU|Tư liệu, tài liệu tham khảo|会議の資料を配ります。|Phát tài liệu cuộc họp.
図面|ずめん|ĐỒ DIỆN|Bản vẽ kỹ thuật|建築の図面を描きます。|Tôi vẽ bản vẽ kiến trúc.
設計|せっけい|THIẾT KẾ|Thiết kế|建物の設計をしています。|Tôi đang làm công việc thiết kế tòa nhà.
建築|けんちく|KIẾN TRÚC|Kiến trúc, xây dựng|日本の建築に興味があります。|Tôi có hứng thú với kiến trúc Nhật Bản.
工事|こうじ|CÔNG SỰ|Công trình thi công|道路の工事をしています。|Đang thi công công trình đường bộ.
規則|きそく|QUY TẮC|Quy tắc, nội quy|会社の規則を守ります。|Tuân thủ nội quy công ty.
約束|やくそく|ƯỚC THÚC|Cuộc hẹn, lời hứa|友達と映画を見る約束があります。|Tôi có hẹn đi xem phim với bạn.
用事|ようじ|DỤNG SỰ|Việc bận, công việc riêng|今日はちょっと用事があります。|Hôm nay tôi có chút việc bận.
都合|つごう|ĐÔ HỢP|Sự thuận tiện, hoàn cảnh|日曜日は都合が悪いです。|Chủ nhật tôi không tiện lắm.
返事|へんじ|PHẢN SỰ|Sự trả lời, hồi âm|メールの返事を書きます。|Tôi viết thư hồi âm email.
挨拶|あいさつ|AI TẠT|Lời chào hỏi|毎朝元気よく挨拶します。|Mỗi sáng đều chào hỏi vui vẻ.
お礼|おれい|LỄ|Lời cảm ơn, quà cảm ơn|先生にお礼の手紙を書きます。|Tôi viết thư cảm ơn thầy giáo.
お祝い|おいわい|CHÚC|Lời chúc mừng, quà mừng|結婚のお祝いを贈ります。|Tặng quà mừng đám cưới.
お見舞い|おみまい|KIẾN VŨ|Sự thăm hỏi người ốm|病院へ友達のお見舞いに行きます。|Tôi đi bệnh viện thăm bạn ốm.
紹介|しょうかい|THIỆU GIỚI|Sự giới thiệu|先輩に仕事を紹介してもらいました。|Tôi được tiền bối giới thiệu công việc cho.
案内|あんない|ÁN NỘI|Sự hướng dẫn, dẫn đường|京都の町を案内します。|Tôi dẫn đi tham quan phố Kyoto.
説明|せつめい|THUYẾT MINH|Sự giải thích|機械の使い方を説明します。|Tôi giải thích cách sử dụng máy móc.
意見|いけん|Ý KIẾN|Ý kiến, quan điểm|会議で自分の意見を言います。|Nêu ý kiến của bản thân trong cuộc họp.
理由|りゆう|LÝ DO|Lý do|遅れた理由を説明します。|Giải thích lý do đến muộn.
原因|げんいん|NGUYÊN NHÂN|Nguyên nhân|事故の原因を調べています。|Đang điều tra nguyên nhân vụ tai nạn.
結果|けっか|KẾT QUẢ|Kết quả|試験の結果が出ました。|Đã có kết quả kỳ thi rồi.
目的|もくてき|MỤC ĐÍCH|Mục đích|日本へ行く目的は留学です。|Mục đích đi Nhật của tôi là du học.
方法|ほうほう|PHƯƠNG PHÁP|Phương pháp, cách thức|いい勉強方法を探しています。|Tôi đang tìm phương pháp học tốt.
仕方|しかた|SĨ PHƯƠNG|Cách làm, phương cách|この漢字の書き方が分かりません。|Tôi không biết cách viết chữ Hán này.
努力|どりょく|NỖ LỰC|Sự nỗ lực, cố gắng|毎日努力すれば必ず成功します。|Nếu nỗ lực mỗi ngày nhất định sẽ thành công.
競争|きょうそう|CẠNH TRANH|Sự cạnh tranh, thi đua|激しい競争に勝ちました。|Đã chiến thắng trong cuộc cạnh tranh khốc liệt.
生産|せいさん|SINH SẢN|Sự sản xuất|この工場で車を生産しています。|Nhà máy này đang sản xuất ô tô.
故障|こしょう|CỐ CHƯỚNG|Sự hỏng hóc, trục trặc|パソコンが故障しました。|Máy tính bị hỏng rồi.
修理|しゅうり|TU LÝ|Sự sửa chữa|時計を修理に出します。|Mang đồng hồ đi sửa.
製品|せいひん|CHẾ PHẨM|Sản phẩm chế tạo|日本製の製品は質がいいです。|Sản phẩm do Nhật sản xuất chất lượng tốt.
商品|しょうひん|THƯƠNG PHẨM|Hàng hóa, sản phẩm thương mại|新しい商品を開発します。|Phát triển sản phẩm mới.
品物|しなもの|PHẨM VẬT|Đồ đạc, hàng hóa|質の良い品物を安く売ります。|Bán hàng hóa chất lượng tốt với giá rẻ.
原料|げんりょう|NGUYÊN LIỆU|Nguyên liệu thô|パンの原料は小麦粉です。|Nguyên liệu của bánh mì là bột mì.
材料|ざいりょう|TÀI LIỆU|Vật liệu, nguyên liệu nấu ăn|料理の材料を買ってきます。|Đi mua nguyên liệu nấu ăn.
機械|きかい|CƠ GIỚI|Máy móc, thiết bị|新しい機械を導入します。|Đưa máy móc mới vào sử dụng.
道具|どうぐ|ĐẠO CỤ|Dụng cụ, công cụ|大工の道具を並べます。|Bày dụng cụ thợ mộc ra.
技術者|ぎじゅつしゃ|KỸ THUẬT GIẢ|Kỹ sư, chuyên viên kỹ thuật|優秀な技術者を募集しています。|Đang tuyển dụng kỹ sư giỏi.
事務|じむ|SỰ VỤ|Công việc văn phòng, hành chính|事務の仕事を担当しています。|Phụ trách công việc văn phòng.
営業|えいぎょう|DOANH NGHIỆP|Kinh doanh, bán hàng|営業部で働いています。|Tôi làm việc ở phòng kinh doanh.
受付係|うけつけがかり|THỤ PHÓ HỆ|Nhân viên tiếp tân|受付係に名前を伝えます。|Báo tên cho nhân viên tiếp tân.
責任|せきにん|TRÁCH NHIỆM|Trách nhiệm|自分の仕事に責任を持ちます。|Có trách nhiệm với công việc của mình.
経験者|けいけんしゃ|KINH NGHIỆM GIẢ|Người có kinh nghiệm|経験者を優遇します。|Ưu tiên người có kinh nghiệm.
募集|ぼしゅう|MỘ TẬP|Tuyển dụng, chiêu mộ|アルバイトを募集しています。|Đang tuyển nhân viên làm thêm.
応募|おうぼ|ỨNG MỘ|Ứng tuyển, đăng ký dự tuyển|その求人に応募しました。|Tôi đã ứng tuyển vào vị trí đó.
採用|さいよう|THÁI DỤNG|Tuyển dụng, áp dụng|無事に会社に採用されました。|Tôi đã được công ty tuyển dụng.
不採用|ふさいよう|BẤT THÁI DỤNG|Không trúng tuyển|残念ながら不採用でした。|Đáng tiếc là đã không trúng tuyển.
収入|しゅうにゅう|THU NHẬP|Thu nhập|安定した収入があります。|Có nguồn thu nhập ổn định.
支出|ししゅつ|CHI XUẤT|Chi tiêu|無駄な支出を減らします。|Cắt giảm chi tiêu lãng phí.
貯金|ちょきん|TRỮ KIM|Tiền tiết kiệm|将来のために貯金しています。|Đang tiết kiệm tiền cho tương lai.
借金|しゃっきん|TÁ KIM|Khoản vay nợ|銀行から借金をして家を建てます。|Vay tiền ngân hàng để xây nhà.
税金|ぜいきん|THUẾ KIM|Tiền thuế|所得税を納めます。|Nộp thuế thu nhập cá nhân.
消費税|しょうひぜい|TIÊU PHÍ THUẾ|Thuế tiêu dùng|日本の消費税は10%です。|Thuế tiêu dùng của Nhật là 10%.
領収書|りょうしゅうしょ|LĨNH THU THƯ|Hóa đơn, biên lai|経費精算のために領収書をもらいます。|Lấy hóa đơn để thanh toán chi phí.
請求書|せいきゅうしょ|THỈNH CẦU THƯ|Giấy yêu cầu thanh toán|月末に請求書を送ります。|Cuối tháng gửi hóa đơn thanh toán.
割引|わりびき|CÁT DẪN|Giảm giá, chiết khấu|2割引で買うことができました。|Tôi đã mua được với mức giảm giá 20%.
半額|はんがく|BÁN NGẠCH|Giảm nửa giá (50%)|タイムセールで半額になりました。|Giảm nửa giá trong giờ vàng.
無料|むりょう|VÔ LIỆU|Miễn phí|入場料は無料です。|Vé vào cửa miễn phí.
有料|ゆうりょう|HỮU LIỆU|Có thu phí|このアプリは一部有料です。|Ứng dụng này có một phần tính phí.
#Tự & Tha động từ N4
開く（自動詞）|あく|KHAI|Mở (cửa tự mở)|ドアが開きました。|Cửa đã mở ra.
開ける（他動詞）|あける|KHAI|Mở (ai đó mở cửa)|私がドアを開けました。|Tôi đã mở cửa.
閉まる（自動詞）|しまる|BẾ|Đóng (cửa tự đóng)|窓が閉まっています。|Cửa sổ đang đóng.
閉める（他動詞）|しめる|BẾ|Đóng (ai đó đóng cửa)|窓を閉めてください。|Hãy đóng cửa sổ lại.
つく（自動詞）|つく||Bật, sáng (đèn tự sáng)|電気がつきました。|Đèn đã bật sáng.
つける（他動詞）|つける||Bật (ai đó bật đèn)|電気をつけます。|Tôi bật đèn lên.
消える（自動詞）|きえる|TIÊU|Tắt, biến mất|電気が消えています。|Đèn đang tắt.
消す（他動詞）|けす|TIÊU|Tắt, xóa (ai đó tắt)|電気を消してください。|Hãy tắt đèn đi.
壊れる（自動詞）|こわれる|HOẠI|Bị hỏng, bị vỡ|パソコンが壊れました。|Máy tính bị hỏng rồi.
壊す（他動詞）|こわす|HOẠI|Làm hỏng, phá vỡ|子どもがおもちゃを壊しました。|Đứa trẻ làm hỏng đồ chơi.
割れる（自動詞）|われる|CÁT|Bị vỡ (thủy tinh, bát đĩa)|コップが割れました。|Cái cốc bị vỡ rồi.
割る（他動詞）|わる|CÁT|Làm vỡ, chia ra|お皿を割ってしまいました。|Tôi lỡ làm vỡ cái đĩa mất rồi.
折れる（自動詞）|おれる|CHIẾT|Bị gãy|木の枝が折れました。|Cành cây bị gãy rồi.
折る（他動詞）|おる|CHIẾT|Bẻ gãy, gấp (giấy)|紙を半分に折ります。|Gấp đôi tờ giấy lại.
汚れる（自動詞）|よごれる|Ô|Bị bẩn|白いシャツが汚れました。|Áo sơ mi trắng bị bẩn rồi.
汚す（他動詞）|よごす|Ô|Làm bẩn|服を汚さないでください。|Xin đừng làm bẩn quần áo.
落ちる（自動詞）|おちる|LẠC|Rơi xuống, rớt (thi)|木から葉が落ちます。|Lá rơi từ trên cây xuống.
落とす（他動詞）|おとす|LẠC|Làm rơi, đánh rớt|財布を落としてしまいました。|Tôi lỡ làm rơi mất ví tiền.
始まる（自動詞）|はじまる|THỦY|Bắt đầu|授業が始まりました。|Giờ học đã bắt đầu rồi.
始める（他動詞）|はじめる|THỦY|Bắt đầu làm gì|会議を始めましょう。|Chúng ta bắt đầu cuộc họp thôi.
終わる（自動詞）|おわる|CHUNG|Kết thúc|テストが終わりました。|Bài kiểm tra đã kết thúc.
終える（他動詞）|おえる|CHUNG|Hoàn thành, kết thúc việc gì|仕事を終えて帰ります。|Hoàn thành công việc rồi về.
変わる（自動詞）|かわる|BIẾN|Thay đổi|季節が変わりました。|Mùa đã thay đổi rồi.
変える（他動詞）|かえる|BIẾN|Làm thay đổi|髪型を変えました。|Tôi đã thay đổi kiểu tóc.
集まる（自動詞）|あつまる|TẬP|Tập trung lại, tụ họp|駅前に人が集まっています。|Mọi người đang tập trung trước nhà ga.
集める（他動詞）|あつめる|TẬP|Thu thập, sưu tầm|アンケートを集めます。|Tôi thu thập phiếu khảo sát.
見つかる（自動詞）|みつかる|KIẾN|Được tìm thấy|なくした鍵が見つかりました。|Chìa khóa bị mất đã tìm thấy rồi.
見つける（他動詞）|みつける|KIẾN|Tìm thấy, phát hiện ra|いいアルバイトを見つけました。|Tôi đã tìm thấy một công việc làm thêm tốt.
直る（自動詞）|なおる|TRỰC|Được sửa khỏi, lành bệnh|風邪が直りました。|Bệnh cảm đã khỏi rồi.
直す（他動詞）|なおす|TRỰC|Sửa chữa|自転車を直してもらいました。|Tôi đã được sửa giúp xe đạp.
並ぶ（自動詞）|ならぶ|TỊNH|Xếp hàng|店の前に人が並んでいます。|Mọi người đang xếp hàng trước cửa tiệm.
並べる（他動詞）|ならべる|TỊNH|Sắp xếp, bày biện|テーブルの上にお皿を並べます。|Bày đĩa lên trên bàn.
沸く（自動詞）|わく|PHÍ|Sôi (nước)|お湯が沸きました。|Nước đã sôi rồi.
沸かす（他動詞）|わかす|PHÍ|Đun sôi|お茶を入れるためにお湯を沸かします。|Đun sôi nước để pha trà.
冷える（自動詞）|ひえる|LÃNH|Nguội đi, lạnh đi|夜になると体が冷えます。|Về đêm cơ thể bị lạnh.
冷やす（他動詞）|ひやす|LÃNH|Làm lạnh, ướp lạnh|冷蔵庫でビールを冷やします。|Ướp lạnh bia trong tủ lạnh.
増える（自動詞）|ふえる|TĂNG|Tăng lên|観光客が増えています。|Khách du lịch đang tăng lên.
増やす（他動詞）|ふやす|TĂNG|Làm tăng thêm|語彙を増やしたいです。|Tôi muốn tăng thêm vốn từ vựng.
減る（自動詞）|へる|GIẢM|Giảm xuống|体重が減りました。|Cân nặng đã giảm xuống rồi.
減らす（他動詞）|へらす|GIẢM|Cắt giảm|ゴミを減らす努力をします。|Nỗ lực cắt giảm rác thải.
決まる（自動詞）|きまる|QUYẾT|Được quyết định|就職先が決まりました。|Nơi làm việc đã được quyết định rồi.
決める（他動詞）|きめる|QUYẾT|Quyết định|自分で進路を決めます。|Tự mình quyết định con đường tương lai.
続く（自動詞）|つづく|TỤC|Tiếp diễn, kéo dài|会議が2時間も続きました。|Cuộc họp kéo dài suốt 2 tiếng.
続ける（他動詞）|つづける|TỤC|Tiếp tục làm gì|毎日ジョギングを続けています。|Vẫn tiếp tục chạy bộ mỗi ngày.
止まる（自動詞）|とまる|CHỈ|Dừng lại|時計が止まっています。|Đồng hồ đang đứng kim.
止める（他動詞）|とめる|CHỈ|Dừng, tắt, đỗ xe|水道を止めてください。|Hãy khóa vòi nước lại.
動く（自動詞）|うごく|ĐỘNG|Chuyển động, hoạt động|エレベーターが動いています。|Thang máy đang hoạt động.
動かす（他動詞）|うごかす|ĐỘNG|Di chuyển vật gì, vận hành|重くてタンスを動かせません。|Nặng quá nên không dịch chuyển tủ được.
戻る（自動詞）|もどる|LỆ|Quay trở lại|席に戻ってください。|Hãy quay trở lại chỗ ngồi.
戻す（他動詞）|もどす|LỆ|Trả về vị trí cũ|本を本棚に戻します。|Đặt sách về lại giá sách.
建つ（自動詞）|たつ|KIẾN|Được xây lên|駅前に新しいマンションが建ちました。|Trước ga vừa xây xong chung cư mới.
建てる（他動詞）|たてる|KIẾN|Xây dựng|田舎に大きい家を建てます。|Xây ngôi nhà lớn ở quê.
育つ（自動詞）|そだつ|DỤC|Lớn lên, phát triển|野菜が元気に育っています。|Rau củ đang lớn lên tươi tốt.
育てる（他動詞）|そだてる|DỤC|Nuôi dưỡng, trồng trọt|愛情を持って子供を育てます。|Nuôi dạy con bằng tình yêu thương.
残る（自動詞）|のこる|TÀN|Còn lại, ở lại|お皿にご飯が残っています。|Trên đĩa vẫn còn thừa cơm.
残す（他動詞）|のこす|TÀN|Để lại, chừa lại|伝言を残しておきます。|Để lại lời nhắn.
助かる（自動詞）|たすかる|TRỢ|Được cứu giúp, đỡ vất vả|手伝ってもらって助かりました。|Được bạn giúp nên đỡ vất vả hẳn.
助ける（他動詞）|たすける|TRỢ|Cứu giúp, giúp đỡ|溺れている人を助けます。|Cứu người đang bị đuối nước.
移る（自動詞）|うつる|DI|Di chuyển, dời sang|新しい部署に移りました。|Tôi đã chuyển sang bộ phận mới.
移す（他動詞）|うつす|DI|Chuyển sang, dời đi|本社を東京に移します。|Chuyển trụ sở chính lên Tokyo.
映る（自動詞）|うつる|ÁNH|Phản chiếu, lên ảnh|水面に山が映っています。|Ngọn núi phản chiếu trên mặt nước.
映す（他動詞）|うつす|ÁNH|Chiếu lên màn hình|スクリーンに映像を映します。|Chiếu hình ảnh lên màn hình.
抜ける（自動詞）|ぬける|BẠT|Rụng, tuột, thiếu sót|この文章は一文字抜けています。|Câu văn này bị thiếu mất một chữ.
抜く（他動詞）|ぬく|BẠT|Rút ra, nhổ ra|コンセントを抜きます。|Rút phích cắm điện ra.
治る（自動詞）|なおる|TRỊ|Khỏi bệnh|やっと風邪が治りました。|Cuối cùng bệnh cảm cũng khỏi.
治す（他動詞）|なおす|TRỊ|Chữa bệnh|病気を治すために薬を飲みます。|Uống thuốc để chữa khỏi bệnh.
冷める（自動詞）|さめる|LÃNH|Nguội đi|コーヒーが冷めてしまいました。|Cà phê bị nguội mất rồi.
冷ます（他動詞）|さます|LÃNH|Làm cho nguội|熱いスープを冷まします。|Thổi nguội bát súp nóng.
覚める（自動詞）|さめる|GIÁC|Tỉnh giấc|物音で目が覚めました。|Tỉnh giấc vì tiếng động.
覚ます（他動詞）|さます|GIÁC|Đánh thức|冷たい水で顔を洗って目を覚まします。|Rửa mặt bằng nước lạnh cho tỉnh ngủ.
揺れる（自動詞）|ゆれる|DAO|Rung lắc|電車が大きく揺れました。|Tàu điện rung lắc mạnh.
揺らす（他動詞）|ゆらす|DAO|Làm rung lắc|風が強くて木を揺らしています。|Gió mạnh làm rung chuyển cây cối.
鳴る（自動詞）|なる|MINH|Reo, kêu (chuông)|チャイムが鳴りました。|Chuông báo giờ đã reo.
鳴らす（他動詞）|ならす|MINH|Bấm còi, làm kêu|車のクラクションを鳴らします。|Bấm còi xe ô tô.
燃える（自動詞）|もえる|NHIÊN|Cháy|火が強く燃えています。|Ngọn lửa đang cháy bùng lên.
燃やす（他動詞）|もやす|NHIÊN|Đốt cháy|庭で枯れ葉を燃やします。|Đốt lá khô trong vườn.
流れる（自動詞）|ながれる|LƯU|Chảy, trôi qua|美しい音楽が流れています。|Giai điệu âm nhạc du dương đang vang lên.
流す（他動詞）|ながす|LƯU|Xả nước, làm chảy|汗を流して働きます。|Làm việc đổ mồ hôi sôi nước mắt.
乾く（自動詞）|かわく|CÀN|Khô ráo|風が吹いて洗濯物がすぐ乾きました。|Gió thổi nên quần áo giặt nhanh khô.
乾かす（他動詞）|かわかす|CÀN|Làm khô, phơi khô|ストーブの前で靴を乾かします。|Hong khô giày trước lò sưởi.
溶ける（自動詞）|とける|DUNG|Tan chảy|アイスクリームが溶けてしまいました。|Kem bị tan chảy mất rồi.
溶かす（他動詞）|とかす|DUNG|Hòa tan, làm chảy|バターをフライパンで溶かします。|Làm tan chảy bơ trên chảo.
掛かる（自動詞）|かかる|QUẢI|Treo trên, tốn thời gian|壁に地図が掛かっています。|Trên tường có treo tấm bản đồ.
掛ける（他動詞）|かける|QUẢI|Treo lên, gọi điện|ハンガーにコートを掛けます。|Treo áo khoác lên mắc áo.
下がる（自動詞）|さがる|HẠ|Giảm xuống, hạ xuống|熱が下がりました。|Cơn sốt đã hạ rồi.
下げる（他動詞）|さげる|HẠ|Hạ thấp xuống, cúi đầu|頭を下げて挨拶します。|Cúi đầu chào hỏi.
上がる（自動詞）|あがる|THƯỢNG|Tăng lên, bước lên|物価が上がっています。|Giá cả đang tăng lên.
上げる（他動詞）|あげる|THƯỢNG|Nâng lên, giơ lên|質問がある人は手を上げてください。|Ai có câu hỏi hãy giơ tay lên.
出る（自動詞）|でる|XUẤT|Đi ra, xuất hiện|お釣りが出ます。|Tiền thừa chạy ra.
出す（他動詞）|だす|XUẤT|Lấy ra, nộp, gửi|かばんから財布を出します。|Lấy ví ra khỏi cặp.
入る（自動詞）|はいる|NHẬP|Đi vào, chứa đựng|箱にお菓子が入っています。|Trong hộp có đựng bánh kẹo.
入れる（他動詞）|いれる|NHẬP|Bỏ vào, pha trà|コーヒーにミルクを入れます。|Cho sữa vào cà phê.
見える（自動詞）|みえる|KIẾN|Nhìn thấy được|遠くに富士山が見えます。|Đằng xa có thể nhìn thấy núi Phú Sĩ.
見る（他動詞）|みる|KIẾN|Nhìn, xem|鏡を見ます。|Soi gương.
聞こえる（自動詞）|きこえる|VĂN|Nghe thấy được|波の音が聞こえます。|Nghe thấy tiếng sóng biển.
聞く（他動詞）|きく|VĂN|Nghe, hỏi|ラジオを聞きます。|Nghe đài radio.
#Kính ngữ & Khiêm nhường N4
いらっしゃる|いらっしゃる||Đi / Đến / Ở (Kính ngữ của 行く・来る・いる)|先生はもういらっしゃいましたか。|Thầy giáo đã đến chưa ạ?
おっしゃる|おっしゃる||Nói (Kính ngữ của 言う)|社長がそうおっしゃいました。|Giám đốc đã nói như vậy ạ.
召し上がる|めしあがる|TRIỆU THƯỢNG|Ăn / Uống (Kính ngữ của 食べる・飲む)|どうぞ温かいうちに召し上がってください。|Xin mời quý khách dùng bữa khi còn nóng.
ご覧になる|ごらんになる|LÃM|Xem / Nhìn (Kính ngữ của 見る)|この資料をご覧になりましたか。|Ngài đã xem tài liệu này chưa ạ?
なさる|なさる||Làm (Kính ngữ của する)|週末は何をなさいますか。|Cuối tuần ngài sẽ làm gì ạ?
くださる|くださる||Cho / Tặng tôi (Kính ngữ của くれる)|部長がお土産をくださいました。|Trưởng phòng đã tặng quà cho tôi.
ご存じです|ごぞんじです|TỒN TRI|Biết (Kính ngữ của 知っています)|田中先生をご存じですか。|Ngài có biết thầy Tanaka không ạ?
お休みになる|おやすみになる|HƯU|Nghỉ ngơi / Đi ngủ (Kính ngữ của 寝る)|社長はもうお休みになりました。|Giám đốc đã đi nghỉ rồi ạ.
お帰りになる|おかえりになる|QUY|Về nhà (Kính ngữ của 帰る)|先生は先ほどお帰りになりました。|Thầy giáo vừa mới về rồi ạ.
お読みになる|およみになる|ĐỘC|Đọc (Kính ngữ của 読む)|今朝の新聞をお読みになりましたか。|Ngài đã đọc báo sáng nay chưa ạ?
お書きになる|おかきになる|THƯ|Viết (Kính ngữ của 書く)|先生がお書きになった本です。|Đây là cuốn sách do thầy giáo viết.
お使いになる|おつかいになる|SỬ|Sử dụng (Kính ngữ của 使う)|どうぞこちらのパソコンをお使いください。|Xin mời ngài sử dụng chiếc máy tính này.
お持ちになる|おもちになる|TRÌ|Cầm, mang theo (Kính ngữ của 持つ)|お荷物をお持ちしましょうか。|Để tôi xách hành lý giúp ngài nhé ạ?
参る|まいる|THAM|Đi / Đến (Khiêm nhường của 行く・来る)|明日そちらへ参ります。|Ngày mai tôi xin phép đến chỗ ngài.
申す|もうす|THÂN|Nói / Tên là (Khiêm nhường của 言う)|私はレー・クオック・タンと申します。|Tôi tên là Lê Quốc Thắng ạ.
いたす|いたす||Làm (Khiêm nhường của する)|私がご案内いたします。|Để tôi xin phép dẫn đường ạ.
拝見する|はいけんする|BÁI KIẾN|Xem / Nhìn (Khiêm nhường của 見る)|お写真を拝見してもよろしいですか。|Tôi xin phép xem ảnh của ngài được không ạ?
伺う|うかがう|TỨ|Hỏi / Thăm / Đến thăm (Khiêm nhường)|お話を伺いに参りました。|Tôi đến để xin được nghe ngài chỉ bảo.
いただく|いただく||Ăn / Uống / Nhận (Khiêm nhường)|美味しくいただきました。|Tôi đã dùng bữa rất ngon ạ.
お目にかかる|おめにかかる|MỤC|Gặp gỡ (Khiêm nhường của 会う)|またお目にかかれるのを楽しみにしています。|Tôi rất mong được gặp lại ngài.
存じ上げる|ぞんじあげる|TỒN THƯỢNG|Biết (Khiêm nhường của 知る)|はい、よく存じ上げております。|Vâng, tôi biết rõ ngài ấy ạ.
差し上げる|さしあげる|SAI THƯỢNG|Tặng, biếu (Khiêm nhường của あげる)|先生にお花を差し上げました。|Tôi đã kính tặng hoa cho thầy giáo.
お送りする|おおくりする|TỐNG|Gửi đi, tiễn (Khiêm nhường của 送る)|駅までお送りいたします。|Tôi xin phép tiễn ngài ra đến nhà ga.
ご連絡する|ごれんらくする|LIÊN LẠC|Liên lạc (Khiêm nhường)|後ほどこちらからご連絡いたします。|Lát nữa tôi xin phép chủ động liên lạc lại.
ご説明する|ごせつめいする|THUYẾT MINH|Giải thích (Khiêm nhường)|詳しくご説明いたします。|Tôi xin phép giải thích chi tiết ạ.
ございます|ございます||Có (Lịch sự của あります)|何かご質問はございますか。|Quý khách có câu hỏi nào không ạ?
でございます|でございます||Là (Lịch sự của です)|こちらが会議室でございます。|Đây là phòng họp ạ.
#Đời sống & Văn hóa N4
文化|ぶんか|VĂN HÓA|Văn hóa|日本の文化に興味があります。|Tôi có hứng thú với văn hóa Nhật Bản.
習慣|しゅうかん|TẬP QUÁN|Thói quen, phong tục tập quán|国によって習慣が違います。|Tùy theo từng nước mà tập quán khác nhau.
伝統|でんとう|TRUYỀN THỐNG|Truyền thống|伝統的なお祭りを守ります。|Gìn giữ lễ hội truyền thống.
趣味|しゅみ|THÚ VỊ|Sở thích|趣味はギターを弾くことです。|Sở thích của tôi là chơi đàn guitar.
興味|きょうみ|HỨNG VỊ|Hứng thú, quan tâm|歴史に興味を持っています。|Tôi có niềm hứng thú với lịch sử.
交通|こうつう|GIAO THÔNG|Giao thông|ここは交通が便利です。|Ở đây giao thông rất thuận tiện.
事故|じこ|SỰ CỐ|Tai nạn, sự cố|交差点で交通事故がありました。|Ở ngã tư đã xảy ra tai nạn giao thông.
地震|じしん|ĐỊA CHẤN|Động đất|日本は地震が多い国です。|Nhật Bản là đất nước có nhiều động đất.
台風|たいふう|ĐÀI PHONG|Cơn bão|台風が近づいています。|Cơn bão đang tiến lại gần.
火事|かじ|HỎA SỰ|Hỏa hoạn, vụ cháy|火事に気をつけましょう。|Hãy cẩn thận phòng chống hỏa hoạn.
津波|つなみ|TÂN BA|Sóng thần|地震の後は津波に注意します。|Sau động đất cần đề phòng sóng thần.
洪水|こうずい|HỒNG THỦY|Lũ lụt|大雨で洪水になりました。|Mưa lớn gây ra lũ lụt.
災害|さいがい|TAI HẠI|Thiên tai, thảm họa|災害に備えて水を用意します。|Chuẩn bị sẵn nước để đề phòng thiên tai.
避難|ひなん|TỊ NẠN|Sơ tán, lánh nạn|安全な場所へ避難します。|Sơ tán đến nơi an toàn.
警察|けいさつ|CẢNH SÁT|Cảnh sát, đồn cảnh sát|財布を落としたので警察へ行きました。|Vì rơi ví nên tôi đã đến đồn cảnh sát.
法律|ほうりつ|PHÁP LUẬT|Pháp luật|法律を守らなければなりません。|Phải tuân thủ pháp luật.
政治|せいじ|CHÍNH TRỊ|Chính trị|新聞で政治のニュースを読みます。|Tôi đọc tin tức chính trị trên báo.
経済|けいざい|KINH TẾ|Kinh tế|日本の経済について勉強しています。|Tôi đang học về kinh tế Nhật Bản.
社会|しゃかい|XÃ HỘI|Xã hội|大学を卒業して社会に出ます。|Tốt nghiệp đại học rồi bước ra xã hội.
国際|こくさい|QUỐC TẾ|Quốc tế|国際空港へ迎えに行きます。|Tôi ra sân bay quốc tế để đón.
環境|かんきょう|HOÀN CẢNH|Môi trường|環境を守ることは大切です。|Bảo vệ môi trường là điều rất quan trọng.
人口|じんこう|NHÂN KHẨU|Dân số|ベトナムの人口は約1億人です。|Dân số Việt Nam khoảng 100 triệu người.
教育|きょういく|GIÁO DỤC|Giáo dục|子どもの教育にお金をかけます。|Đầu tư tiền bạc cho giáo dục con cái.
試験|しけん|THÍ NGHIỆM|Kỳ thi, bài kiểm tra|来月JLPTの試験を受けます。|Tháng sau tôi sẽ thi kỳ thi JLPT.
合格|ごうかく|HỢP CÁCH|Đỗ, trúng tuyển|N4の試験に合格しました！|Tôi đã thi đỗ kỳ thi N4 rồi!
不合格|ふごうかく|BẤT HỢP CÁCH|Trượt, không đỗ|残念ながら不合格でした。|Đáng tiếc là đã thi trượt.
卒業|そつぎょう|TỐT NGHIỆP|Tốt nghiệp|去年大学を卒業しました。|Năm ngoái tôi đã tốt nghiệp đại học.
入学|にゅうがく|NHẬP HỌC|Nhập học|4月に大学に入学します。|Tôi sẽ nhập học đại học vào tháng 4.
授業|じゅぎょう|THỤ NGHIỆP|Giờ học, tiết học|今日の授業はとても面白かったです。|Giờ học hôm nay rất thú vị.
講義|こうぎ|GIẢNG NGHĨA|Bài giảng (đại học)|先生の講義を聞きます。|Tôi nghe bài giảng của giáo sư.
質問|しつもん|CHẤT VẤN|Câu hỏi|何か質問がありますか。|Có câu hỏi nào không ạ?
答え|こたえ|ĐÁP|Câu trả lời, đáp án|正しい答えを選んでください。|Hãy chọn đáp án đúng.
意味|いみ|Ý VỊ|Ý nghĩa|この漢字の意味を調べてください。|Hãy tra ý nghĩa của chữ Hán này.
発音|はつおん|PHÁT ÂM|Phát âm|日本語の発音は綺麗ですね。|Phát âm tiếng Nhật của bạn chuẩn quá nhỉ.
文法|ぶんぽう|VĂN PHÁP|Ngữ pháp|毎日文法を復習します。|Mỗi ngày tôi đều ôn tập ngữ pháp.
翻訳|ほんやく|PHIÊN DỊCH|Biên dịch (dịch văn bản)|小説を日本語に翻訳します。|Dịch tiểu thuyết sang tiếng Nhật.
通訳|つうやく|THÔNG DỊCH|Thông dịch (phiên dịch nói)|会議で通訳をします。|Tôi làm thông dịch viên trong cuộc họp.
歴史|れきし|LỊCH SỬ|Lịch sử|日本の歴史は面白いです。|Lịch sử Nhật Bản rất thú vị.
地理|ちり|ĐỊA LÝ|Địa lý|世界地理が得意です。|Tôi giỏi môn địa lý thế giới.
科学|かがく|KHOA HỌC|Khoa học|科学技術が発達しています。|Khoa học kỹ thuật đang phát triển.
医学|いがく|Y HỌC|Y học|医学部に合格しました。|Tôi đã thi đỗ vào khoa Y.
文学|ぶんがく|VĂN HỌC|Văn học|日本文学を研究しています。|Tôi đang nghiên cứu văn học Nhật Bản.
芸術|げいじゅつ|NGHỆ THUẬT|Nghệ thuật|芸術作品を鑑賞します。|Thưởng thức tác phẩm nghệ thuật.
美術|びじゅつ|MỸ THUẬT|Mỹ thuật|美術館で絵を見ます。|Xem tranh ở bảo tàng mỹ thuật.
大会|たいかい|ĐẠI HỘI|Đại hội, giải đấu lớn|来月スピーチ大会があります。|Tháng sau có cuộc thi hùng biện.
試合|しあい|THÍ HỢP|Trận thi đấu|決勝戦の試合を見ます。|Xem trận thi đấu chung kết.
選手|せんしゅ|TUYỂN THỦ|Vận động viên, tuyển thủ|彼は有名なサッカー選手です。|Anh ấy là cầu thủ bóng đá nổi tiếng.
チーム|チーム||Đội, nhóm|チームみんなで協力します。|Cả đội cùng nhau hợp tác.
コーチ|コーチ||Huấn luyện viên|コーチの指導を受けます。|Nhận sự chỉ đạo của huấn luyện viên.
観客|かんきゃく|QUAN KHÁCH|Khán giả|スタジアムに大勢の観客がいます。|Trong sân vận động có đông đảo khán giả.
会場|かいじょう|HỘI TRƯỜNG|Hội trường, địa điểm tổ chức|会場は駅の近くです。|Địa điểm tổ chức ở gần nhà ga.
入場料|にゅうじょうりょう|NHẬP TRƯỜNG LIỆU|Phí vào cửa, vé vào cổng|この博物館は入場料が無料です。|Bảo tàng này miễn phí vé vào cửa.
氏名|しめい|THỊ DANH|Họ và tên|氏名と生年月日を書きます。|Viết họ tên và ngày tháng năm sinh.
生年月日|せいねんがっぴ|SINH NIÊN NGUYỆT NHẬT|Ngày tháng năm sinh|生年月日を教えてください。|Vui lòng cho biết ngày tháng năm sinh.
性別|せいべつ|TÍNH BIỆT|Giới tính|性別を選択します。|Chọn giới tính.
国籍|こくせき|QUỐC TỊCH|Quốc tịch|国籍はベトナムです。|Quốc tịch là Việt Nam.
職業|しょくぎょう|CHỨC NGHIỆP|Nghề nghiệp|職業は建築設計士です。|Nghề nghiệp là kỹ sư thiết kế kiến trúc.
独身|どくしん|ĐỘC THÂN|Độc thân|彼はまだ独身です。|Anh ấy vẫn còn độc thân.
離婚|りこん|LY HÔN|Ly hôn|二人は去年離婚しました。|Hai người họ đã ly hôn năm ngoái.
親戚|しんせき|THÂN THÍCH|Họ hàng, bà con|お正月に親戚が集まります。|Dịp Tết họ hàng tụ họp đông đủ.
近所|きんじょ|CẬN SỞ|Hàng xóm, vùng lân cận|近所の人と仲良くします。|Sống hòa thuận với hàng xóm.
隣人|りんじん|LÂN NHÂN|Người hàng xóm sát vách|隣人に挨拶します。|Chào hỏi người hàng xóm.
友人|ゆうじん|HỮU NHÂN|Bạn bè (trang trọng)|友人と旅行に行きます。|Đi du lịch cùng bạn.
恋人|こいびと|LUYẾN NHÂN|Người yêu|週末恋人とデートします。|Cuối tuần hẹn hò với người yêu.
彼女|かのじょ|BỈ NỮ|Cô ấy / Bạn gái|彼女は優しい人です。|Cô ấy là người dịu dàng.
彼氏|かれし|BỈ THỊ|Bạn trai|彼女には彼氏がいます。|Cô ấy có bạn trai rồi.
幼児|ようじ|ẤU NHI|Trẻ nhỏ, nhi đồng|幼児向けの絵本を読みます。|Đọc sách tranh dành cho trẻ nhỏ.
小学生|しょうがくせい|TIỂU HỌC SINH|Học sinh tiểu học|弟は小学生です。|Em trai tôi là học sinh tiểu học.
中学生|ちゅうがくせい|TRUNG HỌC SINH|Học sinh cấp 2|中学生の時から英語を習っています。|Học tiếng Anh từ hồi cấp 2.
高校生|こうこうせい|CAO HIỆU SINH|Học sinh cấp 3|高校生は制服を着ます。|Học sinh cấp 3 mặc đồng phục.
大学生|だいがくせい|ĐẠI HỌC SINH|Sinh viên đại học|大学生はアルバイトをしています。|Sinh viên đại học đi làm thêm.
留学生|りゅうがくせい|LƯU HỌC SINH|Du học sinh|大学に留学生が多いです。|Ở trường đại học có nhiều du học sinh.
卒業生|そつぎょうせい|TỐT NGHIỆP SINH|Cựu sinh viên, người tốt nghiệp|卒業生が学校を訪ねます。|Cựu học sinh về thăm trường.
校長|こうちょう|HIỆU TRƯỞNG|Hiệu trưởng|校長先生の話を聞きます。|Nghe thầy hiệu trưởng phát biểu.
教授|きょうじゅ|GIÁO THỤ|Giáo sư đại học|大学の教授に相談します。|Tham khảo ý kiến giáo sư đại học.
弁護士|べんごし|BIỆN HỘ SĨ|Luật sư|弁護士に相談します。|Tham vấn luật sư.
作家|さっか|TÁC GIA|Nhà văn, tác giả|有名な作家の小説を読みます。|Đọc tiểu thuyết của nhà văn nổi tiếng.
画家|がか|HỌA GIA|Họa sĩ|彼は有名な画家です。|Ông ấy là họa sĩ nổi tiếng.
音楽家|おんがくか|ÂM NHẠC GIA|Nhạc sĩ|モーツァルトは天才音楽家です。|Mozart là nhạc sĩ thiên tài.
科学者|かがくしゃ|KHOA HỌC GIẢ|Nhà khoa học|科学者が新しい薬を発見しました。|Nhà khoa học đã phát hiện ra thuốc mới.
看護師|かんごし|KHÁN HỘ SƯ|Y tá, điều dưỡng|看護師さんが優しく世話をしてくれます。|Cô y tá chăm sóc rất tận tình.
歯医者|はいしゃ|XỈ Y GIẢ|Nha sĩ|虫歯になったので歯医者へ行きます。|Bị sâu răng nên đi nha sĩ.
美容院|びよういん|MỸ DUNG VIỆN|Tiệm làm tóc, thẩm mỹ viện|美容院で髪を切ります。|Cắt tóc ở tiệm làm tóc.
床屋|とこや|SÀNG ỐC|Tiệm cắt tóc nam|床屋でひげを剃ってもらいます。|Ra tiệm cắt tóc cạo râu.
クリーニング|クリーニング||Tiệm giặt là|スーツをクリーニングに出します。|Mang bộ vest đi giặt khô.
ガソリンスタンド|ガソリンスタンド||Trạm xăng|ガソリンスタンドでガソリンを入れます。|Đổ xăng ở trạm xăng.
高速道路|こうそくどうろ|CAO TỐC ĐẠO LỘ|Đường cao tốc|高速道路を使って東京へ行きます。|Đi đường cao tốc để lên Tokyo.
横断歩道|おうだんほどう|HOÀNH ĐOẠN BỘ ĐẠO|Vạch qua đường cho người đi bộ|横断歩道を渡ります。|Đi qua đường theo vạch kẻ.
歩道|ほどう|BỘ ĐẠO|Vỉa hè, đường đi bộ|歩道を歩きます。|Đi bộ trên vỉa hè.
車道|しゃどう|XA ĐẠO|Lòng đường (cho xe chạy)|車道に出てはいけません。|Không được bước xuống lòng đường.
踏切|ふみきり|ĐẠP THIẾT|Đường ngang giao cắt đường sắt|踏切の前で一時停止します。|Dừng lại tạm thời trước đường ngang xe lửa.
飛行場|ひこうじょう|PHI HÀNH TRƯỜNG|Sân bay|飛行場へ見送りに行きます。|Ra sân bay tiễn người thân.
旅館|りょかん|LỮ QUÁN|Lữ quán (nhà trọ truyền thống Nhật)|温泉地の旅館に泊まります。|Nghỉ tại lữ quán ở khu suối nước nóng.
植物園|しょくぶつえん|THỰC VẬT VIÊN|Vườn bách thảo|植物園で珍しい花を見ます。|Ngắm hoa quý hiếm ở vườn bách thảo.
遊園地|ゆうえんち|DU VIÊN ĐỊA|Công viên giải trí|子供と遊園地へ行きます。|Đi công viên giải trí cùng con.
海岸|かいがん|HẢI NGẠN|Bờ biển|夏は海岸で花火をします。|Mùa hè đốt pháo hoa ở bờ biển.
砂浜|すなはま|SA TÂN|Bãi cát biển|砂浜で寝転びます。|Nằm dài trên bãi cát biển.
田んぼ|たんぼ|ĐIỀN|Ruộng lúa|田んぼで稲を育てます。|Trồng lúa trên ruộng.
畑|はたけ|ĐIỀN|Ruộng cạn, nương rẫy trồng rau|畑で野菜を作っています。|Trồng rau trên nương rẫy.
牧場|ぼくじょう|MỤC TRƯỜNG|Trang trại chăn nuôi|牧場で新鮮な牛乳を飲みます。|Uống sữa tươi ở trang trại.
半島|はんとう|BÁN ĐẢO|Bán đảo|伊豆半島へドライブに行きます。|Lái xe đi chơi bán đảo Izu.
大陸|たいりく|ĐẠI LỤC|Đại lục, lục địa|ユーラシア大陸を横断します。|Băng qua lục địa Á-Âu.
地球|ちきゅう|ĐỊA CẦU|Trái Đất|地球の環境を守りましょう。|Hãy bảo vệ môi trường Trái Đất.
宇宙|うちゅう|VŨ TRỤ|Vũ trụ|宇宙飛行士になりたいです。|Tôi muốn trở thành phi hành gia.
水蒸気|すいじょうき|THỦY CHƯNG KHÍ|Hơi nước|やかんから水蒸気が出ています。|Hơi nước bốc ra từ ấm đun.
雷|かみなり|LÔI|Sấm sét|雷が鳴っています。|Sấm đang nổ ầm ầm.
霧|きり|VỤ|Sương mù|朝は霧が深いです。|Buổi sáng sương mù dày đặc.
虹|にじ|HỒNG|Cầu vồng|雨上がりに虹が出ました。|Sau cơn mưa cầu vồng xuất hiện.
気温|きおん|KHÍ ÔN|Nhiệt độ không khí|今日は気温が高いです。|Hôm nay nhiệt độ cao.
湿度|しつど|THẤP ĐỘ|Độ ẩm|夏は湿度が高くて蒸し暑いです。|Mùa hè độ ẩm cao nên oi bức.
#Động từ N4 mở rộng
謝る|あやまる|TẠ|Xin lỗi|間違えたので謝りました。|Vì làm sai nên tôi đã xin lỗi.
怒る|おこる|NỘ|Tức giận|父に怒られました。|Tôi bị bố mắng.
笑う|わらう|TIẾU|Cười|冗談を言って笑います。|Nói đùa rồi cùng cười.
泣く|なく|KHẤP|Khóc|映画を見て泣きました。|Xem phim xong tôi đã khóc.
喜ぶ|よろこぶ|HỈ|Vui mừng|合格して家族が喜びました。|Thi đỗ nên gia đình rất vui mừng.
驚く|おどろく|KINH|Ngạc nhiên, bất ngờ|突然の知らせに驚きました。|Tôi bất ngờ trước thông báo đột ngột.
信じる|しんじる|TÍN|Tin tưởng|彼の話を信じます。|Tôi tin câu chuyện của anh ấy.
疑う|うたがう|NGHI|Nghi ngờ|相手の言葉を疑います。|Nghi ngờ lời nói của đối phương.
選ぶ|えらぶ|TUYỂN|Lựa chọn|メニューから好きな料理を選びます。|Chọn món ăn thích từ thực đơn.
比べる|くらべる|TỶ|So sánh|二つの値段を比べます。|So sánh giá của hai món đồ.
確かめる|たしかめる|XÁC|Xác nhận lại|鍵を閉めたかどうか確かめます。|Kiểm tra lại xem đã khóa cửa chưa.
思い出す|おもいだす|TƯ XUẤT|Nhớ ra|昔の友達の顔を思い出しました。|Tôi nhớ ra khuôn mặt người bạn cũ.
間違える|まちがえる|GIAN VI|Nhầm lẫn|漢字の読み方を間違えました。|Tôi đọc nhầm cách đọc chữ Hán.
間に合う|まにあう|GIAN HỢP|Kịp giờ|始発の電車に間に合いました。|Tôi đã kịp chuyến tàu đầu tiên.
遅れる|おくれる|TRÌ|Đến muộn, trễ|事故で電車が遅れています。|Tàu điện bị trễ do tai nạn.
運ぶ|はこぶ|VẬN|Vận chuyển, mang vác|重い荷物を運びます。|Khuân vác hành lý nặng.
届く|とどく|GIỚI|Được giao tới|メールが届きました。|Email đã gửi tới rồi.
届ける|とどける|GIỚI|Giao tới, trình báo|書類を事務所に届けます。|Mang tài liệu nộp lên văn phòng.
渡す|わたす|ĐỘ|Trao, đưa cho|先生にレポートを渡します。|Nộp báo cáo tận tay thầy giáo.
受け取る|うけとる|THỤ THỦ|Nhận lấy|お釣りを受け取ります。|Nhận lấy tiền thừa.
貯める|ためる|TRỮ|Tích góp, tiết kiệm|留学のために貯金します。|Tiết kiệm tiền để đi du học.
植える|うえる|THỰC|Trồng cây|庭に花を植えます。|Trồng hoa trong vườn.
飼う|かう|TỰ|Nuôi thú cưng|家で猫を2匹飼っています。|Nhà tôi nuôi 2 con mèo.
噛む|かむ|GIẢO|Cắn, nhai|よく噛んで食べます。|Nhai kỹ rồi mới nuốt.
温める|あたためる|ÔN|Hâm nóng|電子レンジで牛乳を温めます。|Hâm nóng sữa bằng lò vi sóng.
焼く|やく|THIÊU|Nướng, rán|肉を焼きます。|Nướng thịt.
煮る|にる|CHỬ|Ninh, hầm, luộc|野菜を柔らかく煮ます。|Hầm rau cho mềm.
炒める|いためる|SAO|Xào|強火でさっと炒めます。|Xào nhanh trên lửa lớn.
揚げる|あげる|DƯƠNG|Chiên giòn|油でポテトを揚げます。|Chiên khoai tây trong dầu.
片付ける|かたづける|PHIẾN PHÓ|Dọn dẹp gọn gàng|机の上を片付けます。|Dọn dẹp mặt bàn gọn gàng.
拾う|ひろう|THẬP|Nhặt lên|落ちているゴミを拾います。|Nhặt rác rơi trên đường.
包む|つつむ|BAO|Gói bọc|箱を紙で包みます。|Bọc chiếc hộp bằng giấy.
飾る|かざる|SỨC|Trang trí|クリスマスツリーを飾ります。|Trang trí cây thông Noel.
通う|かよう|THÔNG|Đi lại thường xuyên|駅まで自転車で通います。|Đi xe đạp ra ga mỗi ngày.
通る|とおる|THÔNG|Đi ngang qua|家の前をバスが通ります。|Xe buýt chạy ngang qua trước nhà.
過ぎる|すぎる|QUÁ|Trôi qua, vượt quá|約束の時間を過ぎました。|Đã quá giờ hẹn rồi.
滑る|すべる|HOẠT|Trượt|氷の上で滑りました。|Bị trượt trên mặt băng.
転ぶ|ころぶ|CHUYỂN|Té ngã|石につまずいて転びました。|Vấp phải đá nên bị ngã.
倒れる|たおれる|ĐẢO|Đổ sập, ngất xỉu|強風で看板が倒れました。|Biển quảng cáo bị đổ do gió mạnh.
盗む|ぬすむ|ĐẠO|Ăn trộm|泥棒にお金を盗まれました。|Bị kẻ trộm lấy mất tiền.
褒める|ほめる|BAO|Khen ngợi|頑張った子供を褒めます。|Khen ngợi đứa trẻ đã cố gắng.
叱る|しかる|SẤT|La mắng|悪いことをした子を叱ります。|Mắng đứa trẻ làm điều sai.
誘う|さそう|DỤ|Rủ rê|同僚を食事に誘います。|Rủ đồng nghiệp đi ăn.
断る|ことわる|ĐOẠN|Từ chối|無理なお願いを断ります。|Từ chối lời nhờ vả quá sức.
守る|まもる|THỦ|Tuân thủ, bảo vệ|交通ルールを守ります。|Tuân thủ luật giao thông.
破る|やぶる|PHÁ|Xé rách, thất hứa|約束を破ってはいけません。|Không được thất hứa.
濡れる|ぬれる|NHU|Bị ướt|傘がなくて服が濡れました。|Không có ô nên quần áo bị ướt.
慣れる|なれる|QUÁN|Quen thuộc|新しい環境に慣れます。|Làm quen với môi trường mới.
痩せる|やせる|SẤU|Gầy đi|病気をして痩せました。|Bị ốm nên gầy đi.
太る|ふとる|THÁI|Béo lên|冬は太りやすいです。|Mùa đông rất dễ tăng cân.
探す|さがす|THÁM|Tìm kiếm|仕事を探しています。|Tôi đang tìm việc làm.
引っ越す|ひっこす|DẪN VIỆT|Chuyển nhà|来週新しいアパートに引っ越します。|Tuần sau chuyển đến căn hộ mới.
勤める|つとめる|CẦN|Làm việc (cho công ty/tổ chức)|銀行に勤めています。|Tôi đang làm việc ở ngân hàng.
辞める|やめる|TỪ|Nghỉ việc, từ chức|先月会社を辞めました。|Tháng trước tôi đã nghỉ việc.
写す|うつす|TẢ|Chép lại, chụp lại|黒板の字をノートに写します。|Chép chữ trên bảng vào vở.
刺す|さす|THÍCH|Đâm, chích, đốt (muỗi)|蚊に刺されました。|Bị muỗi đốt.
踏む|ふむ|ĐẠP|Giẫm lên, đạp lên|電車の中で足を踏まれました。|Bị giẫm lên chân trên tàu điện.
光る|ひかる|QUANG|Tỏa sáng, lấp lánh|夜空に星が光っています。|Ngôi sao tỏa sáng trên bầu trời đêm.
浮く|うく|PHÙ|Nổi lên|水に木が浮いています。|Khúc gỗ nổi trên mặt nước.
沈む|しずむ|TRẦM|Chìm xuống, lặn (mặt trời)|夕日が海に沈みます。|Mặt trời chiều lặn xuống biển.
湿る|しめる|THẤP|Ẩm ướt|梅雨の季節は部屋が湿ります。|Mùa mưa phùn phòng bị ẩm ướt.
凍る|こおる|ĐÔNG|Đóng băng|湖の水が凍りました。|Nước hồ đã đóng băng.
祈る|いのる|KỲ|Cầu nguyện, chúc phúc|家族の健康を祈ります。|Cầu chúc sức khỏe cho gia đình.
祝う|いわう|CHÚC|Chúc mừng, ăn mừng|友達の誕生日を祝います。|Chúc mừng sinh nhật bạn.
結ぶ|むすぶ|KẾT|Buộc, thắt, kết nối|靴ひもを結びます。|Buộc dây giày.
ほどく|ほどく||Cởi trói, tháo nút thắt|ネクタイをほどきます。|Tháo cà vạt ra.
巻く|まく|QUYỂN|Quấn, cuộn|首にマフラーを巻きます。|Quấn khăn quanh cổ.
畳む|たたむ|ĐIỆP|Gấp quần áo, xếp gọn|洗濯物を綺麗に畳みます。|Gấp quần áo đã giặt ngay ngắn.
干す|ほす|CAN|Phơi khô|ベランダに布団を干します。|Phơi chăn ngoài ban công.
掃く|はく|TẢO|Quét nhà|ほうきで庭を掃きます。|Quét sân bằng chổi.
磨く|みがく|MA|Đánh bóng, mài giũa|靴をピカピカに磨きます。|Đánh giày sáng bóng.
塗る|ぬる|ĐỒ|Sơn, quét, phết|パンにジャムを塗ります。|Phết mứt lên bánh mì.
混ぜる|まぜる|HỖN|Trộn lẫn|卵と牛乳をよく混ぜます。|Trộn đều trứng và sữa.
測る|はかる|TRẮC|Đo lường (chiều dài, cân nặng, nhiệt độ)|身長と体重を測ります。|Đo chiều cao và cân nặng.
数える|かぞえる|SỐ|Đếm|人数を数えます。|Đếm số người.
合わせる|あわせる|HỢP|Chỉnh cho khớp, hợp lại|時計の時間を合わせます。|Chỉnh giờ đồng hồ cho chuẩn.
間に合わせる|まにあわせる|GIAN HỢP|Làm kịp tiến độ|締切に間に合わせます。|Hoàn thành kịp hạn chót.
伝える|つたえる|TRUYỀN|Truyền đạt, nhắn lại|部長に伝言を伝えます。|Nhắn lại lời nhắn cho trưởng phòng.
知らせる|しらせる|TRI|Thông báo, báo tin|結果をメールで知らせます。|Báo kết quả qua email.
尋ねる|たずねる|TẦM|Hỏi thăm, tìm hỏi|交番で道を尋ねます。|Hỏi đường ở đồn cảnh sát.
訪ねる|たずねる|PHỎNG|Đến thăm (nhà ai đó)|日曜日に先生の家を訪ねます。|Chủ nhật đến thăm nhà thầy giáo.
迎える|むかえる|NGHÊNH|Chào đón, đón tiếp|新しい年を迎えます。|Chào đón năm mới.
見送る|みおくる|KIẾN TỐNG|Tiễn đưa|空港まで友達を見送ります。|Tiễn bạn ra tận sân bay.
付き合う|つきあう|PHÓ HỢP|Giao du, hẹn hò, đi cùng|同僚と食事に付き合います。|Đi ăn cùng đồng nghiệp.
喧嘩する|けんかする|HUYÊN HOA|Cãi nhau, đánh nhau|兄弟で喧嘩してはいけません。|Anh em không được cãi nhau.
仲直りする|なかなおりする|TRỌNG TRỰC|Làm lành, giảng hòa|友達とすぐに仲直りしました。|Đã nhanh chóng làm lành với bạn.
別れる|わかれる|BIỆT|Chia tay, chia ly|駅で友達と別れました。|Chia tay bạn ở nhà ga.
離婚する|りこんする|LY HÔN|Ly hôn|彼らは去年離婚しました。|Họ đã ly hôn năm ngoái.
育つ|そだつ|DỤC|Trưởng thành|自然の中で元気に育ちます。|Lớn lên khỏe mạnh giữa thiên nhiên.
亡くなる|なくなる|VONG|Qua đời, mất (lịch sự)|祖父は去年亡くなりました。|Ông nội tôi đã qua đời năm ngoái.
生きる|いきる|SINH|Sống, sinh tồn|健康に気をつけて長生きします。|Chú ý sức khỏe để sống thọ.
死ぬ|しぬ|TỬ|Chết|花が枯れて死んでしまいました。|Bông hoa héo rũ rồi chết mất.
助かる|たすかる|TRỢ|Được cứu sống, thoát nạn|救急車が早く来て助かりました。|Xe cấp cứu đến kịp nên đã qua khỏi.
怪我する|けがする|QUÁI NGÃ|Bị thương|転んで膝を怪我しました。|Ngã nên bị thương ở đầu gối.
入院する|にゅういんする|NHẬP VIỆN|Nhập viện|手術のために1週間入院します。|Nhập viện 1 tuần để phẫu thuật.
退院する|たいいんする|THOÁI VIỆN|Xuất viện|来週の月曜日に退院します。|Thứ Hai tuần sau sẽ xuất viện.
診察する|しんさつする|CHẨN SÁT|Khám bệnh|医者に診察してもらいます。|Được bác sĩ khám bệnh cho.
注射する|ちゅうしゃする|CHÚ XẠ|Tiêm thuốc|腕に注射を打ちます。|Tiêm thuốc vào cánh tay.
運動する|うんどうする|VẬN ĐỘNG|Vận động, tập thể dục|毎日1時間運動します。|Mỗi ngày tập thể dục 1 tiếng.
散歩する|さんぽする|TẢN BỘ|Đi dạo|食後に公園を散歩します。|Sau bữa ăn đi dạo công viên.
競争する|きょうそうする|CẠNH TRANH|Thi chạy, cạnh tranh|友達と駅まで競争します。|Thi chạy ra ga với bạn.
優勝する|ゆうしょうする|ƯU THẮNG|Giành chức vô địch|全国大会で優勝しました。|Đã vô địch giải toàn quốc.
応援する|おうえんする|ỨNG VIỆN|Cổ vũ|スタジアムでチームを応援します。|Cổ vũ đội nhà tại sân vận động.
放送する|ほうそうする|PHÓNG TỐNG|Phát sóng|夜9時からドラマが放送されます。|Phim truyền hình được phát sóng từ 9 giờ tối.
録画する|ろくがする|LỤC HỌA|Ghi hình lại|見たい番組を録画しておきます。|Ghi hình sẵn chương trình muốn xem.
録音する|ろくおんする|LỤC ÂM|Ghi âm lại|自分の発音を録音して聞きます。|Ghi âm phát âm của mình rồi nghe lại.
検索する|けんさくする|KIỂM TÁC|Tra cứu, tìm kiếm trên mạng|スマホで電車の時間を検索します。|Tra giờ tàu chạy bằng điện thoại.
ダウンロードする|ダウンロードする||Tải xuống|新しいアプリをダウンロードします。|Tải ứng dụng mới xuống.
保存する|ほぞんする|BẢO TỒN|Lưu trữ, bảo quản|データをパソコンに保存します。|Lưu dữ liệu vào máy tính.
削除する|さくじょする|TƯỚC TRỪ|Xóa bỏ|不要なファイルを削除します。|Xóa các tệp tin không cần thiết.
印刷する|いんさつする|ẤN LOÁT|In ấn|資料を10部印刷します。|In tài liệu thành 10 bản.
入力する|にゅうりょくする|NHẬP LỰC|Nhập dữ liệu|パスワードを入力してください。|Vui lòng nhập mật khẩu.
送信する|そうしんする|TỐNG TÍN|Gửi đi (tin nhắn, email)|メールを送信しました。|Tôi đã gửi email đi rồi.
受信する|じゅしんする|THỤ TÍN|Nhận được (tin nhắn, email)|新しいメッセージを受信しました。|Đã nhận được tin nhắn mới.
充電する|じゅうでんする|SUNG ĐIỆN|Sạc pin|寝る前にスマホを充電します。|Sạc pin điện thoại trước khi ngủ.
#Tính từ & Trạng thái N4
素晴らしい|すばらしい||Tuyệt vời, xuất sắc|素晴らしい景色ですね。|Phong cảnh tuyệt vời quá nhỉ.
珍しい|めずらしい|TRÂN|Hiếm có, kỳ lạ|これはとても珍しい動物です。|Đây là loài động vật rất quý hiếm.
恥ずかしい|はずかしい|SỈ|Xấu hổ, ngượng ngùng|人前で話すのは恥ずかしいです。|Nói chuyện trước đám đông thật ngượng.
寂しい|さびしい|TỊCH|Cô đơn, buồn tẻ|家族と離れて寂しいです。|Xa gia đình nên thấy cô đơn.
嬉しい|うれしい|HI|Vui mừng, hạnh phúc|合格してとても嬉しいです。|Thi đỗ nên tôi rất vui mừng.
悲しい|かなしい|BI|Buồn bã, đau buồn|悲しい映画を見て泣きました。|Tôi đã khóc khi xem bộ phim buồn.
怖い|こわい|BỐ|Sợ hãi, đáng sợ|お化けが怖いです。|Tôi sợ ma.
眠い|ねむい|MIÊN|Buồn ngủ|昨夜遅くまで起きていたので眠いです。|Tối qua thức khuya nên giờ buồn ngủ.
厳しい|きびしい|NGHIÊM|Nghiêm khắc, khắc nghiệt|あの先生は厳しいですが、優しいです。|Thầy giáo kia nghiêm khắc nhưng tốt bụng.
優しい|やさしい|ƯU|Hiền lành, dịu dàng|母はとても優しいです。|Mẹ tôi rất hiền.
正しい|ただしい|CHÍNH|Đúng đắn, chính xác|正しい漢字を書いてください。|Hãy viết chữ Hán cho chính xác.
細かい|こまかい|TẾ|Nhỏ nhặt, chi tiết, tiền lẻ|細かいお金がありません。|Tôi không có tiền lẻ.
太い|ふとい|THÁI|Béo, to (đường kính)|この木は幹が太いです。|Cái cây này thân rất to.
細い|ほそい|TẾ|Mảnh mai, thon, gầy|彼女は指が細いです。|Cô ấy có ngón tay thon thả.
硬い|かたい|NGẠNH|Cứng rắn|このパンは硬いです。|Cái bánh mì này cứng quá.
柔らかい|やわらかい|NHU|Mềm mại|この布団は柔らかいです。|Tấm nệm này rất mềm.
深い|ふかい|THÂM|Sâu|この川は深いですから危ないです。|Con sông này sâu nên nguy hiểm.
浅い|あさい|THIỂN|Nông, cạn|このプールは浅いです。|Bể bơi này nông.
苦い|にがい|KHỔ|Đắng|この薬は苦いです。|Thuốc này đắng.
濃い|こい|NÙNG|Đậm đặc, sẫm màu|濃いコーヒーが好きです。|Tôi thích cà phê đậm đặc.
薄い|うすい|BẠC|Nhạt, mỏng|この本は薄くて軽いです。|Cuốn sách này mỏng và nhẹ.
賢い|かしこい|HIỀN|Thông minh, khôn ngoan|この犬はとても賢いです。|Con chó này rất khôn.
偉い|えらい|VĨ|Vĩ đại, giỏi giang, chức cao|毎日早起きして偉いですね。|Ngày nào cũng dậy sớm thật đáng khen.
おとなしい|おとなしい||Hiền lành, ít nói, ngoan ngoãn|おとなしい性格です。|Tính cách trầm tính, hiền lành.
悔しい|くやしい|HỐI|Tiếc nuối, cay cú|あと一点で不合格で悔しいです。|Thiếu 1 điểm nữa là đỗ nên tiếc quá.
羨ましい|うらやましい|TIỆN|Ghen tị, ngưỡng mộ|背が高くて羨ましいです。|Cao ráo thật đáng ngưỡng mộ.
懐かしい|なつかしい|HOÀI|Hoài niệm, nhớ nhung|懐かしい歌を聞きました。|Nghe lại bài hát gợi nhớ kỷ niệm xưa.
だるい|だるい||Mệt mỏi, uể oải|風邪のせいで体がだるいです。|Do cảm cúm nên người uể oải.
痒い|かゆい|DƯƠNG|Ngứa ngáy|蚊に刺されて痒いです。|Bị muỗi đốt nên ngứa.
苦しい|くるしい|KHỔ|Khổ sở, đau đớn, khó thở|走った後で息が苦しいです。|Sau khi chạy xong thấy khó thở.
辛い|つらい|TÂN|Vất vả, cay đắng, đau lòng|辛い経験を乗り越えました。|Vượt qua trải nghiệm cay đắng.
粗い|あらい|THÔ|Thô ráp, cẩu thả|説明が粗いです。|Giải thích sơ sài.
激しい|はげしい|KÍCH|Dữ dội, mãnh liệt|激しい雨が降っています。|Mưa đang rơi dữ dội.
騒がしい|さわがしい|TAO|Ồn ào, huyên náo|外が騒がしいです。|Bên ngoài ồn ào.
特別（な）|とくべつ|ĐẶC BIỆT|Đặc biệt|今日は特別な日です。|Hôm nay là một ngày đặc biệt.
必要（な）|ひつよう|TẤT YẾU|Cần thiết|パスポートが必要です。|Cần phải có hộ chiếu.
不要（な）|ふよう|BẤT YẾU|Không cần thiết|不要なメールを削除します。|Xóa các email không cần thiết.
安全（な）|あんぜん|AN TOÀN|An toàn|日本は安全な国です。|Nhật Bản là đất nước an toàn.
丁寧（な）|ていねい|ĐINH NINH|Lịch sự, cẩn thận|彼はいつも丁寧な言葉を使います。|Anh ấy luôn dùng lời lẽ lịch sự.
複雑（な）|ふくざつ|PHỨC TẠP|Phức tạp|この問題は複雑です。|Vấn đề này rất phức tạp.
自由（な）|じゆう|TỰ DO|Tự do|自由な時間が欲しいです。|Tôi muốn có thời gian tự do.
不自由（な）|ふじゆう|BẤT TỰ DO|Bất tiện, thiếu thốn|言葉が不自由で困りました。|Bất đồng ngôn ngữ nên gặp khó khăn.
熱心（な）|ねっしん|NHIỆT TÂM|Nhiệt tình, chăm chỉ|彼は熱心に勉強しています。|Anh ấy đang học tập rất chăm chỉ.
真面目（な）|まじめ|CHÂN DIỆN MỤC|Nghiêm túc, chăm chỉ|田中さんは真面目な社員です。|Anh Tanaka là nhân viên nghiêm túc.
無理（な）|むり|VÔ LÝ|Vô lý, quá sức|無理をしないでくださいね。|Xin đừng làm việc quá sức nhé.
十分（な）|じゅうぶん|THẬP PHÂN|Đầy đủ|時間は十分にあります。|Thời gian vẫn còn đầy đủ.
不十分（な）|ふじゅうぶん|BẤT THẬP PHÂN|Chưa đầy đủ|説明が不十分です。|Giải thích chưa đầy đủ.
盛ん（な）|さかん|THỊNH|Thịnh vượng, phát triển mạnh|この町は工業が盛んです。|Thành phố này công nghiệp phát triển mạnh.
普通（な）|ふつう|PHỔ THÔNG|Bình thường, thông thường|普通の電車に乗ります。|Đi tàu điện thường (tàu chậm).
失礼（な）|しつれい|THẤT LỄ|Thất lễ, bất lịch sự|失礼なことを言いました。|Tôi đã nói điều thất lễ.
大事（な）|だいじ|ĐẠI SỰ|Quan trọng, hệ trọng|大事な会議があります。|Có cuộc họp quan trọng.
愉快（な）|ゆかい|DU KHOÁI|Vui vẻ, sảng khoái|愉快な仲間と旅行します。|Đi du lịch cùng những người bạn vui tính.
不愉快（な）|ふゆかい|BẤT DU KHOÁI|Khó chịu, bực mình|不愉快な思いをしました。|Tôi đã có cảm giác rất khó chịu.
幸せ（な）|しあわせ|HẠNH|Hạnh phúc|幸せな家庭を作ります。|Xây dựng gia đình hạnh phúc.
不幸（な）|ふこう|BẤT HẠNH|Bất hạnh, không may|不幸な事故が起きました。|Vụ tai nạn không may đã xảy ra.
便利（な）|べんり|TIỆN LỢI|Tiện lợi|交通が便利な場所に住んでいます。|Sống ở nơi giao thông thuận tiện.
不便（な）|ふべん|BẤT TIỆN|Bất tiện|バスが少なくて不便です。|Ít xe buýt nên bất tiện.
清潔（な）|せいけつ|THANH KHIẾT|Sạch sẽ, vệ sinh|キッチンをいつも清潔に保ちます。|Luôn giữ nhà bếp sạch sẽ.
不潔（な）|ふけつ|BẤT KHIẾT|Bẩn thỉu, mất vệ sinh|不潔な部屋は病気の原因になります。|Phòng bẩn là nguyên nhân gây bệnh.
健康（な）|けんこう|KIỆN KHANG|Khỏe mạnh|毎日運動して健康な体を作ります。|Tập thể dục mỗi ngày để có cơ thể khỏe mạnh.
丈夫（な）|じょうぶ|TRƯỢNG PHU|Khỏe mạnh, bền chắc|彼は体が丈夫で風邪を引きません。|Anh ấy cơ thể khỏe mạnh nên không bị cảm.
危険（な）|きけん|NGUY HIỂM|Nguy hiểm|夜道は危険ですから気をつけて。|Đường ban đêm nguy hiểm nên hãy cẩn thận.
安心（な）|あんしん|AN TÂM|Yên tâm|それを聞いて安心しました。|Nghe vậy tôi yên tâm rồi.
心配（な）|しんぱい|TÂM PHỐI|Lo lắng|試験の結果が心配です。|Lo lắng về kết quả kỳ thi.
適当（な）|てきとう|THÍCH ĐƯƠNG|Phù hợp, thích hợp / Qua loa|適当な大きさの箱を選びます。|Chọn chiếc hộp có kích thước phù hợp.
正確（な）|せいかく|CHÍNH XÁC|Chính xác|正確な時間を教えてください。|Hãy cho tôi biết thời gian chính xác.
確か（な）|たしか|XÁC|Chắc chắn, xác thực|確かな情報が必要です。|Cần thông tin xác thực.
急（な）|きゅう|CẤP|Đột ngột, khẩn cấp, dốc|急な用事ができました。|Có việc đột xuất xảy ra.
楽（な）|らく|LẠC|Thoải mái, nhàn nhã, dễ dàng|この仕事は体力的には楽です。|Công việc này về mặt thể lực thì nhàn.
大変（な）|たいへん|ĐẠI BIẾN|Vất vả, nghiêm trọng|引っ越しの準備は大変でした。|Việc chuẩn bị chuyển nhà thật vất vả.
#Phó từ & Liên từ N4
必ず|かならず|TẤT|Nhất định, chắc chắn|明日は必ず来てください。|Ngày mai nhất định hãy đến nhé.
きっと|きっと||Chắc chắn là (phán đoán)|彼はきっと合格します。|Anh ấy chắc chắn sẽ đỗ.
ぜひ|ぜひ|THỊ PHI|Nhất định, rất mong|ぜひ日本へ遊びに来てください。|Nhất định hãy đến Nhật chơi nhé.
たぶん|たぶん|ĐA PHÂN|Có lẽ, chắc là|明日はたぶん雨が降ります。|Ngày mai có lẽ trời sẽ mưa.
もし|もし||Nếu như, giả sử|もし時間があれば、映画を見ましょう。|Nếu có thời gian, chúng ta đi xem phim nhé.
いくら～ても|いくら～ても||Cho dù... bao nhiêu đi nữa|いくら高くても、買います。|Cho dù đắt bao nhiêu tôi cũng mua.
なるべく|なるべく||Càng... càng tốt, cố gắng hết sức|なるべく早く来てください。|Hãy đến càng sớm càng tốt.
ほとんど|ほとんど||Hầu hết, gần như|宿題はほとんど終わりました。|Bài tập đã xong hầu hết rồi.
すっかり|すっかり||Hoàn toàn, sạch sành sanh|風邪がすっかり治りました。|Bệnh cảm đã khỏi hoàn toàn rồi.
やっと|やっと||Cuối cùng thì (sau bao nỗ lực)|やっと駅に着きました。|Cuối cùng cũng đến được nhà ga.
とうとう|とうとう||Cuối cùng, rốt cuộc|とうとう雪が降り出しました。|Cuối cùng tuyết cũng bắt đầu rơi.
急に|きゅうに|CẤP|Đột nhiên, bỗng dưng|急に雨が降り出しました。|Đột nhiên trời đổ mưa.
だんだん|だんだん||Dần dần|だんだん暖かくなってきました。|Trời dần dần trở nên ấm áp.
ますます|ますます||Ngày càng... hơn|日本語がますます面白くなります。|Tiếng Nhật ngày càng trở nên thú vị.
しばらく|しばらく||Một lát, một thời gian|しばらくお待ちください。|Xin vui lòng đợi một lát.
最近|さいきん|TỐI CẬN|Gần đây, dạo này|最近とても忙しいです。|Dạo này tôi rất bận.
さっき|さっき||Vừa nãy, lúc nãy|さっき田中さんから電話がありました。|Lúc nãy anh Tanaka có gọi điện tới.
ちょうど|ちょうど||Vừa vặn, đúng lúc|今ちょうど12時です。|Bây giờ đúng 12 giờ.
はっきり|はっきり||Rõ ràng|もっとはっきり話してください。|Hãy nói rõ ràng hơn một chút.
しっかり|しっかり||Chắc chắn, vững vàng, chăm chỉ|しっかり勉強してください。|Hãy học hành cho thật chăm chỉ.
ゆっくり|ゆっくり||Chậm rãi, thong thả|ゆっくり休んでください。|Hãy nghỉ ngơi thong thả nhé.
すぐ|すぐ||Ngay lập tức|すぐ行きます。|Tôi đến ngay đây.
もうすぐ|もうすぐ||Sắp sửa|もうすぐ春が来ます。|Sắp sửa mùa xuân đến rồi.
そろそろ|そろそろ||Sắp đến lúc|そろそろ失礼します。|Sắp đến lúc tôi xin phép về.
ずっと|ずっと||Suốt, hơn hẳn|ずっと前から知っています。|Biết từ rất lâu trước đây rồi.
やはり / やっぱり|やはり / やっぱり||Quả nhiên là, vẫn là|やはり日本は綺麗ですね。|Quả nhiên Nhật Bản đẹp thật nhỉ.
特に|とくに|ĐẶC|Đặc biệt là|日本料理の中で、特に寿司が好きです。|Trong các món Nhật, đặc biệt tôi thích Sushi.
実は|じつは|THỰC|Thực ra là|実は来月結婚するんです。|Thực ra là tháng sau tôi sẽ kết hôn.
たとえば|たとえば|LỆ|Ví dụ như|たとえば、富士山などです。|Ví dụ như là núi Phú Sĩ chẳng hạn.
それに|それに||Hơn nữa, thêm vào đó|この店は安いです。それに美味しいです。|Quán này rẻ. Hơn nữa lại ngon.
それで|それで||Vì vậy, do đó|道が混んでいました。それで遅れました。|Đường tắc. Vì vậy tôi đến muộn.
すると|すると||Thế là, ngay sau đó|ドアを開けました。すると猫が飛び出しました。|Tôi mở cửa. Thế là con mèo nhảy vọt ra.
ところが|ところが||Thế nhưng mà (kết quả trái ngược)|急いで行きました。ところが店は閉まっていました。|Tôi vội vã đi. Thế nhưng cửa hàng lại đóng cửa.
しかし|しかし||Tuy nhiên|しかし、諦めません。|Tuy nhiên, tôi không bỏ cuộc.
または|または||Hoặc là|ペンまたは鉛筆で書きます。|Viết bằng bút bi hoặc bút chì.
つまり|つまり||Tóm lại là, nghĩa là|つまりこういうことです。|Tóm lại là như thế này.
まず|まず||Trước hết, đầu tiên|まず手を洗います。|Trước hết hãy rửa tay.
次に|つぎに|THỨ|Tiếp theo là|次に名前を書きます。|Tiếp theo là viết tên.
最後に|さいごに|TỐI HẬU|Cuối cùng là|最後に質問を受けます。|Cuối cùng là phần hỏi đáp.
いきなり|いきなり||Bất ngờ, đột nhiên|いきなり大声を出しました。|Đột nhiên hét to lên.
いつの間にか|いつのまにか|GIAN|Lúc nào không hay|いつの間にか寝ていました。|Ngủ quên lúc nào không hay.
おかげで|おかげで|ÂM|Nhờ có...|皆さんのおかげで成功しました。|Nhờ có mọi người mà đã thành công.
せいで|せいで||Tại vì...|寝不足のせいで頭が痛いです。|Tại thiếu ngủ nên đau đầu.
非常に|ひじょうに|PHI THƯỜNG|Vô cùng, cực kỳ|今日は非常に寒いです。|Hôm nay trời vô cùng lạnh.
びっくりする|びっくりする||Giật mình, ngạc nhiên|大きな音にびっくりしました。|Tôi giật mình vì tiếng động lớn.
がっかりする|がっかりする||Thất vọng|試験に落ちてがっかりしました。|Thi trượt nên tôi rất thất vọng.
#Gia đình & Quan hệ N4
ご両親|ごりょうしん|LƯỠNG THÂN|Bố mẹ (của người khác)|ご両親はお元気でいらっしゃいますか。|Bố mẹ anh/chị vẫn khỏe chứ ạ?
祖父母|そふぼ|TỔ PHỤ MẪU|Ông bà|祖父母は田舎で農業をしています。|Ông bà tôi làm nông ở quê.
孫|まご|TÔN|Cháu (của ông bà)|祖父は孫をとても可愛がっています。|Ông nội rất cưng chiều cháu.
従兄弟|いとこ|TÙNG HUYNH ĐỆ|Anh chị em họ|夏休みに従兄弟と遊びます。|Nghỉ hè chơi cùng anh em họ.
甥|おい|SANH|Cháu trai (con anh/chị/em)|甥にプレゼントを買いました。|Tôi mua quà cho cháu trai.
姪|めい|ĐIỆT|Cháu gái (con anh/chị/em)|姪は今年小学校に入ります。|Cháu gái năm nay vào tiểu học.
義理の父|ぎりのちち|NGHĨA LÝ PHỤ|Bố chồng / Bố vợ|義理の父はとても優しいです。|Bố vợ tôi rất hiền lành.
義理の母|ぎりのはは|NGHĨA LÝ MẪU|Mẹ chồng / Mẹ vợ|義理の母に料理を教わります。|Được mẹ chồng dạy nấu ăn.
長男|ちょうなん|TRƯỞNG NAM|Con trai trưởng|彼は三人兄弟の長男です。|Anh ấy là con trai trưởng trong nhà có 3 anh em.
長女|ちょうじょ|TRƯỞNG NỮ|Con gái trưởng|長女は東京の大学に通っています。|Con gái cả đang học đại học ở Tokyo.
末っ子|すえっこ|MẠT TỬ|Con út|私は四人兄弟の末っ子です。|Tôi là con út trong gia đình 4 anh chị em.
双子|ふたご|SONG TỬ|Sinh đôi|二人はそっくりな双子です。|Hai người họ là cặp sinh đôi giống hệt nhau.
一人っ子|ひとりっこ|NHẤT NHÂN TỬ|Con một|一人っ子なので兄弟が欲しかったです。|Vì là con một nên tôi từng rất muốn có anh chị em.
育児|いくじ|DỤC NHI|Việc nuôi dạy con nhỏ|夫婦で協力して育児をします。|Vợ chồng cùng hợp tác nuôi dạy con.
家事|かじ|GIA SỰ|Việc nhà, nội trợ|週末は家族みんなで家事をします。|Cuối tuần cả gia đình cùng làm việc nhà.
引っ越し|ひっこし|DẪN VIỆT|Sự chuyển nhà|来週の日曜日に引っ越しをします。|Chủ nhật tuần sau sẽ chuyển nhà.
留守|るす|LƯU THỦ|Vắng nhà|留守の間に荷物が届きました。|Trong lúc vắng nhà thì bưu phẩm được giao tới.
留守番|るすばん|LƯU THỦ PHIÊN|Trông nhà|母が買い物に行っている間、留守番をします。|Trông nhà trong lúc mẹ đi mua sắm.
招待|しょうたい|CHIÊU ĐÃI|Sự mời mọc, chiêu đãi|友達を結婚式に招待します。|Mời bạn đến dự lễ cưới.
#Nhà cửa & Đồ dùng N4
押し入れ|おしいれ|ÁP NHẬP|Tủ âm tường kiểu Nhật|押し入れから布団を出します。|Lấy chăn nệm từ tủ âm tường ra.
畳|たたみ|ĐIỆP|Chiếu cói Tatami|和室には畳が敷いてあります。|Phòng kiểu Nhật có trải chiếu Tatami.
和室|わしつ|HÒA THẤT|Phòng kiểu Nhật|和室でお茶を飲みます。|Uống trà trong phòng kiểu Nhật.
洋室|ようしつ|DƯƠNG THẤT|Phòng kiểu Tây|洋室にはベッドが置いてあります。|Phòng kiểu Tây có kê giường ngủ.
暖房|だんぼう|NOÃN PHÒNG|Hệ thống sưởi ấm|冬は暖房をつけます。|Mùa đông bật máy sưởi.
冷房|れいぼう|LÃNH PHÒNG|Máy lạnh, điều hòa làm mát|夏は冷房をつけないと暑いです。|Mùa hè không bật máy lạnh thì nóng lắm.
扇風機|せんぷうき|PHIẾN PHONG CƠ|Quạt điện|扇風機の風は気持ちいいです。|Gió quạt điện thật dễ chịu.
水道|すいどう|THỦY ĐẠO|Nước máy, đường ống nước|日本の水道水はそのまま飲めます。|Nước máy ở Nhật có thể uống trực tiếp.
ガス|ガス||Khí ga, bếp ga|ガスの火を消したか確認します。|Kiểm tra xem đã tắt bếp ga chưa.
コンセント|コンセント||Ổ cắm điện|パソコンのコンセントを差します。|Cắm phích cắm máy tính vào ổ điện.
スイッチ|スイッチ||Công tắc điện|部屋のスイッチを押します。|Bấm công tắc đèn phòng.
電球|でんきゅう|ĐIỆN CẦU|Bóng đèn tròn|切れた電球を取り替えます。|Thay bóng đèn bị cháy.
蛍光灯|けいこうとう|HUỲNH QUANG ĐĂNG|Đèn huỳnh quang, đèn tuýp|教室の蛍光灯がついています。|Đèn huỳnh quang trong lớp đang bật.
鏡|かがみ|KÍNH|Cái gương|鏡の前でネクタイを結びます。|Thắt cà vạt trước gương.
引き出し|ひきだし|DẪN XUẤT|Ngăn kéo|机の引き出しに鍵を入れます。|Cất chìa khóa vào ngăn kéo bàn.
棚|たな|BẰNG|Cái kệ, giá đỡ|棚の上に荷物を載せます。|Đặt hành lý lên trên kệ.
毛布|もうふ|MAO BỐ|Chăn len|寒いので毛布を一枚増やします。|Vì lạnh nên đắp thêm một chiếc chăn len.
枕|まくら|CHẨM|Cái gối|柔らかい枕が好きです。|Tôi thích gối mềm.
シーツ|シーツ||Ga trải giường|毎週シーツを洗濯します。|Mỗi tuần đều giặt ga trải giường.
カーテン|カーテン||Rèm cửa|朝起きたらカーテンを開けます。|Sáng thức dậy thì mở rèm cửa ra.
絨毯|じゅうたん|NHUNG THẢM|Thảm trải sàn|床に赤い絨毯が敷いてあります。|Trên sàn có trải tấm thảm đỏ.
ほうき|ほうき||Cái chổi|ほうきで玄関を掃きます。|Quét lối vào bằng chổi.
雑巾|ぞうきん|TẠP CÂN|Giẻ lau nhà|雑巾で床を拭きます。|Lau sàn nhà bằng giẻ lau.
バケツ|バケツ||Cái xô nước|バケツに水を汲みます。|Múc nước vào xô.
石鹸|せっけん|THẠCH KIỀM|Xà phòng|石鹸でよく手を洗います。|Rửa tay kỹ bằng xà phòng.
洗剤|せんざい|TẨY TỄ|Bột giặt, nước rửa chén|洗剤を使ってお皿を洗います。|Dùng nước rửa chén để rửa đĩa.
シャンプー|シャンプー||Dầu gội đầu|シャンプーとリンスを買います。|Mua dầu gội và dầu xả.
歯ブラシ|はブラシ|XỈ|Bàn chải đánh răng|新しい歯ブラシに交換します。|Đổi sang bàn chải đánh răng mới.
剃刀|かみそり|THẾ ĐAO|Dao cạo râu|毎朝剃刀でひげを剃ります。|Mỗi sáng cạo râu bằng dao cạo.
ドライヤー|ドライヤー||Máy sấy tóc|ドライヤーで髪を乾かします。|Sấy khô tóc bằng máy sấy.
#Ẩm thực & Nấu nướng N4
和食|わしょく|HÒA THỰC|Món ăn truyền thống Nhật Bản|和食はヘルシーで美味しいです。|Món ăn Nhật lành mạnh và ngon miệng.
洋食|ようしょく|DƯƠNG THỰC|Món ăn kiểu Tây|今日は洋食のレストランへ行きます。|Hôm nay đi nhà hàng món Âu.
中華料理|ちゅうかりょうり|TRUNG HOA LIỆU LÝ|Món ăn Trung Hoa|中華料理の中で餃子が一番好きです。|Trong các món Trung Hoa tôi thích sủi cảo nhất.
定食|ていしょく|ĐỊNH THỰC|Suất ăn trọn bộ (cơm, canh, món chính)|昼休みは食堂で定食を食べます。|Giờ nghỉ trưa ăn suất cơm định sẵn ở nhà ăn.
丼|どんぶり|TỈNH|Cơm tô (cơm đặt thức ăn lên trên)|牛丼と天丼どちらが好きですか。|Cơm thịt bò và cơm Tempura bạn thích món nào hơn?
焼き鳥|やきとり|THIÊU ĐIỂU|Thịt gà xiên nướng|居酒屋で焼き鳥を食べます。|Ăn gà xiên nướng ở quán nhậu Izakaya.
焼肉|やきにく|THIÊU NHỤC|Thịt nướng BBQ|週末家族と焼肉を食べに行きます。|Cuối tuần đi ăn thịt nướng cùng gia đình.
お好み焼き|おこのみやき|HẢO THIÊU|Bánh xèo Nhật Bản|大阪でお好み焼きを食べました。|Tôi đã ăn bánh xèo Nhật ở Osaka.
たこ焼き|たこやき|THIÊU|Bánh bạch tuộc nướng Takoyaki|熱々のたこ焼きを食べます。|Ăn bánh bạch tuộc nướng nóng hổi.
豆腐|とうふ|ĐẬU HŨ|Đậu phụ, đậu hũ|味噌汁に豆腐を入れます。|Cho đậu phụ vào canh Miso.
納豆|なっとう|NẠP ĐẬU|Đậu tương lên men Natto|朝ごはんに納豆を食べます。|Ăn Natto vào bữa sáng.
漬物|つけもの|TÍ VẬT|Dưa muối kiểu Nhật|ご飯と一緒に漬物を食べます。|Ăn dưa muối cùng với cơm.
梅干し|うめぼし|MAI CAN|Mơ muối Umeboshi|おにぎりの中に梅干しが入っています。|Bên trong cơm nắm có nhân mơ muối.
海苔|のり|HẢI ĐÀI|Rong biển khô|おにぎりに海苔を巻きます。|Cuộn rong biển quanh cơm nắm.
わさび|わさび||Mù tạt xanh Wasabi|お寿司に少しわさびをつけます。|Chấm một chút mù tạt vào Sushi.
お酢|おす|THỐ|Giấm ăn|サラダにお酢と油をかけます。|Rưới giấm và dầu lên món salad.
胡椒|こしょう|HỒ TIÊU|Hạt tiêu|スープに塩と胡椒を振ります。|Rắc muối và hạt tiêu vào súp.
油|あぶら|DU|Dầu ăn|フライパンに油を引きます。|Tráng một lớp dầu ăn lên chảo.
小麦粉|こむぎこ|TIỂU MẠCH PHẤN|Bột mì|小麦粉からパンを作ります。|Làm bánh mì từ bột mì.
米|こめ|MỄ|Gạo|お米を研いで炊飯器に入れます。|Vo gạo rồi cho vào nồi cơm điện.
炊飯器|すいはんき|XÚY PHẠN CƠ|Nồi cơm điện|炊飯器でご飯を炊きます。|Nấu cơm bằng nồi cơm điện.
電子レンジ|でんしレンジ|ĐIỆN TỬ|Lò vi sóng|冷めたご飯を電子レンジで温めます。|Hâm nóng cơm nguội bằng lò vi sóng.
オーブン|オーブン||Lò nướng|オーブンでクッキーを焼きます。|Nướng bánh quy bằng lò nướng.
包丁|ほうちょう|BAO ĐINH|Dao làm bếp|切れる包丁で野菜を刻みます。|Thái nhỏ rau bằng con dao sắc.
まな板|まないた|BẢN|Cái thớt|まな板の上で肉を切ります。|Thái thịt trên thớt.
お椀|おわん|OẢN|Bát đựng canh/súp|お椀に味噌汁をよそいます。|Múc canh Miso ra bát.
急須|きゅうす|CẤP TU|Ấm pha trà|急須にお茶の葉を入れます。|Cho lá trà vào ấm pha trà.
湯呑み|ゆのみ|THANG ẨM|Chén uống trà kiểu Nhật|湯呑みにお茶を注ぎます。|Rót trà vào chén uống trà.
グラス|グラス||Ly thủy tinh|冷たいビールをグラスに注ぎます。|Rót bia lạnh vào ly thủy tinh.
ストロー|ストロー||Ống hút|ストローでジュースを飲みます。|Uống nước ép bằng ống hút.
#Y tế & Sức khỏe N4
健康|けんこう|KIỆN KHANG|Sức khỏe|健康診断を受けます。|Đi khám sức khỏe định kỳ.
体調|たいちょう|THỂ ĐIỀU|Tình trạng sức khỏe, thể trạng|今日は体調がいいです。|Hôm nay tình trạng sức khỏe rất tốt.
診察|しんさつ|CHẨN SÁT|Sự khám bệnh|内科で診察を受けます。|Khám bệnh ở khoa nội.
検査|けんさ|KIỂM TRA|Sự xét nghiệm, kiểm tra|血液検査の結果を聞きます。|Nghe kết quả xét nghiệm máu.
手術|しゅじゅつ|THỦ THUẬT|Ca phẫu thuật|来週手術を受けることになりました。|Đã quyết định tuần sau sẽ làm phẫu thuật.
入院|にゅういん|NHẬP VIỆN|Sự nhập viện|怪我をして一週間入院しました。|Bị thương nên đã nhập viện một tuần.
退院|たいいん|THOÁI VIỆN|Sự xuất viện|元気になって無事に退院しました。|Khỏe lại và đã xuất viện bình an.
救急車|きゅうきゅうしゃ|CẤP CỨU XA|Xe cứu thương|急病人が出たので救急車を呼びます。|Có người bệnh nặng nên gọi xe cứu thương.
保険証|ほけんしょう|BẢO HIỂM CHỨNG|Thẻ bảo hiểm y tế|病院へ行くときは保険証を持って行きます。|Khi đi bệnh viện phải mang theo thẻ bảo hiểm.
処方箋|しょほうせん|XỬ PHƯƠNG TIÊN|Đơn thuốc của bác sĩ|薬局に処方箋を出して薬をもらいます。|Nộp đơn thuốc ở hiệu thuốc để lấy thuốc.
塗り薬|ぬりぐすり|ĐỒ DƯỢC|Thuốc bôi ngoài da|虫刺されに塗り薬を塗ります。|Bôi thuốc lên vết côn trùng cắn.
飲み薬|のみぐすり|ẨM DƯỢC|Thuốc uống|食後に飲み薬を飲みます。|Uống thuốc sau bữa ăn.
目薬|めぐすり|MỤC DƯỢC|Thuốc nhỏ mắt|目が疲れたので目薬を差します。|Mắt mỏi nên nhỏ thuốc nhỏ mắt.
包帯|ほうたい|BAO ĐỚI|Băng gạc y tế|傷口に包帯を巻きます。|Quấn băng gạc lên vết thương.
熱が出る|ねつがでる|NHIỆT XUẤT|Bị sốt|昨晩から38度の熱が出ました。|Từ tối qua tôi bị sốt 38 độ.
咳が出る|せきがでる|KHÁI XUẤT|Bị ho|風邪を引いて咳が止まりません。|Bị cảm nên ho mãi không dứt.
鼻水|はなみず|TỴ THỦY|Nước mũi, sổ mũi|花粉症で鼻水が出ます。|Bị dị ứng phấn hoa nên chảy nước mũi.
頭痛|ずつう|ĐẦU THỐNG|Chứng đau đầu|ひどい頭痛がします。|Tôi bị đau đầu dữ dội.
腹痛|ふくつう|PHÚC THỐNG|Chứng đau bụng|冷たいものを飲みすぎて腹痛になりました。|Uống đồ lạnh nhiều quá nên bị đau bụng.
虫歯|むしば|TRÙNG XỈ|Răng sâu|甘いものばかり食べると虫歯になります。|Toàn ăn đồ ngọt sẽ bị sâu răng.
火傷|やけど|HỎA THƯƠNG|Vết bỏng|お湯がかかって手に火傷をしました。|Bị nước sôi đổ vào nên bỏng tay.
骨折|こっせつ|CỐT CHIẾT|Gãy xương|階段から落ちて足を骨折しました。|Ngã cầu thang nên bị gãy xương chân.
睡眠|すいみん|THỤY MIÊN|Giấc ngủ|毎日7時間の睡眠が必要です。|Mỗi ngày cần ngủ đủ 7 tiếng.
栄養|えいよう|DINH DƯỠNG|Dinh dưỡng|栄養バランスの良い食事を心がけます。|Chú ý ăn uống cân bằng dinh dưỡng.
体重|たいじゅう|THỂ TRỌNG|Cân nặng|ダイエットをして体重が減りました。|Ăn kiêng nên cân nặng đã giảm.
身長|しんちょう|THÂN TRƯỜNG|Chiều cao|私の身長は171センチです。|Chiều cao của tôi là 1m71.
筋肉|きんにく|CÂN NHỤC|Cơ bắp|ジムで筋肉を鍛えています。|Đang rèn luyện cơ bắp ở phòng gym.
骨|ほね|CỐT|Xương|牛乳を飲んで骨を強くします。|Uống sữa để xương chắc khỏe.
血|ち|HUYẾT|Máu|指を切って血が出ました。|Đứt tay nên chảy máu.
涙|なみだ|LỆ|Nước mắt|感動して涙が出ました。|Xúc động đến rơi nước mắt.
汗|あせ|HÃN|Mồ hôi|運動してたくさん汗をかきました。|Tập thể dục nên ra rất nhiều mồ hôi.
息|いき|TỨC|Hơi thở|深呼吸して大きく息を吸います。|Hít thở sâu một hơi thật dài.
声|こえ|THANH|Giọng nói|風邪で声が出なくなりました。|Vì cảm cúm nên bị mất tiếng.
肌|はだ|CƠ|Làn da|冬は肌が乾燥します。|Mùa đông da bị khô.
心臓|しんぞう|TÂM TẠNG|Trái tim|緊張して心臓がドキドキします。|Hồi hộp nên tim đập thình thịch.
#Giao thông & Du lịch N4
交通機関|こうつうきかん|GIAO THÔNG CƠ QUAN|Phương tiện giao thông công cộng|公共交通機関を利用して通勤します。|Đi làm bằng phương tiện giao thông công cộng.
特急|とっきゅう|ĐẶC CẤP|Tàu tốc hành đặc biệt|特急列車に乗れば1時間で着きます。|Nếu đi tàu tốc hành đặc biệt thì 1 tiếng là tới.
急行|きゅうこう|CẤP HÀNH|Tàu tốc hành|次の駅には急行は止まりません。|Tàu tốc hành không dừng ở ga tiếp theo.
普通列車|ふつうれっしゃ|PHỔ THÔNG LIỆT XA|Tàu thường (dừng mọi ga)|普通列車でのんびり旅行します。|Du lịch thong thả bằng tàu thường.
始発|しはつ|THỦY PHÁT|Chuyến tàu/xe đầu tiên trong ngày|明日は始発の電車で出発します。|Ngày mai sẽ khởi hành bằng chuyến tàu đầu tiên.
終電|しゅうでん|CHUNG ĐIỆN|Chuyến tàu cuối cùng trong ngày|終電に乗り遅れてしまいました。|Tôi lỡ mất chuyến tàu cuối cùng rồi.
乗り換え|のりかえ|THỪA HOÁN|Sự chuyển tàu, đổi tuyến|新宿駅で山手線に乗り換えます。|Đổi sang tuyến Yamanote ở ga Shinjuku.
往復|おうふく|VÃNG PHỤC|Khứ hồi (đi và về)|東京までの往復切符を買います。|Mua vé khứ hồi đi Tokyo.
片道|かたみち|PHIẾN ĐẠO|Một chiều|片道切符はいくらですか。|Vé một chiều bao nhiêu tiền?
指定席|していせき|CHỈ ĐỊNH TỊCH|Ghế đặt trước (có số ghế)|新幹線の指定席を予約します。|Đặt trước ghế ngồi tàu Shinkansen.
自由席|じゆうせき|TỰ DO TỊCH|Ghế tự do (không số ghế)|自由席は混んでいて座れませんでした。|Toa ghế tự do đông nên không ngồi được.
改札口|かいさつぐち|CẢI TRÁT KHẨU|Cổng soát vé nhà ga|改札口の前で待ち合わせます。|Hẹn gặp nhau trước cổng soát vé.
切符売り場|きっぷうりば|THIẾT PHÙ MẠI TRƯỜNG|Quầy bán vé|切符売り場で路線図を見ます。|Xem sơ đồ tuyến tàu ở quầy bán vé.
運賃|うんちん|VẬN NHẪM|Tiền cước vận chuyển, giá vé|バスの運賃は220円です。|Giá vé xe buýt là 220 yên.
渋滞|じゅうたい|SÁP TRỆ|Tắc đường, kẹt xe|事故で道路が渋滞しています。|Đường đang bị kẹt xe do tai nạn.
信号無視|しんごうむし|TÍN HIỆU VÔ THỊ|Vượt đèn đỏ|信号無視は大変危険です。|Vượt đèn đỏ là hành vi cực kỳ nguy hiểm.
一方通行|いっぽうつうこう|NHẤT PHƯƠNG THÔNG HÀNH|Đường một chiều|この道は一方通行です。|Con đường này là đường một chiều.
駐車禁止|ちゅうしゃきんし|TRÚ XA CẤM CHỈ|Cấm đỗ xe|ここは駐車禁止の場所です。|Chỗ này là khu vực cấm đỗ xe.
免許証|めんきょしょう|MIỄN HỨA CHỨNG|Giấy phép lái xe, bằng lái|運転するときは免許証が必要です。|Khi lái xe cần phải có bằng lái.
観光|かんこう|QUAN QUANG|Tham quan, du lịch|京都の有名な観光地を巡ります。|Đi tham quan các điểm du lịch nổi tiếng ở Kyoto.
案内所|あんないじょ|ÁN NỘI SỞ|Quầy hướng dẫn du lịch|駅の観光案内所でパンフレットをもらいます。|Lấy tờ rơi hướng dẫn tại quầy thông tin du lịch ở ga.
宿泊|しゅくはく|TÚC BẠC|Sự lưu trú, nghỉ trọ|ホテルに2泊宿泊します。|Lưu trú tại khách sạn 2 đêm.
チェックイン|チェックイン||Làm thủ tục nhận phòng|15時にホテルにチェックインします。|Làm thủ tục nhận phòng khách sạn lúc 15 giờ.
チェックアウト|チェックアウト||Làm thủ tục trả phòng|朝10時までにチェックアウトします。|Trả phòng trước 10 giờ sáng.
海外旅行|かいがいりょこう|HẢI NGOẠI LỮ HÀNH|Du lịch nước ngoài|来年初めて海外旅行に行きます。|Năm sau lần đầu tiên tôi đi du lịch nước ngoài.
国内旅行|こくないりょこう|QUỐC NỘI LỮ HÀNH|Du lịch trong nước|家族と国内旅行を楽しみます。|Tận hưởng chuyến du lịch trong nước cùng gia đình.
スーツケース|スーツケース||Vali kéo du lịch|スーツケースに荷物を詰めます。|Xếp hành lý vào vali.
手荷物|てにもつ|THỦ HÀ VẬT|Hành lý xách tay|手荷物は機内に持ち込めます。|Hành lý xách tay có thể mang lên khoang máy bay.
両替|りょうがえ|LƯỠNG THẾ|Đổi tiền ngoại tệ|空港で円をベトナムドンに両替します。|Đổi tiền Yên sang tiền Việt Nam Đồng ở sân bay.
税関|ぜいかん|THUẾ QUAN|Hải quan|空港の税関でパスポートを見せます。|Xuất trình hộ chiếu ở hải quan sân bay.
#Công nghệ & Truyền thông N4
研究|けんきゅう|NGHIÊN CỨU|Nghiên cứu|大学で人工知能の研究をしています。|Đang nghiên cứu trí tuệ nhân tạo ở đại học.
実験|じっけん|THỰC NGHIỆM|Thí nghiệm|理科室で化学の実験をします。|Làm thí nghiệm hóa học ở phòng thí nghiệm.
発見|はっけん|PHÁT KIẾN|Phát hiện, khám phá|新しい星が発見されました。|Một ngôi sao mới đã được phát hiện.
発明|はつめい|PHÁT MINH|Phát minh|電話は便利な発明です。|Điện thoại là một phát minh tiện lợi.
放送|ほうそう|PHÓNG TỐNG|Phát sóng, truyền thanh|ラジオでニュースが放送されています。|Tin tức đang được phát trên đài radio.
記事|きじ|KÝ SỰ|Bài báo, tin bài|新聞の記事を読んで意見を書きます。|Đọc bài báo rồi viết cảm nhận.
広告|こうこく|QUẢNG CÁO|Quảng cáo|駅に新しい映画の広告が貼ってあります。|Ở nhà ga có dán quảng cáo phim mới.
情報|じょうほう|TÌNH BÁO|Thông tin|インターネットで最新の情報を集めます。|Thu thập thông tin mới nhất trên Internet.
通信|つうしん|THÔNG TÍN|Viễn thông, liên lạc|通信速度がとても速いです。|Tốc độ đường truyền mạng rất nhanh.
画面|がめん|HỌA DIỆN|Màn hình|スマホの画面が割れてしまいました。|Màn hình điện thoại bị vỡ mất rồi.
キーボード|キーボード||Bàn phím máy tính|キーボードで文字を打ちます。|Gõ chữ bằng bàn phím.
マウス|マウス||Con chuột máy tính|マウスをクリックして開きます。|Nhấp chuột để mở ra.
データ|データ||Dữ liệu|大切なデータをバックアップします。|Sao lưu dữ liệu quan trọng.
ソフト|ソフト||Phần mềm|設計用のソフトを使います。|Sử dụng phần mềm chuyên dụng cho thiết kế.
ハード|ハード||Phần cứng / Khắc nghiệt|ハードなスケジュールをこなします。|Hoàn thành lịch trình làm việc dày đặc.
ウイルス|ウイルス||Vi-rút (máy tính / y tế)|パソコンがウイルスに感染しました。|Máy tính bị nhiễm vi-rút.
パスワード|パスワード||Mật khẩu|パスワードは他人に教えないでください。|Xin đừng tiết lộ mật khẩu cho người khác.
暗証番号|あんしょうばんごう|ÁM CHỨNG PHIÊN HIỆU|Mã PIN, mật mã số|ATMで暗証番号を入力します。|Nhập mã PIN tại cây ATM.
#Tư duy & Biểu hiện N4
気持ち|きもち|KHÍ TRÌ|Tâm trạng, cảm xúc, tấm lòng|相手の気持ちを考えます。|Suy nghĩ cho cảm xúc của đối phương.
気分|きぶん|KHÍ PHÂN|Tâm trạng, cảm giác trong người|今日は気分がいいです。|Hôm nay tâm trạng rất tốt.
感情|かんじょう|CẢM TÌNH|Cảm xúc, tình cảm|感情をコントロールします。|Kiểm soát cảm xúc.
性格|せいかく|TÍNH CÁCH|Tính cách|明るい性格の人が好きです。|Tôi thích người có tính cách vui vẻ.
態度|たいど|THÁI ĐỘ|Thái độ|失礼な態度をとってはいけません。|Không được có thái độ thất lễ.
礼儀|れいぎ|LỄ NGHI|Lễ nghi, phép lịch sự|日本は礼儀を大切にする国です。|Nhật Bản là đất nước coi trọng lễ nghi.
マナー|マナー||Phép lịch sự, quy tắc ứng xử|電車の中でのマナーを守ります。|Giữ phép lịch sự trên tàu điện.
印象|いんしょう|ẤN TƯỢNG|Ấn tượng|第一印象はとても大切です。|Ấn tượng đầu tiên rất quan trọng.
記憶|きおく|KÝ ỨC|Ký ức, trí nhớ|子供の頃の記憶が残っています。|Vẫn còn lưu giữ ký ức thời thơ ấu.
想像|そうぞう|TƯỞNG TƯỢNG|Sự tưởng tượng|将来の生活を想像します。|Tưởng tượng về cuộc sống tương lai.
判断|はんだん|PHÁN ĐOÁN|Sự phán đoán, quyết định|状況を正しく判断します。|Phán đoán tình huống một cách chính xác.
賛成|さんせい|TÁN THÀNH|Sự tán thành, đồng ý|あなたの意見に賛成です。|Tôi đồng ý với ý kiến của bạn.
反対|はんたい|PHẢN ĐỐI|Sự phản đối, ngược lại|その計画には反対です。|Tôi phản đối kế hoạch đó.
平和|へいわ|BÌNH HÒA|Hòa bình|平和な世界を願っています。|Cầu mong một thế giới hòa bình.
戦争|せんそう|CHIẾN TRANH|Chiến tranh|戦争は二度と起きてはいけません。|Chiến tranh không bao giờ được phép xảy ra nữa.
自由|じゆう|TỰ DO|Sự tự do|言論の自由が守られています。|Tự do ngôn luận được bảo vệ.
平等|びょうどう|BÌNH ĐẲNG|Sự bình đẳng|男女平等の社会を目指します。|Hướng tới xã hội bình đẳng nam nữ.
権利|けんり|QUYỀN LỢI|Quyền lợi, quyền hạn|教育を受ける権利があります。|Có quyền được nhận giáo dục.
義務|ぎむ|NGHĨA VỤ|Nghĩa vụ, bổn phận|国民には税金を納める義務があります。|Công dân có nghĩa vụ nộp thuế.
問題|もんだい|VẤN ĐỀ|Vấn đề|環境問題について話し合います。|Thảo luận về vấn đề môi trường.
解決|かいけつ|GIẢI QUYẾT|Sự giải quyết|問題が無事に解決しました。|Vấn đề đã được giải quyết ổn thỏa.
変化|へんか|BIẾN HÓA|Sự biến đổi, thay đổi|季節の変化を感じます。|Cảm nhận sự thay đổi của các mùa.
発達|はったつ|PHÁT ĐẠT|Sự phát triển, tiến bộ|交通網が発達しています。|Mạng lưới giao thông phát triển.
進歩|しんぽ|TIẾN BỘ|Sự tiến bộ|日本語がだいぶ進歩しましたね。|Tiếng Nhật của bạn đã tiến bộ nhiều rồi nhỉ.
増加|ぞうか|TĂNG GIA|Sự gia tăng|外国人観光客が増加しています。|Khách du lịch nước ngoài đang gia tăng.
減少|げんしょう|GIẢM THIỂU|Sự suy giảm|出生数が減少しています。|Số lượng trẻ sinh ra đang giảm.
関係|かんけい|QUAN HỆ|Mối quan hệ, liên quan|彼とは仕事上の関係です。|Với anh ấy chỉ là mối quan hệ công việc.
連絡先|れんらくさき|LIÊN LẠC TIÊN|Thông tin liên lạc|緊急の連絡先をメモします。|Ghi chú lại thông tin liên lạc khẩn cấp.
違い|ちがい|VI|Sự khác biệt|文化の違いを理解します。|Thấu hiểu sự khác biệt về văn hóa.
間違い|まちがい|GIAN VI|Lỗi sai, sự nhầm lẫn|間違いを直してください。|Hãy sửa lại lỗi sai.
注意|ちゅうい|CHÚ Ý|Sự chú ý, cảnh báo|先生に注意されました。|Tôi bị thầy giáo nhắc nhở.
許可|きょか|HỨA KHẢ|Sự cho phép|写真を撮る許可をもらいます。|Xin phép được chụp ảnh.
禁止|きんし|CẤM CHỈ|Sự nghiêm cấm|ここは撮影禁止です。|Khu vực này nghiêm cấm quay phim chụp ảnh.
遠慮|えんりょ|VIỄN LỰ|Sự ngại ngùng, khách sáo|遠慮しないでたくさん食べてください。|Đừng khách sáo, hãy ăn thật nhiều nhé.
我慢|がまん|NGÃ MẠN|Sự nhẫn nại, chịu đựng|痛みを我慢します。|Cố gắng chịu đựng cơn đau.
応援|おうえん|ỨNG VIỆN|Sự cổ vũ, ủng hộ|家族が私の夢を応援してくれます。|Gia đình luôn ủng hộ ước mơ của tôi.
感謝|かんしゃ|CẢM TẠ|Sự cảm tạ, biết ơn|両親に感謝の気持ちを伝えます。|Bày tỏ lòng biết ơn với bố mẹ.
感動|かんどう|CẢM ĐỘNG|Sự cảm động|美しい音楽に感動しました。|Tôi đã rất cảm động trước bản nhạc tuyệt đẹp.
`;

  const vocabOut = [];
  let curTopic = 'Từ vựng N4';
  RAW_VOCAB_N4_1.trim().split('\n').forEach((line) => {
    const t = line.trim();
    if (!t || t.startsWith('//')) return;
    if (t.startsWith('#')) { curTopic = t.slice(1).trim(); return; }
    const p = t.split('|');
    if (p.length >= 4 && p[0]) {
      vocabOut.push({
        id: `v_n4_${vocabOut.length + 1}`,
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