// ============================================================================
// LAZYNIHON — BỘ DỮ LIỆU CHUẨN JLPT N3: TỪ VỰNG PHẦN 2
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
  const RAW_VOCAB_N3_2 = `
#Thiên nhiên, Thời tiết & Địa lý N3
天候|てんこう|THIÊN HẬU|Thời tiết (trang trọng)|悪天候のため試合は中止になりました。|Trận đấu bị hủy do thời tiết xấu.
晴天|せいてん|TÌNH THIÊN|Trời quang mây tạnh|運動会の当日は見事な晴天だった。|Đúng ngày hội thao trời quang đãng tuyệt đẹp.
雨天|うてん|VŨ THIÊN|Trời mưa|雨天の場合は体育館で行います。|Trường hợp trời mưa sẽ tổ chức ở nhà thi đấu.
雷雨|らいう|LÔI VŨ|Mưa giông kèm sấm sét|夕方から激しい雷雨になる恐れがある。|Từ chiều tối có nguy cơ xảy ra mưa giông dữ dội.
豪雨|ごうう|HÀO VŨ|Mưa như trút nước|豪雨の影響で川の水位が上がった。|Mực nước sông dâng cao do ảnh hưởng mưa lớn.
小雨|こさめ|TIỂU VŨ|Mưa nhỏ, mưa phùn nhẹ|小雨なら傘を差さずに歩く人もいる。|Nếu mưa nhỏ cũng có người đi bộ không che ô.
吹雪|ふぶき|XÚY TUYẾT|Bão tuyết|強い吹雪で前がほとんど見えない。|Bão tuyết mạnh khiến hầu như không thấy phía trước.
積雪|せきせつ|TÍCH TUYẾT|Tuyết đọng dày|今朝の積雪は30センチを超えた。|Tuyết đọng sáng nay đã vượt quá 30 cm.
霜|しも|SƯƠNG|Sương muối, băng giá|冬の朝、畑に白い霜が降りていた。|Sáng mùa đông sương muối trắng phủ trên ruộng.
露|つゆ|LỘ|Giọt sương mai|朝の葉っぱの上に露が光っている。|Giọt sương lấp lánh trên lá cây buổi sáng.
霧|きり|VỤ|Sương mù|濃い霧が出て視界が非常に悪い。|Sương mù dày đặc khiến tầm nhìn rất kém.
虹|にじ|HỒNG|Cầu vồng|雨上がりの空に大きな虹が架かった。|Cầu vồng lớn bắc ngang bầu trời sau mưa.
雷|かみなり|LÔI|Sấm sét|近くに雷が落ちて驚きました。|Sét đánh gần đây làm tôi giật mình.
稲妻|いなずま|ĐẠO THÊ|Tia chớp|暗い空に稲妻が鋭く光った。|Tia chớp lóe sáng sắc lẹm trên bầu trời tối.
強風|きょうふう|CƯỜNG PHONG|Gió mạnh|強風のため電車が徐行運転している。|Tàu điện chạy chậm do gió mạnh.
そよ風|そよかぜ|PHONG|Gió thoảng, gió hiu hiu|窓から気持ちのいいそよ風が入る。|Gió thoảng mát rượi lùa qua cửa sổ.
湿度|しつど|THẤP ĐỘ|Độ ẩm|夏は湿度が高くてじっとしていても暑い。|Mùa hè độ ẩm cao nên ngồi yên cũng thấy nóng.
湿気|しっけ|THẤP KHÍ|Hơi ẩm, sự ẩm thấp|押し入れの湿気対策をしています。|Đang chống ẩm cho tủ âm tường.
乾燥|かんそう|CÀN TÁO|Khô hanh, sấy khô|冬は空気が乾燥するので加湿器を使う。|Mùa đông không khí khô nên dùng máy tạo ẩm.
最高気温|さいこうきおん|TỐI CAO KHÍ ÔN|Nhiệt độ cao nhất|明日の最高気温は35度の予想です。|Dự báo nhiệt độ cao nhất ngày mai là 35 độ.
最低気温|さいていきおん|TỐI ĐÊ KHÍ ÔN|Nhiệt độ thấp nhất|朝晩の最低気温がぐっと下がった。|Nhiệt độ thấp nhất sáng tối giảm mạnh.
真夏|まなつ|CHÂN HẠ|Giữa mùa hè|真夏の昼間に外で運動するのは危険だ。|Vận động ngoài trời giữa trưa hè rất nguy hiểm.
真冬|まふゆ|CHÂN ĐÔNG|Giữa mùa đông|真冬の北海道は氷点下の日が続く。|Hokkaido giữa đông liên tiếp nhiều ngày âm độ.
初夏|しょか|SƠ HẠ|Đầu mùa hè|初夏の爽やかな風が吹き抜ける。|Làn gió mát đầu hè thổi qua.
晩秋|ばんしゅう|VÃN THU|Cuối mùa thu|晩秋の公園は落ち葉でいっぱいだ。|Công viên cuối thu phủ đầy lá rụng.
満月|まんげつ|MÃN NGUYỆT|Trăng tròn|今夜は雲がなくて満月がよく見える。|Tối nay không mây nên nhìn rõ trăng tròn.
三日月|みかづき|TAM NHẬT NGUYỆT|Trăng lưỡi liềm|夜空に細い三日月が浮かんでいる。|Vầng trăng lưỡi liềm mảnh mai lơ lửng trên trời đêm.
星空|ほしぞら|TINH KHÔNG|Bầu trời đầy sao|キャンプ場で満天の星空を眺めた。|Ngắm bầu trời đầy sao ở khu cắm trại.
朝日|あさひ|TRIỀU NHẬT|Ánh nắng bình minh|海から昇る朝日を見て感動した。|Xúc động khi ngắm bình minh mọc trên biển.
夕日|ゆうひ|TỊCH NHẬT|Ánh nắng hoàng hôn|沈む夕日が海面を赤く染めている。|Hoàng hôn lặn nhuộm đỏ mặt biển.
地平線|ちへいせん|ĐỊA BÌNH TUYẾN|Đường chân trời (đất liền)|草原の向こうに地平線が見える。|Nhìn thấy đường chân trời phía bên kia thảo nguyên.
水平線|すいへいせん|THỦY BÌNH TUYẾN|Đường chân trời (trên biển)|水平線の彼方から船が現れた。|Con tàu xuất hiện từ phía xa đường chân trời biển.
半島|はんとう|BÁN ĐẢO|Bán đảo|週末に半島を一周ドライブした。|Cuối tuần lái xe một vòng quanh bán đảo.
大陸|たいりく|ĐẠI LỤC|Lục địa, đại lục|広い大陸を列車で横断してみたい。|Muốn thử đi tàu xuyên qua lục địa rộng lớn.
国境|こっきょう|QUỐC CẢNH|Biên giới quốc gia|歩いて国境を越える経験をした。|Tôi đã trải nghiệm đi bộ qua biên giới.
盆地|ぼんち|BỒN ĐỊA|Vùng lòng chảo|京都は山に囲まれた盆地なので夏は暑い。|Kyoto là vùng lòng chảo bao quanh bởi núi nên hè nóng.
高原|こうげん|CAO NGUYÊN|Cao nguyên|夏休みに涼しい高原で過ごした。|Nghỉ hè ở vùng cao nguyên mát mẻ.
渓谷|けいこく|KHÊ CỐC|Hẻm núi, khe suối|秋の渓谷は紅葉の名所として有名だ。|Hẻm núi mùa thu nổi tiếng là điểm ngắm lá đỏ.
滝|たき|LUNG|Thác nước|マイナスイオンを浴びて滝を眺める。|Ngắm thác nước và tận hưởng không khí trong lành.
湧き水|わきみず|DŨNG THỦY|Nước suối phun tự nhiên|山の冷たい湧き水を飲んで一息ついた。|Uống nước suối mát lạnh trên núi để nghỉ mệt.
満潮|まんちょう|MÃN TRIỀU|Thủy triều lên (triều cường)|満潮になると砂浜が狭くなります。|Khi thủy triều lên bãi cát sẽ hẹp lại.
干潮|かんちょう|CAN TRIỀU|Thủy triều xuống (triều cạn)|干潮の時間に歩いて島へ渡れる。|Vào giờ triều cạn có thể đi bộ sang đảo.
噴火|ふんか|PHUN HỎA|Phun trào núi lửa|火山の噴火に備えて警報が出た。|Cảnh báo được phát ra đề phòng núi lửa phun trào.
津波|つなみ|TÂN BA|Sóng thần|大きな地震の後は津波に警戒しよう。|Sau động đất lớn hãy cảnh giác với sóng thần.
土砂崩れ|どしゃくずれ|THỔ SA BĂNG|Sạt lở đất đá|長雨で山道に土砂崩れが起きた。|Mưa kéo dài gây sạt lở đất trên đường núi.
#Động từ N3 mở rộng (Phần 3)
従う|したがう|TÙNG|Tuân theo, làm theo|専門家の指示に従って治療を続ける。|Tiếp tục điều trị tuân theo chỉ dẫn của chuyên gia.
逆らう|さからう|NGHỊCH|Chống đối, đi ngược lại|流れに逆らって泳ぐのは大変だ。|Bơi ngược dòng nước thật vất vả.
背く|そむく|BỐI|Phản bội, làm trái (kỳ vọng/luật)|親の期待に背かないように頑張る。|Cố gắng để không phụ lòng kỳ vọng của bố mẹ.
応じる|おうじる|ỨNG|Đáp ứng, ứng phó, tùy theo|レベルに応じてコースを選択できます。|Có thể chọn khóa học tùy theo trình độ.
報いる|むくいる|BÁO|Đền đáp|応援してくれた人たちの期待に報いたい。|Muốn đền đáp kỳ vọng của những người đã cổ vũ.
尽くす|つくす|TẬN|Dốc hết sức, cống hiến hết mình|後悔のないように全力を尽くした。|Đã dốc hết toàn lực để không phải hối tiếc.
果たす|はたす|QUẢ|Hoàn thành (trách nhiệm, lời hứa)|与えられた役割を最後まで果たす。|Hoàn thành đến cùng vai trò được giao.
成し遂げる|なしとげる|THÀNH TOẠI|Đạt được thành tựu lớn|長い努力の末に大きな目標を成し遂げた。|Đạt được mục tiêu lớn sau thời gian dài nỗ lực.
試みる|こころみる|THÍ|Thử làm, nỗ lực thử nghiệm|新しい学習方法を試みてみた。|Tôi đã thử nghiệm một phương pháp học mới.
挑む|いどむ|KHIÊU|Thử thách, đương đầu|去年のリベンジでN3試験に挑む。|Thử sức lại kỳ thi N3 để phục thù năm ngoái.
競う|きそう|CẠNH|Thi đua, cạnh tranh|世界中の選手が記録を競い合う。|Các vận động viên khắp thế giới cạnh tranh kỷ lục.
争う|あらそう|TRANH|Tranh giành, tranh cãi|些細なことで兄弟と争うのはやめよう。|Đừng tranh cãi với anh em vì chuyện nhỏ nhặt.
譲る|ゆずる|NHƯỢNG|Nhường nhịn, nhượng lại|電車でお年寄りに席を譲りました。|Tôi đã nhường ghế cho người lớn tuổi trên tàu điện.
恵む|めぐむ|HUỆ|Ban tặng, bố thí|今年は雨に恵まれて米が豊作だ。|Năm nay mưa thuận gió hòa nên lúa được mùa.
授ける|さずける|THỤ|Trao tặng (bằng cấp, giải thưởng)|卒業式で学長から学位を授けられた。|Được hiệu trưởng trao bằng tại lễ tốt nghiệp.
教わる|おそわる|GIÁO|Được ai đó dạy cho|母から伝統的な料理のコツを教わった。|Được mẹ chỉ dạy bí quyết nấu món ăn truyền thống.
身につく|みにつく|THÂN PHÓ|Thấm nhuần, thành kỹ năng của mình|毎日話しているうちに自然な表現が身についた。|Nói hằng ngày giúp cách diễn đạt tự nhiên thấm vào người.
極める|きわめる|CỰC|Đạt đến đỉnh cao, tinh thông|料理の道を極めて自分の店を開いた。|Tinh thông nghề bếp và mở nhà hàng riêng.
怠る|おこたる|ĐÃI|Lơ là, sao nhãng|基礎の復習を怠るとすぐ忘れてしまう。|Lơ là ôn tập kiến thức cơ bản sẽ nhanh quên lắm.
省みる|かえりみる|TỈNH|Tự nhìn lại, tự kiểm điểm|一日の行動を静かに省みる時間を作る。|Dành thời gian yên tĩnh tự nhìn lại hành động trong ngày.
改める|あらためる|CẢI|Sửa đổi, thay đổi (thái độ/thói quen)|悪い生活習慣を改めることにした。|Quyết định sửa đổi thói quen sinh hoạt xấu.
整う|ととのう|CHỈNH|Hoàn chỉnh, sẵn sàng đầy đủ|会議を始める準備がすべて整いました。|Mọi chuẩn bị để bắt đầu cuộc họp đã hoàn tất.
揃う|そろう|TỀ|Tập hợp đầy đủ, đồng bộ|メンバーが全員揃ったら出発します。|Khi tất cả thành viên có mặt đầy đủ sẽ xuất phát.
揃える|そろえる|TỀ|Sắp xếp ngay ngắn, chuẩn bị đủ bộ|玄関で脱いだ靴を綺麗に揃える。|Xếp ngay ngắn giày dép đã cởi ở lối vào.
まとまる|まとまる||Đi đến thống nhất, gom gọn lại|長時間の議論の末、やっと意見がまとまった。|Sau nhiều giờ thảo luận cuối cùng ý kiến cũng thống nhất.
まとめる|まとめる||Tổng hợp, tóm gọn lại|今日の勉強内容をノート一ページにまとめる。|Tóm gọn nội dung học hôm nay vào một trang vở.
絞る|しぼる|GIẢO|Vắt (nước), thu hẹp (lựa chọn)|志望校を三つに絞って対策する。|Thu hẹp trường nguyện vọng xuống 3 trường để ôn thi.
削る|けずる|TƯỚC|Gọt (bút chì), cắt giảm (chi phí)|無駄な経費を削って予算内に収めた。|Cắt giảm chi phí thừa để gói gọn trong ngân sách.
刻む|きざむ|KHẮC|Thái nhỏ, khắc sâu (vào tim)|先生のアドバイスを心に深く刻んだ。|Khắc sâu lời khuyên của thầy giáo vào trong tim.
混ぜる|まぜる|HỖN|Trộn lẫn|材料をボウルに入れてよく混ぜます。|Cho nguyên liệu vào bát rồi trộn đều.
混ざる|まざる|HỖN|Bị lẫn vào, hòa lẫn|白い服に赤い色が混ざってしまった。|Áo trắng bị lem lẫn màu đỏ mất rồi.
溶け込む|とけこむ|DUNG NHẬP|Hòa nhập vào (môi trường mới)|新しい職場にもすぐ溶け込むことができた。|Đã nhanh chóng hòa nhập được vào nơi làm việc mới.
染まる|そまる|NHIỄM|Bị nhuộm màu, ảnh hưởng|夕日に照らされて空がオレンジ色に染まる。|Bầu trời nhuộm màu cam dưới ánh hoàng hôn.
染める|そめる|NHIỄM|Nhuộm (tóc, vải)|気分転換に髪を少し茶色に染めた。|Nhuộm tóc hơi nâu một chút để đổi không khí.
焦げる|こげる|TIÊU|Bị cháy khét (thức ăn)|火が強すぎてパンが黒く焦げてしまった。|Lửa to quá nên bánh mì bị cháy đen mất rồi.
蒸す|むす|CHƯNG|Hấp cách thủy / Oi bức|野菜を蒸して食べると甘みが増す。|Hấp rau lên ăn sẽ thấy ngọt hơn.
茹でる|ゆでる|NHƯ|Luộc (trứng, mì, rau)|お湯が沸いたらパスタを8分茹でる。|Nước sôi thì luộc mì Ý trong 8 phút.
炒る|いる|SAO|Rang (hạt, vừng, cà phê)|フライパンで胡麻を香ばしく炒る。|Rang vừng cho thơm trên chảo.
剥く|むく|BÁC|Gọt vỏ, bóc vỏ|りんごの皮を包丁で綺麗に剥く。|Gọt vỏ táo thật khéo bằng dao.
潰す|つぶす|HỘI|Nghiền nát, giết thời gian|カフェで本を読んで時間を潰した。|Đọc sách ở quán cà phê để giết thời gian.
潰れる|つぶれる|HỘI|Bị bẹp, phá sản (công ty)|満員電車でパンが潰れてしまった。|Bánh mì bị ép bẹp dúm trên tàu đông người.
破れる|やぶれる|PHÁ|Bị rách|釘に引っ掛けてシャツの袖が破れた。|Vướng vào đinh nên tay áo sơ mi bị rách.
裂ける|さける|LIỆT|Bị xé toạc, nứt toác|強風でビニール傘が裂けてしまった。|Ô nhựa bị gió mạnh thổi rách toạc.
ほどける|ほどける||Bị tuột (dây giày, nút thắt)|走っている途中で靴ひもがほどけた。|Đang chạy giữa chừng thì dây giày bị tuột.
絡まる|からまる|LẠC|Bị rối, quấn vào nhau|かばんの中でイヤホンのコードが絡まった。|Dây tai nghe bị rối tung lên trong cặp.
詰まる|つまる|CẬT|Bị tắc nghẽn, bí từ|質問されて一瞬言葉に詰まってしまった。|Bị hỏi bất ngờ nên nhất thời bí từ.
詰める|つめる|CẬT|Nhồi nhét, xếp chặt vào|スーツケースに旅行の荷物を詰める。|Xếp gọn hành lý du lịch vào vali.
漏れる|もれる|LẬU|Bị rò rỉ (nước, thông tin)|秘密の情報が外部に漏れてしまった。|Thông tin bí mật đã bị rò rỉ ra bên ngoài.
溢れる|あふれる|DẬT|Tràn đầy, tràn ra ngoài|会場は観客の笑顔で溢れていた。|Hội trường tràn ngập nụ cười của khán giả.
こぼれる|こぼれる||Bị đổ, tràn vãi ra|手が震えてコーヒーが少しこぼれた。|Tay run nên cà phê bị sóng sánh đổ ra một chút.
こぼす|こぼす||Làm đổ / Than vãn|テーブルに水をこぼしてしまった。|Tôi lỡ làm đổ nước ra bàn rồi.
散る|ちる|TÁN|Rụng tả tơi (hoa), phân tán|強い風で桜の花びらが散っている。|Cánh hoa anh đào đang rơi tả tơi vì gió mạnh.
枯れる|かれる|KHÔ|Bị khô héo (cây, giọng nói)|水をやり忘れて花が枯れてしまった。|Quên tưới nước nên hoa bị héo khô mất.
腐る|くさる|HỦ|Bị thối rữa, ôi thiu|冷蔵庫に入れ忘れて牛乳が腐った。|Quên bỏ tủ lạnh nên sữa bị hỏng mất.
錆びる|さびる|TÚ|Bị gỉ sét|雨に濡れたままにして自転車が錆びた。|Để ướt mưa suốt nên xe đạp bị gỉ sét.
輝く|かがやく|HUY|Tỏa sáng lấp lánh|朝日に照らされて海が金色に輝く。|Biển lấp lánh ánh vàng dưới nắng sớm.
照らす|てらす|CHIẾU|Chiếu sáng, soi rọi|懐中電灯で暗い足元を照らす。|Dùng đèn pin soi lối đi tối dưới chân.
映える|はえる|ÁNH|Nổi bật, ăn ảnh|青い空に白い建物がよく映えている。|Tòa nhà trắng nổi bật hẳn trên nền trời xanh.
響く|ひびく|HƯỞNG|Vang vọng, chạm tới (trái tim)|美しいピアノの音色がホールに響く。|Tiếng đàn piano tuyệt đẹp vang vọng khắp khán phòng.
震える|ふるえる|CHẤN|Run rẩy (vì lạnh/sợ/xúc động)|寒さと緊張で手が少し震えている。|Tay hơi run vì vừa lạnh vừa hồi hộp.
頷く|うなずく|HẠM|Gật đầu đồng ý|話を聞きながら優しく頷いてくれた。|Vừa nghe chuyện vừa gật đầu dịu dàng.
首を振る|くびをふる|THỦ CHẤN|Lắc đầu từ chối|彼は黙って横に首を振った。|Anh ấy im lặng lắc đầu sang ngang.
睨む|にらむ|NGHỄ|Lườm, nhìn chằm chằm cảnh giác|猫が獲物をじっと睨んでいる。|Con mèo nhìn chằm chằm con mồi.
見渡す|みわたす|KIẾN ĐỘ|Nhìn bao quát xung quanh|展望台から街全体を見渡すことができる。|Từ đài quan sát có thể nhìn bao quát toàn thành phố.
見失う|みうしなう|KIẾN THẤT|Mất dấu, đánh mất (mục tiêu)|人混みの中で友達を見失ってしまった。|Tôi bị lạc mất dấu bạn giữa đám đông.
見慣れる|みなれる|KIẾN QUÁN|Quen mắt|毎日見ているうちにその風景に見慣れた。|Ngày nào cũng nhìn nên đã quen mắt với khung cảnh đó.
聞き取る|ききとる|VĂN THỦ|Nghe hiểu được, nghe ra|ネイティブの速い会話を聞き取る練習をする。|Luyện tập nghe hiểu hội thoại nhanh của người bản xứ.
言い出す|いいだす|NGÔN XUẤT|Mở lời nói ra, đề xuất|最初に旅行を提案し言い出したのは彼だ。|Người đầu tiên mở lời rủ đi du lịch là anh ấy.
言い切る|いいきる|NGÔN THIẾT|Khẳng định chắc nịch|彼女は絶対に大丈夫だと言い切った。|Cô ấy khẳng định chắc nịch là hoàn toàn ổn.
呼び止める|よびとめる|HÔ CHỈ|Gọi giật lại, gọi dừng lại|忘れ物に気づいて後ろから呼び止めた。|Nhận ra quên đồ nên gọi giật lại từ phía sau.
立ち寄る|たちよる|LẬP KÝ|Ghé ngang qua|仕事の帰りに本屋へ立ち寄った。|Trên đường đi làm về tôi ghé qua hiệu sách.
立ち止まる|たちどまる|LẬP CHỈ|Dừng chân lại|美しい花の前で思わず立ち止まった。|Bất giác dừng chân trước bông hoa đẹp.
通り過ぎる|とおりすぎる|THÔNG QUÁ|Đi lướt qua|ぼんやりしていて店の前を通り過ぎた。|Đang lơ đãng nên đi lướt qua mất cửa hàng.
引き返す|ひきかえす|DẪN PHẢN|Quay đầu trở lại|天気が悪くなったので途中で引き返した。|Trời xấu đi nên quay đầu lại giữa đường.
追い払う|おいはらう|TRUY PHẤT|Xua đuổi|畑を荒らす鳥を追い払います。|Xua đuổi chim phá hoại ruộng rau.
抱える|かかえる|BÃO|Ôm trong tay / Gánh chịu (vấn đề)|多くの企業がこの問題を抱えている。|Nhiều doanh nghiệp đang gặp phải vấn đề này.
担う|になう|ĐẢM|Gánh vác (trọng trách, tương lai)|次世代を担う若者たちを応援する。|Ủng hộ những người trẻ gánh vác thế hệ tương lai.
保つ|たもつ|BẢO|Giữ gìn, duy trì|集中力を保つために適度に休憩する。|Nghỉ giải lao vừa phải để duy trì sự tập trung.
衰える|おとろえる|SUY|Suy yếu, giảm sút|運動しないと筋力がすぐ衰えてしまう。|Không tập thể dục thì sức cơ rất nhanh suy yếu.
蘇る|よみがえる|TÔ|Sống lại, ùa về (ký ức)|写真を見て当時の記憶が鮮やかに蘇った。|Nhìn bức ảnh ký ức ngày ấy sống dậy rõ mồn một.
#Tính từ & Cảm giác N3 (Phần 2)
明らかな|あきらかな|MINH|Rõ ràng, hiển nhiên|原因は明らかなミスによるものだった。|Nguyên nhân rõ ràng là do một lỗi sai.
確かな|たしかな|XÁC|Chắc chắn, xác thực|確かな情報をもとに記事を書きます。|Viết bài báo dựa trên thông tin xác thực.
厳密な|げんみつな|NGHIÊM MẬT|Nghiêm ngặt, chặt chẽ|厳密なルールに従って採点を行います。|Tiến hành chấm điểm theo quy tắc chặt chẽ.
的確な|てきかくな|ĐÍCH XÁC|Chuẩn xác, trúng đích|先生の的確なアドバイスのおかげで助かった。|Nhờ lời khuyên trúng đích của thầy mà tôi được cứu.
滑らかな|なめらかな|HOẠT|Mượt mà, trôi chảy|滑らかな日本語でプレゼンをこなした。|Thực hiện bài thuyết trình bằng tiếng Nhật mượt mà.
豊かな|ゆたかな|PHONG|Giàu có, phong phú|表現力が豊かな文章を書きたい。|Muốn viết đoạn văn giàu sức biểu cảm.
乏しい|とぼしい|PHẠP|Nghèo nàn, thiếu thốn|まだ実務経験が乏しいので勉強中です。|Vì kinh nghiệm thực tế còn ít nên tôi đang học hỏi.
貧しい|まずしい|BẦN|Nghèo khổ, thiếu thốn|貧しい環境でも夢を諦めなかった。|Dù hoàn cảnh nghèo khó vẫn không bỏ ước mơ.
贅沢な|ぜいたくな|XA XỈ|Xa hoa, sang trọng|たまには贅沢なランチを楽しみたい。|Thỉnh thoảng muốn thưởng thức bữa trưa sang chảnh.
質素な|しっそな|CHẤT TỐ|Giản dị, mộc mạc|質素だが心のこもった料理が並んだ。|Món ăn tuy giản dị nhưng chứa đựng nhiều tâm huyết.
簡潔な|かんけつな|GIẢN KHIẾT|Ngắn gọn, súc tích|要点を簡潔にまとめて報告します。|Tóm tắt ngắn gọn các ý chính để báo cáo.
詳細な|しょうさいな|TƯỜNG TẾ|Chi tiết, tường tận|詳細なスケジュールは後ほど送ります。|Lịch trình chi tiết tôi sẽ gửi sau.
膨大な|ぼうだいな|BÀNH ĐẠI|Khổng lồ, đồ sộ (dữ liệu)|膨大なデータを一瞬で処理するシステム。|Hệ thống xử lý dữ liệu khổng lồ trong tích tắc.
微かな|かすかな|VI|Mờ nhạt, thoang thoảng|遠くから微かな波の音が聞こえる。|Nghe thấy tiếng sóng biển thoang thoảng từ đằng xa.
派手な|はでな|PHÁI THỦ|Sặc sỡ, nổi bật|あまり派手な色は仕事には向かない。|Màu quá sặc sỡ không hợp với công việc.
地味な|じみな|ĐỊA VỊ|Trầm tính, giản dị, nhạt màu|地味な努力を毎日続けることが大切だ。|Kiên trì những nỗ lực thầm lặng mỗi ngày rất quan trọng.
上品な|じょうひんな|THƯỢNG PHẨM|Thanh lịch, trang nhã|上品な甘さでとても食べやすいケーキだ。|Bánh có vị ngọt thanh tao rất dễ ăn.
下品な|げひんな|HẠ PHẨM|Thô tục, kém duyên|人前で下品な冗談は言わない方がいい。|Không nên nói đùa thô tục trước đám đông.
礼儀正しい|れいぎただしい|LỄ NGHI CHÍNH|Lễ phép, lịch sự|彼は誰に対しても礼儀正しい青年だ。|Cậu ấy là thanh niên lễ phép với tất cả mọi người.
図々しい|ずうずうしい|ĐỒ ĐỒ|Trơ trẽn, mặt dày|図々しいお願いで大変恐縮です。|Thật ngại quá khi nhờ vả điều đường đột thế này.
厚かましい|あつかましい|HẬU|Vô duyên, trơ trẽn|厚かましい態度に少し驚いた。|Tôi hơi bất ngờ trước thái độ vô duyên đó.
謙虚な|けんきょな|KHIÊM HƯ|Khiêm tốn|成功しても常に謙虚な姿勢を忘れない。|Dù thành công vẫn luôn giữ thái độ khiêm tốn.
誠実な|せいじつな|THÀNH THỰC|Chân thành, trung thực|誠実な対応で相手の信頼を勝ち取った。|Giành được niềm tin đối phương nhờ sự chân thành.
勇敢な|ゆうかんな|DŨNG CẢM|Dũng cảm|勇敢な行動で多くの人を救った。|Cứu được nhiều người nhờ hành động dũng cảm.
臆病な|おくびょうな|ỨC BỆNH|Nhút nhát, rụt rè|失敗を恐れて臆病になってはいけない。|Đừng trở nên nhút nhát vì sợ thất bại.
陽気な|ようきな|DƯƠNG KHÍ|Vui vẻ, hoạt bát|陽気な音楽が流れて場が盛り上がる。|Nhạc vui vẻ vang lên khiến không khí sôi động.
陰気な|いんきな|ÂM KHÍ|U ám, ảm đạm|雨が続くと部屋まで陰気な感じになる。|Mưa kéo dài khiến căn phòng cũng có vẻ u ám.
気さくな|きさくな|KHÍ|Cởi mở, dễ gần|部長はとても気さくな人で話しやすい。|Trưởng phòng là người rất cởi mở, dễ nói chuyện.
勝手な|かってな|THẮNG THỦ|Tự tiện, ích kỷ|勝手な行動をとるとチームに迷惑がかかる。|Hành động tự tiện sẽ gây phiền cho cả nhóm.
無責任な|むせきにんな|VÔ TRÁCH NHIỆM|Vô trách nhiệm|無責任な発言は信頼を失う原因になる。|Phát ngôn vô trách nhiệm sẽ làm mất uy tín.
無駄な|むだな|VÔ ĐÀ|Lãng phí, vô ích|無駄な時間を減らして効率を上げる。|Giảm thời gian lãng phí để nâng cao hiệu suất.
有益な|ゆうえきな|HỮU ÍCH|Bổ ích, có lợi|今日のセミナーで有益な情報を得た。|Thu được thông tin bổ ích trong hội thảo hôm nay.
有害な|ゆうがいな|HỮU HẠI|Độc hại, có hại|有害な物質を含まない安全な製品です。|Là sản phẩm an toàn không chứa chất độc hại.
無害な|むがいな|VÔ HẠI|Vô hại|人体にはまったく無害な成分です。|Thành phần hoàn toàn vô hại với cơ thể người.
不快な|ふかいな|BẤT KHOÁI|Khó chịu, bực bội|不快な思いをさせて申し訳ありません。|Thành thật xin lỗi vì đã làm bạn khó chịu.
退屈な|たいくつな|THOÁI KHUẤT|Nhàm chán, tẻ nhạt|長い待ち時間はとても退屈だった。|Thời gian chờ đợi dài thật nhàm chán.
必死な|ひっしな|TẤT TỬ|Hết sức, liều mạng, cố sống cố chết|締め切りに間に合わせるため必死で作業した。|Làm việc hết sức mình để kịp hạn chót.
深刻な|しんこくな|THÂM KHẮC|Nghiêm trọng|人手不足が深刻な課題になっている。|Thiếu nhân lực đang là vấn đề nghiêm trọng.
切実な|せつじつな|THIẾT THỰC|Bức thiết, tha thiết|現場からの切実な声に耳を傾ける。|Lắng nghe tiếng nói bức thiết từ hiện trường.
円満な|えんまんな|VIÊN MÃN|Viên mãn, êm đẹp|話し合いの結果、円満に解決した。|Kết quả thảo luận đã giải quyết êm đẹp.
順調な|じゅんちょうな|THUẬN ĐIỀU|Thuận lợi, suôn sẻ|工事は予定通り順調に進んでいる。|Công trình đang tiến triển thuận lợi đúng dự kiến.
不調な|ふちょうな|BẤT ĐIỀU|Trục trặc, không ổn|パソコンの調子が不調で動きが遅い。|Máy tính bị trục trặc nên chạy chậm.
莫大な|ばくだいな|MẠC ĐẠI|Khổng lồ (tiền bạc, chi phí)|新しい駅の建設には莫大な費用がかかる。|Xây dựng nhà ga mới tốn chi phí khổng lồ.
孤独な|こどくな|CÔ ĐỘC|Cô độc, lẻ loi|一人暮らしを始めた頃は孤独を感じた。|Hồi mới bắt đầu sống một mình tôi thấy cô độc.
寂しい|さびしい|TỊCH|Buồn bã, trống trải|友達が帰国して少し寂しくなった。|Bạn về nước rồi nên thấy hơi trống trải.
虚しい|むなしい|HƯ|Trống rỗng, vô nghĩa|頑張ったのに結果が出ず虚しい気持ちだ。|Cố gắng mà không ra kết quả nên thấy trống rỗng.
心強い|こころづよい|TÂM CƯỜNG|Vững tâm, yên lòng|経験豊富な先輩が一緒だと心強い。|Có tiền bối giàu kinh nghiệm đi cùng thấy vững tâm hẳn.
心細い|こころぼそい|TÂM TẾ|Bất an, cô đơn yếu lòng|知らない土地で一人だと少し心細い。|Ở một mình nơi đất khách hơi thấy bất an.
煩わしい|わずらわしい|PHIỀN|Phiền toái, rắc rối|煩わしい手続きをアプリで簡略化した。|Đơn giản hóa thủ tục phiền toái bằng ứng dụng.
騒がしい|さわがしい|TAO|Ồn ào, náo loạn|工事が始まって朝から騒がしい。|Công trình bắt đầu làm nên từ sáng đã ồn ào.
蒸し暑い|むしあつい|CHƯNG THỬ|Oi bức, nóng ẩm|梅雨の晴れ間は特に蒸し暑い。|Những ngày hửng nắng giữa mùa mưa đặc biệt oi bức.
肌寒い|はだざむい|CƠ HÀN|Se se lạnh|朝晩はだいぶ肌寒くなってきましたね。|Sáng tối trời đã trở nên se lạnh rồi nhỉ.
甘酸っぱい|あまずっぱい|CAM TOAN|Chua chua ngọt ngọt|このいちごは甘酸っぱくて美味しい。|Quả dâu tây này chua chua ngọt ngọt rất ngon.
香ばしい|こうばしい|HƯƠNG|Thơm nức (mùi nướng, rang)|焼きたてのパンの香ばしい匂いがする。|Có mùi thơm nức của bánh mì mới nướng.
#Phó từ, Liên từ & Cụm cố định N3
いったい|いったい|NHẤT THỂ|Rốt cuộc là... (nhấn mạnh câu hỏi)|いったい誰がこのメモを置いたのだろう。|Rốt cuộc là ai đã đặt mảnh giấy này nhỉ?
いつの間にか|いつのまにか|GIAN|Lúc nào không hay|いつの間にか外が真っ暗になっていた。|Bên ngoài đã tối om từ lúc nào không hay.
思い切って|おもいきって|TƯ THIẾT|Đánh liều, mạnh dạn quyết tâm|思い切って日本へ留学することにした。|Tôi đã mạnh dạn quyết định đi du học Nhật Bản.
案の定|あんのじょう|ÁN ĐỊNH|Y như rằng, đúng như dự đoán|傘を持たずに出たら案の定雨が降った。|Ra ngoài không mang ô y như rằng trời đổ mưa.
相変わらず|あいかわらず|TƯƠNG BIẾN|Vẫn như mọi khi, không thay đổi|彼は相変わらず元気で明るい。|Anh ấy vẫn khỏe mạnh và vui vẻ như mọi khi.
今さら|いまさら|KIM|Đến giờ này rồi mà còn...|今さら後悔しても時間は戻らない。|Đến giờ này hối hận thì thời gian cũng không quay lại.
今にも|いまにも|KIM|Sắp sửa đến nơi (ngay lập tức)|暗い雲が広がって今にも雨が降りそうだ。|Mây đen kéo đến trời trông sắp mưa đến nơi.
いずれ|いずれ||Rồi một ngày nào đó / Sớm muộn gì|いずれ自分の設計事務所を開きたい。|Một ngày nào đó tôi muốn mở văn phòng thiết kế riêng.
やがて|やがて||Chẳng bao lâu nữa, dần dần rồi|春になればやがて桜が満開になる。|Đến mùa xuân chẳng bao lâu hoa anh đào sẽ nở rộ.
たちまち|たちまち||Ngay lập tức, trong nháy mắt|薬を飲んだら痛みがたちまち消えた。|Uống thuốc xong cơn đau biến mất trong nháy mắt.
たちどころに|たちどころに||Lập tức, tức khắc|難しい問題をたちどころに解決した。|Giải quyết vấn đề khó ngay tức khắc.
しばらく|しばらく||Một lát, một thời gian|しばらく見ないうちに背が伸びたね。|Một thời gian không gặp mà cao lên hẳn nhỉ.
めっきり|めっきり||Hẳn lên, rõ rệt (thời tiết, sức khỏe)|11月に入ってめっきり寒くなった。|Sang tháng 11 trời lạnh hẳn đi.
ぐっと|ぐっと||Hẳn lên, vượt trội|練習を重ねてスコアがぐっと上がった。|Luyện tập nhiều giúp điểm số tăng vọt hẳn.
ずらりと|ずらりと||Xếp thành hàng dài|本屋に新しい参考書がずらりと並ぶ。|Sách tham khảo mới xếp thành hàng dài ở hiệu sách.
次々と|つぎつぎと|THỨ THỨ|Liên tiếp, hết cái này đến cái khác|新しいアイデアが次々と浮かんでくる。|Ý tưởng mới liên tiếp nảy ra.
続々と|ぞくぞくと|TỤC TỤC|Nườm nượp, tới tấp|会場に観客が続々と集まってきた。|Khán giả nườm nượp kéo đến hội trường.
ますます|ますます||Ngày càng... hơn nữa|これから日本語の需要はますます高まる。|Từ nay nhu cầu tiếng Nhật sẽ ngày càng cao.
いよいよ|いよいよ||Cuối cùng thì (thời điểm mong chờ)|いよいよ来週から新生活が始まる。|Cuối cùng tuần sau cuộc sống mới cũng bắt đầu.
とうとう|とうとう||Cuối cùng, rốt cuộc (sau thời gian dài)|長い工事がとうとう完成しました。|Công trình dài cuối cùng cũng đã hoàn thành.
結局|けっきょく|KẾT CỤC|Rốt cuộc, kết cục là|色々迷ったが結局シンプルなデザインにした。|Phân vân mãi nhưng rốt cuộc chọn thiết kế tối giản.
ついに|ついに||Cuối cùng thì (đạt được thành quả)|三度目の挑戦でついに合格した。|Cuối cùng cũng thi đỗ ở lần thử thứ ba.
せめて|せめて||Ít ra thì, chí ít|せめて一日十分だけでも音声を聴こう。|Ít ra mỗi ngày hãy nghe âm thanh dù chỉ 10 phút.
少なくとも|すくなくとも|THIỂU|Ít nhất là|合格には少なくとも90点が必要です。|Để đỗ cần ít nhất 90 điểm.
せいぜい|せいぜい||Nhiều nhất là, cùng lắm là|歩いてもせいぜい10分しかかからない。|Đi bộ cùng lắm cũng chỉ mất 10 phút thôi.
およそ|およそ||Khoảng chừng, đại khái|全体の構成をおよそ把握しました。|Tôi đã nắm đại khái bố cục toàn bộ.
ほぼ|ほぼ||Hầu như, gần như toàn bộ|準備はほぼ完了しております。|Công tác chuẩn bị gần như đã hoàn tất.
おおよそ|おおよそ||Đại khái, xấp xỉ|参加者はおおよそ50名ほどです。|Người tham gia xấp xỉ khoảng 50 người.
わざわざ|わざわざ||Cất công, tốn công|遠いところをわざわざありがとうございます。|Cảm ơn anh đã cất công từ xa đến.
わざと|わざと||Cố tình, cố ý|わざと遅れたわけではありません。|Không phải tôi cố tình đến muộn đâu.
せっかく|せっかく||Cất công, hiếm có dịp|せっかく作ったので全部食べてください。|Cất công nấu rồi nên hãy ăn hết nhé.
あくまで|あくまで||Đến cùng, tuyệt đối, thuần túy chỉ là|これはあくまで個人的な感想です。|Đây thuần túy chỉ là cảm nhận cá nhân thôi.
すなわち|すなわち||Tức là, nói cách khác (trang trọng)|AイコールB、すなわち両者は同じだ。|A bằng B, tức là hai bên giống nhau.
つまり|つまり||Tóm lại, nghĩa là|つまり明日は休みということですね。|Nghĩa là ngày mai được nghỉ phải không?
あるいは|あるいは||Hoặc là, có khi là|メールあるいは電話でご連絡ください。|Vui lòng liên lạc qua email hoặc điện thoại.
もしくは|もしくは||Hoặc là (trang trọng/văn bản)|身分証もしくはパスポートをお持ちください。|Vui lòng mang theo CCCD hoặc hộ chiếu.
ただし|ただし||Tuy nhiên (kèm điều kiện ngoại lệ)|入場無料です。ただし事前予約が必要です。|Miễn phí vào cửa. Tuy nhiên cần đặt chỗ trước.
もっとも|もっとも||Tuy nhiên (bổ sung điều kiện hợp lý)|明日は晴れるそうだ。もっとも夜は冷えるらしい。|Nghe nói mai nắng. Tuy nhiên tối vẫn lạnh.
にもかかわらず|にもかかわらず||Mặc dù vậy|雨にもかかわらず多くの人が来た。|Mặc dù trời mưa nhưng rất đông người đã đến.
そのうえ|そのうえ|THƯỢNG|Hơn nữa, thêm vào đó|この店は安い。そのうえサービスも最高だ。|Quán này rẻ. Hơn nữa dịch vụ cũng tuyệt vời.
しかも|しかも||Hơn nữa lại còn...|軽くて丈夫だ。しかも価格も手頃だ。|Nhẹ và bền. Hơn nữa giá cả lại phải chăng.
それなのに|それなのに||Thế mà, vậy mà|あれほど注意したのに、それなのにまた間違えた。|Đã nhắc nhở đến thế, vậy mà lại sai nữa.
したがって|したがって||Do đó, vì vậy (văn viết)|データが不十分だ。したがって再調査が必要だ。|Dữ liệu chưa đủ. Do đó cần khảo sát lại.
そのため|そのため||Vì nguyên nhân đó|台風が接近している。そのため学校は休校だ。|Bão đang đến gần. Vì vậy trường học đóng cửa.
ところで|ところで||Nhân tiện, chuyển chủ đề|ところで、今度の連休はどこか行きますか。|À nhân tiện, kỳ nghỉ lễ tới bạn có đi đâu không?
さて|さて||Nào, thôi thì (chuyển sang phần chính)|さて、そろそろ今日の本題に入りましょう。|Nào, chúng ta hãy vào chủ đề chính hôm nay thôi.
ちなみに|ちなみに||Nhân tiện nói thêm|ちなみにこの機能はオフラインでも使えます。|Nói thêm là tính năng này dùng ngoại tuyến cũng được.
なお|なお||Ngoài ra, xin lưu ý thêm (thông báo)|なお、締切後の変更はできません。|Lưu ý thêm là không thể thay đổi sau hạn chót.
一応|いちおう|NHẤT ỨNG|Tạm thời, phòng hờ, sơ bộ|念のため一応確認しておきましょう。|Để chắc chắn cứ tạm kiểm tra lại một lượt nhé.
とりあえず|とりあえず||Trước mắt thì, tạm thời|とりあえず温かいお茶でも飲みましょう。|Trước mắt cứ uống chút trà nóng đã nhé.
案外|あんがい|ÁN NGOẠI|Ngoài dự đoán, bất ngờ thay|難しそうだったが案外すぐ覚えられた。|Trông có vẻ khó nhưng bất ngờ lại nhớ rất nhanh.
意外と|いがいと|Ý NGOẠI|Bất ngờ là, không ngờ lại|日本の文法は整理すると意外と論理的だ。|Ngữ pháp Nhật hệ thống lại thì bất ngờ rất logic.
#Kinh doanh, Tài chính & Pháp luật N3
契約書|けいやくしょ|KHẾ ƯỚC THƯ|Bản hợp đồng|契約書の内容を隅々まで確認する。|Kiểm tra kỹ từng chi tiết trong bản hợp đồng.
条件|じょうけん|ĐIỀU KIỆN|Điều kiện|給料や休日などの勤務条件を確認する。|Kiểm tra điều kiện làm việc như lương, ngày nghỉ.
規定|きてい|QUY ĐỊNH|Quy định|社内の規定に従って手続きを進める。|Tiến hành thủ tục theo quy định nội bộ công ty.
原則|げんそく|NGUYÊN TẮC|Nguyên tắc|原則として毎日決まった時間に勉強する。|Về nguyên tắc mỗi ngày học vào khung giờ cố định.
例外|れいがい|LỆ NGOẠI|Ngoại lệ|どのルールにも少しは例外がある。|Quy tắc nào cũng có một vài ngoại lệ.
権限|けんげん|QUYỀN HẠN|Quyền hạn|この案件は部長の権限で決定できる。|Hồ sơ này có thể quyết định trong quyền hạn trưởng phòng.
義務|ぎむ|NGHĨA VỤ|Nghĩa vụ|安全を守ることは全員の義務です。|Giữ gìn an toàn là nghĩa vụ của tất cả mọi người.
権利|けんり|QUYỀN LỢI|Quyền lợi|労働者には有給休暇を取る権利がある。|Người lao động có quyền nghỉ phép có lương.
著作権|ちょさくけん|TRỨ TÁC QUYỀN|Bản quyền tác giả|他人の作品の著作権を尊重します。|Tôn trọng bản quyền tác phẩm của người khác.
特許|とっきょ|ĐẶC HỨA|Bằng sáng chế|新しい技術で特許を取得しました。|Đã đăng ký được bằng sáng chế cho công nghệ mới.
商標|しょうひょう|THƯƠNG TIÊU|Nhãn hiệu thương mại|ロゴを商標登録してブランドを守る。|Đăng ký nhãn hiệu logo để bảo vệ thương hiệu.
訴訟|そしょう|TỐ TỤNG|Vụ kiện tụng|両社は話し合いで解決し訴訟を避けた。|Hai công ty thương lượng giải quyết để tránh kiện tụng.
証拠|しょうこ|CHỨNG CỨ|Bằng chứng, chứng cứ|はっきりした証拠がないと判断できない。|Không có bằng chứng rõ ràng thì không thể phán đoán.
証人|しょうにん|CHỨNG NHÂN|Nhân chứng|事故を目撃した人が証人になった。|Người chứng kiến tai nạn trở thành nhân chứng.
弁護|べんご|BIỆN HỘ|Bào chữa, biện hộ|弁護士に法的な相談をお願いした。|Nhờ luật sư tư vấn về mặt pháp lý.
逮捕|たいほ|ĐÃI BỘ|Bắt giữ (tội phạm)|警察が詐欺グループの犯人を逮捕した。|Cảnh sát đã bắt giữ thủ phạm nhóm lừa đảo.
詐欺|さぎ|TRÁ KHI|Lừa đảo|不審なメールによる詐欺に注意しよう。|Hãy cẩn thận với trò lừa đảo qua email đáng ngờ.
盗難|とうなん|ĐẠO NẠN|Trộm cắp|自転車の盗難を防ぐため二重にロックする。|Khóa hai lớp để phòng chống trộm xe đạp.
保険料|ほけんりょう|BẢO HIỂM LIỆU|Phí bảo hiểm|毎月決まった額の保険料を納める。|Đóng một khoản phí bảo hiểm cố định mỗi tháng.
補償|ほしょう|BỔ THƯỜNG|Bồi thường, đền bù|事故の損害に対する補償を受ける。|Nhận tiền bồi thường thiệt hại do tai nạn.
保障|ほしょう|BẢO CHƯỚNG|Bảo đảm (an sinh, quyền lợi)|社会保障の仕組みについて学ぶ。|Tìm hiểu về cơ chế an sinh xã hội.
保証|ほしょう|BẢO CHỨNG|Bảo hành, bảo lãnh|この家電には三年のメーカー保証がつく。|Đồ điện này có bảo hành hãng 3 năm.
融資|ゆうし|DUNG TƯ|Khoản vay vốn, tài trợ vốn|銀行から事業拡大の融資を受けた。|Nhận khoản vay từ ngân hàng để mở rộng kinh doanh.
返済|へんさい|PHẢN TẾ|Trả nợ|毎月計画的にローンを返済している。|Đang trả nợ khoản vay đều đặn theo kế hoạch.
利子|りし|LỢI TỬ|Tiền lãi (ngân hàng)|定期預金に少し利子がつきました。|Tiền gửi có kỳ hạn sinh ra một chút tiền lãi.
金利|きんり|KIM LỢI|Lãi suất|住宅ローンの金利を比較して選ぶ。|So sánh lãi suất vay mua nhà rồi lựa chọn.
為替相場|かわせそうば|VI THẾ TƯƠNG TRƯỜNG|Tỷ giá thị trường|旅行前に為替相場をチェックしておく。|Kiểm tra tỷ giá trước khi đi du lịch.
株式|かぶしき|CHU THỨC|Cổ phiếu, cổ phần|株式会社の仕組みを本で勉強した。|Học về cơ chế công ty cổ phần qua sách.
株主|かぶぬし|CHU CHỦ|Cổ đông|毎年六月に株主総会が開かれます。|Đại hội cổ đông tổ chức vào tháng 6 hằng năm.
配当|はいとう|PHỐI ĐƯƠNG|Cổ tức|業績が良くて株主への配当が増えた。|Kinh doanh tốt nên cổ tức cho cổ đông tăng.
倒産|とうさん|ĐẢO SẢN|Phá sản|不況の影響で老舗の店が倒産した。|Tiệm lâu đời bị phá sản do ảnh hưởng suy thoái.
合併|がっぺい|HỢP TÍNH|Sáp nhập (doanh nghiệp)|二つの銀行が合併して大企業になった。|Hai ngân hàng sáp nhập thành tập đoàn lớn.
買収|ばいしゅう|MÃI THU|Mua lại, thâu tóm|海外のIT企業を買収して事業を広げる。|Mua lại công ty IT nước ngoài để mở rộng mảng kinh doanh.
競争力|きょうそうりょく|CẠNH TRANH LỰC|Năng lực cạnh tranh|技術を高めて国際競争力をつける。|Nâng cao công nghệ để tăng sức cạnh tranh quốc tế.
生産性|せいさんせい|SINH SẢN TÍNH|Năng suất lao động|ツールの導入でチームの生産性が上がった。|Nhờ áp dụng công cụ mà năng suất nhóm tăng lên.
採算|さいさん|THÁI TOÁN|Sự có lãi, tính kinh tế|採算が合わない企画は見直す必要がある。|Dự án không có lãi cần phải xem xét lại.
収支|しゅうし|THU CHI|Thu chi|毎月の収支バランスをアプリで管理する。|Quản lý cân đối thu chi hằng tháng bằng ứng dụng.
明細|めいさい|MINH TẾ|Bảng kê chi tiết|クレジットカードの利用明細を確認する。|Kiểm tra bảng kê chi tiết thẻ tín dụng.
口座振替|こうざふりかえ|KHẨU TỌA CHẤN THẾ|Tự động trừ tiền qua tài khoản|電気代を口座振替に設定しておいた。|Cài đặt tự động thanh toán tiền điện qua tài khoản.
決済|けっさい|QUYẾT TẾ|Thanh toán|スマホ一つで簡単に決済が完了する。|Thanh toán hoàn tất dễ dàng chỉ bằng một chiếc điện thoại.
領収|りょうしゅう|LĨNH THU|Thu nhận tiền|代金を確かに領収いたしました。|Chúng tôi xác nhận đã nhận đủ tiền hàng.
納品|のうひん|NẠP PHẨM|Giao hàng, bàn giao sản phẩm|予定より一日早く無事に納品できた。|Đã bàn giao hàng thuận lợi sớm hơn dự kiến 1 ngày.
発注|はっちゅう|PHÁT CHÚ|Đặt hàng (từ phía người mua)|材料が足りないので追加で発注します。|Thiếu vật liệu nên đặt hàng bổ sung thêm.
受注|じゅちゅう|THỤ CHÚ|Nhận đơn đặt hàng|大型の建築プロジェクトを受注した。|Đã nhận được đơn hàng dự án kiến trúc quy mô lớn.
在庫切れ|ざいこぎれ|TẠI KHỐ THIẾT|Hết hàng trong kho|人気の色は現在在庫切れとなっております。|Màu bán chạy hiện đang hết hàng trong kho.
入荷|にゅうか|NHẬP HÀ|Nhập hàng về kho|来週の月曜日に新商品が入荷します。|Thứ Hai tuần sau hàng mới sẽ về kho.
出荷|しゅっか|XUẤT HÀ|Xuất hàng đi giao|注文を受けた商品は当日中に出荷する。|Đơn hàng nhận được sẽ xuất kho ngay trong ngày.
検品|けんぴん|KIỂM PHẨM|Kiểm tra chất lượng hàng hóa|出荷前にすべての製品を丁寧に検品する。|Kiểm tra kỹ toàn bộ sản phẩm trước khi xuất hàng.
不良品|ふりょうひん|BẤT LƯƠNG PHẨM|Hàng lỗi, phế phẩm|不良品が見つかったらすぐ交換します。|Nếu phát hiện hàng lỗi sẽ đổi ngay lập tức.
物流|ぶつりゅう|VẬT LƯU|Logistics, lưu thông hàng hóa|ネット通販の拡大で物流が忙しくなっている。|Ngành logistics bận rộn hơn do thương mại điện tử mở rộng.
#Truyền thông, Công nghệ & Đời sống số N3
端末|たんまつ|ĐOAN MẠT|Thiết bị đầu cuối (điện thoại, máy tính bảng)|どの端末からでも同じデータにアクセスできる。|Có thể truy cập cùng dữ liệu từ mọi thiết bị.
同期|どうき|ĐỒNG KỲ|Đồng bộ hóa (dữ liệu) / Cùng khóa|スマホとPCの学習履歴を自動で同期する。|Tự động đồng bộ lịch sử học giữa điện thoại và PC.
保存先|ほぞんさき|BẢO TỒN TIÊN|Nơi lưu trữ tệp|データの保存先をGoogleドライブに指定する。|Chỉ định nơi lưu dữ liệu là Google Drive.
容量|ようりょう|DUNG LƯỢNG|Dung lượng lưu trữ|写真が増えてスマホの容量がいっぱいだ。|Ảnh nhiều quá nên dung lượng điện thoại đầy rồi.
通信量|つうしんりょう|THÔNG TÍN LƯỢNG|Lưu lượng dữ liệu mạng|動画を見すぎて今月の通信量を超えた。|Xem video nhiều quá nên vượt lưu lượng tháng này.
回線|かいせん|HỒI TUYẾN|Đường truyền mạng|光回線に変えてネットがとても速くなった。|Đổi sang cáp quang nên mạng nhanh hẳn lên.
電波|でんぱ|ĐIỆN BA|Sóng điện thoại, sóng vô tuyến|山の中は電波が弱くて繋がりにくい。|Trong núi sóng yếu nên khó kết nối mạng.
充電切れ|じゅうでんぎれ|SUNG ĐIỆN THIẾT|Hết pin|外出先でスマホが充電切れになって困った。|Ra ngoài bị hết pin điện thoại thật bất tiện.
省電力|しょうでんりょく|TỈNH ĐIỆN LỰC|Tiết kiệm pin/điện năng|省電力モードにしてバッテリーを長持ちさせる。|Bật chế độ tiết kiệm pin để dùng được lâu hơn.
起動|きどう|KHỞI ĐỘNG|Khởi động (ứng dụng, máy tính)|アプリを起動すると自動で最新データを読み込む。|Mở ứng dụng lên là tự động nạp dữ liệu mới nhất.
終了|しゅうりょう|CHUNG LIỄU|Kết thúc, đóng chương trình|作業が終わったらソフトを正しく終了する。|Làm xong thì đóng phần mềm đúng cách.
更新|こうしん|CANH TÂN|Cập nhật phiên bản mới|アプリを最新版に更新して新機能を使う。|Cập nhật ứng dụng lên bản mới nhất để dùng tính năng mới.
不具合|ふぐあい|BẤT CỤ HỢP|Lỗi kỹ thuật, trục trặc (bug)|システムの不具合を修正して安定した。|Đã sửa lỗi hệ thống nên chạy ổn định hơn.
復旧|ふっきゅう|PHỤC CỰU|Khôi phục hoạt động (sau sự cố)|サーバー障害は一時間ほどで復旧した。|Sự cố máy chủ đã được khôi phục sau khoảng 1 tiếng.
バックアップ|バックアップ||Sao lưu dự phòng|万一に備えて定期的にバックアップを取る。|Sao lưu dự phòng định kỳ để phòng bất trắc.
暗号化|あんごうか|ÁM HIỆU HÓA|Mã hóa bảo mật|大切なデータは暗号化して安全に保存する。|Mã hóa dữ liệu quan trọng để lưu trữ an toàn.
認証|にんしょう|NHẬN CHỨNG|Xác thực (tài khoản, vân tay)|顔認証ですぐにスマホのロックを解除する。|Mở khóa điện thoại ngay bằng xác thực khuôn mặt.
通知|つうち|THÔNG TRI|Thông báo (Notification)|勉強に集中するためアプリの通知をオフにした。|Tắt thông báo ứng dụng để tập trung học bài.
検索結果|けんさくけっか|KIỂM TÁC KẾT QUẢ|Kết quả tìm kiếm|検索結果から信頼できるサイトを選ぶ。|Chọn trang web đáng tin cậy từ kết quả tìm kiếm.
閲覧|えつらん|DUYỆT LÃM|Xem, duyệt (trang web, tài liệu)|過去の試験履歴をいつでも閲覧できる。|Có thể xem lại lịch sử làm đề bất cứ lúc nào.
投稿|とうこう|ĐẦU CẢO|Đăng bài (lên mạng xã hội/diễn đàn)|勉強の記録をSNSに毎日投稿している。|Mỗi ngày đều đăng nhật ký học lên mạng xã hội.
拡散|かくさん|KHUẾCH TÁN|Lan truyền rộng rãi (viral)|面白い動画があっという間に拡散された。|Video thú vị lan truyền rộng rãi trong chớp mắt.
炎上|えんじょう|VIÊM THƯỢNG|Bị chỉ trích dữ dội trên mạng (bão dư luận)|不用意な発言がSNSで炎上してしまった。|Phát ngôn thiếu cẩn trọng bị cộng đồng mạng chỉ trích.
匿名|とくめい|NẶC DANH|Ẩn danh|匿名でアンケートに回答することができます。|Có thể trả lời khảo sát dưới dạng ẩn danh.
著作権侵害|ちょさくけんしんがい|TRỨ TÁC QUYỀN XÂM HẠI|Vi phạm bản quyền|無断転載は著作権侵害にあたります。|Đăng lại không xin phép là hành vi vi phạm bản quyền.
音声|おんせい|ÂM THANH|Âm thanh giọng nói (audio)|ネイティブの音声に合わせてシャドーイングする。|Luyện Shadowing theo âm thanh người bản xứ.
字幕付き|じまくつき|TỰ MẠC PHÓ|Có phụ đề|字幕付きのニュースで語彙を増やす。|Tăng vốn từ vựng qua bản tin có phụ đề.
生放送|なまほうそう|SINH PHÓNG TỐNG|Phát sóng trực tiếp (Livestream)|スポーツの決勝戦を生放送で観戦する。|Xem trực tiếp trận chung kết thể thao.
録画|ろくが|LỤC HỌA|Ghi hình|見たい番組を予約録画しておいた。|Đã hẹn giờ ghi hình sẵn chương trình muốn xem.
録音|ろくおん|LỤC ÂM|Ghi âm|自分の発音を録音してお手本と比べる。|Thu âm phát âm của mình rồi so sánh với giọng mẫu.
画質|がしつ|HỌA CHẤT|Chất lượng hình ảnh|回線が速いので高画質で動画が見られる。|Mạng nhanh nên xem được video chất lượng cao.
音質|おんしつ|ÂM CHẤT|Chất lượng âm thanh|このイヤホンは音質がとてもクリアだ。|Chiếc tai nghe này chất lượng âm thanh rất trong trẻo.
音量|おんりょう|ÂM LƯỢNG|Âm lượng|電車内では音量を下げて聴きましょう。|Trên tàu điện hãy giảm âm lượng xuống khi nghe.
無音|むおん|VÔ ÂM|Tắt tiếng, im lặng|会議中はスマホを無音モードにする。|Trong cuộc họp chuyển điện thoại sang chế độ im lặng.
見出し|みだし|KIẾN XUẤT|Tiêu đề bài báo|新聞の見出しをざっと読むだけで状況が分かる。|Chỉ cần lướt qua tiêu đề báo là nắm được tình hình.
特集|とくしゅう|ĐẶC TẬP|Chuyên mục đặc biệt|今月号の雑誌は日本建築の特集だ。|Tạp chí số tháng này có chuyên mục đặc biệt về kiến trúc Nhật.
取材|しゅざい|THỦ TÀI|Phỏng vấn lấy tin, tác nghiệp|テレビ局が人気の店に取材に来た。|Đài truyền hình đến quay phim phỏng vấn quán nổi tiếng.
出版|しゅっぱん|XUẤT BẢN|Xuất bản (sách)|先生が新しい日本語の参考書を出版した。|Thầy giáo vừa xuất bản sách tham khảo tiếng Nhật mới.
電子書籍|でんししょせき|ĐIỆN TỬ THƯ TỊCH|Sách điện tử (E-book)|通勤中にタブレットで電子書籍を読む。|Đọc sách điện tử trên máy tính bảng lúc đi làm.
定期購読|ていきこうどく|ĐỊNH KỲ CẤU ĐỘC|Đặt mua báo/tạp chí định kỳ|毎月届くように雑誌を定期購読している。|Đặt mua tạp chí định kỳ để nhận hằng tháng.
#Cơ thể, Thời trang & Đồ vật N3
額|ひたい|NGẠCH|Cái trán|熱があるか確認するため額に手を当てた。|Đặt tay lên trán kiểm tra xem có sốt không.
眉|まゆ|MI|Lông mày|困った顔をして眉をひそめた。|Cau mày với vẻ mặt khó xử.
まつげ|まつげ||Lông mi|彼女はまつげがとても長い。|Cô ấy có hàng lông mi rất dài.
頬|ほほ / ほお|GIÁP|Đôi má|恥ずかしくて頬が赤くなった。|Ngượng quá nên hai má đỏ bừng lên.
顎|あご|NGẠC|Cái cằm|硬いものをよく噛むと顎が丈夫になる。|Nhai kỹ đồ cứng giúp cơ hàm khỏe hơn.
唇|くちびる|THẦN|Đôi môi|冬は乾燥して唇が荒れやすい。|Mùa đông hanh khô môi dễ bị nứt nẻ.
舌|した|THIỆT|Cái lưỡi|熱いスープを飲んで舌を火傷した。|Uống súp nóng nên bị bỏng lưỡi.
歯茎|はぐき|XỈ HÀNH|Lợi, nướu răng|柔らかい歯ブラシで歯茎も優しく磨く。|Đánh nhẹ cả phần nướu bằng bàn chải mềm.
喉仏|のどぼとけ|HẦU PHẬT|Yết hầu|男性は喉仏が目立つ人が多い。|Nhiều nam giới có phần yết hầu nổi rõ.
鎖骨|さこつ|TỎA CỐT|Xương quai xanh|転んで鎖骨を折る怪我をした。|Ngã bị gãy xương quai xanh.
肘|ひじ|TRỬU|Khuỷu tay|机に肘をついて食べるのはマナー違反だ。|Chống khuỷu tay lên bàn khi ăn là mất lịch sự.
手首|てくび|THỦ THỦ|Cổ tay|パソコンを使いすぎて手首が少し痛い。|Dùng máy tính nhiều quá nên cổ tay hơi đau.
手のひら|てのひら|THỦ|Lòng bàn tay|手のひらに小さなメモを書いた。|Viết ghi chú nhỏ vào lòng bàn tay.
拳|こぶし|QUYỀN|Nắm đấm|気合を入れてぎゅっと拳を握った。|Nắm chặt tay lại để lên dây cót tinh thần.
親指|おやゆび|THÂN CHỈ|Ngón tay cái|親指を立てていいねのサインを送る。|Giơ ngón cái ra hiệu tuyệt vời.
人差し指|ひとさしゆび|NHÂN SAI CHỈ|Ngón tay trỏ|人差し指で地図の場所を指した。|Dùng ngón trỏ chỉ vị trí trên bản đồ.
中指|なかゆび|TRUNG CHỈ|Ngón giữa|五本の指の中で中指が一番長い。|Trong 5 ngón tay ngón giữa là dài nhất.
薬指|くすりゆび|DƯỢC CHỈ|Ngón áp út|左手の薬指に結婚指輪をはめる。|Đeo nhẫn cưới ở ngón áp út tay trái.
小指|こゆび|TIỂU CHỈ|Ngón út|小指をぶつけてとても痛かった。|Đập ngón út vào cạnh bàn đau điếng.
膝|ひざ|TẤT|Đầu gối|正座を長くすると膝が痛くなる。|Ngồi kiểu Nhật lâu sẽ bị đau đầu gối.
足首|あしくび|TÚC THỦ|Cổ chân, mắt cá chân|サッカーの試合で足首を捻挫した。|Bị bong gân cổ chân trong trận bóng đá.
かかと|かかと||Gót chân|靴ずれでかかとが少し痛い。|Đi giày bị cọ nên gót chân hơi đau.
血管|けっかん|HUYẾT QUẢN|Mạch máu|適度な運動は血管の健康を保つ。|Vận động điều độ giữ cho mạch máu khỏe mạnh.
神経|しんけい|THẦN KINH|Dây thần kinh|細かい作業が続くと神経を使う。|Làm việc tỉ mỉ liên tục rất căng thẳng thần kinh.
呼吸器|こきゅうき|HÔ HẤP KHÍ|Hệ hô hấp|空気が綺麗な場所で呼吸器を整える。|Chăm sóc hệ hô hấp ở nơi không khí trong lành.
服装|ふくそう|PHỤC TRANG|Trang phục, cách ăn mặc|面接に相応しい清潔な服装を選ぶ。|Chọn trang phục gọn gàng phù hợp phỏng vấn.
生地|きじ|SINH ĐỊA|Chất vải / Bột làm bánh|このシャツは綿100%の生地で着心地がいい。|Áo này vải cotton 100% mặc rất êm.
繊維|せんい|TIÊM DUY|Sợi vải, chất xơ|野菜には食物繊維がたっぷり含まれる。|Rau củ chứa rất nhiều chất xơ.
縫い目|ぬいめ|PHÙNG MỤC|Đường may|丁寧な縫い目で丈夫な作りになっている。|Đường may tỉ mỉ nên rất bền chắc.
シワ|シワ||Nếp nhăn (quần áo, da mặt)|アイロンをかけてシャツのシワを伸ばす。|Ủi áo sơ mi cho phẳng hết nếp nhăn.
シミ|シミ||Vết bẩn, vết ố (trên áo)|白い服にコーヒーのシミがついてしまった。|Áo trắng bị dính vết ố cà phê mất rồi.
洗濯物|せんたくもの|TẨY TRẠC VẬT|Quần áo giặt|雨が降りそうなので洗濯物を取り込む。|Trời sắp mưa nên thu quần áo phơi vào.
ハンガー|ハンガー||Mắc treo quần áo|コートをハンガーに掛けてクローゼットにしまう。|Treo áo khoác lên mắc rồi cất vào tủ.
アイロン|アイロン||Bàn là, bàn ủi|明日の面接に備えてスーツにアイロンをかける。|Ủi sẵn bộ vest chuẩn bị cho buổi phỏng vấn mai.
裁縫|さいほう|TÀI PHÙNG|May vá|取れたボタンを裁縫道具で縫い付けた。|Khâu lại chiếc cúc bị rụng bằng bộ kim chỉ.
針|はり|CHÂM|Cây kim / Kim đồng hồ|針に糸を通すのが少し難しい。|Xỏ chỉ qua lỗ kim hơi khó một chút.
糸|いと|MỊCH|Sợi chỉ|白い糸でほつれた部分を直す。|Sửa lại chỗ sờn rách bằng chỉ trắng.
工具|こうぐ|CÔNG CỤ|Dụng cụ sửa chữa (cờ lê, tua vít)|棚を組み立てるために工具箱を出した。|Lấy hộp dụng cụ ra để lắp ráp kệ.
釘|くぎ|ĐINH|Cây đinh|金槌を使って板に釘を打つ。|Dùng búa đóng đinh vào tấm ván.
ネジ|ネジ||Ốc vít|ドライバーで緩んだネジをしっかり締める。|Dùng tua vít vặn chặt con ốc bị lỏng.
縄|なわ|THẰNG|Dây thừng|古い新聞紙を縄で十字に縛る。|Buộc chồng báo cũ thành hình chữ thập bằng dây.
鎖|くさり|TỎA|Dây xích|盗難防止に頑丈な鎖で自転車を繋ぐ。|Khóa xe đạp bằng dây xích chắc chắn chống trộm.
容器|ようき|DUNG KHÍ|Hộp đựng, vật chứa|残りのおかずを密閉容器に入れて保存する。|Cho thức ăn thừa vào hộp kín để bảo quản.
蓋|ふた|CÁI|Cái nắp, vung nồi|鍋に蓋をして弱火でじっくり煮込む。|Đậy vung nồi lại và ninh nhỏ lửa.
中身|なかみ|TRUNG THÂN|Phần bên trong, ruột|箱を開けて中身が無事か確認する。|Mở hộp kiểm tra xem đồ bên trong có nguyên vẹn không.
破片|はへん|PHÁ PHIẾN|Mảnh vỡ|割れたガラスの破片で怪我をしないように。|Cẩn thận kẻo bị thương bởi mảnh thủy tinh vỡ.
#Thời gian, Số lượng & Trạng thái N3
時期|じき|THỜI KỲ|Thời kỳ, mùa vụ|桜が咲く時期は京都が最も賑わう。|Vào thời kỳ hoa anh đào nở Kyoto nhộn nhịp nhất.
期間|きかん|KỲ GIAN|Khoảng thời gian, thời hạn|キャンペーン期間は今月末までです。|Thời hạn chương trình khuyến mãi đến hết tháng này.
期限|きげん|KỲ HẠN|Kỳ hạn, hạn chót|返却期限を守って図書館に本を返す。|Trả sách thư viện đúng kỳ hạn quy định.
瞬間|しゅんかん|THUẤN GIAN|Khoảnh khắc, giây phút|ゴールした瞬間に歓声が上がった。|Tiếng hò reo vang lên ngay khoảnh khắc về đích.
直前|ちょくぜん|TRỰC TIỀN|Ngay trước lúc|試験の直前まで単語帳を見直した。|Xem lại sổ từ vựng cho đến sát giờ thi.
直後|ちょくご|TRỰC HẬU|Ngay sau lúc|地震の直後はエレベーターを使わない。|Ngay sau động đất không sử dụng thang máy.
当初|とうしょ|ĐƯƠNG SƠ|Ban đầu, lúc khởi đầu|当初の予定より計画が順調に進んだ。|Kế hoạch tiến triển thuận lợi hơn dự định ban đầu.
当時|とうじ|ĐƯƠNG THỜI|Thời đó, lúc bấy giờ|学生当時は毎日図書館に通っていた。|Thời sinh viên ngày nào tôi cũng lên thư viện.
現代|げんだい|HIỆN ĐẠI|Thời hiện đại|現代社会ではスマホが欠かせない存在だ。|Trong xã hội hiện đại điện thoại là thứ không thể thiếu.
古代|こだい|CỔ ĐẠI|Thời cổ đại|古代の遺跡から珍しい土器が見つかった。|Tìm thấy đồ gốm quý hiếm ở di tích cổ đại.
中世|ちゅうせい|TRUNG THẾ|Thời trung cổ|中世のヨーロッパ建築に強い興味がある。|Rất hứng thú với kiến trúc châu Âu thời trung cổ.
永遠|えいえん|VĨNH VIỄN|Vĩnh viễn, mãi mãi|永遠に変わらない友情を誓い合った。|Thề nguyện tình bạn mãi mãi không đổi.
一時的|いちじてき|NHẤT THỜI ĐÍCH|Tạm thời, nhất thời|これは一時的な現象なので心配いらない。|Đây chỉ là hiện tượng tạm thời nên không cần lo.
定期的|ていきてき|ĐỊNH KỲ ĐÍCH|Định kỳ, đều đặn|定期的に歯医者で検診を受けています。|Đi kiểm tra răng định kỳ tại nha khoa.
日常|にちじょう|NHẬT THƯỜNG|Hằng ngày, đời thường|日常の小さな幸せを大切にしたい。|Muốn trân trọng những hạnh phúc nhỏ bé đời thường.
非常時|ひじょうじ|PHI THƯỜNG THỜI|Lúc khẩn cấp|非常時に備えて避難場所を確認しておく。|Kiểm tra sẵn nơi sơ tán đề phòng lúc khẩn cấp.
深夜|しんや|THÂM DẠ|Đêm khuya|深夜まで勉強すると翌日に響く。|Học đến khuya sẽ ảnh hưởng tới ngày hôm sau.
早朝|そうちょう|TẢO TRIỀU|Sáng sớm tinh mơ|早朝の公園は空気が澄んでいて気持ちいい。|Công viên sáng sớm không khí trong lành thật dễ chịu.
正午|しょうご|CHÍNH NGỌ|Đúng 12 giờ trưa|正午に集合して昼食をとりましょう。|Tập trung lúc đúng 12 giờ trưa rồi ăn cơm nhé.
日中|にっちゅう|NHẬT TRUNG|Ban ngày|日中は暖かかったが夜になると冷えた。|Ban ngày ấm áp nhưng về đêm trời trở lạnh.
月末|げつまつ|NGUYỆT MẠT|Cuối tháng|月末は請求書の処理でいつも忙しい。|Cuối tháng lúc nào cũng bận xử lý hóa đơn.
月初め|つきはじめ|NGUYỆT SƠ|Đầu tháng|月初めに今月の学習目標を立てます。|Đầu tháng lập mục tiêu học tập cho tháng này.
年末|ねんまつ|NIÊN MẠT|Cuối năm|年末は大掃除と帰省の準備で慌ただしい。|Cuối năm tất bật tổng vệ sinh và chuẩn bị về quê.
年始|ねんし|NIÊN THỦY|Đầu năm mới|年末年始は一週間ほど休みになります。|Dịp cuối năm đầu năm được nghỉ khoảng 1 tuần.
総数|そうすう|TỔNG SỐ|Tổng số lượng|収録されている単語の総数は三千語を超える。|Tổng số từ vựng được tích hợp vượt quá 3000 từ.
過半数|かはんすう|QUÁ BÁN SỐ|Quá bán (trên 50%)|会議で過半数の賛成を得て承認された。|Được thông qua khi đạt quá bán số phiếu tán thành.
少数|しょうすう|THIỂU SỐ|Thiểu số, số ít|少数派の意見もしっかり耳を傾ける。|Lắng nghe nghiêm túc cả ý kiến của nhóm thiểu số.
多数|たすう|ĐA SỐ|Đa số, số đông|多数の応募の中から選ばれました。|Được chọn ra từ số đông hồ sơ ứng tuyển.
大量|たいりょう|ĐẠI LƯỢNG|Số lượng lớn|大量のデータを短時間で分析する。|Phân tích lượng dữ liệu lớn trong thời gian ngắn.
少量|しょうりょう|THIỂU LƯỢNG|Số lượng nhỏ, một ít|料理の仕上げに少量の醤油を加える。|Thêm một chút nước tương ở bước hoàn thiện món ăn.
適量|てきりょう|THÍCH LƯỢNG|Lượng vừa phải|塩と胡椒を適量振って味を整える。|Rắc lượng muối tiêu vừa phải để điều chỉnh vị.
上限|じょうげん|THƯỢNG HẠN|Giới hạn trên, mức tối đa|予算の上限を超えないように調整する。|Điều chỉnh để không vượt quá trần ngân sách.
下限|かげん|HẠ HẠN|Giới hạn dưới, mức tối thiểu|合格ラインの下限をしっかり確認する。|Kiểm tra kỹ mức điểm sàn tối thiểu để đỗ.
範囲|はんい|PHẠM VI|Phạm vi|試験範囲の文法をすべて復習し終えた。|Đã ôn xong toàn bộ ngữ pháp trong phạm vi thi.
規模|きぼ|QUY MÔ|Quy mô|予想以上に大規模なプロジェクトになった。|Dự án trở nên có quy mô lớn hơn dự kiến.
距離|きょり|CỰ LY|Khoảng cách, cự ly|家から会社までの距離は約5キロです。|Khoảng cách từ nhà đến công ty khoảng 5 km.
面積|めんせき|DIỆN TÍCH|Diện tích|図面を見て部屋の面積を計算する。|Xem bản vẽ để tính diện tích căn phòng.
体積|たいせき|THỂ TÍCH|Thể tích|箱の体積を測って荷物を整理する。|Đo thể tích hộp để sắp xếp hành lý.
角度|かくど|GIÁC ĐỘ|Góc độ|違う角度から問題を見直してみよう。|Hãy thử nhìn lại vấn đề từ góc độ khác.
位置|いち|VỊ TRÍ|Vị trí|地図アプリで現在位置をすぐ確認できる。|Có thể xem ngay vị trí hiện tại trên bản đồ.
方向|ほうこう|PHƯƠNG HƯỚNG|Phương hướng|目標に向かって正しい方向へ進む。|Tiến bước đúng phương hướng tới mục tiêu.
中心|ちゅうしん|TRUNG TÂM|Trung tâm, trọng tâm|町の中心に大きな図書館がある。|Ở trung tâm thị trấn có một thư viện lớn.
周辺|しゅうへん|CHU BIÊN|Vùng xung quanh, lân cận|駅の周辺には飲食店がたくさん並んでいる。|Xung quanh nhà ga có rất nhiều quán ăn.
表面|ひょうめん|BIỂU DIỆN|Bề mặt|物事の表面だけでなく本質を見抜く。|Nhìn thấu bản chất chứ không chỉ bề mặt sự việc.
裏面|りめん|LÝ DIỆN|Mặt sau, mặt trái|用紙の裏面にも記入欄があります。|Ở mặt sau tờ giấy cũng có ô cần điền.
#Động từ Giao tiếp & Tương tác N3
述べる|のべる|THUẬT|Trình bày, phát biểu (ý kiến)|会議の最後に自分の感想を述べた。|Tôi đã trình bày cảm nhận của mình vào cuối cuộc họp.
語る|かたる|NGỮ|Kể lại, chia sẻ sâu sắc|将来の夢について友達と熱く語った。|Cùng bạn bè chia sẻ sôi nổi về ước mơ tương lai.
黙る|だまる|MẶC|Im lặng, nín thinh|彼は何か考えているようでしばらく黙っていた。|Anh ấy im lặng một lúc như đang suy nghĩ điều gì đó.
囁く|ささやく|NHIẾP|Thì thầm, nói nhỏ|図書館なので耳元で小さく囁いた。|Vì đang ở thư viện nên tôi thì thầm khe khẽ bên tai.
叫ぶ|さけぶ|KHIẾU|Hét lên, gào to|ゴールが決まった瞬間、思わず大声で叫んだ。|Khoảnh khắc ghi bàn tôi bất giác hét to lên.
呟く|つぶやく||Lẩm bẩm, nói thầm một mình|彼は窓の外を見ながら何か小さく呟いた。|Anh ấy vừa nhìn ra cửa sổ vừa lẩm bẩm gì đó.
怒鳴る|どなる|NỘ MINH|Quát tháo, la hét giận dữ|いくら腹が立っても人前で怒鳴るのは良くない。|Dù tức giận đến đâu cũng không nên quát tháo trước đám đông.
詫びる|わびる|SÁ|Tạ lỗi, xin lỗi chân thành|手違いがあったことをお客様に深く詫びた。|Chân thành tạ lỗi với khách hàng vì đã có sai sót.
誓う|ちかう|THỆ|Thề, hứa hẹn quyết tâm|今年こそ必ず合格すると心に誓った。|Tự thề trong lòng năm nay nhất định sẽ thi đỗ.
拒む|こばむ|CỰ|Từ chối, khước từ|無理な条件だったので協力を拒んだ。|Vì điều kiện quá vô lý nên tôi đã từ chối hợp tác.
肯定する|こうていする|KHẲNG ĐỊNH|Khẳng định, đồng tình|相手の意見を頭から否定せずまず肯定する。|Không phủ nhận ngay mà trước hết hãy ghi nhận ý kiến đối phương.
否定する|ひていする|PHỦ ĐỊNH|Phủ định, bác bỏ|彼はその噂をきっぱりと否定しました。|Anh ấy đã bác bỏ dứt khoát tin đồn đó.
妥協する|だきょうする|THỎA HIỆP|Thỏa hiệp, nhượng bộ|お互い少しずつ妥協して合意に達した。|Hai bên nhượng bộ nhau một chút để đạt thỏa thuận.
対立する|たいりつする|ĐỐI LẬP|Đối lập, mâu thuẫn|予算の使い方をめぐって意見が対立した。|Ý kiến đối lập nhau xoay quanh cách sử dụng ngân sách.
打ち明ける|うちあける|ĐẢ MINH|Thổ lộ, tâm sự hết lòng|親友にだけ本当の悩みを打ち明けた。|Tôi chỉ thổ lộ nỗi trăn trở thật sự với bạn thân.
言い張る|いいはる|NGÔN TRƯƠNG|Khăng khăng, cố chấp khẳng định|彼は自分が絶対に正しいと言い張っている。|Anh ta cứ khăng khăng cho rằng mình hoàn toàn đúng.
問いかける|といかける|VẤN|Đặt câu hỏi gợi mở|先生は生徒たちに優しく問いかけた。|Thầy giáo nhẹ nhàng đặt câu hỏi cho học sinh.
承諾する|しょうだくする|THỪA NẶC|Chấp thuận, đồng ý|先方から契約条件を承諾する返事が来た。|Phía đối tác đã gửi hồi âm chấp thuận điều kiện hợp đồng.
辞退する|じたいする|TỪ THOÁI|Từ chối nhận (lời mời, vị trí)|一身上の都合により出場を辞退します。|Tôi xin từ chối tham dự vì lý do cá nhân.
推薦する|すいせんする|SUY TIẾN|Tiến cử, giới thiệu|教授が私を奨学金の候補に推薦してくれた。|Giáo sư đã tiến cử tôi làm ứng viên nhận học bổng.
批判する|ひはんする|PHÊ PHÁN|Phê phán, chỉ trích|他人を批判するだけでなく代替案を出そう。|Đừng chỉ phê phán người khác mà hãy đưa ra phương án thay thế.
非難する|ひなんする|PHI NAN|Lên án, trách cứ gay gắt|無責任な態度に対して周囲から非難が起きた。|Xung quanh lên án thái độ vô trách nhiệm đó.
称賛する|しょうさんする|XƯNG TÁN|Ca ngợi, tán dương|彼の勇気ある行動は世界中から称賛された。|Hành động dũng cảm của anh ấy được cả thế giới ca ngợi.
労う|ねぎらう|LAO|An ủi, ghi nhận công sức vất vả|プロジェクト終了後、全員の苦労を労った。|Sau khi xong dự án, ghi nhận công sức vất vả của mọi người.
気遣う|きづかう|KHÍ KHIỂN|Quan tâm, lo lắng cho sức khỏe ai|いつも母の体調を気遣って電話している。|Tôi luôn gọi điện hỏi thăm lo lắng cho sức khỏe mẹ.
引き留める|ひきとめる|DẪN LƯU|Giữ chân lại, níu kéo|帰ろうとする友達をもう少しと引き留めた。|Níu giữ người bạn đang định về ở lại thêm chút nữa.
巻き込む|まきこむ|QUYỂN NHẬP|Cuốn vào, kéo theo vào rắc rối|関係のない人までトラブルに巻き込んでしまった。|Lỡ kéo cả người không liên quan vào rắc rối.
関わる|かかわる|QUAN|Liên quan đến, dính líu|命に関わる重要な安全確認を怠らない。|Không lơ là khâu kiểm tra an toàn liên quan đến tính mạng.
交わる|まじわる|GIAO|Giao nhau (đường), giao lưu|二つの大きな通りがここで交わっている。|Hai con đường lớn giao nhau tại đây.
馴染む|なじむ||Quen thuộc, hòa hợp với môi trường|新しい職場にも一か月ほどですっかり馴染んだ。|Tôi đã hoàn toàn quen thuộc với nơi làm mới sau khoảng 1 tháng.
打ち解ける|うちとける|ĐẢ GIẢI|Cởi mở, trở nên thân thiết|一緒に食事をするうちにすぐ打ち解けた。|Vừa ăn cơm cùng nhau một lúc là trở nên cởi mở thân thiết ngay.
張り合う|はりあう|TRƯƠNG HỢP|Cạnh tranh, so kè nhau|ライバルと点数を張り合って実力を伸ばす。|Cạnh tranh điểm số với đối thủ giúp nâng cao thực lực.
譲り合う|ゆずりあう|NHƯỢNG HỢP|Nhường nhịn lẫn nhau|狭い道ではお互いに譲り合って通りましょう。|Trên đường hẹp hãy nhường nhịn nhau cùng đi qua.
補い合う|おぎないあう|BỔ HỢP|Bù đắp cho nhau|チームのメンバーで弱点を補い合って進める。|Các thành viên trong nhóm bù đắp điểm yếu cho nhau.
支え合う|ささえあう|CHI HỢP|Nâng đỡ, hỗ trợ lẫn nhau|家族みんなで支え合って困難を乗り越えた。|Cả gia đình nâng đỡ nhau vượt qua khó khăn.
分かち合う|わかちあう|PHÂN HỢP|Chia sẻ cùng nhau (niềm vui/nỗi buồn)|合格の喜びを仲間と分かち合えて嬉しい。|Thật vui khi được chia sẻ niềm vui thi đỗ cùng bạn bè.
通じ合う|つうじあう|THÔNG HỢP|Hiểu thấu lòng nhau|言葉が完璧でなくても気持ちは通じ合う。|Dù ngôn ngữ chưa hoàn hảo nhưng tấm lòng vẫn hiểu nhau.
向き合う|むきあう|HƯỚNG HỢP|Đối mặt, đối diện thẳng thắn|自分の弱点と正面から向き合って克服する。|Đối diện thẳng thắn với điểm yếu của mình để khắc phục.
聞き出す|ききだす|VĂN XUẤT|Hỏi dò ra, khai thác thông tin|雑談の中から相手の本当の希望を聞き出した。|Khéo léo hỏi dò ra mong muốn thật sự của đối phương qua trò chuyện.
聞き流す|ききながす|VĂN LƯU|Nghe thoáng qua, bỏ ngoài tai|余計な噂話は気にせず聞き流すのが一番だ。|Chuyện đồn thổi thừa thãi tốt nhất cứ bỏ ngoài tai.
聞き入れる|ききいれる|VĂN NHẬP|Chấp nhận lắng nghe (đề nghị)|部長は私たちの改善案を快く聞き入れてくれた。|Trưởng phòng vui vẻ chấp nhận phương án cải tiến của chúng tôi.
言い返す|いいかえす|NGÔN PHẢN|Cãi lại, đáp trả|納得できなかったので思わず言い返してしまった。|Vì không phục nên tôi bất giác đáp trả lại.
言いふらす|いいふらす|NGÔN|Đi rêu rao, đồn ầm lên|人の秘密を周囲に言いふらしてはいけない。|Không được đi rêu rao bí mật của người khác.
口論する|こうろんする|KHẨU LUẬN|Tranh cãi, cãi vã|些細な誤解から二人が口論になった。|Hai người cãi vã vì một hiểu lầm nhỏ nhặt.
問いただす|といただす|VẤN CHÍNH|Truy vấn, hỏi cho ra lẽ|遅れた本当の理由を丁寧に問いただした。|Hỏi cho rõ lý do thật sự của việc đến muộn.
#Động từ Hành động & Vật lý N3
掴む|つかむ|TRẢO|Nắm bắt (cơ hội), tóm lấy|チャンスをしっかり掴んで夢を叶えたい。|Muốn nắm chắc cơ hội để thực hiện ước mơ.
放す|はなす|PHÓNG|Thả ra, buông ra|捕まえた虫を観察してから草むらに放した。|Quan sát con côn trùng bắt được rồi thả lại bụi cỏ.
抱きしめる|だきしめる|BÃO ĐẾ|Ôm chặt vào lòng|久しぶりに会った子供をぎゅっと抱きしめた。|Ôm chặt đứa con lâu ngày mới gặp vào lòng.
撫でる|なでる|PHỦ|Vuốt ve, xoa đầu|可愛い犬の頭を優しく撫でてあげた。|Nhẹ nhàng vuốt ve đầu chú chó dễ thương.
擦る|こする|SÁT|Chà xát, dụi (mắt)|目が痒くても強く擦らないでください。|Dù ngứa mắt cũng xin đừng dụi mạnh.
掻く|かく|TAO|Gãi (ngứa) / Chèo (thuyền)|蚊に刺されたところを無意識に掻いてしまった。|Vô thức gãi chỗ bị muỗi đốt mất rồi.
殴る|なぐる|ẨU|Đấm, đánh|どんな理由があっても人を殴ってはいけない。|Dù vì lý do gì cũng không được đánh người.
跨ぐ|またぐ|KHÓA|Bước qua, bắc ngang qua|水たまりを大きく跨いで通り過ぎた。|Bước sải chân qua vũng nước rồi đi tiếp.
潜る|もぐる|TIỀM|Lặn xuống nước / Chui vào|透き通った海に潜って魚を観察する。|Lặn xuống làn nước biển trong vắt ngắm cá.
跳ねる|はねる|KHIÊU|Nhảy bật lên, bắn tung tóe|車が水たまりを通って泥が跳ねた。|Xe chạy qua vũng nước làm bùn bắn tung tóe.
しゃがむ|しゃがむ||Ngồi xổm xuống|靴ひもを結び直すためにその場でしゃがんだ。|Ngồi xổm tại chỗ để buộc lại dây giày.
屈む|かがむ|KHUẤT|Cúi gập người xuống|床に落ちたペンを拾うために腰を屈めた。|Cúi người xuống nhặt cây bút rơi trên sàn.
傾く|かたむく|KHUYNH|Nghiêng ngả, ngả về|古い塀が少し左側に傾いている。|Bức tường cũ hơi nghiêng về phía bên trái.
傾ける|かたむける|KHUYNH|Làm nghiêng / Lắng tai nghe|相手の話に真剣に耳を傾けることが大切だ。|Lắng nghe nghiêm túc câu chuyện của đối phương rất quan trọng.
倒す|たおす|ĐẢO|Làm đổ / Đánh bại|強敵を倒して見事に決勝へ進んだ。|Đánh bại đối thủ mạnh và tiến vào chung kết.
覗く|のぞく||Nhìn trộm, ngó vào|ドアの隙間から部屋の中をそっと覗いた。|Khẽ ngó vào trong phòng qua khe cửa.
眺める|ながめる|THIẾU|Ngắm nhìn xa xăm|窓から沈む夕日をぼんやり眺めていた。|Thẫn thờ ngắm hoàng hôn lặn qua cửa sổ.
塞ぐ|ふさぐ|TẮC|Bịt kín, chắn lối|大きい音に驚いて思わず両耳を塞いだ。|Giật mình vì tiếng động lớn nên bất giác bịt hai tai lại.
閉じる|とじる|BẾ|Đóng lại (mắt, sách, cửa sổ web)|目を閉じて静かに深呼吸を三回する。|Nhắm mắt lại và hít thở sâu 3 lần thật yên tĩnh.
挟む|はさむ|HIỆP|Kẹp vào giữa|読みかけのページにしおりを挟んでおく。|Kẹp chiếc đánh dấu sách vào trang đang đọc dở.
挟まる|はさまる|HIỆP|Bị kẹt vào giữa|電車のドアにかばんが挟まらないよう注意する。|Chú ý để cặp không bị kẹt vào cửa tàu điện.
刺さる|ささる|THÍCH|Bị đâm vào, ghim sâu vào|先輩の温かい言葉が胸に深く刺さった。|Lời nói ấm áp của tiền bối ghim sâu vào lòng tôi.
差し込む|さしこむ|SAI NHẬP|Cắm vào / Chiếu rọi vào|朝の日差しがカーテンの隙間から差し込む。|Ánh nắng ban mai chiếu qua khe rèm cửa.
繋ぐ|つなぐ|HỆ|Nối lại, nắm tay, kết nối|パソコンをモニターにケーブルで繋ぐ。|Kết nối máy tính với màn hình bằng dây cáp.
縛る|しばる|PHƯỢC|Trói buộc, buộc chặt|読み終えた古新聞をひもで縛って出す。|Buộc chồng báo cũ đã đọc xong bằng dây rồi mang bỏ.
敷く|しく|PHU|Trải (thảm, nệm, đường ray)|客間に新しい布団を敷いて用意した。|Trải sẵn nệm mới ở phòng khách.
覆う|おおう|PHÚC|Che phủ, bao trùm|厚い雲が空全体を覆っている。|Mây dày đặc đang bao phủ khắp bầu trời.
埋める|うめる|MAI|Chôn lấp, lấp đầy (chỗ trống)|空欄に適切な単語を埋めて文を完成させる。|Điền từ thích hợp vào chỗ trống để hoàn thành câu.
埋まる|うまる|MAI|Bị chôn vùi, lấp kín (lịch trình)|来週の予定がもうびっしり埋まっている。|Lịch trình tuần sau đã kín mít hết rồi.
掘る|ほる|QUẬT|Đào bới, khai quật|庭の土を掘って新しい木の苗を植える。|Đào đất trong vườn để trồng cây giống mới.
浸す|ひたす|TẨM|Ngâm vào nước/dung dịch|乾燥わかめを水に5分ほど浸して戻す。|Ngâm rong biển khô vào nước khoảng 5 phút cho nở.
浮かべる|うかべる|PHÙ|Thả nổi / Nở (nụ cười)|彼女は嬉しそうな笑顔を浮かべて頷いた。|Cô ấy nở nụ cười rạng rỡ và gật đầu.
沈める|しずめる|TRẦM|Làm chìm xuống|水に重りを沈めて深さを測った。|Thả vật nặng chìm xuống nước để đo độ sâu.
濡らす|ぬらす|NHU|Làm ướt|タオルを冷たい水で濡らして額に乗せる。|Làm ướt khăn bằng nước lạnh rồi đắp lên trán.
冷ます|さます|LÃNH|Làm nguội / Làm tỉnh táo|熱いスープを少し冷ましてから飲みます。|Để súp nóng nguội bớt một chút rồi mới uống.
沸騰する|ふっとうする|PHÍ ĐẰNG|Sôi sùng sục (100 độ C)|お湯が沸騰したら火を止めて茶葉を入れる。|Nước sôi sùng sục thì tắt bếp cho lá trà vào.
膨らむ|ふくらむ|BÀNH|Phồng lên, nở to ra (kỳ vọng)|新生活への期待で胸が大きく膨らむ。|Lòng tràn đầy kỳ vọng vào cuộc sống mới.
凹む|へこむ|AO|Bị lõm vào / Thấy nản lòng|テストでミスをして少し凹んでいる。|Làm sai trong bài thi nên thấy hơi nản.
崩れる|くずれる|BĂNG|Sụp đổ, bị hỏng (dáng, thời tiết)|午後から天気が崩れる予報が出ている。|Có dự báo từ chiều thời tiết sẽ chuyển xấu.
崩す|くずす|BĂNG|Phá vỡ / Đổi tiền lẻ / Làm hỏng (sức khỏe)|季節の変わり目に体調を崩しやすい。|Rất dễ đổ bệnh vào lúc giao mùa.
乱れる|みだれる|LOẠN|Rối loạn, lộn xộn|強い風でセットした髪が乱れてしまった。|Gió mạnh làm mái tóc vừa chải bị rối tung.
乱す|みだす|LOẠN|Làm xáo trộn, phá vỡ trật tự|公共の場で秩序を乱す行動は慎もう。|Hãy tránh hành vi gây mất trật tự nơi công cộng.
すれ違う|すれちがう|VI|Đi lướt qua nhau / Lệch pha nhau|駅でちょうど友達とすれ違った。|Vừa đúng lúc đi lướt qua bạn ở nhà ga.
ぶつける|ぶつける||Đập mạnh vào, trút (cảm xúc)|不注意で机の角に膝をぶつけてしまった。|Bất cẩn đập đầu gối vào góc bàn đau điếng.
引っ張る|ひっぱる|DẪN TRƯƠNG|Kéo mạnh / Dẫn dắt (nhóm)|リーダーとしてチーム全体を力強く引っ張る。|Dẫn dắt mạnh mẽ cả nhóm với tư cách trưởng nhóm.
押し込む|おしこむ|ÁP NHẬP|Nhét mạnh vào|入りきらない荷物を無理やり押し込んだ。|Cố nhét mạnh đống hành lý không chứa hết vào.
差し出す|さしだす|SAI XUẤT|Đưa ra, chìa ra, nộp lên|受付で会員証を丁寧に差し出した。|Lịch sự đưa thẻ hội viên ra ở quầy lễ tân.
取り巻く|とりまく|THỦ QUYỂN|Vây quanh, bao quanh|私たちを取り巻く環境は急速に変化している。|Môi trường xung quanh chúng ta đang thay đổi nhanh chóng.
飛び回る|とびまわる|PHI HỒI|Bay lượn / Chạy đôn chạy đáo khắp nơi|営業部長は全国を忙しく飛び回っている。|Trưởng phòng kinh doanh bận rộn chạy khắp cả nước.
歩き回る|あるきまわる|BỘ HỒI|Đi lang thang khắp nơi|一日中観光地を歩き回って足が棒になった。|Đi bộ khắp khu du lịch cả ngày nên chân mỏi rã rời.
#Ẩm thực, Nấu nướng & Hương vị N3
献立|こんだて|HIẾN LẬP|Thực đơn bữa ăn|一週間分の夕食の献立をまとめて考える。|Nghĩ sẵn thực đơn bữa tối cho cả một tuần.
レシピ|レシピ||Công thức nấu ăn|動画で簡単な和食のレシピを調べた。|Tra công thức nấu món Nhật đơn giản trên video.
下ごしらえ|したごしらえ|HẠ|Sơ chế nguyên liệu|料理は下ごしらえを丁寧にするのがコツだ。|Bí quyết nấu ăn là sơ chế nguyên liệu thật kỹ.
調理|ちょうり|ĐIỀU LÝ|Chế biến món ăn|加熱せずにそのまま調理できる便利な食材。|Nguyên liệu tiện lợi chế biến ngay không cần đun.
炊く|たく|XÚY|Nấu (cơm)|新米を炊飯器でふっくら美味しく炊いた。|Nấu gạo mới tơi xốp thơm ngon bằng nồi cơm điện.
煮込む|にこむ|CHỬ NHẬP|Ninh nhừ, hầm kỹ|牛肉と野菜を弱火でじっくり煮込む。|Hầm kỹ thịt bò và rau củ trên lửa nhỏ.
炙る|あぶる|CHÍCH|Nướng xém trên lửa, hơ lửa|魚の表面を軽く炙ると香ばしくなる。|Nướng xém nhẹ bề mặt cá sẽ rất thơm.
漬ける|つける|TÍ|Muối dưa, ngâm ướp|きゅうりを塩と昆布に一晩漬けておく。|Ướp dưa chuột với muối và tảo bẹ qua đêm.
和える|あえる|HÒA|Trộn gỏi, trộn sốt kiểu Nhật|茹でたほうれん草を胡麻で和える。|Trộn rau cải bó xôi luộc với sốt mè.
薄切り|うすぎり|BẠC THIẾT|Thái lát mỏng|豚肉を薄切りにして鍋に入れる。|Thái thịt lợn thành lát mỏng rồi cho vào lẩu.
千切り|せんぎり|THIÊN THIẾT|Thái sợi mảnh|キャベツを綺麗に千切りにするのは難しい。|Thái bắp cải thành sợi mảnh đều rất khó.
みじん切り|みじんぎり|VI TRẦN THIẾT|Băm nhỏ, thái hạt lựu mịn|玉ねぎをみじん切りにしてハンバーグに混ぜる。|Băm nhỏ hành tây trộn vào nhân thịt băm.
だし|だし||Nước dùng Dashi (Nhật)|かつお節と昆布から丁寧なだしを取る。|Ninh nước dùng Dashi kỹ lưỡng từ cá bào và tảo bẹ.
みりん|みりん|VỊ LÂM|Rượu gia vị ngọt Mirin|照り焼きのタレに醤油とみりんを使う。|Dùng nước tương và Mirin làm sốt Teriyaki.
辛子|からし|TÂN TỬ|Mù tạt vàng cay|おでんに少し辛子をつけて食べます。|Chấm chút mù tạt vàng khi ăn Oden.
生姜|しょうが|SINH KHƯƠNG|Củ gừng|寒い日は生姜入りの温かい紅茶が美味しい。|Ngày lạnh uống hồng trà ấm pha gừng rất ngon.
にんにく|にんにく||Củ tỏi|にんにくの香りが食欲をそそる。|Mùi thơm của tỏi kích thích vị giác.
ねぎ|ねぎ||Hành lá / Hành baro|味噌汁の仕上げに刻んだねぎを散らす。|Rắc hành lá thái nhỏ khi hoàn thiện canh Miso.
わかめ|わかめ||Rong biển Wakame|豆腐とわかめの味噌汁が一番好きです。|Tôi thích nhất canh Miso đậu phụ rong biển.
昆布|こんぶ|CÔN BỐ|Tảo bẹ Kombu|おにぎりの具は昆布か鮭をよく選ぶ。|Nhân cơm nắm tôi hay chọn tảo bẹ hoặc cá hồi.
惣菜|そうざい|TỔNG THÁI|Đồ ăn chế biến sẵn (bán ở siêu thị)|残業で遅い日はスーパーでお惣菜を買う。|Hôm nào tăng ca muộn thì mua đồ ăn sẵn ở siêu thị.
食べ残し|たべのこし|THỰC TÀN|Thức ăn thừa bỏ lại|食べ残しを出さないように適量だけ注文する。|Chỉ gọi lượng vừa đủ để không bỏ thừa thức ăn.
食品ロス|しょくひんロス|THỰC PHẨM|Lãng phí thực phẩm|食品ロスを減らす取り組みが広がっている。|Hoạt động giảm lãng phí thực phẩm đang lan rộng.
絶品|ぜっぴん|TUYỆT PHẨM|Món ăn tuyệt phẩm, ngon xuất sắc|この店の特製ラーメンはまさに絶品だ。|Món Ramen đặc biệt của quán này đúng là tuyệt phẩm.
濃厚な|のうこうな|NÙNG HẬU|Đậm đặc, béo ngậy|濃厚なチーズケーキとブラックコーヒーが合う。|Bánh phô mai đậm đặc rất hợp với cà phê đen.
あっさり|あっさり||Thanh đạm, nhẹ nhàng (vị ăn)|暑い夏はあっさりした冷たいそばが食べたい。|Mùa hè nóng muốn ăn mì Soba lạnh thanh đạm.
こってり|こってり||Béo ngậy, đậm đà nhiều dầu mỡ|こってりした豚骨ラーメンがたまに食べたくなる。|Thỉnh thoảng lại thèm mì Tonkotsu béo ngậy.
ピリ辛|ピリから|TÂN|Cay nồng nhẹ, tê tê đầu lưỡi|ピリ辛の味付けがご飯によく合います。|Vị cay nhẹ rất đưa cơm.
もちもち|もちもち||Dẻo dai, mềm mịn (như bánh Mochi)|焼きたてのパンがもちもちしていて美味しい。|Bánh mì mới nướng mềm dẻo rất ngon.
さくさく|さくさく||Giòn rụm (đồ chiên, bánh quy)|揚げたての天ぷらは衣がさくさくしている。|Tempura mới chiên lớp vỏ giòn rụm.
しゃきしゃき|しゃきしゃき||Giòn tươi (rau sống, táo)|新鮮なレタスがしゃきしゃきして美味しい。|Xà lách tươi ăn giòn sần sật rất ngon.
ほくほく|ほくほく||Bùi bùi, nóng hổi (khoai nướng)|秋に食べる焼き芋はほくほくして甘い。|Khoai lang nướng mùa thu vừa bùi vừa ngọt.
ジューシー|ジューシー||Mọng nước (thịt, trái cây)|肉汁たっぷりのジューシーなハンバーグだ。|Miếng thịt băm mọng nước thơm ngon.
#Tâm lý, Tính cách & Năng lực N3
心理|しんり|TÂM LÝ|Tâm lý|消費者の心理を分析して商品を企画する。|Phân tích tâm lý người tiêu dùng để lên kế hoạch sản phẩm.
精神|せいしん|TINH THẦN|Tinh thần|心と精神のバランスを整えることが大切だ。|Cân bằng cơ thể và tinh thần rất quan trọng.
本能|ほんのう|BẢN NĂNG|Bản năng|危険を察知するのは動物の本能だ。|Nhận biết nguy hiểm là bản năng của động vật.
理性|りせい|LÝ TÍNH|Lý trí|感情に流されず理性を持って判断しよう。|Đừng bị cảm xúc cuốn đi mà hãy phán đoán bằng lý trí.
知性|ちせい|TRI TÍNH|Trí tuệ, sự thông thái|彼女の話し方には高い知性が感じられる。|Trong cách nói chuyện của cô ấy toát lên trí tuệ cao.
感性|かんせい|CẢM TÍNH|Cảm thụ nghệ thuật, độ nhạy cảm|旅を通じて豊かな感性を磨きたい。|Muốn trau dồi khả năng cảm thụ phong phú qua các chuyến đi.
記憶力|きおくりょく|KÝ ỨC LỰC|Trí nhớ|繰り返し復習すれば記憶力が定着する。|Ôn tập lặp lại giúp trí nhớ khắc sâu hơn.
想像力|そうぞうりょく|TƯỞNG TƯỢNG LỰC|Trí tưởng tượng|本を読むと豊かな想像力が養われる。|Đọc sách giúp nuôi dưỡng trí tưởng tượng phong phú.
創造力|そうぞうりょく|SÁNG TẠO LỰC|Khả năng sáng tạo|設計の仕事には高い創造力が求められる。|Công việc thiết kế đòi hỏi khả năng sáng tạo cao.
判断力|はんだんりょく|PHÁN ĐOÁN LỰC|Khả năng phán đoán|経験を積んで的確な判断力を身につける。|Tích lũy kinh nghiệm để có khả năng phán đoán chuẩn xác.
決断力|けつだんりょく|QUYẾT ĐOẠN LỰC|Sự quyết đoán|リーダーには迷った時の決断力が必要だ。|Người lãnh đạo cần sự quyết đoán khi do dự.
行動力|こうどうりょく|HÀNH ĐỘNG LỰC|Năng lực hành động, sự năng nổ|思いついたらすぐ動く行動力が彼の強みだ。|Điểm mạnh của anh ấy là nghĩ ra là bắt tay làm ngay.
忍耐力|にんたいりょく|NHẪN NẠI LỰC|Sức chịu đựng, sự kiên nhẫn|語学学習には長い忍耐力が必要になります。|Học ngoại ngữ đòi hỏi sự kiên nhẫn bền bỉ.
協調性|きょうちょうせい|HIỆP ĐIỀU TÍNH|Tính hòa đồng, tinh thần phối hợp|チームで働くには協調性が欠かせません。|Làm việc nhóm không thể thiếu tinh thần phối hợp.
自主性|じしゅせい|TỰ CHỦ TÍNH|Tính tự chủ, chủ động|指示を待つだけでなく自主性を持って動く。|Chủ động hành động chứ không chỉ ngồi chờ chỉ thị.
責任感|せきにんかん|TRÁCH NHIỆM CẢM|Tinh thần trách nhiệm|責任感が強くて安心して仕事を任せられる。|Tinh thần trách nhiệm cao nên rất yên tâm giao việc.
正義感|せいぎかん|CHÍNH NGHĨA CẢM|Tinh thần công lý|正義感が強く困っている人を放っておけない。|Giàu lòng chính nghĩa không thể làm ngơ người gặp nạn.
危機感|ききかん|NGUY CƠ CẢM|Cảm giác cấp bách về nguy cơ|試験まであと一か月になり危機感を持った。|Còn 1 tháng nữa là thi nên thấy cấp bách rồi.
違和感|いわかん|VI HÒA CẢM|Cảm giác gượng gạo, bất thường|この日本語の表現には少し違和感がある。|Cách diễn đạt tiếng Nhật này có chút gì đó hơi gượng.
罪悪感|ざいあくかん|TỘI ÁC CẢM|Cảm giác tội lỗi|夜中にケーキを食べて少し罪悪感がある。|Ăn bánh kem lúc nửa đêm thấy hơi có lỗi với bản thân.
劣等感|れっとうかん|LIỆT ĐẲNG CẢM|Mặc cảm tự ti|他人と比べて劣等感を持つ必要はない。|Không cần phải so sánh với người khác rồi tự ti.
優越感|ゆうえつかん|ƯU VIỆT CẢM|Cảm giác tự mãn, hơn người|小さな成功で優越感に浸ってはいけない。|Đừng chìm đắm trong tự mãn vì thành công nhỏ.
親近感|しんきんかん|THÂN CẬN CẢM|Cảm giác gần gũi thân thiện|同じ出身地だと聞いて急に親近感が湧いた。|Nghe nói cùng quê nên đột nhiên thấy gần gũi hẳn.
開放感|かいほうかん|KHAI PHÓNG CẢM|Cảm giác rộng mở, tự do thoáng đãng|海辺に立つと素晴らしい開放感がある。|Đứng bên bờ biển có cảm giác thoáng đãng tuyệt vời.
充実感|じゅうじつかん|SUNG THỰC CẢM|Cảm giác trọn vẹn, mãn nguyện|目標を達成した日は大きな充実感に包まれる。|Ngày đạt được mục tiêu tràn ngập cảm giác mãn nguyện.
雰囲気|ふんいき|PHÂN VI KHÍ|Bầu không khí|このカフェは静かで落ち着いた雰囲気だ。|Quán cà phê này có bầu không khí yên tĩnh dễ chịu.
几帳面な|きちょうめんな|KỶ TRƯỚNG DIỆN|Tỉ mỉ, ngăn nắp, cẩn thận|彼は几帳面な性格でノートがとても綺麗だ。|Anh ấy tính ngăn nắp nên vở ghi chép rất đẹp.
大雑把な|おおざっぱな|ĐẠI TẠP|Đại khái, xuề xòa, không câu nệ|少し大雑把だが明るくて付き合いやすい人だ。|Hơi xuề xòa chút nhưng vui vẻ dễ kết bạn.
神経質な|しんけいしつな|THẦN KINH CHẤT|Nhạy cảm, kỹ tính quá mức|あまり神経質にならず気楽に考えよう。|Đừng quá kỹ tính căng thẳng, hãy nghĩ thoáng ra.
楽観的な|らっかんてきな|LẠC QUAN ĐÍCH|Lạc quan|ピンチの時も楽観的な見方を忘れない。|Ngay cả lúc khó khăn vẫn giữ góc nhìn lạc quan.
悲観的な|ひかんてきな|BI QUAN ĐÍCH|Bi quan|悲観的なことばかり考えても解決しない。|Toàn nghĩ chuyện bi quan cũng không giải quyết được gì.
現実的な|げんじつてきな|HIỆN THỰC ĐÍCH|Thực tế|理想だけでなく現実的な計画を立てる。|Lập kế hoạch thực tế chứ không chỉ lý tưởng hóa.
理想的な|りそうてきな|LÝ TƯỞNG ĐÍCH|Lý tưởng|駅から近くて静かな理想的な部屋を見つけた。|Tìm được căn phòng lý tưởng vừa gần ga vừa yên tĩnh.
論理的な|ろんりてきな|LUẬN LÝ ĐÍCH|Có tính logic|論理的な構成でレポートをまとめました。|Tổng hợp bài báo cáo theo bố cục logic.
感情的な|かんじょうてきな|CẢM TÌNH ĐÍCH|Cảm tính, dễ xúc động|議論の場で感情的にならないよう気をつける。|Chú ý không trở nên cảm tính khi tranh luận.
#Khoa học, Kỹ thuật & Kiến thức N3
理論|りろん|LÝ LUẬN|Lý thuyết|理論だけでなく実践を通して理解を深める。|Đào sâu hiểu biết qua thực hành chứ không chỉ lý thuyết.
仮説|かせつ|GIẢ THUYẾT|Giả thuyết|実験を行う前にまず仮説を立てます。|Trước khi làm thí nghiệm thì đặt giả thuyết trước.
検証|けんしょう|KIỂM CHỨNG|Kiểm chứng, xác minh|新しい方法の効果をデータで検証した。|Kiểm chứng hiệu quả phương pháp mới bằng dữ liệu.
図表|ずひょう|ĐỒ BIỂU|Biểu đồ, bảng biểu|図表を使うと発表の内容が伝わりやすい。|Dùng biểu đồ giúp nội dung thuyết trình dễ hiểu hơn.
比率|ひりつ|TỶ SUẤT|Tỷ lệ, tỷ số|男女の比率がほぼ同じくらいの職場です。|Nơi làm việc có tỷ lệ nam nữ gần như bằng nhau.
直径|ちょっけい|TRỰC KÍNH|Đường kính|この丸いテーブルは直径が1メートルある。|Chiếc bàn tròn này có đường kính 1 mét.
半径|はんけい|BÁN KÍNH|Bán kính|駅から半径500メートル以内で部屋を探す。|Tìm phòng trong bán kính 500 mét tính từ nhà ga.
重力|じゅうりょく|TRỌNG LỰC|Trọng lực|月面の重力は地球の約六分の一です。|Trọng lực trên mặt trăng bằng khoảng 1/6 Trái Đất.
磁石|じしゃく|TỪ THẠCH|Nam châm|冷蔵庫のドアに磁石でメモを貼る。|Dán giấy ghi chú lên cửa tủ lạnh bằng nam châm.
電流|でんりゅう|ĐIỆN LƯU|Dòng điện|回路に流れる電流の強さを測定する。|Đo cường độ dòng điện chạy qua mạch.
電圧|でんあつ|ĐIỆN ÁP|Điện áp|海外で日本の家電を使う時は電圧に注意。|Dùng đồ điện Nhật ở nước ngoài cần chú ý điện áp.
配線|はいせん|PHỐI TUYẾN|Đường dây điện, đi dây|机の裏の配線をすっきりと整理した。|Sắp xếp gọn gàng dây điện phía sau bàn.
物質|ぶっしつ|VẬT CHẤT|Vật chất, chất|環境に優しい物質から作られた包装材。|Vật liệu đóng gói làm từ chất thân thiện môi trường.
液体|えきたい|DỊCH THỂ|Chất lỏng|機内持ち込みの液体には容量制限がある。|Chất lỏng mang lên máy bay có giới hạn dung lượng.
固体|こたい|CỐ THỂ|Chất rắn|水が0度以下になると固体の氷になる。|Nước xuống dưới 0 độ sẽ thành băng ở thể rắn.
気体|きたい|KHÍ THỂ|Chất khí|お湯が沸騰すると気体の水蒸気になる。|Nước sôi lên sẽ chuyển thành hơi nước thể khí.
酸素|さんそ|TOAN TỐ|Khí Oxy|植物は光合成をして酸素を作り出す。|Thực vật quang hợp tạo ra khí Oxy.
水素|すいそ|THỦY TỐ|Khí Hydro|水素エネルギーを使った自動車が注目されている。|Ô tô dùng năng lượng Hydro đang được chú ý.
金属|きんぞく|KIM THUỘC|Kim loại|金属とプラスチックを分けてリサイクルする。|Phân loại kim loại và nhựa để tái chế.
木材|もくざい|MỘC TÀI|Gỗ (vật liệu xây dựng)|温かみのある木材を多く使った建築が好きだ。|Tôi thích kiến trúc sử dụng nhiều vật liệu gỗ ấm áp.
陶器|とうき|ĐÀO KHÍ|Đồ gốm sứ|伝統的な美しい陶器のお皿を買いました。|Tôi đã mua chiếc đĩa gốm sứ truyền thống tuyệt đẹp.
物理|ぶつり|VẬT LÝ|Vật lý học|高校時代は数学と物理が得意科目だった。|Thời cấp 3 tôi giỏi nhất môn Toán và Vật lý.
化学|かがく|HÓA HỌC|Hóa học|実験室で化学反応を観察しました。|Quan sát phản ứng hóa học tại phòng thí nghiệm.
生物|せいぶつ|SINH VẬT|Sinh vật học, sinh vật|深海にはまだ未知の生物がたくさんいる。|Dưới đáy biển sâu còn nhiều sinh vật chưa được biết tới.
建築学|けんちくがく|KIẾN TRÚC HỌC|Ngành kiến trúc học|大学で建築学を学んで設計の道に進んだ。|Học kiến trúc học ở đại học rồi theo con đường thiết kế.
心理学|しんりがく|TÂM LÝ HỌC|Tâm lý học|人間関係を良くするため心理学の本を読む。|Đọc sách tâm lý học để cải thiện quan hệ giao tiếp.
#Y tế, Chăm sóc & Cơ thể N3
診察券|しんさつけん|CHẨN SÁT KHOÁN|Thẻ khám bệnh|受付で保険証と診察券を提出します。|Nộp thẻ bảo hiểm và thẻ khám bệnh ở quầy tiếp tân.
待合室|まちあいしつ|ĐÃI HỢP THẤT|Phòng chờ (bệnh viện)|待合室で名前が呼ばれるのを静かに待つ。|Yên lặng đợi gọi tên ở phòng chờ.
病室|びょうしつ|BỆNH THẤT|Phòng bệnh|明るい窓側の病室でゆっくり療養する。|Nghỉ dưỡng ở phòng bệnh cạnh cửa sổ sáng sủa.
通院|つういん|THÔNG VIỆN|Đi khám ngoại trú định kỳ|完治するまで週に一度通院しています。|Đi khám định kỳ mỗi tuần một lần cho đến khi khỏi hẳn.
検診|けんしん|KIỂM CHẨN|Khám sàng lọc, khám định kỳ|年に一度、市の健康検診を受けている。|Mỗi năm đi khám sức khỏe định kỳ của thành phố 1 lần.
精密検査|せいみつけんさ|TINH MẬT KIỂM TRA|Xét nghiệm chuyên sâu|念のため大きい病院で精密検査を受けた。|Cho chắc chắn nên đã đi khám chuyên sâu ở bệnh viện lớn.
レントゲン|レントゲン||Chụp X-quang|胸のレントゲンを撮って異常がないか調べる。|Chụp X-quang ngực kiểm tra xem có bất thường không.
血液検査|けつえきけんさ|HUYẾT DỊCH KIỂM TRA|Xét nghiệm máu|血液検査の結果は一週間後に出ます。|Kết quả xét nghiệm máu sẽ có sau 1 tuần.
点滴|てんてき|ĐIỂM TÍCH|Truyền nước, truyền dịch|脱水症状だったので病院で点滴を受けた。|Bị mất nước nên đã truyền dịch tại bệnh viện.
麻酔|ますい|MA TÚY|Gây tê, gây mê|麻酔をかけたので歯の治療は痛くなかった。|Vì có gây tê nên chữa răng không bị đau.
絆創膏|ばんそうこう|BÁN SÁNG CAO|Băng cá nhân (Urgo)|指を少し切ったので絆創膏を貼った。|Đứt tay nhẹ nên dán miếng băng cá nhân.
湿布|しっぷ|THẤP BỐ|Miếng dán giảm đau nhức|肩が凝ったので寝る前に湿布を貼る。|Mỏi vai quá nên dán miếng dán giảm đau trước khi ngủ.
軟膏|なんこう|NHUYỄN CAO|Thuốc mỡ bôi ngoài da|虫刺されに軟膏を薄く塗っておく。|Bôi một lớp mỏng thuốc mỡ lên vết côn trùng cắn.
錠剤|じょうざい|ĐĨNH TỄ|Thuốc viên nén|粉薬より錠剤の方が飲みやすいです。|Thuốc viên dễ uống hơn thuốc bột.
粉薬|こなぐすり|PHẤN DƯỢC|Thuốc dạng bột|苦い粉薬をたっぷりの水で飲み込んだ。|Uống gói thuốc bột đắng với thật nhiều nước.
痛み止め|いたみどめ|THỐNG CHỈ|Thuốc giảm đau|頭痛がひどいので痛み止めを飲んだ。|Đau đầu dữ dội quá nên tôi uống thuốc giảm đau.
うがい|うがい||Súc miệng/họng|外から帰ったら手洗いとうがいを欠かさない。|Về nhà là không bao giờ quên rửa tay và súc họng.
救急箱|きゅうきゅうばこ|CẤP CỨU TƯƠNG|Hộp y tế sơ cứu|いざという時のため救急箱を常備している。|Luôn để sẵn hộp sơ cứu y tế phòng khi cần.
応急処置|おうきゅうしょち|ỨNG CẤP XỬ TRÍ|Sơ cứu khẩn cấp|怪我をしたらすぐに適切な応急処置をする。|Bị thương phải lập tức thực hiện sơ cứu đúng cách.
体調不良|たいちょうふりょう|THỂ ĐIỀU BẤT LƯƠNG|Sức khỏe không ổn, mệt mỏi|体調不良のため本日の会議を欠席します。|Xin vắng mặt cuộc họp hôm nay vì không khỏe.
吐き気|はきけ|THỔ KHÍ|Cảm giác buồn nôn|車に酔って少し吐き気がする。|Bị say xe nên hơi buồn nôn.
めまい|めまい||Chóng mặt, hoa mắt|立ち上がった瞬間に軽くめまいがした。|Vừa đứng dậy thì hơi bị chóng mặt.
寒気|さむけ|HÀN KHÍ|Cơn ớn lạnh|夕方から急に寒気がしてきたので早く寝よう。|Từ chiều tối đột nhiên thấy ớn lạnh nên đi ngủ sớm thôi.
腫れ|はれ|THŨNG|Vết sưng tấy|氷で冷やしたら足の腫れがだいぶ引いた。|Chườm đá xong vết sưng ở chân xẹp đi nhiều.
炎症|えんしょう|VIÊM CHỨNG|Sự viêm nhiễm|喉の炎症を抑える薬を処方してもらった。|Được kê thuốc giảm viêm họng.
捻挫|ねんざ|NIỄN TỎA|Bong gân|階段を踏み外して足首を捻挫してしまった。|Bước hụt cầu thang nên bị bong gân cổ chân.
擦り傷|すりきず|SÁT THƯƠNG|Vết trầy xước|転んだが軽い擦り傷だけで済んでよかった。|Ngã nhưng may chỉ bị trầy xước nhẹ.
切り傷|きりきず|THIẾT THƯƠNG|Vết đứt (do dao, giấy)|紙の端で指に切り傷を作ってしまった。|Bị cạnh giấy cứa đứt tay.
#Văn hóa, Đô thị & Từ láy N3 (Bổ sung cuối)
世界遺産|せかいいさん|THẾ GIỚI DI SẢN|Di sản thế giới|ホイアンの古い町並みは世界遺産に登録されている。|Phố cổ Hội An được công nhận là Di sản thế giới.
国宝|こくほう|QUỐC BẢO|Bảo vật quốc gia|京都のお寺で貴重な国宝を見学した。|Tham quan bảo vật quốc gia quý giá tại chùa Kyoto.
文化財|ぶんかざい|VĂN HÓA TÀI|Di sản văn hóa|地域の大切な文化財を未来へ残す。|Lưu giữ di sản văn hóa quý giá của địa phương cho tương lai.
遺跡|いせき|DI TÍCH|Di tích cổ|古代の遺跡を巡る歴史の旅に出たい。|Muốn đi chuyến du lịch lịch sử thăm các di tích cổ.
公民館|こうみんかん|CÔNG DÂN QUÁN|Nhà văn hóa cộng đồng|週末は地域の公民館で日本語教室がある。|Cuối tuần có lớp học tiếng Nhật ở nhà văn hóa khu vực.
展望台|てんぼうだい|TRIỂN VỌNG ĐÀI|Đài quan sát|タワーの展望台から夜景を一望できる。|Có thể ngắm toàn cảnh đêm từ đài quan sát trên tháp.
噴水|ふんすい|PHUN THỦY|Đài phun nước|公園の噴水の周りで子供たちが遊んでいる。|Trẻ em đang vui chơi quanh đài phun nước công viên.
繁華街|はんかがい|PHỒN HOA NHAI|Khu phố sầm uất|夜の繁華街はネオンが輝いて賑やかだ。|Khu phố sầm uất ban đêm rực rỡ ánh đèn neon.
郊外|こうがい|GIAO NGOẠI|Vùng ngoại ô|静かな環境を求めて郊外に家を建てた。|Xây nhà ở ngoại ô để tìm môi trường yên tĩnh.
離島|りとう|LY ĐẢO|Hòn đảo xa bờ|夏休みにフェリーで美しい離島へ行く。|Nghỉ hè đi phà ra hòn đảo xa xinh đẹp.
多文化共生|たぶんかきょうせい|ĐA VĂN HÓA CỘNG SINH|Chung sống đa văn hóa|多文化共生を目指すイベントに参加した。|Tham gia sự kiện hướng tới chung sống đa văn hóa.
あっという間に|あっというまに|GIAN|Trong nháy mắt, thoáng cái đã|楽しい時間はあっという間に過ぎてしまう。|Thời gian vui vẻ trôi qua nhanh như chớp mắt.
一気に|いっきに|NHẤT KHÍ|Một mạch, liền tù tì|面白い小説だったので最後まで一気に読んだ。|Tiểu thuyết hay quá nên đọc một mạch tới trang cuối.
一斉に|いっせいに|NHẤT TỀ|Đồng loạt, cùng lúc|スタートの合図で選手が一斉に走り出した。|Các vận động viên đồng loạt xuất phát sau hiệu lệnh.
一層|いっそう|NHẤT TẦNG|Càng thêm... hơn nữa|努力したことで日本語が一層好きになった。|Nhờ nỗ lực mà tôi càng yêu thích tiếng Nhật hơn.
いわば|いわば||Nói cách khác, có thể ví như|辞書は語学学習にとっていわば地図のようなものだ。|Từ điển đối với việc học ngoại ngữ ví như tấm bản đồ vậy.
いわゆる|いわゆる||Cái gọi là, thường được gọi là|彼はいわゆる仕事ができるタイプの人だ。|Anh ấy thuộc kiểu người thường gọi là rất giỏi việc.
かえって|かえって||Trái lại, ngược lại còn...|近道をしたつもりがかえって時間がかかった。|Định đi đường tắt ai ngờ trái lại còn tốn thời gian hơn.
さすがに|さすがに||Quả nhiên là, đúng là (đáng nể)|プロだけあってさすがに仕上がりが美しい。|Đúng là dân chuyên nghiệp, thành phẩm đẹp thật sự.
ろくに|ろくに||Chẳng ra hồn, chẳng mấy (đi với phủ định)|忙しくてろくに寝る時間もない。|Bận đến mức chẳng có nổi thời gian ngủ tử tế.
たいして|たいして||Không... đáng kể lắm (đi với phủ định)|難しく見えたがたいして時間はかからなかった。|Trông có vẻ khó nhưng thực ra không tốn mấy thời gian.
まるっきり|まるっきり||Hoàn toàn (giống/khác/không)|一年前とはまるっきり別人のように成長した。|Trưởng thành cứ như một người hoàn toàn khác so với 1 năm trước.
きっちり|きっちり||Chặt chẽ, chuẩn xác từng chút|約束の時間の5分前にはきっちり到着する。|Đến chuẩn xác trước giờ hẹn 5 phút.
ばっちり|ばっちり||Hoàn hảo, chuẩn không cần chỉnh|試験対策はばっちりなので自信がある。|Ôn thi chuẩn hết rồi nên rất tự tin.
わくわく|わくわく||Háo hức, hồi hộp mong chờ|初めての日本旅行を思うとわくわくする。|Nghĩ đến chuyến đi Nhật đầu tiên mà lòng háo hức.
どきどき|どきどき||Tim đập thình thịch (hồi hộp)|合格発表のページを開くときはどきどきした。|Lúc mở trang công bố kết quả thi tim đập thình thịch.
いらいら|いらいら||Bực bội, sốt ruột cáu kỉnh|渋滞で車が進まず少しいらいらしてきた。|Kẹt xe không nhúc nhích nên hơi thấy sốt ruột.
うろうろ|うろうろ||Đi loanh quanh không mục đích|道が分からず駅の周りをうろうろしていた。|Không biết đường nên đi loanh quanh khu vực ga.
ぶらぶら|ぶらぶら||Đi dạo thảnh thơi, lêu lổng|休日に商店街をぶらぶら歩くのが好きだ。|Ngày nghỉ thích đi dạo thảnh thơi quanh khu phố mua sắm.
ごろごろ|ごろごろ||Nằm lười lăn lóc / Sấm rền|日曜日は家で一日中ごろごろしていた。|Chủ nhật ở nhà nằm lười cả ngày.
ぺらぺら|ぺらぺら||Nói lưu loát, trôi chảy (ngoại ngữ)|いつか日本語がぺらぺらになりたい。|Mong một ngày nào đó nói tiếng Nhật lưu loát.
すらすら|すらすら||Trôi chảy, mượt mà (đọc, viết, trả lời)|漢字がすらすら読めるようになって嬉しい。|Thật vui khi đã có thể đọc chữ Hán trôi chảy.
ぴかぴか|ぴかぴか||Sáng bóng, mới tinh|靴を丁寧に磨いてぴかぴかにした。|Đánh giày kỹ lưỡng cho sáng bóng.
ぼろぼろ|ぼろぼろ||Tả tơi, rách nát / Rơi lã chã|毎日使い込んで単語帳がぼろぼろになった。|Ngày nào cũng dùng nên cuốn sổ từ vựng tả tơi cả rồi.
へとへと|へとへと||Mệt lử, kiệt sức|一日中歩き回って体がへとへとだ。|Đi bộ cả ngày nên người mệt lử.
ぎりぎり|ぎりぎり||Sát nút, suýt soát|締切の5分前にぎりぎりで提出できた。|Nộp bài sát nút trước hạn chót 5 phút.
ばたばた|ばたばた||Tất bật, vội vàng chạy tới chạy lui|引っ越しの準備で今週はずっとばたばたしている。|Tuần này cứ tất bật suốt vì chuẩn bị chuyển nhà.
ざっと|ざっと||Lướt qua, sơ bộ đại khái|全体の流れをざっと確認してから詳しく読む。|Xem lướt qua mạch chính rồi mới đọc kỹ.
ほっと|ほっと||Thở phào nhẹ nhõm|無事に合格できて心からほっとした。|Thi đỗ suôn sẻ nên thở phào nhẹ nhõm tận đáy lòng.
`;

  const vocabOut = [];
  let curTopic = 'Từ vựng N3 mở rộng';
  RAW_VOCAB_N3_2.trim().split('\n').forEach((line) => {
    const t = line.trim();
    if (!t || t.startsWith('//')) return;
    if (t.startsWith('#')) { curTopic = t.slice(1).trim(); return; }
    const p = t.split('|');
    if (p.length >= 4 && p[0]) {
      vocabOut.push({
        id: `v_n3_2_${vocabOut.length + 1}`,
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