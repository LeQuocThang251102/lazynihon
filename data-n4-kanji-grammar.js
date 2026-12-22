// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N4: KANJI (177) & NGỮ PHÁP (100)
// Định dạng bảng nén thống nhất — Nạp trực tiếp hoặc đặt cùng thư mục index.html
// ============================================================================
(function (win) {
  // Định dạng Kanji: Chữ|Hán Việt|On|Kun|Số nét|Nghĩa|Ví dụ
  const RAW_KANJI_N4 = `
家|GIA|カ, ケ|いえ, うち|10|Nhà, gia đình|家族 (かぞく - gia đình), 作家 (さっか - tác giả)
族|TỘC|ゾク|—|11|Gia tộc, nhóm|家族 (かぞく - gia đình), 水族館 (thủy cung)
兄|HUYNH|ケイ, キョウ|あに|5|Anh trai|お兄さん (おにいさん - anh trai), 兄弟 (anh em)
姉|TỶ|シ|あね|8|Chị gái|お姉さん (おねえさん - chị gái), 姉妹 (chị em)
弟|ĐỆ|テイ, ダイ|おとうと|7|Em trai|弟 (おとうと - em trai), 弟子 (でし - đệ tử)
妹|MUỘI|マイ|いもうと|8|Em gái|妹 (いもうと - em gái), 姉妹 (しまい - chị em gái)
私|TƯ|シ|わたし, わたくし|7|Tôi, riêng tư|私 (わたし - tôi), 私立 (しりつ - tư lập)
自|TỰ|ジ, シ|みずか(ら)|6|Tự thân, bản thân|自分 (じぶん - bản thân), 自転車 (xe đạp)
親|THÂN|シン|おや, した(しい)|16|Cha mẹ, thân thiết|両親 (りょうしん - bố mẹ), 親切 (thân thiện)
主|CHỦ|シュ|ぬし, おも|5|Chủ nhân, chính|主人 (しゅじん - chồng/chủ), 主に (chủ yếu)
者|GIẢ|シャ|もの|8|Người (chỉ nghề/loại)|医者 (いしゃ - bác sĩ), 若者 (thanh niên)
員|VIÊN|イン|—|10|Nhân viên, thành viên|会社員 (nhân viên công ty), 店員 (nhân viên tiệm)
医|Y|イ|—|7|Y học, bác sĩ|医者 (いしゃ - bác sĩ), 病院 (bệnh viện)
研|NGHIÊN|ケン|と(ぐ)|9|Nghiên cứu, mài|研究 (けんきゅう - nghiên cứu), 研修 (thực tập)
究|CỨU|キュウ|きわ(める)|7|Nghiên cứu sâu|研究室 (けんきゅうしつ - phòng nghiên cứu)
場|TRƯỜNG|ジョウ|ば|12|Địa điểm, nơi chốn|場所 (ばしょ - địa điểm), 工場 (nhà máy)
室|THẤT|シツ|むろ|9|Căn phòng|教室 (きょうしつ - lớp học), 会議室 (phòng họp)
屋|ỐC|オク|や|9|Mái nhà, cửa tiệm|部屋 (へや - phòng), 本屋 (hiệu sách)
館|QUÁN|カン|やかた|16|Tòa nhà lớn, dinh|図書館 (としょかん - thư viện), 映画館 (rạp phim)
堂|ĐƯỜNG|ドウ|—|11|Hội trường, nhà lớn|食堂 (しょくどう - nhà ăn), 講堂 (giảng đường)
都|ĐÔ|ト, ツ|みやこ|11|Đô thị, thủ đô|東京都 (とうきょうと - Tokyo), 都合 (thuận tiện)
県|HUYỆN|ケン|—|9|Tỉnh (Nhật Bản)|県庁 (けんちょう - ủy ban tỉnh)
市|THỊ|シ|いち|5|Thành phố, chợ|市長 (しちょう - thị trưởng), 市場 (chợ)
町|ĐINH|チョウ|まち|7|Thị trấn, khu phố|町 (まち - thị trấn), 町長 (trưởng thị trấn)
村|THÔN|ソン|むら|7|Ngôi làng|村 (むら - làng), 農村 (nông thôn)
区|KHU|ク|—|4|Quận, khu vực|区別 (くべつ - phân biệt), 新宿区 (quận Shinjuku)
界|GIỚI|カイ|—|9|Thế giới, ranh giới|世界 (せかい - thế giới), 限界 (giới hạn)
野|DÃ|ヤ|の|11|Cánh đồng, hoang dã|野菜 (やさい - rau củ), 野球 (bóng chày)
海|HẢI|カイ|うみ|9|Biển cả|海外 (かいがい - nước ngoài), 海 (うみ - biển)
池|TRÌ|チ|いけ|6|Cái ao|池 (いけ - cái ao), 電池 (でんち - pin)
島|ĐẢO|トウ|しま|10|Hòn đảo|島 (しま - đảo), 半島 (bán đảo)
港|CẢNG|コウ|みなと|12|Bến cảng|空港 (くうこう - sân bay), 港 (みなと - cảng)
橋|KIỀU|キョウ|はし|16|Cây cầu|橋 (はし - cầu), 歩道橋 (cầu vượt đi bộ)
船|THUYỀN|セン|ふね|11|Con tàu, thuyền|船 (ふね - thuyền), 船便 (đường biển)
門|MÔN|モン|かど|8|Cái cổng, chuyên môn|専門 (せんもん - chuyên môn), 校門 (cổng trường)
戸|HỘ|コ|と|4|Cửa, hộ gia đình|戸 (と - cửa), 神戸 (こうべ - Kobe)
窓|SONG|ソウ|まど|11|Cửa sổ|窓 (まど - cửa sổ), 窓口 (quầy giao dịch)
台|ĐÀI|ダイ, タイ|—|5|Cái bệ, đơn vị máy móc|台風 (たいふう - bão), 台所 (nhà bếp)
紙|CHỈ|シ|かみ|10|Tờ giấy|手紙 (てがみ - thư), 紙 (かみ - giấy)
画|HỌA|ガ, カク|—|8|Bức tranh, kế hoạch|映画 (えいが - phim), 計画 (kế hoạch)
映|ÁNH|エイ|うつ(る)|9|Chiếu, phản chiếu|映画 (えいが - điện ảnh), 反映 (phản ánh)
写|TẢ|シャ|うつ(す)|5|Chụp ảnh, sao chép|写真 (しゃしん - bức ảnh), 写す (sao chép)
真|CHÂN|シン|ま|10|Chân thật, chính giữa|写真 (しゃしん - ảnh), 真ん中 (chính giữa)
音|ÂM|オン, イン|おと, ね|9|Âm thanh|音楽 (おんがく - âm nhạc), 音 (おと - tiếng động)
歌|CA|カ|うた, うた(う)|14|Bài hát, ca hát|歌手 (かしゅ - ca sĩ), 歌う (hát)
楽|LẠC, NHẠC|ガク, ラク|たの(しい)|13|Vui vẻ, âm nhạc|楽しい (たのしい - vui), 音楽 (âm nhạc)
病|BỆNH|ビョウ|や(む)|10|Bệnh tật|病院 (びょういん - bệnh viện), 病気 (bệnh)
院|VIỆN|イン|—|10|Học viện, bệnh viện|病院 (びょういん - bệnh viện), 大学院 (cao học)
薬|DƯỢC|ヤク|くすり|16|Thuốc men|薬局 (やっきょく - hiệu thuốc), 薬 (thuốc)
質|CHẤT|シツ, シチ|—|15|Chất lượng, câu hỏi|質問 (しつもん - câu hỏi), 品質 (chất lượng)
問|VẤN|モン|と(う)|11|Hỏi, vấn đề|問題 (もんだい - vấn đề), 質問 (câu hỏi)
題|ĐỀ|ダイ|—|18|Đề tài, câu hỏi|宿題 (しゅくだい - bài tập), 問題 (vấn đề)
答|ĐÁP|トウ|こた(える)|12|Trả lời, đáp án|答え (こたえ - câu trả lời), 答える (trả lời)
試|THÍ|シ|こころ(みる), ため(す)|13|Thử, thi cử|試験 (しけん - kỳ thi), 試合 (trận đấu)
験|NGHIỆM|ケン|—|18|Kiểm nghiệm, thi cử|試験 (しけん - kỳ thi), 経験 (kinh nghiệm)
意|Ý|イ|—|13|Ý nghĩ, ý chí|意味 (いみ - ý nghĩa), 注意 (chú ý)
味|VỊ|ミ|あじ|8|Mùi vị, ý vị|意味 (いみ - ý nghĩa), 趣味 (sở thích)
発|PHÁT|ハツ, ホツ|—|9|Phát ra, xuất phát|出発 (しゅっぱつ - xuất phát), 発音 (phát âm)
受|THỤ|ジュ|う(ける)|8|Nhận, tiếp nhận|受ける (うける - nhận/thi), 受付 (quầy lễ tân)
始|THỦY|シ|はじ(める)|8|Bắt đầu|始まる (はじまる - bắt đầu), 開始 (khởi đầu)
終|CHUNG|シュウ|お(わる)|11|Kết thúc|終わる (おわる - kết thúc), 終電 (tàu cuối)
続|TỤC|ゾク|つづ(く)|13|Tiếp tục|続ける (つづける - tiếp tục), 連続 (liên tục)
通|THÔNG|ツウ|とお(る), かよ(う)|10|Đi qua, đi lại thường xuyên|通う (かよう - đi học/làm), 交通 (giao thông)
運|VẬN|ウン|はこ(ぶ)|12|Vận chuyển, vận may|運動 (うんどう - vận động), 運転 (lái xe)
転|CHUYỂN|テン|ころ(ぶ)|11|Chuyển động, lăn|自転車 (じてんしゃ - xe đạp), 運転 (lái xe)
動|ĐỘNG|ドウ|うご(く)|11|Chuyển động|動物 (どうぶつ - động vật), 動く (di chuyển)
働|ĐỘNG|ドウ|はたら(く)|13|Làm việc, lao động|働く (はたらく - làm việc), 労働 (lao động)
使|SỬ|シ|つか(う)|8|Sử dụng|使う (つかう - dùng), 大使館 (đại sứ quán)
作|TÁC|サク, サ|つく(る)|7|Làm, chế tạo|作る (つくる - làm), 作文 (bài văn)
造|TẠO|ゾウ|つく(る)|10|Chế tạo, xây dựng|構造 (こうぞう - cấu trúc), 改造 (cải tạo)
住|TRÚ|ジュウ|す(む)|7|Cư trú, sinh sống|住所 (じゅうしょ - địa chỉ), 住む (sống)
建|KIẾN|ケン|た(てる)|9|Xây dựng|建物 (たてもの - tòa nhà), 建築 (kiến trúc)
集|TẬP|シュウ|あつ(まる)|12|Tập hợp, sưu tầm|集める (あつめる - thu thập), 集合 (tập hợp)
別|BIỆT|ベツ|わか(れる)|7|Khác biệt, chia tay|特別 (とくべつ - đặc biệt), 別れる (chia tay)
変|BIẾN|ヘン|か(わる)|9|Thay đổi, kỳ lạ|大変 (たいへん - vất vả), 変わる (thay đổi)
代|ĐẠI|ダイ|か(わる)|5|Thay thế, thời đại, tiền phí|時代 (じだい - thời đại), 電気代 (tiền điện)
借|TÁ|シャク|か(りる)|10|Vay, mượn|借りる (かりる - mượn), 借金 (nợ tiền)
貸|THẢI|タイ|か(す)|12|Cho vay, cho mượn|貸す (かす - cho mượn), 貸し出し (cho thuê)
返|PHẢN|ヘン|かえ(す)|7|Trả lại|返事 (へんじ - hồi âm), 返す (trả lại)
送|TỐNG|ソウ|おく(る)|9|Gửi đi, tiễn|送る (おくる - gửi), 見送り (tiễn đưa)
届|GIỚI|トド(ク)|とど(ける)|8|Gửi tới, giao tới|届く (とどく - được giao tới), 届ける (giao)
着|TRƯỚC|チャク|き(る), つ(く)|12|Mặc, đến nơi|着る (きる - mặc), 到着 (đến nơi)
乗|THỪA|ジョウ|の(る)|9|Lên xe, cưỡi|乗る (のる - lên xe), 乗り換え (chuyển tàu)
降|GIÁNG|コウ|お(りる), ふ(る)|10|Xuống xe, rơi (mưa/tuyết)|降りる (おりる - xuống xe), 降る (rơi)
歩|BỘ|ホ, ブ|ある(く)|8|Đi bộ|散歩 (さんぽ - đi dạo), 歩く (đi bộ)
走|TẨU|ソウ|はし(る)|7|Chạy|走る (はしる - chạy), 競走 (chạy đua)
起|KHỞI|キ|お(きる)|10|Thức dậy, xảy ra|起きる (おきる - thức dậy), 起こす (đánh thức)
寝|TẨM|シン|ね(る)|13|Ngủ, nằm|寝る (ねる - ngủ), 寝室 (phòng ngủ)
洗|TẨY|セン|あら(う)|9|Rửa, giặt|洗濯 (せんたく - giặt giũ), 洗う (rửa)
料|LIỆU|リョウ|—|10|Nguyên liệu, cước phí|料理 (りょうり - món ăn), 無料 (miễn phí)
理|LÝ|リ|—|11|Lý lẽ, xử lý|料理 (りょうり - nấu ăn), 理由 (lý do)
茶|TRÀ|チャ, サ|—|9|Trà|お茶 (おちゃ - trà), 喫茶店 (quán cà phê)
肉|NHỤC|ニク|—|6|Thịt|牛肉 (ぎゅうにく - thịt bò), 豚肉 (thịt lợn)
魚|NGƯ|ギョ|さかな|11|Con cá|魚 (さかな - cá), 金魚 (cá vàng)
鳥|ĐIỂU|チョウ|とり|11|Con chim|鳥 (とり - chim), 焼き鳥 (gà nướng)
犬|KHUYỂN|ケン|いぬ|4|Con chó|犬 (いぬ - chó), 子犬 (chó con)
牛|NGƯU|ギュウ|うし|4|Con bò|牛乳 (ぎゅうにゅう - sữa bò), 牛 (bò)
馬|MÃ|バ|うま|10|Con ngựa|馬 (うま - ngựa), 乗馬 (cưỡi ngựa)
春|XUÂN|シュン|はる|9|Mùa xuân|春 (はる - mùa xuân), 青春 (thanh xuân)
夏|HẠ|カ|なつ|10|Mùa hạ|夏休み (nghỉ hè), 夏 (なつ - mùa hè)
秋|THU|シュウ|あき|9|Mùa thu|秋 (あき - mùa thu), 秋分 (thu phân)
冬|ĐÔNG|トウ|ふゆ|5|Mùa đông|冬 (ふゆ - mùa đông), 冬休み (nghỉ đông)
風|PHONG|フウ|かぜ|9|Gió, phong cách|台風 (たいふう - bão), 風邪 (cảm cúm)
雪|TUYẾT|セツ|ゆき|11|Tuyết|雪 (ゆき - tuyết), 大雪 (tuyết rơi dày)
雲|VÂN|ウン|くも|12|Đám mây|雲 (くも - mây), 雨雲 (mây mưa)
晴|TÌNH|セイ|は(れる)|12|Trời nắng, quang đãng|晴れ (はれ - nắng), 素晴らしい (tuyệt vời)
暑|THỬ|ショ|あつ(い)|12|Nóng bức (thời tiết)|暑い (あつい - nóng), 暑さ (cái nóng)
寒|HÀN|カン|さむ(い)|12|Lạnh lẽo (thời tiết)|寒い (さむい - lạnh), 寒気 (cảm giác ớn lạnh)
暖|NOÃN|ダン|あたた(かい)|13|Ấm áp|暖かい (あたたかい - ấm), 暖房 (máy sưởi)
冷|LÃNH|レイ|つめ(たい), ひ(える)|7|Lạnh buốt, nguội|冷たい (つめたい - lạnh), 冷蔵庫 (tủ lạnh)
重|TRỌNG|ジュウ, チョウ|おも(い)|9|Nặng, quan trọng|重い (おもい - nặng), 重要 (quan trọng)
軽|KHINH|ケイ|かる(い)|12|Nhẹ nhàng|軽い (かるい - nhẹ), 気軽 (thoải mái)
広|QUẢNG|コウ|ひろ(い)|5|Rộng lớn|広い (ひろい - rộng), 広場 (quảng trường)
狭|HIỆP|キョウ|せま(い)|9|Chật hẹp|狭い (せまい - hẹp)
遠|VIỄN|エン|とお(い)|13|Xa xôi|遠い (とおい - xa), 遠慮 (ngại ngùng)
近|CẬN|キン|ちか(い)|7|Gần gũi|近い (ちかい - gần), 最近 (gần đây)
早|TẢO|ソウ|はや(い)|6|Sớm|早い (はやい - sớm), 早起き (dậy sớm)
遅|TRÌ|チ|おそ(い), おく(れる)|12|Muộn, chậm|遅れる (おくれる - trễ), 遅い (muộn/chậm)
急|CẤP|キュウ|いそ(ぐ)|9|Gấp gáp, khẩn cấp|急ぐ (いそぐ - vội), 急行 (tàu tốc hành)
悪|ÁC|アク|わる(い)|11|Xấu, tồi tệ|悪い (わるい - xấu), 最悪 (tệ nhất)
強|CƯỜNG|キョウ|つよ(い)|11|Mạnh mẽ|強い (つよい - mạnh), 勉強 (học tập)
弱|NHƯỢC|ジャク|よわ(い)|10|Yếu ớt|弱い (よわい - yếu), 弱点 (điểm yếu)
暗|ÁM|アン|くら(い)|13|Tối tăm|暗い (くらい - tối), 暗記 (học thuộc lòng)
明|MINH|メイ, ミョウ|あか(るい)|8|Sáng sủa, rõ ràng|明るい (あかるい - sáng), 説明 (giải thích)
同|ĐỒNG|ドウ|おな(じ)|6|Giống nhau, cùng|同じ (おなじ - giống), 同時 (đồng thời)
違|VI|イ|ちが(う)|13|Khác biệt, sai|違う (ちがう - khác), 間違い (lỗi sai)
特|ĐẶC|トク|—|10|Đặc biệt|特別 (とくべつ - đặc biệt), 特急 (tốc hành đặc biệt)
便|TIỆN|ベン, ビン|たよ(り)|9|Tiện lợi, chuyến thư|便利 (べんり - tiện lợi), 郵便局 (bưu điện)
利|LỢI|リ|き(く)|7|Lợi ích, thuận lợi|便利 (べんり - tiện lợi), 利用 (sử dụng)
不|BẤT|フ, ブ|—|4|Không, phủ định|不便 (ふべん - bất tiện), 不安 (lo âu)
切|THIẾT|セツ, サイ|き(る)|4|Cắt, thiết yếu|親切 (しんせつ - tốt bụng), 切る (cắt)
正|CHÍNH|セイ, ショウ|ただ(しい)|5|Đúng đắn, chính xác|正しい (ただしい - đúng), お正月 (Tết)
以|DĨ|イ|—|5|Lấy, mốc giới hạn|以上 (いじょう - trở lên), 以下 (trở xuống)
用|DỤNG|ヨウ|もち(いる)|5|Sử dụng, công việc|用意 (ようい - chuẩn bị), 用事 (việc bận)
度|ĐỘ|ド|たび|9|Lần, mức độ, nhiệt độ|今度 (こんど - lần tới), 温度 (nhiệt độ)
回|HỒI|カイ|まわ(る)|6|Lần, xoay quanh|何回 (なんかい - mấy lần), 回る (xoay)
数|SỐ|スウ|かず, かぞ(える)|13|Con số, đếm|数字 (すうじ - chữ số), 数える (đếm)
番|PHIÊN|バン|—|12|Số thứ tự, lượt|一番 (いちばん - nhất), 番号 (số hiệu)
第|ĐỆ|ダイ|—|11|Thứ tự (tiền tố)|第一 (だいいち - thứ nhất)
号|HỆU|ゴウ|—|5|Số hiệu, ký hiệu|番号 (ばんごう - số), 台風一号 (bão số 1)
地|ĐỊA|チ, ジ|—|6|Mặt đất, địa lý|地図 (ちず - bản đồ), 地下鉄 (tàu điện ngầm)
図|ĐỒ|ズ, ト|はか(る)|7|Bản vẽ, sơ đồ|地図 (ちず - bản đồ), 図書館 (thư viện)
世|THẾ|セイ, セ|よ|5|Thế gian, đời|世界 (せかい - thế giới), お世話 (chăm sóc)
京|KINH|キョウ|みやこ|8|Kinh thành|上京 (じょうきょう - lên Tokyo)
仕|SĨ|シ|つか(える)|5|Làm việc, phụng sự|仕事 (しごと - công việc), 仕方 (cách làm)
事|SỰ|ジ|こと|8|Sự việc, công việc|仕事 (しごと - công việc), 大事 (quan trọng)
銀|NGÂN|ギン|—|14|Bạc, ngân hàng|銀行 (ぎんこう - ngân hàng), 銀色 (màu bạc)
鉄|THIẾT|テツ|—|13|Sắt|地下鉄 (ちかてつ - tàu điện ngầm), 鉄道 (đường sắt)
漢|HÁN|カン|—|13|Chữ Hán, Hán tộc|漢字 (かんじ - chữ Hán), 漢和辞典 (từ điển Hán-Nhật)
字|TỰ|ジ|あざ|6|Chữ viết|漢字 (かんじ - chữ Hán), 文字 (chữ cái)
文|VĂN|ブン, モン|ふみ|4|Câu văn, văn hóa|作文 (さくぶん - bài văn), 文化 (văn hóa)
化|HÓA|カ, ケ|ば(ける)|4|Biến hóa, văn hóa|文化 (ぶんか - văn hóa), 化粧 (trang điểm)
英|ANH|エイ|—|8|Nước Anh, anh tài|英語 (えいご - tiếng Anh), 英雄 (anh hùng)
和|HÒA|ワ|やわ(らぐ)|8|Hòa bình, kiểu Nhật|和食 (わしょく - món Nhật), 平和 (hòa bình)
洋|DƯƠNG|ヨウ|—|9|Đại dương, phương Tây|洋服 (ようふく - âu phục), 太平洋 (Thái Bình Dương)
服|PHỤC|フク|—|8|Quần áo, trang phục|洋服 (ようふく - âu phục), 制服 (đồng phục)
着|TRƯỚC|チャク|き(る)|12|Trang phục, mặc|着物 (きもの - Kimono), 下着 (đồ lót)
色|SẮC|ショク, シキ|いろ|6|Màu sắc|いろいろ (nhiều loại), 黄色 (màu vàng)
赤|XÍCH|セキ|あか(い)|7|Màu đỏ|赤い (あかい - đỏ), 赤ちゃん (em bé)
青|THANH|セイ|あお(い)|8|Màu xanh dương|青い (あおい - xanh), 青年 (thanh niên)
黒|HẮC|コク|くろ(い)|11|Màu đen|黒い (くろい - đen), 黒板 (bảng đen)
黄|HOÀNG|コウ, オウ|き|11|Màu vàng|黄色い (きいろい - vàng)
茶|TRÀ|チャ|—|9|Màu nâu, trà|茶色 (ちゃいろ - màu nâu)
味|VỊ|ミ|あじ|8|Hương vị|味噌汁 (みそしる - canh Miso)
飯|PHẠN|ハン|めし|12|Cơm, bữa ăn|朝ご飯 (cơm sáng), 晩ご飯 (cơm tối)
酒|TỬU|シュ|さけ|10|Rượu|お酒 (おさけ - rượu), 日本酒 (rượu Sake)
産|SẢN|サン|う(む)|11|Sản xuất, sinh đẻ|お土産 (おみやげ - quà lưu niệm), 産業 (công nghiệp)
業|NGHIỆP|ギョウ|わざ|13|Nghề nghiệp, công nghiệp|授業 (じゅぎょう - giờ học), 卒業 (tốt nghiệp)
卒|TỐT|ソツ|—|8|Tốt nghiệp|卒業 (そつぎょう - tốt nghiệp)
習|TẬP|シュウ|なら(う)|11|Học tập, luyện tập|練習 (れんしゅう - luyện tập), 習う (học)
練|LUYỆN|レン|ね(る)|14|Rèn luyện|練習 (れんしゅう - luyện tập), 訓練 (huấn luyện)
心|TÂM|シン|こころ|4|Trái tim, tấm lòng|安心 (あんしん - an tâm), 心配 (lo lắng)
配|PHỐI|ハイ|くば(る)|10|Phân phát, lo lắng|心配 (しんぱい - lo lắng), 配達 (giao hàng)
思|TƯ|シ|おも(う)|9|Suy nghĩ|思う (おもう - nghĩ), 思い出す (nhớ ra)
考|KHẢO|コウ|かんが(える)|6|Suy nghĩ, cân nhắc|考える (かんがえる - suy nghĩ), 参考 (tham khảo)
知|TRI|チ|し(る)|8|Biết, tri thức|知る (しる - biết), 知らせる (thông báo)
教|GIÁO|キョウ|おし(える)|11|Dạy học, giáo dục|教える (おしえる - dạy), 教室 (lớp học)
`;

  // Định dạng Ngữ pháp: Mẫu câu|Cấu trúc|Nghĩa|Ghi chú|Ví dụ Nhật|Dịch Việt
  const RAW_GRAMMAR_N4 = `
～んです / ～のです|Thể thông thường (なA/N + な) + んです|Là vì... / Giải thích lý do, nhấn mạnh|Dùng khi giải thích nguyên nhân hoặc hỏi xác nhận tình huống.|頭が痛いんです。|Là vì tôi bị đau đầu.
～て いただけませんか|Động từ thể て + いただけませんか|Anh/chị có thể làm V giúp tôi được không?|Cách nhờ vả lịch sự hơn ～てください.|道を教えていただけませんか。|Bạn có thể chỉ đường giúp tôi được không?
～たら いいですか|Từ nghi vấn + V-たら いいですか|Tôi nên làm V thế nào thì tốt?|Dùng để xin lời khuyên từ người khác.|どこでカメラを買ったらいいですか。|Tôi nên mua máy ảnh ở đâu thì tốt?
可能形 (Thể khả năng)|Nhóm I: u→eru | Nhóm II: ru→rareru | する→できる|Có thể làm V|Tân ngữ を thường chuyển thành が.|漢字が読めます。|Tôi có thể đọc được chữ Hán.
見えます / 聞こえます|N が 見えます / 聞こえます|Nhìn thấy / Nghe thấy (tự nhiên lọt vào mắt/tai)|Khác với 見られます/聞けます (có chủ ý).|窓から富士山が見えます。|Từ cửa sổ có thể nhìn thấy núi Phú Sĩ.
できます (Hoàn thành)|N が できます|Hoàn thành / Xong / Được xây dựng|Ngoài nghĩa 'có thể', できます còn nghĩa là 'xong'.|駅の前に新しいスーパーができました。|Trước ga vừa xây xong một siêu thị mới.
～しか + Phủ định|Danh từ/Số lượng + しか + V-ません|Chỉ... (nhấn mạnh sự ít ỏi)|Khác với だけ (đi với khẳng định).|財布に千円しかありません。|Trong ví chỉ còn vỏn vẹn 1.000 yên.
～は～が、～は～|N1 は A1 が、N2 は A2|N1 thì..., nhưng N2 thì...|Dùng trợ từ は để đối chiếu hai đối tượng.|ワインは飲みますが、ビールは飲みません。|Rượu vang thì tôi uống, nhưng bia thì không.
～し、～し|Thể thông thường + し、～し|Vừa..., lại vừa... (liệt kê nhiều lý do)|Thường dùng để khen, chê hoặc nêu nhiều nguyên nhân.|この店は安いし、美味しいし、いつも混んでいます。|Quán này vừa rẻ vừa ngon nên lúc nào cũng đông.
それで (Vì vậy / Do đó)|Lý do。それで、Kết quả。|Vì thế nên...|Liên từ nối kết quả tự nhiên từ câu trước.|道が混んでいました。それで、遅れました。|Đường đông. Vì vậy tôi đã đến muộn.
～て しまいます (Hoàn tất)|Động từ thể て + しまいます|Làm xong hoàn toàn / Lỡ làm mất|Mang 2 sắc thái: hoàn thành dứt điểm hoặc hối tiếc.|宿題を全部やってしまいました。|Tôi đã làm xong hết bài tập rồi.
～て しまいました (Hối tiếc)|Động từ thể て + しまいました|Lỡ làm mất rồi (tiếc nuối)|Văn nói rút gọn thành ～ちゃった.|電車に傘を忘れてしまいました。|Tôi lỡ để quên ô trên tàu điện mất rồi.
～て あります|Tha động từ thể て + あります|Đã được làm sẵn (trạng thái kết quả có chủ ý)|Tân ngữ đi với trợ từ が.|壁にカレンダーが掛けてあります。|Trên tường có treo sẵn một tờ lịch.
～て おきます|Động từ thể て + おきます|Làm sẵn V trước (để chuẩn bị)|Văn nói rút gọn thành ～とく.|旅行の前に切符を買っておきます。|Trước khi du lịch tôi mua sẵn vé.
意向形 (Thể ý chí) + と 思っています|V-よう + と 思っています|Tôi đang dự định sẽ làm V|Thể hiện ý định đã nung nấu từ trước.|夏休みに国へ帰ろうと思っています。|Nghỉ hè tôi định sẽ về nước.
～つもりです|V-辞書形 / V-ない + つもりです|Dự định làm V / Dự định không làm V|Quyết tâm cao hơn ～ようと思っています.|来年日本へ行くつもりです。|Năm sau tôi dự định sẽ đi Nhật.
～予定です|V-辞書形 / N の + 予定です|Theo kế hoạch / lịch trình là...|Dùng cho lịch công tác, chuyến bay, kế hoạch cố định.|飛行機は10時に着く予定です。|Máy bay dự kiến sẽ đến lúc 10 giờ.
まだ ～て いません|まだ + Động từ thể て + いません|Vẫn chưa làm V|Trả lời cho câu hỏi もう～ましたか.|銀行はまだ開いていません。|Ngân hàng vẫn chưa mở cửa.
命令形・禁止形 (Mệnh lệnh & Cấm chỉ)|V-ろ/e (Mệnh lệnh) / V-るな (Cấm chỉ)|Làm ngay! / Cấm làm!|Dùng trong biển báo, khẩu lệnh, cổ vũ thể thao.|頑張れ！／入るな！|Cố lên! / Cấm vào!
～と 読みます / ～と 書いてあります|「Chữ」は ～ と 読みます|Đọc là... / Có viết là...|Dùng hỏi cách đọc Kanji hoặc đọc biển báo.|あそこに「止まれ」と書いてあります。|Ở đằng kia có viết là 'Dừng lại'.
～と いう 意味です|「Từ」は ～ という 意味です|Có nghĩa là...|Dùng giải thích định nghĩa từ ngữ, ký hiệu.|このマークは禁煙という意味です。|Ký hiệu này có nghĩa là cấm hút thuốc.
～とおりに|V-辞書形 / V-た / N の + とおりに|Làm theo đúng như...|Làm theo hướng dẫn, bản vẽ, lời nói.|私がやったとおりにやってください。|Hãy làm theo đúng như cách tôi đã làm.
～あとで|V-た / N の + あとで|Sau khi làm V / Sau N|Ngược nghĩa với ～前に.|仕事が終わったあとで、食事に行きます。|Sau khi xong việc tôi sẽ đi ăn.
～ないで (Làm V2 mà không làm V1)|V1-ない + で、V2|Không làm V1 mà làm V2|Hai hành động cùng một chủ ngữ thực hiện.|朝ごはんを食べないで、会社へ行きました。|Tôi không ăn sáng mà đi thẳng đến công ty.
～ば (Điều kiện giả định)|Nhóm I: u→eba / Nhóm II: ru→reba / いA→ければ|Nếu... thì...|Nhấn mạnh điều kiện để vế sau xảy ra.|安ければ、買います。|Nếu rẻ thì tôi sẽ mua.
～なら|N / Thể thông thường + なら|Nếu là... thì... (đưa lời khuyên/gợi ý)|Dùng khi tiếp nhận chủ đề từ người đối diện.|日本へ行くなら、京都がいいですよ。|Nếu đi Nhật thì Kyoto rất tuyệt đấy.
～のに (Nghịch lý, trách móc)|Thể thông thường (なA/N + な) + のに|Mặc dù... thế mà lại...|Thể hiện sự bất mãn, ngạc nhiên của người nói.|約束したのに、彼は来ませんでした。|Mặc dù đã hứa thế mà anh ấy lại không đến.
～そうです (Nghe nói)|Thể thông thường + そうです|Nghe nói là... (truyền đạt thông tin)|Không chia phủ định ở đuôi そうです.|天気予報によると、明日は雪が降るそうです。|Theo dự báo thời tiết, nghe nói mai tuyết rơi.
～そうです (Trông có vẻ)|V-ます / A(bỏ い/な) + そうです|Trông có vẻ sắp... / Có vẻ...|Phán đoán qua vẻ bề ngoài (いい→よさそう).|今にも雨が降りそうです。|Trời trông có vẻ sắp mưa đến nơi rồi.
～て みます|Động từ thể て + みます|Làm thử V xem sao|Thử trải nghiệm một việc gì đó.|この靴を履いてみてもいいですか。|Tôi đi thử đôi giày này có được không?
～く します / ～に します|いA(bỏ い)く / なA・N に します|Làm cho trở nên... (tác động có chủ ý)|Khác với なります (tự nhiên biến đổi).|音を大きくしてください。|Hãy vặn âm thanh to lên.
～に します (Chọn lựa)|Danh từ + に します|Tôi chọn... / Quyết định lấy...|Dùng khi gọi món, chọn đồ.|飲み物はコーヒーにします。|Đồ uống thì tôi chọn cà phê.
～かも しれません|Thể thông thường + かもしれません|Có lẽ là... / Biết đâu chừng...|Xác suất thấp hơn でしょう (khoảng 30-50%).|明日は雨かもしれません。|Ngày mai có lẽ trời sẽ mưa.
受身形 (Thể bị động)|Nhóm I: u→areru / Nhóm II: ru→rareru|Bị / Được làm V|Tác nhân gây ra hành động đi với trợ từ に.|私は母に叱られました。|Tôi đã bị mẹ mắng.
～によって (Bị động sáng tạo)|Tác giả に よって V-られました|Được sáng tạo/viết/xây bởi ai|Dùng cho các phát minh, tác phẩm nghệ thuật, kiến trúc.|この本は夏目漱石によって書かれました。|Cuốn sách này được viết bởi Natsume Soseki.
V-辞書形 + のが 好きです/上手です|Thể thông thường + の + が/を/に|Việc làm V thì...|Danh từ hóa mệnh đề bằng trợ từ の.|私は絵を描くのが好きです。|Tôi thích việc vẽ tranh.
V-辞書形 + のを 忘れました|Thể thông thường + のを 忘れました|Quên mất việc làm V|Dùng の sau động từ trước 忘れる.|牛乳を買うのを忘れました。|Tôi quên mất việc mua sữa.
～ように (Mục đích)|V-辞書形 / V-ない + ように|Để mà / Sao cho...|Động từ trước ように thường là thể khả năng hoặc phủ định.|忘れないように、メモします。|Để không quên, tôi ghi chú lại.
～ように なります|V-辞書形 / V-ない + ように なります|Trở nên có thể / Đã bắt đầu biết làm V|Diễn tả sự thay đổi năng lực hoặc thói quen.|日本語が話せるようになりました。|Tôi đã có thể nói được tiếng Nhật rồi.
～ように します|V-辞書形 / V-ない + ように します|Cố gắng / Tạo thói quen làm V|Thể hiện nỗ lực duy trì thói quen tốt.|毎日運動するようにしています。|Tôi đang cố gắng tập thể dục mỗi ngày.
使役形 (Thể sai khiến)|Nhóm I: u→aseru / Nhóm II: ru→saseru|Bắt / Cho phép ai làm V|Người bị sai khiến đi với に (tha động từ) hoặc を (tự động từ).|部長は私を出張させます。|Trưởng phòng cử tôi đi công tác.
～させて いただけませんか|V-させて いただけませんか|Xin hãy cho phép tôi làm V được không?|Cách xin phép cực kỳ lịch sự trong công việc.|早退させていただけませんか。|Xin phép cho tôi về sớm được không ạ?
使役受身形 (Sai khiến bị động)|V-させられる (Nhóm I rút gọn: ～される)|Bị bắt phải làm V|Thể hiện sự miễn cưỡng, bị ép buộc.|子供の時、嫌いな野菜を食べさせられました。|Hồi nhỏ tôi bị bắt ăn rau mà tôi ghét.
尊敬語: お + V-ます + に なります|お + V-ます(bỏ ます) + に なります|Ngài làm V (Kính ngữ)|Nâng cao hành động của bề trên, khách hàng.|社長はもうお帰りになりました。|Giám đốc đã về rồi ạ.
尊敬語: 特別な動詞 (Kính ngữ đặc biệt)|いらっしゃる / おっしゃる / 召し上がる / ご覧になる|Đi-đến-ở / Nói / Ăn-uống / Xem|Học thuộc lòng các động từ kính ngữ đặc biệt.|先生は明日学校にいらっしゃいます。|Ngày mai thầy giáo sẽ đến trường.
謙譲語: お + V-ます + します|お + V-ます(bỏ ます) + します|Tôi xin phép làm V cho ngài (Khiêm nhường ngữ)|Hạ mình để tỏ lòng tôn kính đối phương.|お荷物をお持ちします。|Để tôi xách hành lý giúp ngài ạ.
謙譲語: 特別な動詞 (Khiêm nhường ngữ đặc biệt)|参る / 申す / いたす / 拝見する / 伺う|Đi-đến / Nói / Làm / Xem / Hỏi-thăm|Dùng cho hành động của bản thân hoặc người nhà mình.|私はベトナムから参りました。|Tôi đến từ Việt Nam ạ.
～ございます / ～で ございます|Kính ngữ lịch sự của あります / です|Có / Là (Dùng trong dịch vụ, lễ tân)|Rất hay gặp ở nhà hàng, khách sạn, nhà ga.|お釣りでございます。|Đây là tiền thừa của quý khách ạ.
～て すみませんでした|V-て / V-なくて + すみませんでした|Xin lỗi vì đã / đã không làm V|Lời xin lỗi chân thành nêu rõ lý do.|遅れてすみませんでした。|Xin lỗi vì tôi đã đến muộn.
～おかげで|Thể thông thường (なAな/Nの) + おかげで|Nhờ có... mà... (kết quả tốt)|Bày tỏ lòng biết ơn về nguyên nhân tốt đẹp.|先生のおかげで、試験に合格しました。|Nhờ có thầy giáo mà tôi đã đỗ kỳ thi.
～せいで|Thể thông thường (なAな/Nの) + せいで|Tại vì... mà... (kết quả xấu)|Đổ lỗi cho nguyên nhân gây ra hậu quả không mong muốn.|雨のせいで、試合が中止になりました。|Tại vì trời mưa nên trận đấu bị hủy.
～はずです|Thể thông thường (なAな/Nの) + はずです|Chắc chắn là... (suy luận có căn cứ logic)|Phủ định: ～はずがありません (không đời nào).|彼はもう着いたはずです。|Anh ấy chắc chắn là đã đến nơi rồi.
～らしいです|Thể thông thường + らしいです|Hình như là... / Nghe đồn là...|Suy đoán dựa trên thông tin nghe được hoặc dấu hiệu khách quan.|あの店は美味しいらしいです。|Nghe nói quán kia ngon lắm.
～みたいです|V / いA / なA / N + みたいです|Trông giống như là... / Hình như là...|Văn nói tự nhiên hơn ようです.|雨が降ったみたいです。|Hình như trời vừa mới mưa xong.
～ばかり (Toàn là / Vừa mới)|N ばかり / V-た ばかり|Toàn là N / Vừa mới làm V|V-た ばかり nhấn mạnh cảm giác mới mẻ của người nói.|弟は毎日ゲームばかりしています。|Em trai tôi ngày nào cũng toàn chơi game.
～ところだ (Sắp / Đang / Vừa mới)|V-る / V-ている / V-た + ところだ|Sắp sửa / Đang đúng lúc / Vừa mới xong|Chỉ thời điểm chính xác của hành động.|今から昼ごはんを食べるところです。|Bây giờ tôi đúng lúc sắp ăn cơm trưa.
～ながら (Mặc dù)|V-ます / いA / なA / N + ながら|Mặc dù... nhưng vẫn...|Mang sắc thái trang trọng hơn のに.|狭いながらも、楽しい我が家です。|Dù chật hẹp nhưng vẫn là mái ấm vui vẻ.
～て ばかり います|Động từ thể て + ばかり います|Suốt ngày chỉ toàn làm V|Mang hàm ý phê bình thói quen xấu.|彼は寝てばかりいます。|Anh ta suốt ngày chỉ toàn ngủ.
～うちに|V-辞書形 / V-ない / A / Nの + うちに|Trong lúc... (tranh thủ trước khi thay đổi)|Làm việc gì đó trước khi trạng thái hiện tại qua đi.|温かいうちに、食べてください。|Hãy ăn trong lúc còn nóng nhé.
～まま|V-た / N の + まま|Cứ giữ nguyên trạng thái...|Làm hành động khác mà không thay đổi trạng thái cũ.|テレビをつけたまま、寝てしまいました。|Tôi cứ để nguyên tivi bật như thế rồi ngủ quên mất.
～なくても かまいません|V-なくても かまいません|Không làm V cũng không sao|Lịch sự hơn ～なくてもいいです.|靴を脱がなくてもかまいません。|Không cởi giày cũng không sao ạ.
～て ほしい|Động từ thể て + ほしい|Tôi muốn ai đó làm V|Người được mong muốn làm đi với trợ từ に.|あなたに手伝ってほしいです。|Tôi muốn bạn giúp đỡ tôi.
～ように 言う / 伝える|V-辞書形 / V-ない + ように 言う|Nhắn / Bảo ai đó hãy làm V|Chuyển tiếp lời nhắn nhủ, mệnh lệnh gián tiếp.|部長に電話するように伝えてください。|Hãy nhắn lại là gọi điện cho trưởng phòng nhé.
～かどうか|Thể thông thường + かどうか|Có... hay không|Lồng câu hỏi Yes/No vào giữa câu.|彼が来るかどうかわかりません。|Tôi không biết anh ấy có đến hay không.
Từ nghi vấn + か (Câu hỏi lồng)|Từ nghi vấn + Thể thông thường + か|...cái gì / ở đâu / khi nào...|Lồng câu hỏi có từ nghi vấn vào mệnh đề.|どこで会うか決めていません。|Tôi vẫn chưa quyết định sẽ gặp ở đâu.
～て よかった|V-て / V-なくて + よかった|May quá vì đã / đã không làm V|Bày tỏ sự nhẹ nhõm, hài lòng với kết quả.|日本へ来て本当によかったです。|Được đến Nhật thật sự là may quá.
～に 違いありません|Thể thông thường + に 違いありません|Chắc chắn không sai vào đâu được|Mức độ khẳng định chắc chắn cao hơn はずです.|鍵がない。家に忘れたに違いありません。|Không thấy chìa khóa. Chắc chắn là quên ở nhà rồi.
～に 気がつく|Danh từ + に 気がつく|Nhận ra / Phát hiện ra...|Trợ từ đi với 気がつく luôn là に.|財布を落としたことに気がつきました。|Tôi chợt nhận ra là mình đã làm rơi ví.
～を 始める / ～を 続ける / ～を 終わる|V-ます(bỏ ます) + 始める/続ける/終わる|Bắt đầu / Tiếp tục / Kết thúc làm V|Gắn trực tiếp vào gốc động từ thể ます.|本を読み終わりました。|Tôi đã đọc xong quyển sách rồi.
～やすい / ～にくい (N4 mở rộng)|V-ます(bỏ ます) + やすい / にくい|Dễ... / Khó... (tính chất sự vật)|VD: 壊れやすい (dễ vỡ), 覚えにくい (khó nhớ).|このコップはガラスですから、割れやすいです。|Cái cốc này bằng thủy tinh nên dễ vỡ.
～がる (Cảm xúc ngôi thứ 3)|いA(bỏ い) / なA + がる|Có vẻ / Tỏ ra (buồn, vui, sợ, muốn)|Dùng miêu tả cảm xúc của người khác qua biểu hiện.|子供が新しいおもちゃを欲しがっています。|Đứa trẻ đang tỏ ra muốn có đồ chơi mới.
～て いく / ～て くる|Động từ thể て + いく / くる|Đi rồi quay lại / Bắt đầu biến đổi|VD: 寒くなってきました (Trời bắt đầu lạnh lên rồi).|ちょっとコーヒーを買ってきます。|Tôi đi mua chút cà phê rồi quay lại ngay.
～お陰で vs ～せいで (So sánh)|Nguyên nhân + おかげで (tốt) / せいで (xấu)|Nhờ có... vs Tại vì...|Cặp ngữ pháp hay xuất hiện trong đề thi N4.|天気のおかげで、いい写真が撮れました。|Nhờ thời tiết đẹp nên tôi chụp được ảnh đẹp.
～ば ～ほど|V-ば V-るほど / A-ければ A-いほど|Càng... càng...|Diễn tả sự biến đổi tỷ lệ thuận.|日本語は勉強すればするほど面白くなります。|Tiếng Nhật càng học càng thấy thú vị.
～と したら / ～と すれば|Thể thông thường + としたら|Giả sử nếu... thì...|Đặt ra một giả thiết khó xảy ra hoặc thuần túy giả định.|宝くじが当たったとしたら、何をしますか。|Giả sử nếu trúng số thì bạn sẽ làm gì?
～に よると|Nguồn thông tin + に よると|Theo như... (nguồn tin)|Thường kết thúc câu bằng ～そうです hoặc ～ということです.|ニュースによると、台風が来るそうです。|Theo tin tức thì nghe nói bão sắp tới.
～という ことだ|Thể thông thường + ということだ|Nghe nói là / Có nghĩa là...|Dùng truyền đạt thông tin trang trọng hơn そうです.|来月から給料が上がるということです。|Nghe nói từ tháng sau lương sẽ tăng.
～て ばかり いられない|Động từ thể て + ばかり いられない|Không thể cứ mãi làm V được|Thể hiện sự thôi thúc phải hành động.|試験が近いので、遊んでばかりいられません。|Kỳ thi sắp đến rồi nên không thể cứ chơi mãi được.
～はずが ない|Thể thông thường (なAな/Nの) + はずがない|Không đời nào có chuyện...|Phủ định hoàn toàn khả năng xảy ra.|真面目な彼が嘘をつくはずがありません。|Người nghiêm túc như anh ấy không đời nào nói dối.
～て くださる (Kính ngữ của てくれる)|Người は 私に V-て くださる|Ngài làm V cho tôi|Dùng khi người giúp mình là thầy cô, cấp trên.|先生が推薦状を書いてくださいました。|Thầy giáo đã viết thư giới thiệu cho tôi.
～て いただく (Khiêm nhường của てもらう)|私は 人に V-て いただく|Tôi được ngài làm V cho|Cấu trúc lịch sự cao trong giao tiếp công sở.|先輩に資料をチェックしていただきました。|Tôi đã được tiền bối kiểm tra tài liệu giúp.
～て さしあげる|私は 人に V-て さしあげる|Tôi xin làm V cho ngài|Khiêm nhường ngữ của ～てあげる.|荷物を持ってさしあげました。|Tôi đã xách hành lý giúp ngài ấy.
～に 比べて|Danh từ + に 比べて|So với N thì...|Dùng so sánh hai đối tượng rõ rệt.|去年と比べて、今年は暑いです。|So với năm ngoái thì năm nay nóng hơn.
～に 対して|Danh từ + に 対して|Đối với N...|Chỉ thái độ, hành động hướng tới đối tượng.|お客様に対して丁寧な言葉を使います。|Sử dụng lời lẽ lịch sự đối với khách hàng.
～に ついて|Danh từ + に ついて|Về vấn đề N...|Dùng khi nói, viết, suy nghĩ về một chủ đề.|日本の文化について研究しています。|Tôi đang nghiên cứu về văn hóa Nhật Bản.
～の ために (Mục đích / Lợi ích)|V-辞書形 / N の + ために|Vì lợi ích của... / Để thực hiện...|Khác với ように (dùng với động từ không ý chí).|家族のために一生懸命働きます。|Tôi làm việc chăm chỉ vì gia đình.
～の ために (Nguyên nhân trang trọng)|V / A / N + ために|Vì nguyên nhân... (trang trọng)|Hay dùng trong thông báo, tin tức (VD: 事故のために).|台風のために電車が止まりました。|Vì bão nên tàu điện đã ngừng chạy.
～ように なる vs ～ことに なる|ように (tự nhiên/năng lực) vs ことに (quyết định)|Trở nên vs Được quyết định là|Phân biệt trọng điểm trong đề thi JLPT N4.|来月日本へ出張することになりました。|Đã quyết định là tháng sau tôi sẽ đi công tác Nhật.
～ことに する|V-辞書形 / V-ない + ことに する|Tôi quyết định sẽ làm V|Quyết định mang tính chủ quan của người nói.|健康のために毎日走ることにしました。|Vì sức khỏe tôi đã quyết định mỗi ngày chạy bộ.
～ことに している|V-辞書形 / V-ない + ことに している|Tôi giữ thói quen / nguyên tắc là...|Thói quen đã duy trì đều đặn từ trước đến nay.|寝る前に必ず歯を磨くことにしています。|Tôi luôn giữ nguyên tắc đánh răng trước khi ngủ.
～て しまう vs ～て おく|しまう (xong hẳn/lỡ) vs おく (chuẩn bị sẵn)|Hoàn tất dứt điểm vs Chuẩn bị trước|Hai trợ động từ xuất hiện tần suất cao nhất N4.|会議の前に資料をコピーしておきます。|Trước cuộc họp tôi photo sẵn tài liệu.
～そう (Trông có vẻ) + に / な|V-ます/A + そうに V / そうな N|Một cách có vẻ... / N trông có vẻ...|Chia như tính từ đuôi な khi bổ nghĩa.|子供たちが楽しそうに遊んでいます。|Bọn trẻ đang vui chơi một cách rất vui vẻ.
～がる vs ～たい|たい (ngôi 1) vs たがる (ngôi 3)|Tôi muốn vs Anh ấy/Cô ấy muốn|Không dùng たい trực tiếp cho ngôi thứ 3.|母は温泉に行きたがっています。|Mẹ tôi đang muốn đi suối nước nóng.
～ばかり でなく|Thể thông thường + ばかりでなく|Không chỉ... mà còn...|Tương đương ～だけでなく.|彼は英語ばかりでなく、日本語も話せます。|Anh ấy không chỉ tiếng Anh mà còn nói được tiếng Nhật.
～と 同時に|V-辞書形 / N の + と 同時に|Đồng thời với lúc...|Hai sự việc xảy ra cùng một thời điểm.|ベルが鳴ると同時に、教室を出ました。|Đồng thời với tiếng chuông reo, tôi rời lớp học.
～を 中心に|Danh từ + を 中心に|Lấy N làm trung tâm / chủ yếu là N|Dùng chỉ trọng tâm của hoạt động, khu vực.|若者を中心にこの歌が人気です。|Bài hát này nổi tiếng chủ yếu trong giới trẻ.
～に よって (Tùy thuộc vào)|Danh từ + に よって|Tùy thuộc vào N mà khác nhau|Diễn tả sự đa dạng tùy theo từng trường hợp.|国によって習慣が違います。|Tùy theo từng nước mà phong tục khác nhau.
～か ～ないかの うちに|V-辞書形 + か V-ないかの うちに|Vừa mới... thì đã...|Hai hành động xảy ra gần như nối tiếp tức thì.|家に帰るか帰らないかのうちに、雨が降り出した。|Vừa mới về đến nhà thì trời đổ mưa.
～た ばかり vs ～た ところ|ばかり (cảm giác mới) vs ところ (thời điểm thực tế)|Mới làm gần đây vs Vừa mới xong tức thì|Tôi mới vào công ty tháng trước dùng ばかり.|先月この会社に入ったばかりです。|Tôi mới vào công ty này tháng trước thôi.
Tổng hợp Kính ngữ & Khiêm nhường ngữ N4|尊敬語 (nâng người) / 謙譲語 (hạ mình) / 丁寧語|Hệ thống kính ngữ chuẩn giao tiếp Nhật|Trọng tâm của phần đọc hiểu và hội thoại N4.|お名前をおっしゃってください。|Xin quý khách vui lòng cho biết quý danh ạ.
`;

  const kanjiOut = [];
  RAW_KANJI_N4.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 6 && p[0]) {
      kanjiOut.push({
        id: `kanji_n4_${i + 1}`,
        level: 'N4',
        char: p[0],
        hanViet: p[1] || '',
        on: p[2] || '',
        kun: p[3] || '',
        strokes: Number(p[4]) || 0,
        meaning: p[5] || '',
        example: p[6] || ''
      });
    }
  });

  const grammarOut = [];
  RAW_GRAMMAR_N4.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 3 && p[0]) {
      grammarOut.push({
        id: `gram_n4_${i + 1}`,
        level: 'N4',
        pattern: p[0],
        structure: p[1] || '',
        meaning: p[2] || '',
        note: p[3] || '',
        exampleJp: p[4] || '',
        exampleVi: p[5] || ''
      });
    }
  });

  win.EXTERNAL_KANJI = (win.EXTERNAL_KANJI || []).concat(kanjiOut);
  win.EXTERNAL_GRAMMAR = (win.EXTERNAL_GRAMMAR || []).concat(grammarOut);
})(typeof window !== 'undefined' ? window : globalThis);