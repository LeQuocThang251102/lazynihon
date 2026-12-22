// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N5: KANJI (105) & NGỮ PHÁP (80)
// Định dạng bảng nén thống nhất — Nạp trực tiếp hoặc đặt cùng thư mục index.html
// ============================================================================
(function (win) {
  // Định dạng Kanji: Chữ|Hán Việt|On|Kun|Số nét|Nghĩa|Ví dụ
  const RAW_KANJI_N5 = `
一|NHẤT|イチ, イツ|ひと(つ)|1|Số 1, một|一つ (ひとつ - một cái), 一月 (いちがつ - tháng 1)
二|NHỊ|ニ|ふた(つ)|2|Số 2, hai|二つ (ふたつ - hai cái), 二月 (にがつ - tháng 2)
三|TAM|サン|みっ(つ)|3|Số 3, ba|三つ (みっつ - ba cái), 三月 (さんがつ - tháng 3)
四|TỨ|シ|よっ(つ), よん|5|Số 4, bốn|四つ (よっつ - bốn cái), 四月 (しがつ - tháng 4)
五|NGŨ|ゴ|いつ(つ)|4|Số 5, năm|五つ (いつつ - năm cái), 五月 (ごがつ - tháng 5)
六|LỤC|ロク|むっ(つ)|4|Số 6, sáu|六つ (むっつ - sáu cái), 六月 (ろくがつ - tháng 6)
七|THẤT|シチ|なな(つ)|2|Số 7, bảy|七つ (ななつ - bảy cái), 七月 (しちがつ - tháng 7)
八|BÁT|ハチ|やっ(つ)|2|Số 8, tám|八つ (やっつ - tám cái), 八月 (はちがつ - tháng 8)
九|CỬU|キュウ, ク|ここの(つ)|2|Số 9, chín|九つ (ここのつ - chín cái), 九月 (くがつ - tháng 9)
十|THẬP|ジュウ|とお|2|Số 10, mười|十日 (とおか - mùng 10), 十月 (じゅうがつ - tháng 10)
百|BÁCH|ヒャク|—|6|Một trăm|三百 (さんびゃく - 300), 百円 (ひゃくえん - 100 yên)
千|THIÊN|セン|ち|3|Một nghìn|三千 (さんぜん - 3000), 千円 (せんえん - 1000 yên)
万|VẠN|マン, バン|—|3|Mười nghìn (1 vạn)|一万円 (いちまんえん - 10,000 yên)
円|VIÊN|エン|まる(い)|4|Đồng Yên, hình tròn|百円 (ひゃくえん - 100 yên), 円い (まるい - tròn)
日|NHẬT|ニチ, ジツ|ひ, か|4|Ngày, mặt trời, Nhật Bản|日本 (にほん - Nhật Bản), 日曜日 (にちようび - Chủ nhật)
月|NGUYỆT|ゲツ, ガツ|つき|4|Tháng, mặt trăng|月曜日 (げつようび - Thứ 2), 一月 (いちがつ - tháng 1)
火|HỎA|カ|ひ|4|Lửa, thứ Ba|火曜日 (かようび - Thứ 3), 火事 (かじ - hỏa hoạn)
水|THỦY|スイ|みず|4|Nước, thứ Tư|水曜日 (すいようび - Thứ 4), お水 (おみず - nước)
木|MỘC|モク, ボク|き|4|Cây, gỗ, thứ Năm|木曜日 (もくようび - Thứ 5), 木 (き - cây)
金|KIM|キン, コン|かね|8|Tiền, vàng, thứ Sáu|金曜日 (きんようび - Thứ 6), お金 (おかね - tiền)
土|THỔ|ド, ト|つち|3|Đất, thứ Bảy|土曜日 (どようび - Thứ 7), 土地 (とち - đất đai)
年|NIÊN|ネン|とし|6|Năm, tuổi|今年 (ことし - năm nay), 去年 (きょねん - năm ngoái)
週|CHU|シュウ|—|11|Tuần lễ|今週 (こんしゅう - tuần này), 来週 (らいしゅう - tuần sau)
時|THỜI|ジ|とき|10|Giờ, thời gian|時間 (じかん - thời gian), 何時 (なんじ - mấy giờ)
分|PHÂN|フン, ブン|わ(かる)|4|Phút, hiểu, chia|五分 (ごふん - 5 phút), 分かる (わかる - hiểu)
半|BÁN|ハン|なか(ば)|5|Một nửa, rưỡi|一時半 (いちじはん - 1 giờ rưỡi), 半分 (はんぶん - một nửa)
今|KIM|コン, キン|いま|4|Bây giờ, hiện tại|今 (いま - bây giờ), 今日 (きょう - hôm nay)
午|NGỌ|ゴ|—|4|Buổi trưa, chính ngọ|午前 (ごぜん - buổi sáng), 午後 (ごご - buổi chiều)
前|TIỀN|ゼン|まえ|9|Trước, phía trước|名前 (なまえ - tên), 駅のまえ (trước nhà ga)
後|HẬU|ゴ, コウ|あと, うし(ろ)|9|Sau, phía sau|後ろ (うしろ - phía sau), 後で (あとで - sau đó)
朝|TRIỀU|チョウ|あさ|12|Buổi sáng|今朝 (けさ - sáng nay), 朝ごはん (bữa sáng)
昼|TRÚ|チュウ|ひる|9|Buổi trưa|昼ごはん (ひるごはん - bữa trưa), 昼休み (nghỉ trưa)
夜|DẠ|ヤ|よる, よ|8|Buổi tối, đêm|今夜 (こんや - tối nay), 夜 (よる - ban đêm)
上|THƯỢNG|ジョウ|うえ, あ(がる)|3|Trên, phía trên, lên|机の上 (trên bàn), 上手 (じょうず - giỏi)
下|HẠ|カ, ゲ|した, さ(がる)|3|Dưới, phía dưới, xuống|地下鉄 (ちかてつ - tàu điện ngầm), 下手 (へた - kém)
左|TẢ|サ|ひだり|5|Bên trái|左手 (ひだりて - tay trái), 左側 (ひだりがわ - bên trái)
右|HỮU|ウ, ユウ|みぎ|5|Bên phải|右手 (みぎて - tay phải), 右側 (みぎがわ - bên phải)
中|TRUNG|チュウ|なか|4|Bên trong, ở giữa|部屋の中 (trong phòng), 中国 (ちゅうごく - Trung Quốc)
外|NGOẠI|ガイ, ゲ|そと, ほか|5|Bên ngoài|外国 (がいこく - nước ngoài), 外 (そと - bên ngoài)
東|ĐÔNG|トウ|ひがし|8|Hướng Đông|東京 (とうきょう - Tokyo), 東口 (cửa Đông)
西|TÂY|セイ, サイ|にし|6|Hướng Tây|西口 (にしぐち - cửa Tây), 関西 (かんさい - Kansai)
南|NAM|ナン|みなみ|9|Hướng Nam|南口 (みなみぐち - cửa Nam), 東南アジア (Đông Nam Á)
北|BẮC|ホク|きた|5|Hướng Bắc|北海道 (ほっかいどう - Hokkaido), 北口 (cửa Bắc)
国|QUỐC|コク|くに|8|Đất nước, quốc gia|外国 (がいこく - nước ngoài), 国 (くに - đất nước)
京|KINH|キョウ, ケイ|—|8|Kinh đô|東京 (とうきょう - Tokyo), 京都 (きょうと - Kyoto)
社|XÃ|シャ|やしろ|7|Công ty, xã hội, đền|会社 (かいしゃ - công ty), 社員 (しゃいん - nhân viên)
店|ĐIẾM|テン|みせ|8|Cửa hàng, tiệm|店員 (てんいん - nhân viên cửa hàng), 店 (みせ - cửa hàng)
駅|DỊCH|エキ|—|14|Nhà ga|駅前 (えきまえ - trước ga), 東京駅 (ga Tokyo)
道|ĐẠO|ドウ|みち|12|Con đường, đạo|道路 (どうろ - đường lộ), 柔道 (じゅうどう - Judo)
校|HIỆU|コウ|—|10|Trường học|学校 (がっこう - trường học), 高校 (こうこう - cấp 3)
学|HỌC|ガク|まな(ぶ)|8|Học tập, khoa học|学生 (がくせい - học sinh), 大学 (だいがく - đại học)
生|SINH|セイ, ショウ|い(きる), う(まれる)|5|Sống, sinh ra, học sinh|先生 (せんせい - giáo viên), 誕生日 (sinh nhật)
先|TIÊN|セン|さき|6|Trước, tiên sinh|先週 (せんしゅう - tuần trước), 先生 (せんせい - thầy cô)
人|NHÂN|ジン, ニン|ひと|2|Người|日本人 (にほんじん - người Nhật), 三人 (さんにん - 3 người)
男|NAM|ダン, ナン|おとこ|7|Đàn ông, nam giới|男の人 (おとこのひと - đàn ông), 男子 (だんし - nam sinh)
女|NỮ|ジョ, ニョ|おんな|3|Phụ nữ, nữ giới|女の人 (おんなのひと - phụ nữ), 女子 (じょし - nữ sinh)
父|PHỤ|フ|ちち|4|Bố, cha|お父さん (おとうさん - bố), 父母 (ふぼ - cha mẹ)
母|MẪU|ボ|はは|5|Mẹ|お母さん (おかあさん - mẹ), 母国 (ぼこく - mẫu quốc)
子|TỬ|シ, ス|こ|3|Con cái, trẻ em|子ども (こども - trẻ em), 女の子 (bé gái)
友|HỮU|ユウ|とも|4|Bạn bè|友達 (ともだち - bạn bè), 親友 (しんゆう - bạn thân)
目|MỤC|モク|め|5|Con mắt, mục|目 (め - mắt), 一日目 (いちにちめ - ngày thứ nhất)
耳|NHĨ|ジ|みみ|6|Cái tai|耳 (みみ - tai), 耳鼻科 (じびか - khoa tai mũi họng)
口|KHẨU|コウ, ク|くち|3|Cái miệng, cửa ra vào|入口 (いりぐち - lối vào), 出口 (でぐち - lối ra)
手|THỦ|シュ|て|4|Bàn tay|手紙 (てがみ - bức thư), 上手 (じょうず - giỏi)
足|TÚC|ソク|あし, た(りる)|7|Bàn chân, đủ|足 (あし - chân), 足りる (たりる - đủ)
山|SƠN|サン|やま|3|Ngọn núi|富士山 (ふじさん - núi Phú Sĩ), 山 (やま - núi)
川|XUYÊN|セン|かわ|3|Dòng sông|川 (かわ - sông), 山川 (やまかわ - núi sông)
田|ĐIỀN|デン|た|5|Ruộng lúa|田んぼ (たんぼ - ruộng), 田中 (たなか - họ Tanaka)
天|THIÊN|テン|あめ, あま|4|Trời, thiên đường|天気 (てんき - thời tiết), 天国 (てんごく - thiên đường)
気|KHÍ|キ, ケ|—|6|Khí, tinh thần, tâm trạng|元気 (げんき - khỏe mạnh), 電気 (でんき - điện)
雨|VŨ|ウ|あめ|8|Cơn mưa|大雨 (おおあめ - mưa to), 雨 (あめ - mưa)
花|HOA|カ|はな|7|Bông hoa|花見 (はなみ - ngắm hoa), 花火 (はなび - pháo hoa)
草|THẢO|ソウ|くさ|9|Cỏ|草 (くさ - cỏ), 雑草 (ざっそう - cỏ dại)
林|LÂM|リン|はやし|8|Rừng thưa|林 (はやし - rừng thưa), 森林 (しんりん - rừng rậm)
森|SÂM|シン|もり|12|Rừng rậm|森 (もり - rừng), 青森 (あおもり - tỉnh Aomori)
空|KHÔNG|クウ|そら, あ(く)|8|Bầu trời, trống rỗng|空港 (くうこう - sân bay), 空気 (くうき - không khí)
電|ĐIỆN|デン|—|13|Điện|電車 (でんしゃ - tàu điện), 電話 (でんわ - điện thoại)
車|XA|シャ|くるま|7|Xe cộ, ô tô|自動車 (じどうしゃ - ô tô), 車 (くるま - xe)
見|KIẾN|ケン|み(る)|7|Nhìn, xem|見る (みる - xem), 見学 (けんがく - tham quan)
聞|VĂN|ブン, モン|き(く)|14|Nghe, hỏi|聞く (きく - nghe/hỏi), 新聞 (しんぶん - báo chí)
行|HÀNH|コウ, ギョウ|い(く), おこな(う)|6|Đi, tổ chức|行く (いく - đi), 銀行 (ぎんこう - ngân hàng)
来|LAI|ライ|く(る)|7|Đến, tương lai|来る (くる - đến), 来年 (らいねん - năm sau)
帰|QUY|キ|かえ(る)|10|Trở về|帰る (かえる - về nhà), 帰国 (きこく - về nước)
食|THỰC|ショク|た(べる)|9|Ăn, thực phẩm|食べる (たべる - ăn), 食堂 (しょくどう - nhà ăn)
飲|ẨM|イン|の(む)|12|Uống|飲む (のむ - uống), 飲み物 (のみもの - đồ uống)
買|MÃI|バイ|か(う)|12|Mua|買い物 (かいもの - mua sắm), 買う (かう - mua)
読|ĐỘC|ドク|よ(む)|14|Đọc|読書 (どくしょ - đọc sách), 読む (よむ - đọc)
書|THƯ|ショ|か(く)|10|Viết, sách|辞書 (じしょ - từ điển), 書く (かく - viết)
話|THOẠI|ワ|はな(す), はなし|13|Nói chuyện, câu chuyện|電話 (でんわ - điện thoại), 話す (はなす - nói)
語|NGỮ|ゴ|かた(る)|14|Ngôn ngữ, từ ngữ|日本語 (にほんご - tiếng Nhật), 英語 (えいご - tiếng Anh)
言|NGÔN|ゲン, ゴン|い(う)|7|Nói, lời nói|言う (いう - nói), 言葉 (ことば - từ vựng)
立|LẬP|リツ|た(つ)|5|Đứng, thành lập|立つ (たつ - đứng), 国立 (こくりつ - quốc lập)
休|HƯU|キュウ|やす(む)|6|Nghỉ ngơi|休み (やすみ - ngày nghỉ), 休日 (きゅうじつ - ngày lễ)
入|NHẬP|ニュウ|はい(る), い(れる)|2|Vào, cho vào|入る (はいる - vào), 入口 (いりぐち - lối vào)
出|XUẤT|シュツ|で(る), だ(す)|5|Ra, lấy ra|出る (でる - ra), 出口 (でぐち - lối ra)
大|ĐẠI|ダイ, タイ|おお(きい)|3|To, lớn|大きい (おおきい - to), 大学 (だいがく - đại học)
小|TIỂU|ショウ|ちい(さい)|3|Nhỏ, bé|小さい (ちいさい - nhỏ), 小学校 (tiểu học)
高|CAO|コウ|たか(い)|10|Cao, đắt|高い (たかい - cao/đắt), 高校 (こうこう - THPT)
安|AN|アン|やす(い)|6|Rẻ, an tâm|安い (やすい - rẻ), 安心 (あんしん - yên tâm)
新|TÂN|シン|あたら(しい)|13|Mới|新しい (あたらしい - mới), 新聞 (しんぶん - báo)
古|CỔ|コ|ふる(い)|5|Cũ, cổ|古い (ふるい - cũ), 中古 (ちゅうこ - đồ cũ)
長|TRƯỜNG|チョウ|なが(い)|8|Dài, trưởng|長い (ながい - dài), 社長 (しゃちょう - giám đốc)
白|BẠCH|ハク|しろ(い)|5|Màu trắng|白い (しろい - trắng), 白鳥 (はくちょう - thiên nga)
多|ĐA|タ|おお(い)|6|Nhiều|多い (おおい - nhiều), 多分 (たぶん - có lẽ)
少|THIỂU|ショウ|すく(ない), すこ(し)|4|Ít, một chút|少ない (すくない - ít), 少し (すこし - một chút)
`;

  // Định dạng Ngữ pháp: Mẫu câu|Cấu trúc|Nghĩa|Ghi chú|Ví dụ Nhật|Dịch Việt
  const RAW_GRAMMAR_N5 = `
～は～です|N1 は N2 です|N1 là N2 (câu khẳng định lịch sự)|Trợ từ は đọc là 'wa'.|私は学生です。|Tôi là học sinh.
～ではありません|N1 は N2 ではありません|N1 không phải là N2|Văn nói thân mật dùng じゃありません.|私は先生ではありません。|Tôi không phải là giáo viên.
～か (Câu hỏi)|Câu trần thuật + か|Phải không? / À? (câu nghi vấn)|Không cần dấu chấm hỏi khi viết chuẩn tiếng Nhật.|お名前は何ですか。|Tên bạn là gì?
～も|N1 も N2 です|N1 cũng là N2|Thay thế cho は khi có sự tương đồng.|私もベトナム人です。|Tôi cũng là người Việt Nam.
～の (Sở hữu/Thuộc về)|N1 の N2|N2 của N1 / N2 thuộc N1|N1 bổ nghĩa cho N2 đứng sau.|これは私の本です。|Đây là quyển sách của tôi.
これ / それ / あれ|これ/それ/あれ は N です|Cái này / Cái đó / Cái kia là N|Dùng độc lập thay cho danh từ chỉ vật.|それは何ですか。|Cái đó là cái gì vậy?
この / その / あの|この/その/あの + N|N này / N đó / N kia|Bắt buộc phải có danh từ đi liền phía sau.|この傘は私のです。|Cái ô này là của tôi.
ここ / そこ / あそこ|ここ/そこ/あそこ は Địa điểm です|Chỗ này / Chỗ đó / Chỗ kia là...|Dùng chỉ vị trí nơi chốn.|トイレはあそこです。|Nhà vệ sinh ở đằng kia.
～があります|Vật/Cây cối が あります|Có (đồ vật, thực vật, sự việc)|Chỉ dùng cho vật vô tri không tự di chuyển.|机の上に本があります。|Trên bàn có quyển sách.
～がいます|Người/Động vật が います|Có (người, động vật)|Dùng cho sinh vật có sự sống tự di chuyển.|教室に学生がいます。|Trong lớp học có học sinh.
Vị trí + に + あります/います|Địa điểm に Vật/Người が あります/います|Ở [địa điểm] có [vật/người]|Nhấn mạnh sự tồn tại tại vị trí.|駅前に銀行があります。|Trước nhà ga có ngân hàng.
～や～など|N1 や N2 など|N1, N2, v.v. (liệt kê không đầy đủ)|Khác với と (liệt kê toàn bộ).|箱の中にペンやノートなどがあります。|Trong hộp có bút, vở, v.v.
Thời gian + に + V|Mốc thời gian に Động từ|Làm V vào lúc [thời gian]|Không dùng に với 今日, 明日, 毎日.|毎朝6時に起きます。|Mỗi sáng tôi dậy lúc 6 giờ.
～から～まで|Mốc 1 から Mốc 2 まで|Từ [mốc 1] đến [mốc 2]|Dùng cho cả thời gian và địa điểm.|9時から5時まで働きます。|Tôi làm việc từ 9 giờ đến 5 giờ.
～へ / に 行きます・来ます・帰ります|Địa điểm へ/に 行きます|Đi / Đến / Trở về [địa điểm]|Trợ từ へ đọc là 'e', chỉ phương hướng.|明日東京へ行きます。|Ngày mai tôi sẽ đi Tokyo.
Phương tiện + で + 行きます|Phương tiện で 行きます|Đi bằng [phương tiện]|Đi bộ dùng 歩いて (không dùng で).|電車で会社へ行きます。|Tôi đi đến công ty bằng tàu điện.
Người + と + V|Người と Động từ|Làm V cùng với [người]|Một mình dùng 一人で (không dùng と).|友達と映画を見ます。|Tôi xem phim cùng với bạn.
N + を + V (Tha động từ)|Tân ngữ を Động từ|Làm hành động V tác động lên N|Trợ từ を đọc là 'o'.|毎日水を飲みます。|Mỗi ngày tôi đều uống nước.
Địa điểm + で + V|Địa điểm で Động từ|Làm V tại [địa điểm]|Chỉ nơi diễn ra hành động (khác に tồn tại).|図書館で勉強します。|Tôi học bài ở thư viện.
～ませんか|V-ませんか|Cùng làm V nhé? (lời mời lịch sự)|Mang sắc thái rủ rê tôn trọng ý đối phương.|一緒にお茶を飲みませんか。|Cùng uống trà nhé?
～ましょう|V-ましょう|Chúng ta cùng làm V nào!|Dùng khi rủ rê hoặc đồng ý lời mời.|ちょっと休みましょう。|Chúng ta nghỉ một chút nào.
Người + に + あげます / 貸します / 教えます|Người に Vật を あげます|Tặng / Cho mượn / Dạy cho ai|Chỉ hướng hành động từ mình sang người khác.|母に花をあげます。|Tôi tặng hoa cho mẹ.
Người + に/から + もらいます / 借ります / 習います|Người に/から Vật を もらいます|Nhận / Mượn / Học từ ai|Nếu nguồn nhận là tổ chức/công ty chỉ dùng から.|先生に日本語を習います。|Tôi học tiếng Nhật từ thầy giáo.
もう + V-ました|もう V-ました|Đã làm V rồi|Phủ định của もう～ました là まだです.|もう昼ごはんを食べましたか。|Bạn đã ăn cơm trưa rồi à?
Tính từ đuôi い (Hiện tại/Phủ định)|A-い / A-くないです|Thì [A] / Không [A]|Ngoại lệ: いい → よくないです.|この部屋は広いです。|Căn phòng này rộng.
Tính từ đuôi な (Hiện tại/Phủ định)|A-な N / A-ではありません|[A] / Không [A]|Khi bổ nghĩa danh từ phải giữ な.|静かな町ですね。|Thị trấn yên tĩnh nhỉ.
Quá khứ của Tính từ (い / な)|A-かったです / A-でした|Đã từng [A]|Phủ định quá khứ: A-くなかったです / A-ではありませんでした.|昨日の試験は難しかったです。|Kỳ thi hôm qua đã rất khó.
どんな + N|どんな Danh từ|N như thế nào?|Hỏi về tính chất, đặc điểm của danh từ.|奈良はどんな町ですか。|Nara là thành phố như thế nào?
～が、～ (Nối 2 vế tương phản)|Mệnh đề 1 が、Mệnh đề 2|...nhưng mà...|Dùng nối hai vế câu mang ý đối lập nhẹ.|日本の食べ物は美味しいですが、高いです。|Đồ ăn Nhật ngon nhưng đắt.
～が あります / わかります|N が あります / わかります|Có N / Hiểu N|Đối tượng của あります/わかります dùng trợ từ が.|私は時間がありません。|Tôi không có thời gian.
～が 好きです / 嫌いです / 上手です / 下手です|N が 好きです/上手です|Thích / Ghét / Giỏi / Kém N|Tính từ chỉ sở thích, năng lực đi với が.|私はスポーツが好きです。|Tôi thích thể thao.
どうして～か / ～から|どうして～か。～からです。|Tại sao...? Vì...|Trả lời câu hỏi どうして luôn kết thúc bằng から.|どうして遅れましたか。バスが来なかったからです。|Tại sao bạn đến muộn? Vì xe buýt không tới.
N1 は N2 より A です|N1 は N2 より Tính từ です|N1 thì [A] hơn N2|Cấu trúc so sánh hơn cơ bản.|車より飛行機のほうが速いです。|Máy bay nhanh hơn ô tô.
N1 と N2 と どちらが A ですか|N1 と N2 と どちらが A ですか|Giữa N1 và N2, cái nào [A] hơn?|Trả lời dùng ～のほうが～です.|サッカーと野球とどちらが面白いですか。|Bóng đá và bóng chày cái nào thú vị hơn?
Trong phạm vi + で + 一番 A です|Phạm vi で 一番 Tính từ です|Trong [phạm vi], ... là [A] nhất|Dùng 何/どこ/だれ/いつ để hỏi cái nhất.|日本で富士山が一番高いです。|Ở Nhật núi Phú Sĩ là cao nhất.
～が ほしいです|N が ほしいです|Tôi muốn có N|Chỉ dùng cho ngôi thứ nhất (bản thân).|新しいパソコンがほしいです。|Tôi muốn có một chiếc máy tính mới.
V-たいです|V-ます (bỏ ます) + たいです|Tôi muốn làm V|Chia như tính từ đuôi い (～たくないです).|日本へ留学したいです。|Tôi muốn đi du học Nhật Bản.
Địa điểm へ V-に 行きます|Địa điểm へ V-ます(bỏ ます) に 行きます|Đi đến [địa điểm] để làm V|Mục đích của hành động di chuyển.|デパートへ靴を買いに行きます。|Tôi đi trung tâm thương mại để mua giày.
V-てください|Động từ thể て + ください|Hãy làm V (yêu cầu/nhờ vả lịch sự)|Dùng nhờ vả hoặc hướng dẫn người nghe.|ここに名前を書いてください。|Hãy viết tên vào đây.
V-ています (Đang diễn ra)|Động từ thể て + います|Đang làm V|Diễn tả hành động đang xảy ra tại thời điểm nói.|今、雨が降っています。|Bây giờ trời đang mưa.
V-ましょうか|V-ます (bỏ ます) + ましょうか|Để tôi làm V giúp bạn nhé?|Lời đề nghị giúp đỡ người khác.|荷物を持ちましょうか。|Tôi xách hành lý giúp bạn nhé?
V-ても いいです|Động từ thể て + も いいです|Được phép làm V|Dùng xin phép hoặc cho phép.|ここで写真を撮ってもいいですか。|Tôi chụp ảnh ở đây có được không?
V-ては いけません|Động từ thể て + は いけません|Không được phép làm V (cấm đoán)|Mang tính quy định, cấm chỉ.|ここでタバコを吸ってはいけません。|Không được hút thuốc ở đây.
V-ています (Trạng thái/Nghề nghiệp)|Động từ thể て + います|Đang ở trạng thái V / Làm nghề...|VD: 結婚しています (đã kết hôn), 住んでいます (đang sống).|私はダナンに住んでいます。|Tôi đang sống ở Đà Nẵng.
V1-て、V2-て、V3 (Nối hành động)|V1-て、V2-て、V3|Làm V1, rồi V2, rồi V3|Liệt kê hành động theo trình tự thời gian.|朝起きて、顔を洗って、朝ごはんを食べます。|Sáng dậy, rửa mặt rồi ăn sáng.
V1-てから、V2|Động từ 1 thể て + から、V2|Sau khi làm V1 thì làm V2|Nhấn mạnh V1 hoàn tất mới tới V2.|仕事が終わってから、飲みに行きます。|Sau khi xong việc thì đi uống.
N1 は N2 が A です|Chủ thể は Bộ phận が Tính từ です|N1 có N2 thì [A]|Miêu tả đặc điểm bộ phận của chủ thể.|象は鼻が長いです。|Con voi có cái mũi dài.
V-ないで ください|Động từ thể ない + で ください|Xin đừng làm V|Yêu cầu ai đó không làm gì.|ここで写真を撮らないでください。|Xin đừng chụp ảnh ở đây.
V-なければ なりません|Động từ thể ない (bỏ い) + ければなりません|Phải làm V (nghĩa vụ)|Bắt buộc phải thực hiện.|毎日薬を飲まなければなりません。|Mỗi ngày đều phải uống thuốc.
V-なくても いいです|Động từ thể ない (bỏ い) + くてもいいです|Không cần phải làm V cũng được|Miễn trừ nghĩa vụ.|明日は来なくてもいいです。|Ngày mai không cần đến cũng được.
V-辞書形 + ことが できます|Động từ thể từ điển + ことができます|Có thể làm V|Diễn tả khả năng hoặc sự cho phép.|私は日本語を話すことができます。|Tôi có thể nói tiếng Nhật.
趣味は V-辞書形 + ことです|趣味は V-る + ことです|Sở thích của tôi là làm V|Danh từ hóa động từ bằng こと.|私の趣味は映画を見ることです。|Sở thích của tôi là xem phim.
V1-辞書形 / N の + 前に、V2|V-る / N の + 前に、V2|Trước khi làm V1 / Trước N thì làm V2|Động từ trước 前に luôn ở thể từ điển.|寝る前に、本を読みます。|Trước khi ngủ tôi đọc sách.
V-た ことが あります|Động từ thể た + ことがあります|Đã từng làm V (kinh nghiệm)|Không dùng cho việc vừa mới xảy ra hôm qua.|日本へ行ったことがあります。|Tôi đã từng đi Nhật Bản.
V-たり V-たり します|V1-たり V2-たり します|Làm lúc thì V1, lúc thì V2|Liệt kê hành động tiêu biểu không theo thứ tự.|日曜日は掃除したり洗濯したりします。|Chủ nhật tôi dọn dẹp, giặt giũ, v.v.
A-くなります / N・なA に なります|いA(bỏ い)く / なA・N に なります|Trở nên / Trở thành...|Diễn tả sự biến đổi trạng thái.|だんだん暖かくなりました。|Trời dần dần trở nên ấm áp.
普通形 (Thể thông thường)|V-る / V-ない / V-た / V-なかった|Thể ngắn dùng với bạn bè, gia đình|Nền tảng của mọi ngữ pháp trung cấp.|明日東京へ行く。|Ngày mai tôi đi Tokyo.
～と 思います|Thể thông thường + と 思います|Tôi nghĩ rằng...|Dùng nêu quan điểm, phán đoán cá nhân.|明日は雨が降ると思います。|Tôi nghĩ ngày mai trời sẽ mưa.
～と 言いました|「Câu trích dẫn」/ Thể thông thường + と 言いました|Đã nói rằng...|Tường thuật lại lời nói trực tiếp hoặc gián tiếp.|田中さんは来週休むと言いました。|Anh Tanaka đã nói tuần sau nghỉ.
～でしょう？|Thể thông thường + でしょう？|...phải không? (xác nhận)|Lên giọng ở cuối câu để tìm sự đồng tình.|明日は休みでしょう？|Ngày mai được nghỉ phải không?
Mệnh đề bổ nghĩa cho Danh từ|[Mệnh đề thể thông thường] + Danh từ|Danh từ mà [mệnh đề]...|Không dùng です/ます trong mệnh đề bổ nghĩa.|これは私が撮った写真です。|Đây là bức ảnh mà tôi đã chụp.
V / A / N + とき|Thể thông thường / N の + とき|Khi / Lúc...|Phân biệt V-る とき (trước khi) và V-た とき (sau khi).|暇なとき、音楽を聞きます。|Lúc rảnh rỗi tôi nghe nhạc.
V-辞書形 / V-ない + と、～|V-る / V-ない + と、Kết quả tất yếu|Hễ làm V thì... (điều kiện tự nhiên)|Không dùng ý chí/mệnh lệnh ở vế sau.|このボタンを押すと、お釣りが出ます。|Hễ bấm nút này thì tiền thừa sẽ ra.
～て くれます|Người は 私に V-て くれます|Ai đó làm V cho tôi|Thể hiện lòng biết ơn khi người khác giúp mình.|友達が日本語を教えてくれました。|Bạn tôi đã dạy tiếng Nhật cho tôi.
～て あげます|私は 人に V-て あげます|Tôi làm V cho ai đó|Tránh dùng trực tiếp với bề trên vì dễ gây thất lễ.|私は弟に本を読んであげました。|Tôi đã đọc sách cho em trai nghe.
～て もらいます|私は 人に V-て もらいます|Tôi được ai đó làm V cho|Nhấn mạnh việc mình nhận được sự giúp đỡ.|先生に間違いを直してもらいました。|Tôi đã được thầy sửa lỗi sai cho.
～たら、～ (Điều kiện giả định)|Thể た + ら、Mệnh đề 2|Nếu... / Sau khi... thì...|Dùng được cho cả giả định và hành động trong tương lai.|お金があったら、旅行したいです。|Nếu có tiền tôi muốn đi du lịch.
～ても、～ (Điều kiện nghịch lý)|V-て / A-くて / N-で + も、～|Cho dù... thì vẫn...|Vế sau trái ngược với kỳ vọng từ vế trước.|雨が降っても、サッカーをします。|Cho dù trời mưa tôi vẫn đá bóng.
いくつ / いくら|いくつ (bao nhiêu tuổi/cái) / いくら (bao nhiêu tiền)|Hỏi số lượng, tuổi tác, giá cả|おいくつ là cách hỏi tuổi lịch sự.|このりんごはいくらですか。|Quả táo này bao nhiêu tiền?
どの / どれ|どの + N / どれ (đứng một mình)|Cái nào (trong từ 3 cái trở lên)|Từ 2 cái dùng どちら.|あなたの傘はどれですか。|Cái ô của bạn là cái nào?
あまり + Phủ định|あまり + V-ません / A-くないです|Không... lắm|Luôn đi kèm hình thức phủ định phía sau.|この映画はあまり面白くないです。|Bộ phim này không hay lắm.
全然 + Phủ định|全然 + V-ません / A-くないです|Hoàn toàn không...|Mức độ phủ định mạnh hơn あまり.|日本語が全然わかりません。|Tôi hoàn toàn không hiểu tiếng Nhật.
よく / だいたい / たくさん / 少し|Phó từ chỉ mức độ & số lượng|Thường xuyên / Đại khái / Nhiều / Một chút|Đứng trước động từ hoặc tính từ.|ひらがながだいたいわかります。|Tôi hiểu đại khái chữ Hiragana rồi.
もう / まだ|もう (đã rồi) / まだ (vẫn chưa)|Trạng thái hoàn thành của hành động|まだ～ていません dùng ở N4 rất phổ biến.|宿題はもう終わりました。|Bài tập về nhà đã xong rồi.
これから / それから|これから (từ bây giờ) / それから (sau đó)|Từ nối chỉ trình tự thời gian|Rất hay gặp trong bài đọc hiểu và nghe hiểu.|これから昼ごはんを食べます。|Bây giờ tôi sẽ ăn cơm trưa.
～ながら (N5 mở rộng)|V-ます (bỏ ます) + ながら V2|Vừa làm V1 vừa làm V2|Hành động chính là V2 đứng phía sau.|音楽を聞きながら勉強します。|Tôi vừa nghe nhạc vừa học bài.
～方 (Cách làm)|V-ます (bỏ ます) + 方 (かた)|Cách làm V|Biến động từ thành danh từ chỉ phương pháp.|漢字の読み方を教えてください。|Hãy chỉ cho tôi cách đọc chữ Hán.
～すぎる|V-ます / A(bỏ い/な) + すぎる|Quá... (vượt mức bình thường)|Chia như động từ nhóm II.|昨日お酒を飲みすぎました。|Hôm qua tôi đã uống quá nhiều rượu.
～やすい / ～にくい|V-ます (bỏ ます) + やすい / にくい|Dễ làm V / Khó làm V|Chia như tính từ đuôi い.|このペンはとても書きやすいです。|Cây bút này rất dễ viết.
～でしょう (Dự đoán)|Thể thông thường + でしょう|Có lẽ là... / Chắc là...|Thể hiện sự suy đoán của người nói.|明日は晴れるでしょう。|Ngày mai chắc trời sẽ nắng.
`;

  const kanjiOut = [];
  RAW_KANJI_N5.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 6 && p[0]) {
      kanjiOut.push({
        id: `kanji_n5_${i + 1}`,
        level: 'N5',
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
  RAW_GRAMMAR_N5.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 3 && p[0]) {
      grammarOut.push({
        id: `gram_n5_${i + 1}`,
        level: 'N5',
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