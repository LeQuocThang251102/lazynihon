// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N3: KANJI (300) & NGỮ PHÁP (110)
// Định dạng bảng nén thống nhất — Nạp trực tiếp hoặc đặt cùng thư mục index.html
// (Gộp cùng bộ N3 cốt lõi sẵn có trong web => ~350 Kanji N3 & ~155 Ngữ pháp N3)
// ============================================================================
(function (win) {
  // Định dạng Kanji: Chữ|Hán Việt|On|Kun|Số nét|Nghĩa|Ví dụ
  const RAW_KANJI_N3 = `
政|CHÍNH|セイ|まつりごと|9|Chính trị|政治 (chính trị), 政府 (chính phủ)
議|NGHỊ|ギ|—|20|Bàn bạc, thảo luận|会議 (cuộc họp), 議論 (thảo luận)
民|DÂN|ミン|たみ|5|Nhân dân, công dân|国民 (quốc dân), 市民 (cư dân)
連|LIÊN|レン|つ(れる)|10|Liên kết, dẫn theo|連絡 (liên lạc), 連続 (liên tục)
対|ĐỐI|タイ|—|7|Đối ứng, phản đối|反対 (phản đối), 対策 (đối sách)
部|BỘ|ブ|—|11|Bộ phận, phòng ban|部長 (trưởng phòng), 全部 (toàn bộ)
合|HỢP|ゴウ|あ(う)|6|Phù hợp, hợp lại|合格 (thi đỗ), 都合 (thuận tiện)
内|NỘI|ナイ|うち|4|Bên trong|内容 (nội dung), 国内 (trong nước)
相|TƯƠNG|ソウ|あい|9|Lẫn nhau, đối phương|相談 (bàn bạc), 相手 (đối phương)
定|ĐỊNH|テイ|さだ(める)|8|Quyết định, ổn định|予定 (dự định), 決定 (quyết định)
選|TUYỂN|セン|えら(ぶ)|15|Lựa chọn, bầu cử|選ぶ (chọn), 選挙 (bầu cử)
米|MỄ|ベイ,マイ|こめ|6|Gạo, nước Mỹ|お米 (gạo), 米国 (nước Mỹ)
実|THỰC|ジツ|み|8|Thực tế, quả chín|実現 (hiện thực hóa), 実は (thực ra)
関|QUAN|カン|せき|14|Liên quan|関係 (quan hệ), 関心 (quan tâm)
決|QUYẾT|ケツ|き(める)|7|Quyết định|解決 (giải quyết), 決心 (quyết tâm)
全|TOÀN|ゼン|まった(く)|6|Toàn bộ, an toàn|安全 (an toàn), 全然 (hoàn toàn)
表|BIỂU|ヒョウ|あらわ(す)|8|Biểu thị, bề mặt|発表 (phát biểu), 表現 (diễn đạt)
戦|CHIẾN|セン|たたか(う)|13|Chiến đấu, thi đấu|挑戦 (thử thách), 戦争 (chiến tranh)
経|KINH|ケイ|へ(る)|11|Trải qua, kinh tế|経験 (kinh nghiệm), 経済 (kinh tế)
最|TỐI|サイ|もっと(も)|12|Nhất, tối đa|最近 (gần đây), 最高 (tuyệt nhất)
現|HIỆN|ゲン|あらわ(れる)|11|Hiện tại, xuất hiện|現在 (hiện tại), 現象 (hiện tượng)
調|ĐIỀU|チョウ|しら(べる)|15|Điều tra, điều chỉnh|調べる (tra cứu), 順調 (thuận lợi)
当|ĐƯƠNG|トウ|あ(たる)|6|Đúng lúc, đảm đương|本当 (thật sự), 担当 (phụ trách)
約|ƯỚC|ヤク|—|9|Ước hẹn, khoảng|約束 (lời hứa), 予約 (đặt trước)
法|PHÁP|ホウ|—|8|Pháp luật, phương pháp|方法 (phương pháp), 法律 (pháp luật)
的|ĐÍCH|テキ|まと|8|Mục đích, tính chất|目的 (mục đích), 具体的 (cụ thể)
要|YẾU|ヨウ|い(る)|9|Cần thiết, trọng yếu|必要 (cần thiết), 重要 (quan trọng)
制|CHẾ|セイ|—|8|Chế độ, kiểm soát|制度 (chế độ), 制服 (đồng phục)
治|TRỊ|ジ,チ|なお(る)|8|Chữa bệnh, cai trị|治る (khỏi bệnh), 政治 (chính trị)
務|VỤ|ム|つと(める)|11|Nhiệm vụ, công vụ|業務 (nghiệp vụ), 義務 (nghĩa vụ)
成|THÀNH|セイ|な(る)|6|Thành công, hoàn thành|成功 (thành công), 成長 (trưởng thành)
期|KỲ|キ|—|12|Thời kỳ, kỳ hạn|期待 (kỳ vọng), 納期 (hạn giao)
取|THỦ|シュ|と(る)|8|Lấy, tiếp nhận|取る (lấy), 取引 (giao dịch)
機|CƠ|キ|はた|16|Cơ hội, máy móc|機会 (cơ hội), 機能 (chức năng)
平|BÌNH|ヘイ|たい(ら)|5|Bằng phẳng, hòa bình|平和 (hòa bình), 平等 (bình đẳng)
加|GIA|カ|くわ(える)|5|Thêm vào, tham gia|参加 (tham gia), 増加 (gia tăng)
続|TỤC|ゾク|つづ(く)|13|Tiếp nối, liên tục|手続き (thủ tục), 続ける (tiếp tục)
進|TIẾN|シン|すす(む)|11|Tiến lên, tiến bộ|進歩 (tiến bộ), 昇進 (thăng chức)
記|KÝ|キ|しる(す)|10|Ghi chép, ký sự|記憶 (ký ức), 記事 (bài báo)
指|CHỈ|シ|ゆび,さ(す)|9|Ngón tay, chỉ thị|指示 (chỉ thị), 目指す (hướng tới)
権|QUYỀN|ケン|—|15|Quyền lợi, quyền lực|権利 (quyền lợi), 人権 (nhân quyền)
支|CHI|シ|ささ(える)|4|Chống đỡ, chi nhánh|支える (nâng đỡ), 支店 (chi nhánh)
産|SẢN|サン|う(む)|11|Sản xuất, tài sản|生産 (sản xuất), 産業 (công nghiệp)
点|ĐIỂM|テン|つ(ける)|9|Điểm số, chấm điểm|点数 (điểm số), 欠点 (khuyết điểm)
報|BÁO|ホウ|むく(いる)|12|Báo cáo, thông tin|報告 (báo cáo), 情報 (thông tin)
済|TẾ|サイ|す(む)|11|Xong xuôi, kinh tế|経済 (kinh tế), 済ませる (làm xong)
活|HOẠT|カツ|い(きる)|9|Sinh hoạt, hoạt động|生活 (đời sống), 活用 (vận dụng)
原|NGUYÊN|ゲン|はら|10|Nguyên nhân, đồng cỏ|原因 (nguyên nhân), 原料 (nguyên liệu)
共|CỘNG|キョウ|とも|6|Chung, cùng nhau|共通 (điểm chung), 共感 (đồng cảm)
得|ĐẮC|トク|え(る)|11|Đạt được, có lợi|納得 (đồng tình), 得意 (sở trường)
解|GIẢI|カイ|と(く)|13|Giải quyết, hiểu rõ|理解 (thấu hiểu), 誤解 (hiểu lầm)
交|GIAO|コウ|まじ(わる)|6|Giao lưu, trao đổi|交通 (giao thông), 交換 (trao đổi)
資|TƯ|シ|—|13|Tư liệu, vốn, tài nguyên|資料 (tài liệu), 資格 (bằng cấp)
予|DỰ|ヨ|あらかじ(め)|4|Dự trước, dự báo|予定 (dự định), 予習 (soạn bài)
向|HƯỚNG|コウ|む(く)|6|Phương hướng, hướng tới|向上 (nâng cao), 傾向 (xu hướng)
際|TẾ|サイ|きわ|14|Dịp, quốc tế|国際 (quốc tế), 実際 (thực tế)
勝|THẮNG|ショウ|か(つ)|12|Chiến thắng|優勝 (vô địch), 勝負 (thắng bại)
面|DIỆN|メン|おも|9|Bề mặt, đối diện|面接 (phỏng vấn), 図面 (bản vẽ)
告|CÁO|コク|つ(げる)|7|Thông báo, quảng cáo|広告 (quảng cáo), 報告 (báo cáo)
反|PHẢN|ハン|そ(る)|4|Phản đối, ngược lại|反対 (phản đối), 反省 (kiểm điểm)
判|PHÁN|ハン|—|7|Phán đoán, xét xử|判断 (phán đoán), 裁判 (phiên tòa)
認|NHẬN|ニン|みと(める)|14|Công nhận, xác nhận|確認 (xác nhận), 認める (thừa nhận)
参|THAM|サン|まい(る)|8|Tham gia, tham khảo|参加 (tham gia), 参考 (tham khảo)
利|LỢI|リ|き(く)|7|Lợi ích, thuận lợi|利益 (lợi nhuận), 利用 (sử dụng)
組|TỔ|ソ|く(む)|11|Nhóm, tổ chức, lắp ghép|組織 (tổ chức), 番組 (chương trình)
信|TÍN|シン|—|9|Tin tưởng, tín hiệu|信頼 (tin cậy), 自信 (tự tin)
在|TẠI|ザイ|あ(る)|6|Tồn tại, hiện tại|現在 (hiện tại), 在庫 (tồn kho)
件|KIỆN|ケン|—|6|Sự kiện, điều kiện|事件 (vụ án), 条件 (điều kiện)
側|TRẮC|ソク|がわ|11|Phía bên|右側 (bên phải), 内側 (bên trong)
任|NHIỆM|ニン|まか(せる)|6|Trách nhiệm, giao phó|責任 (trách nhiệm), 任せる (giao phó)
引|DẪN|イン|ひ(く)|4|Kéo, dẫn|割引 (giảm giá), 引き受ける (đảm nhận)
求|CẦU|キュウ|もと(める)|7|Yêu cầu, tìm kiếm|要求 (yêu cầu), 求める (tìm kiếm)
所|SỞ|ショ|ところ|8|Nơi chốn, trụ sở|場所 (địa điểm), 住所 (địa chỉ)
次|THỨ|ジ,シ|つぎ|6|Tiếp theo, thứ tự|次第に (dần dần), 次回 (lần tới)
昨|TẠC|サク|—|9|Trước đây, hôm qua|昨日 (hôm qua), 昨年 (năm ngoái)
営|DOANH|エイ|いとな(む)|12|Kinh doanh, vận hành|営業 (bán hàng), 経営 (quản trị)
企|XÍ|キ|くわだ(てる)|6|Dự định, doanh nghiệp|企業 (doanh nghiệp), 企画 (dự án)
提|ĐỀ|テイ|さ(げる)|12|Đề xuất, nộp|提出 (nộp), 提案 (đề xuất)
案|ÁN|アン|—|10|Phương án, hướng dẫn|案内 (hướng dẫn), 提案 (đề án)
評|BÌNH|ヒョウ|—|12|Đánh giá, bình luận|評価 (đánh giá), 評判 (danh tiếng)
価|GIÁ|カ|あたい|8|Giá trị, giá cả|価値 (giá trị), 物価 (vật giá)
格|CÁCH|カク|—|10|Tư cách, tính cách|資格 (bằng cấp), 性格 (tính cách)
職|CHỨC|ショク|—|18|Nghề nghiệp, chức vụ|就職 (đi làm), 転職 (chuyển việc)
勤|CẦN|キン|つと(める)|12|Làm việc, chuyên cần|通勤 (đi làm), 出勤 (có mặt làm)
労|LAO|ロウ|—|7|Lao động, vất vả|労働 (lao động), 苦労 (vất vả)
給|CẤP|キュウ|—|12|Cung cấp, tiền lương|給料 (tiền lương), 供給 (cung cấp)
費|PHÍ|ヒ|つい(やす)|12|Chi phí, tiêu dùng|費用 (chi phí), 消費 (tiêu thụ)
税|THUẾ|ゼイ|—|12|Thuế|税金 (tiền thuế), 消費税 (thuế tiêu dùng)
貯|TRỮ|チョ|た(める)|12|Tích trữ, tiết kiệm|貯金 (tiết kiệm tiền)
預|DỰ|ヨ|あず(ける)|13|Gửi giữ, tiền gửi|預金 (tiền gửi), 預ける (gửi giữ)
払|PHẤT|フツ|はら(う)|5|Trả tiền, gạt đi|支払う (thanh toán)
増|TĂNG|ゾウ|ふ(える)|14|Tăng lên|増加 (gia tăng), 増える (tăng)
減|GIẢM|ゲン|へ(る)|12|Giảm xuống|減少 (suy giảm), 減る (giảm)
満|MÃN|マン|み(ちる)|12|Đầy, mãn nguyện|満足 (hài lòng), 満員 (chật kín)
欠|KHUYẾT|ケツ|か(ける)|4|Thiếu sót, vắng mặt|欠席 (vắng mặt), 欠点 (khuyết điểm)
残|TÀN|ザン|のこ(る)|10|Còn lại, đáng tiếc|残念 (đáng tiếc), 残業 (tăng ca)
完|HOÀN|カン|—|7|Hoàn thành, hoàn toàn|完了 (hoàn tất), 完全 (hoàn toàn)
達|ĐẠT|タツ|—|12|Đạt tới, phát triển|達成 (đạt được), 上達 (tiến bộ)
効|HIỆU|コウ|き(く)|8|Hiệu quả, công hiệu|効果 (hiệu quả), 効率 (hiệu suất)
果|QUẢ|カ|は(たす)|8|Kết quả, trái cây|結果 (kết quả), 果物 (trái cây)
改|CẢI|カイ|あらた(める)|7|Cải thiện, đổi mới|改善 (cải tiến), 改札 (soát vé)
善|THIỆN|ゼン|よ(い)|12|Tốt đẹp, lương thiện|改善 (cải thiện), 最善 (tốt nhất)
修|TU|シュウ|おさ(める)|10|Sửa chữa, tu dưỡng|修理 (sửa chữa), 修正 (chỉnh sửa)
整|CHỈNH|セイ|ととの(える)|16|Chỉnh đốn, sắp xếp|整理 (sắp xếp), 調整 (điều chỉnh)
備|BỊ|ビ|そな(える)|12|Chuẩn bị, trang bị|準備 (chuẩn bị), 設備 (thiết bị)
設|THIẾT|セツ|もう(ける)|11|Thiết kế, thiết lập|設計 (thiết kế), 設置 (lắp đặt)
構|CẤU|コウ|かま(える)|14|Cấu trúc, không sao|構造 (kết cấu), 結構 (khá/đủ)
能|NĂNG|ノウ|—|10|Năng lực, khả năng|能力 (năng lực), 可能 (khả năng)
技|KỸ|ギ|わざ|7|Kỹ thuật, tay nghề|技術 (kỹ thuật), 特技 (sở trường)
術|THUẬT|ジュツ|—|11|Nghệ thuật, kỹ thuật|技術 (kỹ thuật), 美術 (mỹ thuật)
科|KHOA|カ|—|9|Khoa học, môn học|科学 (khoa học), 教科書 (sách GK)
測|TRẮC|ソク|はか(る)|12|Đo đạc, suy đoán|測定 (đo lường), 推測 (suy đoán)
検|KIỂM|ケン|—|12|Kiểm tra, xét nghiệm|検査 (xét nghiệm), 検索 (tìm kiếm)
査|TRA|サ|—|9|Điều tra, kiểm tra|調査 (điều tra), 審査 (thẩm định)
証|CHỨNG|ショウ|あかし|12|Chứng minh, chứng nhận|証明 (chứng minh), 保証 (bảo hành)
確|XÁC|カク|たし(か)|15|Chính xác, chắc chắn|確認 (xác nhận), 正確 (chính xác)
識|THỨC|シキ|—|19|Kiến thức, ý thức|知識 (kiến thức), 意識 (ý thức)
論|LUẬN|ロン|—|15|Thảo luận, luận văn|議論 (tranh luận), 結論 (kết luận)
説|THUYẾT|セツ|と(く)|14|Giải thích, tiểu thuyết|説明 (giải thích), 小説 (tiểu thuyết)
談|ĐÀM|ダン|—|15|Trò chuyện, bàn bạc|相談 (thảo luận), 冗談 (nói đùa)
伝|TRUYỀN|デン|つた(える)|6|Truyền đạt, truyền thống|伝える (nhắn lại), 伝統 (truyền thống)
情|TÌNH|ジョウ|なさ(け)|11|Tình cảm, thông tin|情報 (thông tin), 感情 (cảm xúc)
感|CẢM|カン|—|13|Cảm nhận, cảm xúc|感動 (cảm động), 感謝 (cảm tạ)
想|TƯỞNG|ソウ|—|13|Suy tưởng, tưởng tượng|想像 (tưởng tượng), 感想 (cảm tưởng)
覚|GIÁC|カク|おぼ(える)|12|Ghi nhớ, tỉnh giấc|覚える (nhớ), 覚悟 (sẵn sàng)
忘|VONG|ボウ|わす(れる)|7|Quên|忘れる (quên), 忘年会 (tất niên)
念|NIỆM|ネン|—|8|Ý niệm, kỷ niệm|残念 (đáng tiếc), 記念 (kỷ niệm)
願|NGUYỆN|ガン|ねが(う)|19|Cầu nguyện, nhờ vả|お願い (xin nhờ), 願う (cầu mong)
望|VỌNG|ボウ|のぞ(む)|11|Hy vọng, mong muốn|希望 (hy vọng), 志望 (nguyện vọng)
希|HY|キ|—|7|Hy vọng, hiếm|希望 (hy vọng)
喜|HỈ|キ|よろこ(ぶ)|12|Vui mừng|喜ぶ (vui mừng), 喜び (niềm vui)
悲|BI|ヒ|かな(しい)|12|Buồn bã|悲しい (buồn), 悲しみ (nỗi buồn)
怒|NỘ|ド|おこ(る)|9|Tức giận|怒る (giận), 怒り (cơn giận)
驚|KINH|キョウ|おどろ(く)|22|Ngạc nhiên, bất ngờ|驚く (bất ngờ), 驚き (ngạc nhiên)
笑|TIẾU|ショウ|わら(う)|10|Cười, nụ cười|笑顔 (nụ cười), 笑う (cười)
泣|KHẤP|キュウ|な(く)|8|Khóc|泣く (khóc)
困|KHỐN|コン|こま(る)|7|Gặp rắc rối, khó khăn|困る (khó xử), 困難 (khó khăn)
難|NAN|ナン|むずか(しい)|18|Khó khăn, tai nạn|難しい (khó), 避難 (sơ tán)
苦|KHỔ|ク|くる(しい)|8|Đau khổ, đắng, kém|苦労 (vất vả), 苦手 (kém/ngại)
幸|HẠNH|コウ|しあわ(せ)|8|Hạnh phúc, may mắn|幸せ (hạnh phúc), 不幸 (bất hạnh)
福|PHÚC|フク|—|13|Phúc lộc, hạnh phúc|幸福 (hạnh phúc), 福祉 (phúc lợi)
健|KIỆN|ケン|すこ(やか)|11|Khỏe mạnh|健康 (sức khỏe), 保健 (y tế)
康|KHANG|コウ|—|11|Bình an, khỏe mạnh|健康 (sức khỏe)
命|MỆNH|メイ|いのち|8|Sinh mệnh, mệnh lệnh|一生懸命 (hết sức), 命令 (mệnh lệnh)
助|TRỢ|ジョ|たす(ける)|7|Cứu giúp, hỗ trợ|助ける (cứu), 救助 (cứu hộ)
救|CỨU|キュウ|すく(う)|11|Cứu chữa, cứu sống|救急車 (xe cứu thương)
守|THỦ|シュ|まも(る)|6|Bảo vệ, tuân thủ|守る (giữ/bảo vệ), 留守 (vắng nhà)
保|BẢO|ホ|たも(つ)|9|Bảo vệ, duy trì|保存 (lưu trữ), 保険 (bảo hiểm)
防|PHÒNG|ボウ|ふせ(ぐ)|7|Phòng ngừa, ngăn chặn|防ぐ (ngăn ngừa), 防災 (phòng thiên tai)
危|NGUY|キ|あぶ(ない)|6|Nguy hiểm|危険 (nguy hiểm), 危ない (nguy hiểm)
険|HIỂM|ケン|けわ(しい)|11|Hiểm trở, nguy hiểm|危険 (nguy hiểm), 保険 (bảo hiểm)
害|HẠI|ガイ|—|10|Tai hại, thiệt hại|災害 (thiên tai), 被害 (thiệt hại)
災|TAI|サイ|わざわ(い)|7|Tai họa, thiên tai|災害 (thiên tai), 火災 (hỏa hoạn)
震|CHẤN|シン|ふる(える)|15|Rung chuyển, động đất|地震 (động đất), 耐震 (chống động đất)
環|HOÀN|カン|—|17|Vòng tròn, môi trường|環境 (môi trường)
境|CẢNH|キョウ|さかい|14|Ranh giới, hoàn cảnh|環境 (môi trường), 国境 (biên giới)
源|NGUYÊN|ゲン|みなもと|13|Cội nguồn, tài nguyên|資源 (tài nguyên), 電源 (nguồn điện)
然|NHIÊN|ゼン|—|12|Tự nhiên, đương nhiên|自然 (thiên nhiên), 当然 (đương nhiên)
温|ÔN|オン|あたた(かい)|12|Ấm áp, nhiệt độ|温度 (nhiệt độ), 温泉 (suối nước nóng)
候|HẬU|コウ|—|10|Khí hậu, mùa tiết|気候 (khí hậu), 天候 (thời tiết)
季|QUÝ|キ|—|8|Mùa trong năm|季節 (mùa), 四季 (bốn mùa)
節|TIẾT|セツ|ふし|13|Tiết kiệm, thời tiết|季節 (mùa), 節約 (tiết kiệm)
植|THỰC|ショク|う(える)|12|Trồng cây, thực vật|植物 (thực vật), 植える (trồng)
陽|DƯƠNG|ヨウ|ひ|12|Mặt trời, ánh dương|太陽 (mặt trời), 陽気 (vui vẻ)
光|QUANG|コウ|ひかり|6|Ánh sáng, tỏa sáng|観光 (du lịch), 光 (ánh sáng)
景|CẢNH|ケイ|—|12|Phong cảnh, tình hình|景色 (phong cảnh), 景気 (kinh tế)
観|QUAN|カン|—|18|Quan sát, tham quan|観光 (du lịch), 価値観 (giá trị sống)
旅|LỮ|リョ|たび|10|Du lịch, lữ hành|旅行 (du lịch), 旅館 (lữ quán)
宿|TÚC|シュク|やど|11|Trọ lại, bài tập|宿題 (bài tập), 宿泊 (lưu trú)
泊|BẠC|ハク|と(まる)|8|Ở qua đêm|泊まる (trọ lại), 一泊 (1 đêm)
飛|PHI|ヒ|と(ぶ)|9|Bay|飛行機 (máy bay), 飛び出す (lao ra)
速|TỐC|ソク|はや(い)|10|Nhanh, tốc độ|高速道路 (cao tốc), 速度 (tốc độ)
越|VIỆT|エツ|こ(す)|12|Vượt qua, chuyển nhà|引っ越し (chuyển nhà), 乗り越える (vượt qua)
渡|ĐỘ|ト|わた(る)|12|Băng qua, trao tay|渡る (băng qua), 渡す (trao cho)
届|GIỚI|—|とど(く)|8|Giao tới, gửi đến|届く (tới nơi), 届ける (giao nộp)
配|PHỐI|ハイ|くば(る)|10|Phân phát, giao hàng|配達 (giao hàng), 気配り (chu đáo)
包|BAO|ホウ|つつ(む)|5|Gói bọc, bao gồm|包む (gói), 小包 (bưu kiện)
飾|SỨC|ショク|かざ(る)|13|Trang trí|飾る (trang trí), 装飾 (trang hoàng)
美|MỸ|ビ|うつく(しい)|9|Đẹp đẽ, mỹ thuật|美しい (đẹp), 美容院 (tiệm tóc)
芸|NGHỆ|ゲイ|—|7|Nghệ thuật, tài nghệ|芸術 (nghệ thuật)
演|DIỄN|エン|—|14|Biểu diễn, diễn thuyết|演奏 (biểu diễn nhạc), 講演 (diễn thuyết)
劇|KỊCH|ゲキ|—|15|Kịch, sân khấu|劇場 (nhà hát), 演劇 (sân khấu kịch)
賞|THƯỞNG|ショウ|—|15|Giải thưởng, thưởng thức|鑑賞 (thưởng lãm), 賞金 (tiền thưởng)
優|ƯU|ユウ|やさ(しい)|17|Ưu tú, dịu dàng|優勝 (vô địch), 俳優 (diễn viên)
秀|TÚ|シュウ|ひい(でる)|7|Xuất sắc, ưu tú|優秀 (ưu tú)
努|NỖ|ド|つと(める)|7|Nỗ lực, cố gắng|努力 (nỗ lực)
競|CẠNH|キョウ|きそ(う)|20|Cạnh tranh, thi đua|競争 (cạnh tranh)
争|TRANH|ソウ|あらそ(う)|6|Tranh đấu, chiến tranh|戦争 (chiến tranh), 競争 (cạnh tranh)
敗|BẠI|ハイ|やぶ(れる)|11|Thất bại, thua cuộc|失敗 (thất bại)
負|PHỤ|フ|ま(ける)|9|Thua, gánh vác|負ける (thua), 勝負 (thắng bại)
許|HỨA|キョ|ゆる(す)|11|Cho phép, tha thứ|許可 (cho phép), 免許 (bằng lái)
禁|CẤM|キン|—|13|Cấm đoán|禁止 (nghiêm cấm), 禁煙 (cấm hút thuốc)
違|VI|イ|ちが(う)|13|Vi phạm, khác biệt|違反 (vi phạm), 間違い (lỗi sai)
責|TRÁCH|セキ|せ(める)|11|Trách nhiệm, trách móc|責任 (trách nhiệm)
罪|TỘI|ザイ|つみ|13|Tội lỗi, phạm tội|犯罪 (tội phạm), 謝罪 (tạ lỗi)
罰|PHẠT|バツ|—|14|Trừng phạt|罰金 (tiền phạt), 罰する (phạt)
警|CẢNH|ケイ|—|19|Cảnh báo, cảnh sát|警察 (cảnh sát), 警告 (cảnh báo)
察|SÁT|サツ|—|14|Quan sát, cảnh sát|警察 (cảnh sát), 観察 (quan sát)
犯|PHẠM|ハン|おか(す)|5|Phạm tội, thủ phạm|犯人 (thủ phạm), 犯罪 (tội phạm)
捕|BỘ|ホ|つか(まえる)|10|Bắt giữ|捕まえる (bắt giữ), 逮捕 (bắt giam)
逃|ĐÀO|トウ|に(げる)|9|Chạy trốn|逃げる (chạy trốn), 逃がす (bỏ lỡ)
隠|ẨN|イン|かく(す)|14|Ẩn nấp, che giấu|隠す (giấu), 隠れる (trốn)
探|THÁM|タン|さが(す)|11|Tìm kiếm, thám hiểm|探す (tìm kiếm), 探検 (thám hiểm)
訪|PHỎNG|ホウ|たず(ねる)|11|Đến thăm, phỏng vấn|訪問 (đến thăm), 訪ねる (ghé thăm)
招|CHIÊU|ショウ|まね(く)|8|Mời gọi, chiêu đãi|招待 (mời tiệc)
迎|NGHÊNH|ゲイ|むか(える)|7|Chào đón, đón tiếp|歓迎 (hoan nghênh), 迎える (đón)
辞|TỪ|ジ|や(める)|13|Từ chức, từ điển|辞める (nghỉ việc), 辞書 (từ điển)
退|THOÁI|タイ|しりぞ(く)|9|Rút lui, xuất viện|退院 (xuất viện), 退職 (nghỉ hưu)
移|DI|イ|うつ(る)|11|Di chuyển, dời chỗ|移動 (di chuyển), 移民 (nhập cư)
転|CHUYỂN|テン|ころ(ぶ)|11|Chuyển đổi, ngã|転勤 (chuyển công tác), 運転 (lái xe)
並|TỊNH|ヘイ|なら(ぶ)|8|Xếp hàng, song song|並ぶ (xếp hàng), 並べる (bày biện)
列|LIỆT|レツ|—|6|Hàng lối, đoàn tàu|列車 (tàu hỏa), 行列 (hàng người)
順|THUẬN|ジュン|—|12|Thuận lợi, thứ tự|順番 (thứ tự), 順調 (thuận lợi)
番|PHIÊN|バン|—|12|Số thứ tự, lượt|番号 (số hiệu), 番組 (chương trình)
号|HỆU|ゴウ|—|5|Số hiệu, ký hiệu|信号 (đèn tín hiệu), 暗証番号 (mã PIN)
標|TIÊU|ヒョウ|—|15|Mục tiêu, biển báo|目標 (mục tiêu), 標識 (biển báo)
準|CHUẨN|ジュン|—|13|Tiêu chuẩn, chuẩn bị|準備 (chuẩn bị), 基準 (tiêu chuẩn)
規|QUY|キ|—|11|Quy tắc, quy mô|規則 (quy tắc), 規模 (quy mô)
則|TẮC|ソク|—|9|Nguyên tắc, luật lệ|規則 (quy tắc), 原則 (nguyên tắc)
率|SUẤT|リツ,ソツ|ひき(いる)|11|Tỷ lệ, hiệu suất|効率 (hiệu suất), 確率 (xác suất)
割|CÁT|カツ|わ(る)|12|Chia, giảm giá, tỷ lệ|割引 (giảm giá), 割合 (tỷ lệ)
倍|BỘI|バイ|—|10|Gấp đôi, bội số|二倍 (gấp 2 lần)
均|QUÂN|キン|—|7|Đồng đều, trung bình|平均 (trung bình)
差|SAI|サ|さ(す)|10|Chênh lệch, sai khác|格差 (khoảng cách), 差別 (phân biệt)
比|TỶ|ヒ|くら(べる)|4|So sánh, tỷ lệ|比較 (so sánh), 比べる (so sánh)
類|LOẠI|ルイ|—|18|Chủng loại, phân loại|種類 (chủng loại), 書類 (tài liệu)
種|CHỦNG|シュ|たね|14|Giống loài, hạt giống|種類 (loại), 種 (hạt giống)
個|CÁ|コ|—|10|Cá nhân, cái (lượng từ)|個人 (cá nhân), 個性 (cá tính)
単|ĐƠN|タン|—|9|Đơn giản, đơn vị|単語 (từ vựng), 単純 (đơn giản)
純|THUẦN|ジュン|—|10|Thuần khiết, đơn thuần|単純 (đơn giản), 純粋 (thuần khiết)
複|PHỨC|フク|—|14|Phức tạp, nhiều|複雑 (phức tạp), 複数 (số nhiều)
雑|TẠP|ザツ|—|14|Tạp chí, phức tạp|雑誌 (tạp chí), 複雑 (phức tạp)
深|THÂM|シン|ふか(い)|11|Sâu sắc, sâu|深刻 (nghiêm trọng), 深い (sâu)
浅|THIỂN|セン|あさ(い)|9|Nông cạn, nhạt|浅い (nông)
濃|NÙNG|ノウ|こ(い)|16|Đậm đặc|濃い (đậm)
薄|BẠC|ハク|うす(い)|16|Mỏng, nhạt|薄い (mỏng/nhạt)
厚|HẬU|コウ|あつ(い)|9|Dày dặn, hậu hĩnh|厚い (dày)
細|TẾ|サイ|ほそ(い),こま(かい)|11|Nhỏ, chi tiết|細かい (chi tiết), 細い (mảnh)
太|THÁI|タイ|ふと(い)|4|To, béo|太い (to), 太る (tăng cân)
硬|NGẠNH|コウ|かた(い)|12|Cứng rắn|硬い (cứng)
軟|NHUYỄN|ナン|やわ(らかい)|11|Mềm dẻo, linh hoạt|柔軟 (linh hoạt)
鋭|NHUỆ|エイ|するど(い)|15|Sắc bén, nhạy bén|鋭い (sắc bén)
鈍|ĐỘN|ドン|にぶ(い)|12|Cùn, chậm chạp|鈍い (cùn/chậm)
荒|HOANG|コウ|あら(い)|9|Hoang dã, dữ dội|荒い (dữ dội/ẩu)
厳|NGHIÊM|ゲン|きび(しい)|17|Nghiêm khắc|厳しい (nghiêm khắc), 厳重 (nghiêm ngặt)
緩|HOÃN|カン|ゆる(い)|15|Lỏng lẻo, chậm rãi|緩い (lỏng), 緩和 (nới lỏng)
急|CẤP|キュウ|いそ(ぐ)|9|Gấp gáp, đột ngột|急激 (đột ngột), 緊急 (khẩn cấp)
静|TĨNH|セイ|しず(か)|14|Yên tĩnh, bình tĩnh|冷静 (bình tĩnh), 静か (yên tĩnh)
冷|LÃNH|レイ|つめ(たい)|7|Lạnh, bình tĩnh|冷静 (bình tĩnh), 冷房 (máy lạnh)
熱|NHIỆT|ネツ|あつ(い)|15|Nóng, nhiệt huyết|情熱 (đam mê), 熱心 (nhiệt tình)
燃|NHIÊN|ネン|も(える)|16|Cháy, nhiên liệu|燃える (cháy), 燃料 (nhiên liệu)
溶|DUNG|ヨウ|と(ける)|13|Tan chảy, hòa tan|溶ける (tan chảy)
凍|ĐÔNG|トウ|こお(る)|10|Đóng băng, đông lạnh|凍る (đóng băng), 冷凍 (đông lạnh)
乾|CÀN|カン|かわ(く)|11|Khô ráo|乾燥 (khô hanh), 乾杯 (cạn ly)
湿|THẤP|シツ|しめ(る)|12|Ẩm ướt|湿度 (độ ẩm), 湿気 (hơi ẩm)
流|LƯU|リュウ|なが(れる)|10|Chảy, lưu hành|流行 (thịnh hành), 交流 (giao lưu)
浮|PHÙ|フ|う(く)|10|Nổi lên, hiện lên|浮く (nổi), 浮かぶ (nảy ra)
沈|TRẦM|チン|しず(む)|7|Chìm xuống, lặn|沈む (chìm/lặn)
落|LẠC|ラク|お(ちる)|12|Rơi xuống, bình tĩnh|落ち着く (bình tĩnh), 落ち込む (chán nản)
倒|ĐẢO|トウ|たお(れる)|10|Đổ sập, ngất|倒れる (đổ), 面倒 (phiền phức)
壊|HOẠI|カイ|こわ(す)|16|Hỏng hóc, phá hủy|壊れる (hỏng), 破壊 (phá hủy)
破|PHÁ|ハ|やぶ(る)|10|Xé rách, phá vỡ|破る (xé/thất hứa), 破壊 (phá hủy)
折|CHIẾT|セツ|お(る)|7|Bẻ gãy, gấp|骨折 (gãy xương), 折る (gấp)
曲|KHÚC|キョク|ま(がる)|6|Cong, rẽ, bản nhạc|曲がる (rẽ), 作曲 (sáng tác nhạc)
伸|THÂN|シン|の(びる)|7|Dài ra, phát triển|伸びる (phát triển/dài ra)
縮|SÚC|シュク|ちぢ(む)|17|Co lại, thu hẹp|縮小 (thu hẹp), 縮む (co lại)
広|QUẢNG|コウ|ひろ(い)|5|Rộng lớn, quảng bá|広告 (quảng cáo), 広がる (lan rộng)
拡|KHUẾCH|カク|—|8|Mở rộng, phóng đại|拡大 (mở rộng)
散|TÁN|サン|ち(る)|12|Tản ra, bừa bộn|散歩 (đi dạo), 散らかる (bừa bộn)
集|TẬP|シュウ|あつ(まる)|12|Tập trung, thu thập|集中 (tập trung), 募集 (tuyển dụng)
積|TÍCH|セキ|つ(む)|16|Tích lũy, diện tích|積極的 (tích cực), 見積もり (báo giá)
極|CỰC|キョク|きわ(める)|12|Cực độ, tích cực|積極的 (tích cực), 極めて (cực kỳ)
限|HẠN|ゲン|かぎ(る)|9|Giới hạn|期限 (thời hạn), 制限 (hạn chế)
域|VỰC|イキ|—|11|Khu vực, vùng|地域 (khu vực)
囲|VI|イ|かこ(む)|7|Bao quanh, phạm vi|範囲 (phạm vi), 雰囲気 (bầu không khí)
範|PHẠM|ハン|—|15|Phạm vi, khuôn mẫu|範囲 (phạm vi), 模範 (gương mẫu)
層|TẦNG|ソウ|—|14|Tầng lớp, lớp|高層ビル (tòa nhà cao tầng)
段|ĐOẠN|ダン|—|9|Bậc thang, giai đoạn|階段 (cầu thang), 手段 (phương tiện)
階|GIAI|カイ|—|12|Tầng lầu, giai đoạn|段階 (giai đoạn), 階段 (cầu thang)
途|ĐỒ|ト|—|10|Giữa đường, lộ trình|途中 (giữa đường), 用途 (công dụng)
程|TRÌNH|テイ|ほど|12|Mức độ, hành trình|程度 (mức độ), 日程 (lịch trình)
度|ĐỘ|ド|たび|9|Mức độ, lần, chế độ|制度 (chế độ), 態度 (thái độ)
態|THÁI|タイ|—|14|Trạng thái, thái độ|状態 (trạng thái), 態度 (thái độ)
状|TRẠNG|ジョウ|—|7|Tình trạng, bức thư|状況 (tình huống), 賞状 (giấy khen)
況|HUỐNG|キョウ|—|8|Tình huống, hoàn cảnh|状況 (tình hình), 不況 (suy thoái)
象|TƯỢNG|ショウ,ゾウ|—|12|Hiện tượng, ấn tượng|現象 (hiện tượng), 印象 (ấn tượng)
印|ẤN|イン|しるし|6|Con dấu, ấn tượng|印象 (ấn tượng), 印刷 (in ấn)
刷|LOÁT|サツ|す(る)|8|In ấn|印刷 (in ấn)
録|LỤC|ロク|—|16|Ghi âm, đăng ký|登録 (đăng ký), 録音 (ghi âm)
編|BIÊN|ヘン|あ(む)|15|Biên tập, đan|編集 (biên tập), 編む (đan)
訳|DỊCH|ヤク|わけ|11|Biên dịch, lý do|翻訳 (dịch thuật), 言い訳 (biện minh)
句|CÚ|ク|—|5|Câu, cụm từ|文句 (phàn nàn), 俳句 (thơ Haiku)
章|CHƯƠNG|ショウ|—|11|Đoạn văn, chương|文章 (đoạn văn)
稿|CẢO|コウ|—|15|Bản thảo|原稿 (bản thảo)
誌|CHÍ|シ|—|14|Tạp chí|雑誌 (tạp chí), 日誌 (nhật ký)
版|BẢN|ハン|—|8|Xuất bản, phiên bản|出版 (xuất bản)
刊|SAN|カン|—|5|Ấn phẩm phát hành|週刊誌 (tuần san)
響|HƯỞNG|キョウ|ひび(く)|20|Vang vọng, ảnh hưởng|影響 (ảnh hưởng), 響く (vang lên)
影|ẢNH|エイ|かげ|15|Cái bóng, ảnh hưởng|影響 (ảnh hưởng), 撮影 (quay chụp)
撮|TOÁT|サツ|と(る)|15|Chụp ảnh, quay phim|撮影 (chụp ảnh/quay phim)
放|PHÓNG|ホウ|はな(す)|8|Phát sóng, thả ra|放送 (phát sóng), 開放 (mở cửa)
絡|LẠC|ラク|から(む)|12|Liên lạc, quấn vào|連絡 (liên lạc)
接|TIẾP|セツ|つ(ぐ)|11|Tiếp xúc, phỏng vấn|面接 (phỏng vấn), 直接 (trực tiếp)
触|XÚC|ショク|さわ(る),ふ(れる)|13|Chạm vào, tiếp xúc|触る (chạm), 接触 (tiếp xúc)
頼|LẠI|ライ|たの(む),たよ(る)|16|Nhờ vả, tin cậy|信頼 (tin cậy), 頼もしい (đáng tin)
託|THÁC|タク|—|10|Ủy thác|委託 (ủy thác)
承|THỪA|ショウ|うけたまわ(る)|8|Chấp thuận, thừa nhận|承認 (phê duyệt), 承知 (đã rõ)
諾|NẶC|ダク|—|15|Đồng ý, chấp thuận|承諾 (chấp thuận)
賛|TÁN|サン|—|15|Tán thành, ủng hộ|賛成 (tán thành)
否|PHỦ|ヒ|いな|7|Phủ định, không|否定 (phủ định), 賛否 (tán thành/phản đối)
批|PHÊ|ヒ|—|7|Phê bình, chỉ trích|批判 (phê phán), 批評 (phê bình)
疑|NGHI|ギ|うたが(う)|14|Nghi ngờ, nghi vấn|疑問 (thắc mắc), 疑う (nghi ngờ)
惑|HOẶC|ワク|まど(う)|12|Làm phiền, bối rối|迷惑 (phiền phức)
迷|MÊ|メイ|まよ(う)|9|Lạc đường, phân vân|迷う (phân vân), 迷惑 (phiền hà)
悩|NÃO|ノウ|なや(む)|10|Phiền não, trăn trở|悩む (trăn trở), 悩み (nỗi lo)
焦|TIÊU|ショウ|あせ(る)|12|Sốt ruột, cháy khét|焦る (cuống lên), 焦点 (tiêu điểm)
恐|KHỦNG|キョウ|おそ(れる)|10|Sợ hãi, e ngại|恐れ (nguy cơ), 恐怖 (nỗi sợ)
怖|BỐ|フ|こわ(い)|8|Đáng sợ|怖い (sợ)
恥|SỈ|チ|は(じる)|10|Xấu hổ, ngượng|恥ずかしい (xấu hổ)
悔|HỐI|カイ|く(いる)|9|Hối hận, tiếc nuối|後悔 (hối hận), 悔しい (tiếc nuối)
羨|TIỆN|セン|うらや(む)|13|Ghen tị, ngưỡng mộ|羨ましい (đáng ghen tị)
憧|SUNG|ショウ|あこが(れる)|15|Ngưỡng mộ, mơ ước|憧れる (ngưỡng mộ)
誇|KHOA|コ|ほこ(る)|13|Tự hào, kiêu hãnh|誇り (niềm tự hào)
敬|KÍNH|ケイ|うやま(う)|12|Kính trọng|尊敬 (tôn kính), 敬語 (kính ngữ)
礼|LỄ|レイ|—|5|Lễ nghi, lời cảm ơn|失礼 (thất lễ), 礼儀 (lễ nghi)
謝|TẠ|シャ|あやま(る)|17|Cảm ơn, xin lỗi|感謝 (cảm tạ), 謝る (xin lỗi)
祝|CHÚC|シュク|いわ(う)|9|Chúc mừng, ngày lễ|お祝い (quà mừng), 祝日 (ngày lễ)
祈|KỲ|キ|いの(る)|8|Cầu nguyện|祈る (cầu nguyện), 祈願 (cầu khẩn)
夢|MỘNG|ム|ゆめ|13|Giấc mơ, say mê|夢中 (say mê), 夢 (ước mơ)
眠|MIÊN|ミン|ねむ(る)|10|Ngủ, buồn ngủ|睡眠 (giấc ngủ), 眠い (buồn ngủ)
疲|BÌ|ヒ|つか(れる)|10|Mệt mỏi|疲れる (mệt), 疲労 (sự mệt mỏi)
痛|THỐNG|ツウ|いた(い)|12|Đau đớn|頭痛 (đau đầu), 痛い (đau)
療|LIỆU|リョウ|—|17|Điều trị y tế|医療 (y tế), 治療 (chữa trị)
診|CHẨN|シン|み(る)|12|Khám bệnh, chẩn đoán|診察 (khám bệnh), 健康診断 (khám SK)
血|HUYẾT|ケツ|ち|6|Máu|血液 (máu), 出血 (chảy máu)
骨|CỐT|コツ|ほね|10|Xương|骨折 (gãy xương), 骨 (xương)
筋|CÂN|キン|すじ|12|Cơ bắp, mạch|筋肉 (cơ bắp)
肌|CƠ|キ|はだ|6|Làn da|肌 (làn da), 肌寒い (se lạnh)
息|TỨC|ソク|いき|10|Hơi thở, nghỉ ngơi|深呼吸 (hít thở sâu), 休息 (nghỉ ngơi)
涙|LỆ|ルイ|なみだ|10|Nước mắt|涙 (nước mắt)
汗|HÃN|カン|あせ|6|Mồ hôi|汗 (mồ hôi)
髪|PHÁT|ハツ|かみ|14|Mái tóc|髪型 (kiểu tóc), 白髪 (tóc bạc)
肩|KIÊN|ケン|かた|8|Bờ vai|肩こり (mỏi vai)
腰|YÊU|ヨウ|こし|13|Thắt lưng, hông|腰痛 (đau lưng)
腕|OẢN|ワン|うで|12|Cánh tay, tay nghề|腕時計 (đồng hồ đeo tay)
胸|HUNG|キョウ|むね|10|Ngực, tấm lòng|胸 (ngực)
腹|PHÚC|フク|はら|13|Cái bụng|腹痛 (đau bụng), 空腹 (đói bụng)
背|BỐI|ハイ|せ|9|Lưng, chiều cao|背中 (lưng), 背景 (bối cảnh)
胃|VỊ|イ|—|9|Dạ dày|胃薬 (thuốc dạ dày)
臓|TẠNG|ゾウ|—|19|Nội tạng|心臓 (trái tim), 内臓 (nội tạng)
脳|NÃO|ノウ|—|11|Bộ não|頭脳 (trí não)
齢|LINH|レイ|—|17|Tuổi tác|年齢 (tuổi tác), 高齢化 (già hóa)
婚|HÔN|コン|—|11|Kết hôn|結婚 (kết hôn), 離婚 (ly hôn)
夫|PHU|フ|おっと|4|Người chồng|夫婦 (vợ chồng), 工夫 (sáng tạo)
婦|PHỤ|フ|—|11|Người vợ, phụ nữ|夫婦 (vợ chồng), 主婦 (nội trợ)
妻|THÊ|サイ|つま|8|Vợ (của mình)|妻 (vợ), 夫妻 (vợ chồng)
孫|TÔN|ソン|まご|10|Cháu (của ông bà)|孫 (cháu)
祖|TỔ|ソ|—|9|Tổ tiên, ông bà|祖父 (ông), 祖母 (bà)
育|DỤC|イク|そだ(てる)|8|Nuôi dạy, giáo dục|教育 (giáo dục), 育児 (nuôi con)
幼|ẤU|ヨウ|おさな(い)|5|Nhỏ bé, thơ ấu|幼児 (trẻ nhỏ), 幼稚園 (mẫu giáo)
児|NHI|ジ|—|7|Trẻ em, nhi đồng|小児科 (khoa nhi), 育児 (nuôi con)
若|NHƯỢC|ジャク|わか(い)|8|Trẻ tuổi|若者 (giới trẻ), 若い (trẻ)
老|LÃO|ロウ|お(いる)|6|Già, cao tuổi|老人 (người già), 老後 (tuổi già)
亡|VONG|ボウ|な(くなる)|3|Qua đời, mất|亡くなる (qua đời), 死亡 (tử vong)
葬|TÁNG|ソウ|ほうむ(る)|12|Tang lễ|葬式 (đám tang)
墓|MỘ|ボ|はか|13|Ngôi mộ|お墓参り (đi tảo mộ)
仏|PHẬT|ブツ|ほとけ|4|Đức Phật, nước Pháp|仏教 (Phật giáo)
神|THẦN|シン,ジン|かみ|9|Thần linh, tinh thần|神社 (đền Thần), 精神 (tinh thần)
精|TINH|セイ|—|14|Tinh thần, chính xác|精神 (tinh thần), 精度 (độ chính xác)
素|TỐ|ソ,ス|—|10|Chất liệu, mộc mạc|素材 (chất liệu), 素直 (thẳng thắn)
材|TÀI|ザイ|—|7|Vật liệu, nhân tài|材料 (vật liệu), 教材 (giáo trình)
鉄|THIẾT|テツ|—|13|Sắt, đường sắt|鉄道 (đường sắt), 鉄骨 (khung thép)
銅|ĐỒNG|ドウ|—|14|Kim loại đồng|銅メダル (huy chương đồng)
鉱|KHOÁNG|コウ|—|13|Khoáng sản|鉱物 (khoáng vật)
炭|THÁN|タン|すみ|9|Than, cacbon|二酸化炭素 (khí CO2)
油|DU|ユ|あぶら|8|Dầu ăn, xăng dầu|石油 (dầu mỏ), 油断 (chủ quan)
煙|YÊN|エン|けむり|13|Khói, thuốc lá|禁煙 (cấm hút thuốc), 煙 (khói)
灰|HÔI|カイ|はい|6|Tro, màu xám|灰色 (màu xám), 灰皿 (gạt tàn)
砂|SA|サ,シャ|すな|9|Cát|砂漠 (sa mạc), 砂浜 (bãi cát)
岩|NHAM|ガン|いわ|8|Tảng đá lớn|岩石 (đá tảng)
岸|NGẠN|ガン|きし|8|Bờ biển, bờ sông|海岸 (bờ biển), 対岸 (bờ bên kia)
湾|LOAN|ワン|—|12|Vịnh biển|東京湾 (vịnh Tokyo)
湖|HỒ|コ|みずうみ|12|Cái hồ lớn|湖 (hồ)
滝|LUNG|—|たき|13|Thác nước|滝 (thác nước)
泉|TUYỀN|セン|いずみ|9|Suối nguồn|温泉 (suối nước nóng)
坂|PHẢN|ハン|さか|7|Con dốc|坂道 (đường dốc)
谷|CỐC|コク|たに|7|Thung lũng|谷 (thung lũng)
頂|ĐỈNH|チョウ|いただ(く)|11|Đỉnh núi, nhận (khiêm nhường)|頂上 (đỉnh núi), 頂く (nhận)
陸|LỤC|リク|—|11|Đất liền, lục địa|大陸 (đại lục), 着陸 (hạ cánh)
県|HUYỆN|ケン|—|9|Tỉnh (Nhật Bản)|県庁 (ủy ban tỉnh)
府|PHỦ|フ|—|8|Phủ (Osaka/Kyoto), chính phủ|政府 (chính phủ), 大阪府 (phủ Osaka)
庁|SẢNH|チョウ|—|5|Cơ quan hành chính|市庁舎 (tòa thị chính)
署|THỰ|ショ|—|13|Đồn, sở, ký tên|警察署 (sở cảnh sát), 署名 (ký tên)
局|CỤC|キョク|—|7|Cục, bưu điện, kết cục|郵便局 (bưu điện), 結局 (rốt cuộc)
郵|BƯU|ユウ|—|11|Bưu chính|郵便 (bưu điện)
宅|TRẠCH|タク|—|6|Nhà riêng, giao tận nhà|自宅 (nhà riêng), 宅配便 (giao hàng)
駐|TRÚ|チュウ|—|15|Đỗ xe, thường trú|駐車場 (bãi đỗ xe), 駐車禁止 (cấm đỗ)
停|ĐÌNH|テイ|—|11|Tạm dừng, trạm dừng|停電 (mất điện), バス停 (trạm buýt)
遅|TRÌ|チ|おそ(い)|12|Chậm trễ|遅延 (chậm chuyến), 遅刻 (đi muộn)
渋|SÁP|ジュウ|しぶ(い)|11|Tắc đường, vị chát|渋滞 (tắc đường)
滞|TRỆ|タイ|とどこお(る)|13|Đình trệ, lưu trú|滞在 (lưu trú), 渋滞 (kẹt xe)
券|KHOÁN|ケン|—|8|Vé, phiếu|定期券 (vé tháng), 整理券 (phiếu thứ tự)
札|TRÁT|サツ|ふだ|5|Tiền giấy, thẻ bài|千円札 (tờ 1000 yên), 改札 (soát vé)
貨|HÓA|カ|—|11|Hàng hóa, tiền tệ|通貨 (tiền tệ), 貨物 (hàng hóa)
幣|TỆ|ヘイ|—|15|Tiền giấy, tiền tệ|紙幣 (tiền giấy)
換|HOÁN|カン|か(える)|12|Đổi, thay thế|交換 (trao đổi), 両替 (đổi tiền)
替|THẾ|タイ|か(える)|12|Thay thế, đổi tiền|両替 (đổi tiền), 取り替える (thay mới)
貸|THẢI|タイ|か(す)|12|Cho vay, cho thuê|貸し出し (cho mượn)
借|TÁ|シャク|か(りる)|10|Vay mượn|借金 (nợ nần), 借りる (mượn)
返|PHẢN|ヘン|かえ(す)|7|Trả lại, phản hồi|返事 (hồi âm), 返品 (trả hàng)
戻|LỆ|レイ|もど(る)|7|Quay trở lại|戻る (quay lại), 戻す (trả về chỗ cũ)
寄|KÝ|キ|よ(る)|11|Ghé qua, quyên góp|寄付 (quyên góp), 立ち寄る (ghé ngang)
贈|TẶNG|ゾウ|おく(る)|18|Tặng quà, biếu|贈り物 (quà tặng), 贈答 (biếu tặng)
客|KHÁCH|キャク|—|9|Khách hàng|顧客 (khách hàng), 観客 (khán giả)
席|TỊCH|セキ|—|10|Chỗ ngồi, tham dự|出席 (có mặt), 満席 (hết chỗ)
座|TỌA|ザ|すわ(る)|10|Ngồi, tài khoản|口座 (tài khoản), 座席 (ghế ngồi)
居|CƯ|キョ|い(る)|8|Cư trú, phòng khách|居酒屋 (quán nhậu), 居間 (phòng khách)
留|LƯU|リュウ|と(める)|10|Lưu lại, du học|留学 (du học), 留守 (vắng nhà)
醒|TỈNH|セイ|さ(める)|16|Tỉnh táo|覚醒 (thức tỉnh)
`;

  // Định dạng Ngữ pháp: Mẫu câu|Cấu trúc|Nghĩa|Ghi chú|Ví dụ Nhật|Dịch Việt
  const RAW_GRAMMAR_N3 = `
～ことがある (Thỉnh thoảng)|V-辞書形 / V-ない + ことがある|Thỉnh thoảng có lúc làm / không làm V|Khác với V-たことがある (đã từng).|忙しいときは昼ごはんを食べないこともある。|Khi bận thỉnh thoảng tôi cũng không ăn trưa.
～ことだ (Lời khuyên)|V-辞書形 / V-ない + ことだ|Điều quan trọng là nên / không nên làm V|Khuyên nhủ mang tính nguyên tắc chung.|上手になりたければ毎日音読することだ。|Nếu muốn giỏi thì nên đọc to mỗi ngày.
～ことにしている|V-辞書形 / V-ない + ことにしている|Đặt ra nguyên tắc / duy trì thói quen...|Thói quen chủ động duy trì đều đặn.|毎日寝る前に20分読書することにしている。|Tôi giữ thói quen đọc sách 20 phút trước khi ngủ.
～ということだ|Thể thông thường + ということだ|Nghe nói là... / Có nghĩa là...|Truyền đạt tin trang trọng hoặc giải thích.|来週から新しい制度が始まるということだ。|Nghe nói từ tuần sau chế độ mới sẽ bắt đầu.
～というのは|Từ/Cụm từ + というのは ～ のことだ|Cái gọi là... có nghĩa là...|Định nghĩa, giải thích khái niệm.|シャドーイングというのは音声を追いかけて発音する練習法だ。|Shadowing là phương pháp luyện nói đuổi theo giọng mẫu.
～といっても|Thể thông thường / N + といっても|Tuy nói là... nhưng thực tế thì...|Giới hạn mức độ để tránh hiểu quá lên.|日本語が話せるといっても日常会話レベルです。|Tuy nói là biết tiếng Nhật nhưng mới mức giao tiếp hằng ngày.
～というより|A + というより (むしろ) + B|Đúng hơn là B chứ không hẳn là A|Đưa ra cách miêu tả chính xác hơn.|彼は友達というより家族のような存在だ。|Anh ấy giống người nhà hơn là một người bạn.
～に関して / ～に関する|Danh từ + に関して / に関する + N|Liên quan tới vấn đề...|Trang trọng và rộng hơn ～について.|日本の建築基準に関して調べています。|Tôi đang tìm hiểu liên quan đến tiêu chuẩn xây dựng Nhật.
～に比べて (にくらべて)|Danh từ + に比べて|So với N thì...|Đối chiếu sự khác biệt rõ rệt.|去年に比べて今年の夏はずっと暑い。|So với năm ngoái thì mùa hè năm nay nóng hơn hẳn.
～に加えて (にくわえて)|Danh từ + に加えて|Thêm vào N thì còn...|Bổ sung thêm yếu tố cùng chiều.|大雨に加えて強い風も吹き始めた。|Thêm vào mưa lớn thì gió mạnh cũng bắt đầu thổi.
～に限らず (にかぎらず)|Danh từ + に限らず|Không chỉ giới hạn ở N mà còn...|Mở rộng phạm vi đối tượng.|このアプリは学生に限らず社会人にも人気だ。|Ứng dụng này không chỉ học sinh mà cả người đi làm cũng thích.
～に限って (にかぎって)|Danh từ + に限って|Đúng vào lúc... thì lại / Riêng N thì không...|Trớ trêu hoặc khẳng định niềm tin tuyệt đối.|傘を持たない日に限って雨が降る。|Cứ đúng ngày không mang ô thì trời lại đổ mưa.
～にかわって / ～にかわり|Danh từ + にかわって|Thay mặt cho / Thay thế cho N|Làm thay vai trò hoặc chuyển đổi cái mới.|社長にかわって部長が挨拶しました。|Trưởng phòng đã phát biểu thay mặt cho giám đốc.
～において / ～における|Danh từ + において / における + N|Tại (địa điểm, thời điểm, lĩnh vực)|Văn viết trang trọng tương đương で.|会議は東京の本社において行われます。|Cuộc họp được tổ chức tại trụ sở chính ở Tokyo.
～にわたって|Thời gian/Phạm vi + にわたって|Kéo dài suốt / Trải rộng khắp...|Nhấn mạnh quy mô lớn.|三日間にわたって国際会議が開かれた。|Hội nghị quốc tế diễn ra kéo dài suốt 3 ngày.
～をめぐって|Danh từ + をめぐって / をめぐる + N|Xoay quanh vấn đề N (thường có tranh cãi)|Hay đi với 議論, 争い, 対立.|新しい建設計画をめぐって議論が続いている。|Cuộc tranh luận vẫn tiếp diễn xoay quanh kế hoạch xây dựng mới.
～にもとづいて|Danh từ + にもとづいて|Căn cứ vào, dựa trên (dữ liệu, luật)|Nhấn mạnh căn cứ khách quan/quy định.|調査結果にもとづいて計画を修正した。|Chỉnh sửa kế hoạch căn cứ theo kết quả khảo sát.
～にかけては|Lĩnh vực N + にかけては|Riêng về khoản N thì (không ai bằng)|Vế sau luôn khen ngợi năng lực.|図面を描く速さにかけては彼が社内で一番だ。|Riêng về tốc độ vẽ bản vẽ thì anh ấy số một công ty.
～からすると / ～からすれば|Danh từ + からすると|Xét từ góc độ N / Nhìn từ lập trường N|Nhận định từ dấu hiệu hoặc lập trường.|彼の表情からすると、試験はうまくいったようだ。|Nhìn nét mặt anh ấy có vẻ kỳ thi đã suôn sẻ.
～からいうと / ～からいえば|Danh từ + からいうと|Nói xét theo khía cạnh N thì...|Đánh giá từ một tiêu chí cụ thể.|実力からいうと、彼は十分N3に合格できる。|Xét về thực lực thì anh ấy dư sức đỗ N3.
～にしては|N / Thể thông thường + にしては|So với tư cách/trình độ N thì (bất ngờ)|Thường đi sau danh từ chỉ tiêu chuẩn.|初めて作ったにしてはとても美味しいですね。|So với lần đầu nấu thì ngon quá trời luôn.
～としても|Thể thông thường + としても|Cho dù giả sử là... đi nữa thì vẫn...|Giả thiết bất lợi nhưng kết luận không đổi.|たとえ雨が降ったとしても予定通り出発します。|Cho dù trời mưa đi nữa vẫn khởi hành đúng kế hoạch.
～さえ (Thậm chí ngay cả)|Danh từ + (trợ từ) + さえ|Thậm chí ngay cả N cũng...|Đưa ra ví dụ cực đoan nhất để nhấn mạnh.|忙しすぎて昼ごはんを食べる時間さえなかった。|Bận đến mức thậm chí không có thời gian ăn trưa.
～こそ|Danh từ / V-て + こそ|Chính là... (nhấn mạnh tuyệt đối)|Thường dùng để khẳng định mạnh mẽ.|今年こそ絶対にN3に合格したいです。|Chính năm nay tôi nhất định muốn đỗ N3.
～ほど (Đến mức)|Thể thông thường / N + ほど|Đến mức... / Không... bằng N|Diễn tả mức độ cao bằng ví von.|涙が出るほど笑いました。|Tôi đã cười đến mức chảy cả nước mắt.
～くらい / ～ぐらい|Thể thông thường / N + くらい|Đến mức... / Ít ra cỡ N|Ví von hoặc coi nhẹ mức độ.|誰でもできるくらい簡単な作業です。|Là công việc đơn giản đến mức ai cũng làm được.
～だけあって|N / Thể thông thường + だけあって|Đúng là... có khác (xứng danh)|Khen ngợi kết quả xứng đáng với lý do.|10年間日本に住んでいただけあって発音が自然だ。|Đúng là sống ở Nhật 10 năm có khác, phát âm tự nhiên thật.
～だけに|Thể thông thường (なAな/N) + だけに|Chính vì... nên lại càng...|Cảm xúc hoặc kết quả tăng mạnh hơn.|一生懸命準備しただけに成功して本当に嬉しい。|Chính vì chuẩn bị hết mình nên thành công thấy vui vô cùng.
～ものだから|Thể thông thường (なAな/Nな) + ものだから|Tại vì... (biện minh, giải thích)|Văn nói dùng もんだから.|道がひどく混んでいたものだから遅れました。|Tại đường tắc quá nên tôi bị đến muộn.
～結果 (けっか)|V-た / N の + 結果|Kết quả sau khi làm V là...|Kết quả sau quá trình nỗ lực/điều tra.|何度も実験を重ねた結果、ついに成功した。|Kết quả sau nhiều lần thí nghiệm liên tiếp, cuối cùng đã thành công.
～あまり|V-辞書形 / N の / なAな + あまり|Vì quá... (cảm xúc) nên dẫn đến...|Dẫn đến kết quả ngoài kiểm soát.|緊張のあまり言うべきことを忘れてしまった。|Vì quá căng thẳng nên tôi quên mất điều định nói.
～によって / ～ことによって|V-辞書形こと / N + によって|Nhờ phương pháp / Do nguyên nhân...|Cách thức đạt mục tiêu hoặc nguyên nhân.|声に出して練習することによって会話力が上がる。|Bằng cách luyện đọc thành tiếng mà năng lực hội thoại tăng lên.
～際に (さいに)|V-辞書形 / V-た / N の + 際に|Nhân dịp / Khi làm V (trang trọng)|Lịch sự hơn ～ときに trong công việc.|お帰りの際にお忘れ物がないかご確認ください。|Khi ra về xin quý khách kiểm tra xem có quên đồ không.
～たとたん (に)|V-た + とたん (に)|Ngay vừa lúc làm V xong thì bất ngờ...|Vế sau là sự việc bất ngờ tức thì.|窓を開けたとたん、冷たい風が入ってきた。|Vừa mới mở cửa sổ ra thì gió lạnh ùa vào ngay.
～かと思うと / ～かと思ったら|V-た + かと思うと|Cứ tưởng vừa mới... thì lập tức đã...|Biến đổi nhanh chóng đến bất ngờ.|雨がやんだかと思ったらまた降り出した。|Cứ tưởng trời vừa tạnh mưa thì lại đổ mưa tiếp.
～間に / ～間 (あいだ)|V-ている / N の + 間に / 間|Trong lúc (1 khoảnh khắc) / Trong suốt...|間に đi hành động ngắn; 間 đi hành động kéo dài.|留守の間に荷物が届いていた。|Trong lúc vắng nhà thì bưu phẩm đã được giao tới.
～て以来 (ていらい)|V-て / Mốc thời gian + 以来|Kể từ sau khi... đến tận bây giờ|Trạng thái kéo dài liên tục đến hiện tại.|日本へ来て以来、毎日自炊を続けている。|Kể từ khi sang Nhật đến nay, ngày nào tôi cũng tự nấu ăn.
～てからでないと|V-て + からでないと ～ ない|Nếu không làm xong V1 trước thì không thể V2|Vế sau luôn mang nghĩa phủ định.|実物を見てからでないと購入を決められない。|Nếu chưa xem vật thật thì không thể quyết định mua.
～きれない|V-ます (bỏ ます) + きれない|Không thể làm hết nổi (quá nhiều/khó)|Ngược nghĩa với ～きる.|料理が多すぎて全部食べきれなかった。|Đồ ăn nhiều quá nên tôi không ăn hết nổi.
～かけの|V-ます (bỏ ます) + かけの N|Đang làm dở dang...|Bổ nghĩa trực tiếp cho danh từ.|机の上に読みかけの本が置いてある。|Trên bàn có đặt quyển sách đang đọc dở.
～ようとする|V-意向形 + とする|Định làm V / Cố gắng làm V|Nỗ lực hoặc trạng thái sắp xảy ra.|家を出ようとしたとき急に雨が降り出した。|Đúng lúc định ra khỏi nhà thì trời đổ mưa.
～ようとしない|V-意向形 + としない|Không hề có ý định / Không chịu làm V|Thái độ ngoan cố của ngôi thứ 3.|彼は人のアドバイスを聞こうとしない。|Anh ta không chịu lắng nghe lời khuyên của người khác.
～ずに|V-ない (bỏ ない) + ずに (する→せずに)|Mà không làm V (trang trọng hơn ないで)|Hay dùng trong văn viết và thông báo.|辞書を引かずに長い文章を読んでみた。|Tôi đã thử đọc đoạn văn dài mà không tra từ điển.
～なくても済む|V-なくても + 済む|Không cần làm V cũng xong / tránh được V|Nhấn mạnh sự tiện lợi, nhẹ nhõm.|クラウド同期があれば毎回コピーしなくても済む。|Có đồng bộ đám mây thì không cần mỗi lần phải copy nữa.
～ずにはいられない|V-ない (bỏ ない) + ずにはいられない|Không thể không làm V (không kìm nổi)|Cảm xúc tự nhiên trào dâng không ngăn nổi.|その映画を見て泣かずにはいられなかった。|Xem bộ phim đó tôi không thể kìm được nước mắt.
～に違いない|Thể thông thường + に違いない|Chắc chắn không sai vào đâu được|Suy đoán với độ tin tưởng rất cao.|毎日練習すれば必ず上達するに違いない。|Luyện tập mỗi ngày thì chắc chắn sẽ tiến bộ.
～に決まっている|Thể thông thường + に決まっている|Chắc chắn là thế rồi (khẳng định chủ quan)|Văn nói tự nhiên hơn に違いない.|あんなに努力したのだから合格するに決まっている。|Nỗ lực đến thế cơ mà, chắc chắn là đỗ rồi.
～わけがない|Thể thông thường (なAな/Nの) + わけがない|Không đời nào có chuyện...|Phủ định mạnh mẽ dựa trên lẽ thường.|一度も練習せずに話せるようになるわけがない。|Không tập lần nào thì không đời nào nói được.
～ような気がする|Thể thông thường (なAな/Nの) + ような気がする|Tôi có cảm giác hình như là...|Suy đoán mơ hồ theo trực giác cá nhân.|どこかで彼に会ったことがあるような気がする。|Tôi có cảm giác hình như đã gặp anh ấy ở đâu đó.
～らしい (Đúng chất N)|Danh từ + らしい|Đúng chất N / Ra dáng N|Khác với らしい (nghe nói).|今日は暖かくて本当に春らしい天気ですね。|Hôm nay ấm áp, đúng là thời tiết mùa xuân thật.
～てほしい / ～てもらいたい|Người に + V-てほしい / V-ないでほしい|Mong muốn ai đó làm / đừng làm V|Dùng với người ngang hàng hoặc cấp dưới.|もう少しゆっくり話してほしいです。|Tôi muốn bạn nói chậm hơn một chút.
～させていただく|V-使役て + いただく|Tôi xin phép được làm V (khiêm nhường)|Cực kỳ thông dụng khi phát biểu, xin phép.|私から本日の企画を説明させていただきます。|Tôi xin phép được trình bày về dự án hôm nay ạ.
～お～ください|お + V-ます(bỏ ます) + ください / ごNください|Xin quý khách vui lòng làm V|Yêu cầu trang trọng hơn ～てください.|どうぞこちらでお待ちください。|Xin quý khách vui lòng ngồi đợi ở đây ạ.
～とともに|V-辞書形 / N + とともに|Cùng với... / Đồng thời với việc...|Biến đổi đồng bộ hoặc làm cùng ai đó.|技術の進歩とともに働き方も変わってきた。|Cùng với sự tiến bộ công nghệ, cách làm việc cũng đổi.
～ば ～ほど|V-ば V-るほど / A-ければ A-いほど|Càng... càng...|Tỷ lệ thuận giữa hai mức độ.|日本語は話せば話すほど楽しくなる。|Tiếng Nhật càng nói càng thấy vui.
～から ～にかけて|Mốc 1 から Mốc 2 にかけて|Từ khoảng A đến khoảng B (thời gian/nơi)|Khoảng ước lượng không quá cứng nhắc.|今夜から明日の朝にかけて雨が降るでしょう。|Từ tối nay đến sáng mai trời có lẽ sẽ mưa.
～にかけて|N1 から N2 にかけて|Trải dài từ N1 đến N2|Dùng cho khu vực địa lý hoặc mùa.|関東から東北にかけて広い範囲で雪が降った。|Tuyết rơi diện rộng từ Kanto đến Tohoku.
～おきに|Số lượng + おきに|Cứ cách [khoảng] lại một lần|VD: 10分おきに (cứ cách 10 phút).|このバスは15分おきに出発します。|Xe buýt này cứ cách 15 phút lại xuất phát.
～ごとに|V-辞書形 / Danh từ + ごとに|Cứ mỗi... lại... / Từng... một|Lặp lại đều đặn hoặc phân chia từng nhóm.|テストを受けるごとに点数が上がっている。|Cứ mỗi lần thi là điểm số lại tăng lên.
～たびに vs ～ごとに|たびに (mỗi dịp) vs ごとに (mỗi chu kỳ/nhóm)|Mỗi lần sự kiện xảy ra vs Mỗi đơn vị đều đặn|ごとに còn có nghĩa 'từng nhóm' (国ごとに).|国ごとに文化やマナーが異なります。|Từng quốc gia có văn hóa và phép lịch sự khác nhau.
～ばかりで|V-辞書形 / V-ている + ばかりで|Chỉ toàn... (theo chiều hướng xấu)|Không có tiến triển, chỉ thấy giảm/tăng xấu.|物価は上がるばかりで生活が大変だ。|Giá cả chỉ toàn tăng khiến cuộc sống vất vả.
～一方だ (いっぽうだ)|V-辞書形 + 一方だ|Càng ngày càng... (một chiều không dừng)|Thường dùng cho xu hướng tăng/giảm mạnh.|少子化の影響で人口は減る一方だ。|Do giảm sinh nên dân số ngày càng giảm mạnh.
～反面 (はんめん)|Thể thông thường (なAな/Nの) + 反面|Mặt khác / Trái lại (hai mặt đối lập)|So sánh ưu và nhược điểm của cùng sự vật.|スマホは便利な反面、目が疲れやすい。|Điện thoại tiện lợi nhưng mặt khác lại dễ mỏi mắt.
～一方で (いっぽうで)|Thể thông thường + 一方で|Một mặt thì... mặt khác thì...|Trình bày 2 khía cạnh cùng tồn tại.|仕事が忙しい一方で、やりがいも大きい。|Công việc một mặt bận rộn, mặt khác cũng rất đáng làm.
～に対して (Đối lập)|Thể thông thường の + に対して|Trái ngược với A thì B lại...|So sánh sự tương phản giữa 2 chủ thể.|兄は活発なのに対して、弟は静かだ。|Trái với anh trai năng động thì em trai lại trầm tính.
～わりに vs ～にしては|わりに (mức độ) vs にしては (tư cách/chuẩn)|So với mức độ... vs So với tư cách...|Hai mẫu so sánh nghịch lý cốt lõi N3.|値段のわりに品質がとても良い。|So với giá tiền thì chất lượng rất tốt.
～てこそ|V-て + こそ|Chính vì đã làm V rồi mới thực sự...|Nhấn mạnh điều kiện tiên quyết duy nhất.|自分で経験してこそ本当の大変さが分かる。|Chính khi tự trải nghiệm mới hiểu nỗi vất vả thật sự.
～ばよかった|V-ば + よかった|Giá mà đã làm V thì tốt biết mấy|Hối tiếc về việc đã không làm.|もっと早く予約しておけばよかった。|Giá mà đặt trước sớm hơn thì tốt biết mấy.
～たらいいのに|V-たら + いいのに|Ước gì... thì hay biết mấy|Mong ước trái với thực tế hiện tại.|明日も休みだったらいいのに。|Ước gì ngày mai cũng được nghỉ thì hay quá.
～てよかった|V-て / V-なくて + よかった|May quá vì đã / đã không làm V|Cảm giác nhẹ nhõm, hài lòng.|諦めずに続けて本当によかった。|Thật may quá vì đã không bỏ cuộc mà tiếp tục.
～はずだった|Thể thông thường + はずだった|Lẽ ra theo dự định là... (nhưng không thành)|Thực tế đã diễn ra khác kế hoạch.|今日荷物が届くはずだったのにまだ来ない。|Lẽ ra hôm nay hàng phải tới mà vẫn chưa thấy.
～つもりだった|V-辞書形 / V-ない + つもりだった|Đã định là... (nhưng cuối cùng khác đi)|Ý định trong quá khứ không thực hiện được.|早く寝るつもりだったが、つい遅くなった。|Tôi đã định ngủ sớm nhưng lại lỡ thức khuya.
～ところだった|V-辞書形 + ところだった|Suýt chút nữa thì đã làm V (may thoát)|Thường đi với もう少しで / あぶなく.|もう少しで終電に乗り遅れるところだった。|Suýt chút nữa thì lỡ mất chuyến tàu cuối.
～たばかりだ|V-た + ばかりだ|Vừa mới làm V gần đây thôi|Cảm giác chủ quan là mới xảy ra.|先月このアプリを使い始めたばかりです。|Tôi mới bắt đầu dùng ứng dụng này tháng trước thôi.
～たところだ|V-た + ところだ|Vừa mới làm V xong tức thì|Thời điểm thực tế ngay sát hiện tại.|今ちょうど駅に着いたところです。|Bây giờ tôi đúng lúc vừa mới tới nhà ga.
～最中 (さいちゅう)|V-ている / N の + 最中だ|Đang ở giữa cao trào của việc...|Nhấn mạnh hành động đang diễn ra sôi nổi.|今、重要な会議の最中です。|Hiện tại đang giữa cuộc họp quan trọng.
～うちに (Khi còn)|A / Nの / V-ない + うちに|Tranh thủ lúc còn... (trước khi hết)|Hành động chủ động trước khi thay đổi.|記憶が新しいうちにノートにまとめよう。|Tranh thủ lúc trí nhớ còn mới hãy tóm tắt vào vở.
～きる (Hoàn tất/Cực hạn)|V-ます (bỏ ます) + きる|Làm xong trọn vẹn / Quá mức cực độ|VD: 言い切る (khẳng định chắc nịch).|一週間でN3の単語帳を一周読みきった。|Đọc hết một vòng sách từ vựng N3 trong 1 tuần.
～抜く (ぬく)|V-ます (bỏ ます) + 抜く|Kiên trì làm đến cùng|Vượt qua gian khổ để hoàn thành.|どんな困難があっても最後までやり抜く。|Dù có khó khăn nào cũng kiên trì làm đến cùng.
～得る (うる / える)|V-ます (bỏ ます) + 得る / 得ない|Có thể xảy ra / Không thể nào xảy ra|Phủ định luôn đọc là えない.|誰にでも起こり得るミスだから注意しよう。|Là lỗi có thể xảy ra với bất kỳ ai nên hãy cẩn thận.
～がたい|V-ます (bỏ ます) + がたい|Khó mà làm được (về mặt tâm lý)|Hay đi với 信じがたい, 許しがたい, 理解しがたい.|彼の行動は私には理解しがたい。|Hành động của anh ta tôi thật khó mà hiểu nổi.
～にくい vs ～づらい|にくい (khách quan) vs づらい (tâm lý/thể chất)|Khó làm vì tính chất vs Khó vì ngại/đau|づらい mang sắc thái khó xử về cảm xúc.|お世話になった先輩には断りづらい。|Với tiền bối đã giúp đỡ mình thì thật khó mở lời từ chối.
～やすい|V-ます (bỏ ます) + やすい|Dễ làm / Rất dễ xảy ra xu hướng...|Chia như tính từ đuôi い.|雨の日は道が滑りやすいので気をつけて。|Ngày mưa đường dễ trơn trượt nên cẩn thận nhé.
～がちだ|V-ます / N + がちだ|Thường hay bị (khuynh hướng xấu)|VD: 病気がち (hay ốm), 遅れがち.|忙しいと朝ごはんを抜きがちだ。|Hễ bận là rất hay bỏ bữa sáng.
～気味 (ぎみ)|V-ます / N + 気味だ|Hơi có triệu chứng / dấu hiệu...|Cảm nhận nhẹ từ chính bản thân.|最近少し太り気味なので運動を始めます。|Gần đây hơi có dấu hiệu tăng cân nên tôi bắt đầu tập thể dục.
～っぽい|N / V-ます / いA(bỏ い) + っぽい|Có vẻ giống / Hay có tính...|VD: 水っぽい (nhạt toẹt), 怒りっぽい (hay cáu).|彼は少し怒りっぽい性格です。|Anh ấy có tính cách hơi dễ nổi nóng.
～だらけ|Danh từ + だらけ|Đầy rẫy, toàn là (thứ không tốt)|VD: 間違いだらけ (đầy lỗi sai), ほこりだらけ.|最初の作文は間違いだらけだった。|Bài văn đầu tiên đầy rẫy lỗi sai.
～まみれ|Danh từ + まみれ|Lấm lem, bê bết (bùn, mồ hôi, máu)|Chất lỏng/bụi bám đầy bề mặt.|サッカーをして泥まみれになった。|Chơi bóng đá xong người lấm lem bùn đất.
～向け (むけ)|Danh từ + 向けだ / 向けの N|Được thiết kế dành riêng cho đối tượng N|Mang chủ ý hướng đến nhóm người cụ thể.|これは初心者向けの日本語アプリです。|Đây là ứng dụng tiếng Nhật dành cho người mới bắt đầu.
～向き (むき)|Danh từ + 向きだ / 向きの N|Tự nhiên phù hợp với đối tượng N|Nhận xét tính chất phù hợp.|この仕事は細かい作業が好きな人向きだ。|Công việc này hợp với người thích làm việc tỉ mỉ.
～中心に|Danh từ + を中心に (して)|Lấy N làm trung tâm / Chủ yếu là N|Chỉ phạm vi tập trung.|首都圏を中心に人口が集中している。|Dân số tập trung chủ yếu quanh vùng thủ đô.
～をはじめ|Danh từ + をはじめ (として)|Bắt đầu từ N (tiêu biểu nhất)...|Liệt kê trang trọng.|富士山をはじめ日本には美しい山が多い。|Đầu tiên phải kể đến Phú Sĩ, Nhật có nhiều núi đẹp.
～を通じて / ～を通して|Danh từ + を通じて / を通して|Thông qua (trung gian) / Xuyên suốt (năm)|一年を通して = suốt cả năm.|一年を通じてダナンは暖かい気候です。|Xuyên suốt cả năm Đà Nẵng có khí hậu ấm áp.
～をもとに|Danh từ + をもとに (して)|Dựa trên nguyên mẫu / tư liệu gốc N|Thường dùng trong sáng tác, thiết kế.|利用者の意見をもとに機能を改善した。|Cải tiến tính năng dựa trên ý kiến người dùng.
～に沿って|Danh từ + に沿って|Dọc theo (con đường) / Bám sát (kế hoạch)|Dùng được cả nghĩa đen và nghĩa bóng.|川に沿って桜並木が続いている。|Hàng cây anh đào trải dài dọc theo bờ sông.
～に応えて (にこたえて)|Danh từ + に応えて|Đáp lại (kỳ vọng, yêu cầu, nguyện vọng)|Hay đi với 期待, 要望, 声.|お客様の要望に応えて新機能を追加した。|Đáp lại yêu cầu khách hàng nên đã thêm tính năng mới.
～に反して (にはんして)|Danh từ + に反して|Trái ngược với (dự đoán, kỳ vọng)|Hay đi với 予想, 期待.|予想に反して試験は思ったより易しかった。|Trái với dự đoán, đề thi dễ hơn tôi tưởng.
～にもかかわらず|Thể thông thường / N・なA + にもかかわらず|Mặc dù... nhưng vẫn... (trang trọng)|Mức độ nhấn mạnh mạnh hơn のに.|忙しいにもかかわらず手伝ってくれてありがとう。|Cảm ơn bạn dù bận rộn vẫn giúp đỡ tôi.
～くせに|Thể thông thường (なAな/Nの) + くせに|Rõ ràng là... thế mà lại... (chê trách)|Chỉ dùng cho người ngang hàng/cấp dưới.|自分で約束したくせにすぐ忘れる。|Rõ ràng tự mình hứa thế mà quên ngay được.
～ものの|Thể thông thường + ものの|Tuy rằng... nhưng mà...|Văn viết, vế sau trái kỳ vọng.|車を買ったものの、あまり運転していない。|Tuy đã mua ô tô nhưng hầu như không lái mấy.
～ながら (Mặc dù)|V-ます / A / N + ながら (も)|Mặc dù... nhưng vẫn...|Trang trọng, hay đi với 残念, 狭い, 小さい.|残念ながら今回は参加できません。|Tuy rất đáng tiếc nhưng lần này tôi không tham gia được.
～からといって|Thể thông thường + からといって ～ ない|Chỉ vì lý do... mà không hẳn là...|Bác bỏ suy luận phiến diện.|日本に住んでいるからといって日本語が上手とは限らない。|Không phải cứ sống ở Nhật là chắc chắn giỏi tiếng Nhật.
～とは限らない|Thể thông thường + とは限らない|Không hẳn là... / Chưa chắc đã...|Phủ định tính tuyệt đối.|高いものが常に良いとは限らない。|Đồ đắt tiền chưa chắc lúc nào cũng tốt.
～わけではない|Thể thông thường (なAな/Nの) + わけではない|Không hẳn là... / Không có nghĩa là...|Phủ định một phần.|反対しているわけではないが、もう少し考えたい。|Không hẳn là tôi phản đối, chỉ là muốn suy nghĩ thêm.
～わけにはいかない|V-辞書形 / V-ない + わけにはいかない|Không thể làm V / Buộc phải làm V|Do ràng buộc trách nhiệm, đạo đức.|約束したので行かないわけにはいかない。|Đã hứa rồi nên không thể không đi được.
～どころではない|V-辞書形 / N + どころではない|Không phải lúc để... / Còn đâu tâm trí...|Quá bận hoặc quá nghiêm trọng.|熱が高くて仕事どころではない。|Sốt cao quá nên không còn sức đâu mà làm việc.
～しかない|V-辞書形 + しかない|Chỉ còn cách duy nhất là làm V|Không còn lựa chọn thay thế nào.|自分でコツコツ努力するしかない。|Chỉ còn cách tự mình chăm chỉ nỗ lực từng chút thôi.
～ことはない|V-辞書形 + ことはない|Không cần thiết phải làm V đâu|Trấn an người đối diện.|まだ時間があるから急ぐことはないよ。|Vẫn còn thời gian nên không cần phải vội đâu.
～てたまらない|V-て / A-くて / なAで + たまらない|Vô cùng... không chịu nổi|Cảm xúc/cảm giác cá nhân cực mạnh.|久しぶりの帰国が楽しみでたまらない。|Mong chờ ngày về nước sau bao lâu đến không chịu nổi.
～つつある|V-ます (bỏ ます) + つつある|Đang dần dần biến đổi theo chiều hướng...|Văn viết trang trọng của ～てきている.|環境意識が世界中で高まりつつある。|Ý thức về môi trường đang dần nâng cao trên toàn thế giới.
`;

  const kanjiOut = [];
  RAW_KANJI_N3.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 6 && p[0]) {
      kanjiOut.push({
        id: `kanji_n3f_${i + 1}`,
        level: 'N3',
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
  RAW_GRAMMAR_N3.trim().split('\n').forEach((line, i) => {
    const p = line.trim().split('|');
    if (p.length >= 3 && p[0]) {
      grammarOut.push({
        id: `gram_n3f_${i + 1}`,
        level: 'N3',
        pattern: p[0],
        structure: p[1] || '',
        meaning: p[2] || '',
        note: p[3] || '',
        exampleJp: p[4] || '',
        exampleVi: p[5] || ''
      });
    }
  });

  win.EXTERNAL_KANJI_N3 = (win.EXTERNAL_KANJI_N3 || []).concat(kanjiOut);
  win.EXTERNAL_GRAMMAR_N3 = (win.EXTERNAL_GRAMMAR_N3 || []).concat(grammarOut);
})(typeof window !== 'undefined' ? window : globalThis);