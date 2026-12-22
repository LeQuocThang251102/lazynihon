/* N2, N1 – bộ khởi đầu. Thêm dòng mới vào CUỐI mỗi khối để không đổi id cũ. */
(() => {
const out = [];
const add = (level, t, text, keys) => text.trim().split('\n').forEach((line, i) => {
  const x = { id: `${t}_${level.toLowerCase()}_${i + 1}`, level, _t: t };
  line.split('|').forEach((v, j) => x[keys[j]] = v.trim());
  out.push(x);
});
const V = ['jp', 'reading', 'hanViet', 'meaning'], K = ['char', 'hanViet', 'on', 'kun', 'meaning'], G = ['pattern', 'structure', 'meaning', 'exampleJp', 'exampleVi'];

add('N2', 'vocab', `
影響|えいきょう|ẢNH HƯỞNG|ảnh hưởng
改善|かいぜん|CẢI THIỆN|cải thiện
環境|かんきょう|HOÀN CẢNH|môi trường
期待|きたい|KỲ ĐÃI|kỳ vọng
傾向|けいこう|KHUYNH HƯỚNG|xu hướng
検討|けんとう|KIỂM THẢO|xem xét, cân nhắc
現状|げんじょう|HIỆN TRẠNG|hiện trạng
効率|こうりつ|HIỆU SUẤT|hiệu suất
構造|こうぞう|CẤU TẠO|cấu trúc, kết cấu
削減|さくげん|TƯỚC GIẢM|cắt giảm
指摘|してき|CHỈ TRÍCH|chỉ ra
修正|しゅうせい|TU CHÍNH|chỉnh sửa
状況|じょうきょう|TRẠNG HUỐNG|tình hình
調整|ちょうせい|ĐIỀU CHỈNH|điều chỉnh
提案|ていあん|ĐỀ ÁN|đề xuất
把握|はあく|BẢ ÁC|nắm bắt
負担|ふたん|PHỤ ĐẢM|gánh nặng
維持|いじ|DUY TRÌ|duy trì
移動|いどう|DI ĐỘNG|di chuyển
違反|いはん|VI PHẢN|vi phạm
応募|おうぼ|ỨNG MỘ|ứng tuyển
解決|かいけつ|GIẢI QUYẾT|giải quyết
開催|かいさい|KHAI THÔI|tổ chức (sự kiện)
拡大|かくだい|KHUẾCH ĐẠI|mở rộng
確保|かくほ|XÁC BẢO|đảm bảo có được
活用|かつよう|HOẠT DỤNG|tận dụng
管理|かんり|QUẢN LÝ|quản lý
基準|きじゅん|CƠ CHUẨN|tiêu chuẩn
規模|きぼ|QUY MÔ|quy mô
供給|きょうきゅう|CUNG CẤP|cung cấp
協力|きょうりょく|HIỆP LỰC|hợp tác
禁止|きんし|CẤM CHỈ|cấm
継続|けいぞく|KẾ TỤC|tiếp tục
契約|けいやく|KHẾ ƯỚC|hợp đồng
建設|けんせつ|KIẾN THIẾT|xây dựng
限定|げんてい|HẠN ĐỊNH|giới hạn
貢献|こうけん|CỐNG HIẾN|đóng góp
交渉|こうしょう|GIAO THIỆP|đàm phán
採用|さいよう|THÁI DỤNG|tuyển dụng, áp dụng
施設|しせつ|THI THIẾT|cơ sở, công trình
実施|じっし|THỰC THI|thực hiện
需要|じゅよう|NHU YẾU|nhu cầu
条件|じょうけん|ĐIỀU KIỆN|điều kiện
処理|しょり|XỬ LÝ|xử lý
申請|しんせい|THÂN THỈNH|nộp đơn xin
制限|せいげん|CHẾ HẠN|hạn chế
設計|せっけい|THIẾT KẾ|thiết kế
専門|せんもん|CHUYÊN MÔN|chuyên môn
操作|そうさ|THAO TÁC|thao tác
対策|たいさく|ĐỐI SÁCH|biện pháp đối phó
担当|たんとう|ĐẢM ĐƯƠNG|phụ trách
追加|ついか|TRUY GIA|thêm vào
提出|ていしゅつ|ĐỀ XUẤT|nộp
適切|てきせつ|THÍCH THIẾT|thích hợp
導入|どうにゅう|ĐẠO NHẬP|đưa vào áp dụng
判断|はんだん|PHÁN ĐOÁN|phán đoán
評価|ひょうか|BÌNH GIÁ|đánh giá
普及|ふきゅう|PHỔ CẬP|phổ cập
分析|ぶんせき|PHÂN TÍCH|phân tích
変更|へんこう|BIẾN CANH|thay đổi
保証|ほしょう|BẢO CHỨNG|bảo đảm
募集|ぼしゅう|MỘ TẬP|chiêu mộ
矛盾|むじゅん|MÂU THUẪN|mâu thuẫn
要求|ようきゅう|YÊU CẦU|yêu cầu
予算|よさん|DỰ TOÁN|ngân sách
利益|りえき|LỢI ÍCH|lợi nhuận
圧力|あつりょく|ÁP LỰC|áp lực
安定|あんてい|AN ĐỊNH|ổn định
意図|いと|Ý ĐỒ|ý đồ
一致|いっち|NHẤT TRÍ|thống nhất, khớp
運用|うんよう|VẬN DỤNG|vận hành
延期|えんき|DIÊN KỲ|hoãn
改修|かいしゅう|CẢI TU|cải tạo, sửa chữa
概要|がいよう|KHÁI YẾU|tóm tắt, khái quát
確認|かくにん|XÁC NHẬN|xác nhận
干渉|かんしょう|CAN THIỆP|va chạm, can thiệp
完了|かんりょう|HOÀN LIỄU|hoàn tất
記載|きさい|KÝ TẢI|ghi chép
強度|きょうど|CƯỜNG ĐỘ|cường độ
工程|こうてい|CÔNG TRÌNH|công đoạn, tiến độ
施工|せこう|THI CÔNG|thi công
仕様|しよう|SĨ DẠNG|thông số kỹ thuật
図面|ずめん|ĐỒ DIỆN|bản vẽ
寸法|すんぽう|THỐN PHÁP|kích thước
打ち合わせ|うちあわせ||họp bàn
納期|のうき|NẠP KỲ|hạn giao hàng
見積もり|みつもり||báo giá, dự toán
配置|はいち|PHỐI TRÍ|bố trí
反映|はんえい|PHẢN ÁNH|phản ánh, cập nhật vào
不具合|ふぐあい|BẤT CỤ HỢP|trục trặc
方針|ほうしん|PHƯƠNG CHÂM|phương châm`, V);
add('N2', 'kanji', `
影|ẢNH|エイ|かげ|bóng
響|HƯỞNG|キョウ|ひびく|vang, tác động
環|HOÀN|カン||vòng, xung quanh
境|CẢNH|キョウ|さかい|ranh giới
効|HIỆU|コウ|きく|hiệu lực
率|SUẤT|リツ|ひきいる|tỷ lệ
構|CẤU|コウ|かまえる|cấu trúc
況|HUỐNG|キョウ||tình hình
維|DUY|イ||duy trì
違|VI|イ|ちがう|khác, sai
募|MỘ|ボ|つのる|chiêu mộ
拡|KHUẾCH|カク|ひろげる|mở rộng
確|XÁC|カク|たしかめる|xác nhận
基|CƠ|キ|もと|nền tảng
規|QUY|キ||quy định
模|MÔ|モ、ボ||khuôn mẫu
供|CUNG|キョウ|そなえる|cung cấp
給|CẤP|キュウ||cấp
禁|CẤM|キン||cấm
継|KẾ|ケイ|つぐ|kế thừa
契|KHẾ|ケイ|ちぎる|giao ước
設|THIẾT|セツ|もうける|lập, đặt
限|HẠN|ゲン|かぎる|giới hạn
貢|CỐNG|コウ|みつぐ|cống hiến
渉|THIỆP|ショウ||can thiệp
施|THI|シ、セ|ほどこす|thi hành
需|NHU|ジュ||nhu cầu
条|ĐIỀU|ジョウ||điều khoản
処|XỬ|ショ||xử lý
請|THỈNH|セイ|こう、うける|xin, nhận thầu
専|CHUYÊN|セン|もっぱら|chuyên
提|ĐỀ|テイ|さげる|đưa ra
適|THÍCH|テキ||thích hợp
導|ĐẠO|ドウ|みちびく|dẫn dắt
判|PHÁN|ハン、バン||phán xét
評|BÌNH|ヒョウ||bình phẩm
析|TÍCH|セキ||phân tích
証|CHỨNG|ショウ||bằng chứng
益|ÍCH|エキ||lợi ích
算|TOÁN|サン||tính`, K);
add('N2', 'grammar', `
～にもかかわらず|普通形 + にもかかわらず|mặc dù... vẫn|雨にもかかわらず、大勢の人が来た。|Dù trời mưa, rất nhiều người đã đến.
～に伴って|N / V辞書形 + に伴って|cùng với, kéo theo|人口の増加に伴って、問題も増えた。|Dân số tăng kéo theo vấn đề cũng tăng.
～ざるを得ない|Vない + ざるを得ない|đành phải|中止せざるを得ない。|Đành phải hủy.
～次第|Vます + 次第|ngay sau khi|分かり次第、連絡します。|Biết được tôi sẽ liên lạc ngay.
～上で|Vた / Nの + 上で|sau khi (rồi mới)|確認した上で、返事します。|Xác nhận xong tôi sẽ trả lời.
～わけにはいかない|V辞書形 + わけにはいかない|không thể (vì lý do, đạo lý)|休むわけにはいかない。|Không thể nghỉ được.
～一方だ|V辞書形 + 一方だ|ngày càng|物価は上がる一方だ。|Vật giá ngày càng tăng.
～おそれがある|V辞書形/Nの + おそれがある|e rằng, có nguy cơ|大雨のおそれがある。|Có nguy cơ mưa lớn.
～かねない|Vます + かねない|có thể (xấu)|事故になりかねない。|Có thể gây tai nạn.
～かねる|Vます + かねる|khó mà (từ chối)|お答えしかねます。|Tôi khó trả lời được.
～がたい|Vます + がたい|khó mà|信じがたい話だ。|Chuyện khó tin.
～ないことには|Vない + ないことには|nếu không... thì|見ないことには分からない。|Không xem thì không biết.
～に限らず|N + に限らず|không chỉ|子供に限らず大人も楽しめる。|Không chỉ trẻ em, người lớn cũng thích.
～に際して|N/V辞書形 + に際して|khi, nhân dịp|契約に際して確認する。|Xác nhận khi ký hợp đồng.
～に沿って|N + に沿って|theo đúng|方針に沿って進める。|Tiến hành theo phương châm.
～に基づいて|N + に基づいて|dựa trên|図面に基づいて作成する。|Lập dựa trên bản vẽ.
～を踏まえて|N + を踏まえて|căn cứ vào|結果を踏まえて検討する。|Xem xét dựa trên kết quả.
～を通じて|N + を通じて|thông qua, suốt|一年を通じて暖かい。|Ấm suốt năm.
～をめぐって|N + をめぐって|xoay quanh|予算をめぐって議論する。|Tranh luận về ngân sách.
～ばかりか|普通形 + ばかりか|không những... mà|雨ばかりか風も強い。|Không những mưa mà gió cũng mạnh.
～どころではない|N/V辞書形 + どころではない|không phải lúc|旅行どころではない。|Không phải lúc du lịch.
～ものの|普通形 + ものの|tuy... nhưng|買ったものの使っていない。|Mua rồi nhưng không dùng.
～つつある|Vます + つつある|đang dần|景気は回復しつつある。|Kinh tế đang dần hồi phục.
～つつも|Vます + つつも|dù biết... vẫn|悪いと思いつつも食べた。|Biết không tốt vẫn ăn.
～末に|Vた/Nの + 末に|sau một hồi|悩んだ末に決めた。|Đắn đo mãi rồi quyết.
～あげく|Vた/Nの + あげく|rốt cuộc (xấu)|迷ったあげく、帰った。|Phân vân rốt cuộc đi về.
～っこない|Vます + っこない|tuyệt đối không|できっこない。|Không thể nào làm được.
～に相違ない|普通形 + に相違ない|chắc chắn là|彼の仕業に相違ない。|Chắc chắn anh ta làm.
～にほかならない|N + にほかならない|chính là|成功は努力の結果にほかならない。|Thành công chính là nhờ nỗ lực.
～ことから|普通形 + ことから|vì, từ việc|形が似ていることから名付けた。|Đặt tên vì hình giống.`, G);

add('N1', 'vocab', `
是正|ぜせい|THỊ CHÍNH|sửa cho đúng, chấn chỉnh
逸脱|いつだつ|DẬT THOÁT|đi chệch
齟齬|そご||bất đồng, không khớp
脆弱|ぜいじゃく|THÚY NHƯỢC|mong manh, yếu kém
顕著|けんちょ|HIỂN TRỨ|rõ rệt
網羅|もうら|VÕNG LA|bao quát toàn bộ
踏襲|とうしゅう|ĐẠP TẬP|làm theo cái cũ
懸念|けねん|HUYỀN NIỆM|lo ngại
払拭|ふっしょく|PHẤT THỨC|xóa bỏ, quét sạch
円滑|えんかつ|VIÊN HOẠT|trôi chảy
促進|そくしん|XÚC TIẾN|thúc đẩy
抑制|よくせい|ỨC CHẾ|kiềm chế
妥当|だとう|THỎA ĐÁNG|thích đáng
暫定|ざんてい|TẠM ĐỊNH|tạm thời
遵守|じゅんしゅ|TUÂN THỦ|tuân thủ
把持|はじ|BẢ TRÌ|nắm giữ
喚起|かんき|HOÁN KHỞI|khơi gợi, kêu gọi (chú ý)
斡旋|あっせん|OÁT TOÀN|môi giới, làm trung gian
安堵|あんど|AN ĐỔ|nhẹ nhõm
萎縮|いしゅく|NUY SÚC|co rúm, chùn lại
移譲|いじょう|DI NHƯỢNG|chuyển giao (quyền)
隠蔽|いんぺい|ẨN TẾ|che giấu
迂回|うかい|VU HỒI|đi vòng
穏便|おんびん|ỔN TIỆN|êm thấm
改竄|かいざん|CẢI THOÁN|sửa gian, giả mạo
該当|がいとう|CAI ĐƯƠNG|thuộc diện, tương ứng
乖離|かいり|QUAI LY|chênh lệch, tách rời
瓦解|がかい|NGÕA GIẢI|sụp đổ
合致|がっち|HỢP TRÍ|khớp, phù hợp
緩和|かんわ|HOÃN HÒA|nới lỏng, xoa dịu
毀損|きそん|HỦY TỔN|làm tổn hại
詭弁|きべん|NGỤY BIỆN|ngụy biện
糾弾|きゅうだん|CỦ ĐÀN|lên án
矜持|きょうじ|CĂNG TRÌ|lòng tự tôn
均衡|きんこう|QUÂN HÀNH|cân bằng
駆使|くし|KHU SỬ|vận dụng thành thạo
啓発|けいはつ|KHẢI PHÁT|nâng cao nhận thức
嫌悪|けんお|HIỀM Ố|ghét bỏ
堅持|けんじ|KIÊN TRÌ|giữ vững
考慮|こうりょ|KHẢO LỰ|cân nhắc
固執|こしつ|CỐ CHẤP|cố chấp
搾取|さくしゅ|TRÁ THỦ|bóc lột
示唆|しさ|THỊ TOA|gợi ý, hàm ý
遮断|しゃだん|GIÀ ĐOẠN|ngăn chặn
収斂|しゅうれん|THU LIỄM|hội tụ
斟酌|しんしゃく|CHÂM CHƯỚC|châm chước
進捗|しんちょく|TIẾN DUỆ|tiến độ
折衷|せっちゅう|CHIẾT TRUNG|dung hòa
漸次|ぜんじ|TIỆM THỨ|dần dần
相殺|そうさい|TƯƠNG SÁT|bù trừ
措置|そち|THỐ TRÍ|biện pháp
忖度|そんたく|THỔN ĐẠC|đoán ý (cấp trên)
妥協|だきょう|THỎA HIỆP|thỏa hiệp
中傷|ちゅうしょう|TRUNG THƯƠNG|vu khống
抵触|ていしょく|ĐỂ XÚC|trái với, vi phạm
撤廃|てっぱい|TRIỆT PHẾ|bãi bỏ
添付|てんぷ|THIÊM PHÓ|đính kèm
淘汰|とうた|ĐÀO THẢI|đào thải
捏造|ねつぞう|NIẾT TẠO|bịa đặt
破綻|はたん|PHÁ TRÁN|đổ vỡ, phá sản
頒布|はんぷ|BAN BỐ|phân phát
疲弊|ひへい|BÌ TỆ|kiệt quệ
敷衍|ふえん|PHU DIỄN|diễn giải rộng
併記|へいき|TINH KÝ|ghi song song
補填|ほてん|BỔ ĐIỀN|bù đắp
翻弄|ほんろう|PHIÊN LỘNG|xoay như chong chóng
喪失|そうしつ|TANG THẤT|mất mát`, V);
add('N1', 'kanji', `
是|THỊ|ゼ||đúng, phải
逸|DẬT|イツ|それる|chệch, thoát
脆|THÚY|ゼイ|もろい|giòn, dễ vỡ
顕|HIỂN|ケン||rõ ràng
懸|HUYỀN|ケン、ケ|かける|treo
遵|TUÂN|ジュン||tuân theo
暫|TẠM|ザン||tạm
妥|THỎA|ダ||ổn thỏa`, K);
add('N1', 'grammar', `
～を余儀なくされる|N + を余儀なくされる|buộc phải|計画は変更を余儀なくされた。|Kế hoạch buộc phải thay đổi.
～ならでは|N + ならでは|chỉ... mới có|京都ならではの景色だ。|Cảnh chỉ Kyoto mới có.
～を皮切りに|N + を皮切りに|mở đầu từ|東京を皮切りに全国を回る。|Bắt đầu từ Tokyo rồi đi khắp nước.
～ずにはおかない|Vない + ずにはおかない|chắc chắn sẽ khiến|この本は読者を感動させずにはおかない。|Cuốn sách chắc chắn làm độc giả xúc động.
～いかんによらず|N + の + いかんによらず|bất kể|理由のいかんによらず、返金しない。|Bất kể lý do, không hoàn tiền.
～が早いか|V辞書形 + が早いか|vừa mới... đã|ベルが鳴るが早いか、飛び出した。|Chuông vừa reo đã lao ra.`, G);
window.LN_HIGH = out;
})();
