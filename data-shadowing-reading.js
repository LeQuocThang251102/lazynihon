// ============================================================================
// LAZYNIHON — KHO HỘI THOẠI SHADOWING MỞ RỘNG (18 BÀI) & LUYỆN ĐỌC ĐOẠN VĂN (15 BÀI)
// Tương thích tự động nạp cùng thư mục index.html hoặc nạp qua nút "Nhập gói"
// ============================================================================
(function (win) {
  // 1. MỞ RỘNG 18 BÀI HỘI THOẠI SHADOWING THỰC TẾ (N5: +6, N4: +6, N3: +6)
  // Gộp với 9 bài có sẵn trong index.html => Tổng 27 bài hội thoại đa chủ đề
  const EXTRA_SHADOWING = {
    dlg_n5: [
      {
        id: "sh_n5_4",
        title: "Bài 4 (N5): Mua sắm ở cửa hàng tiện lợi (Konbini)",
        lines: [
          { speaker: "店員", jp: "いらっしゃいませ。お弁当は温めますか。", reading: "いらっしゃいませ。おべんとうはあたためますか。", vi: "Xin chào quý khách. Quý khách có muốn hâm nóng cơm hộp không ạ?" },
          { speaker: "客", jp: "はい、お願いします。それからお箸を一膳ください。", reading: "はい、おねがいします。それからおはしをいちぜんください。", vi: "Vâng, nhờ anh hâm nóng giúp. Ngoài ra cho tôi xin một đôi đũa nhé." },
          { speaker: "店員", jp: "かしこまりました。レジ袋はご利用ですか。", reading: "かしこまりました。レジぶくろはごりようですか。", vi: "Vâng, tôi rõ rồi. Quý khách có dùng túi nilon không ạ?" },
          { speaker: "客", jp: "いいえ、大丈夫です。マイバッグがあります。", reading: "いいえ、だいじょうぶです。マイバッグがあります。", vi: "Không, không cần đâu. Tôi có mang túi cá nhân rồi." },
          { speaker: "店員", jp: "全部で六百五十円になります。カードでお支払いですか。", reading: "ぜんぶでろっぴゃくごじゅうえんになります。カードでおしはらいですか。", vi: "Tổng cộng là 650 yên ạ. Quý khách thanh toán bằng thẻ phải không?" },
          { speaker: "客", jp: "はい、タッチ決済でお願いします。", reading: "はい、タッチけっさいでおねがいします。", vi: "Vâng, cho tôi thanh toán chạm thẻ nhé." }
        ]
      },
      {
        id: "sh_n5_5",
        title: "Bài 5 (N5): Đi khám cảm cúm ở phòng khám",
        lines: [
          { speaker: "医者", jp: "今日はどうしましたか。", reading: "きょうはどうしましたか。", vi: "Hôm nay bạn bị làm sao thế?" },
          { speaker: "患者", jp: "昨日の夜から喉が痛くて、少し熱もあります。", reading: "きのうのよるからのどがいたくて、すこしねつもあります。", vi: "Từ tối qua tôi bị đau họng, và có hơi sốt nữa ạ." },
          { speaker: "医者", jp: "そうですか。口を大きく開けてくださいね。", reading: "そうですか。くちをおおきくあけてくださいね。", vi: "Vậy à. Bạn há to miệng ra nhé." },
          { speaker: "医者", jp: "軽い風邪ですね。薬を出しますから、食後に飲んでください。", reading: "かるいかぜですね。くすりをだしますから、しょくごにのんでください。", vi: "Bạn bị cảm nhẹ thôi. Tôi sẽ kê thuốc, nhớ uống sau bữa ăn nhé." },
          { speaker: "患者", jp: "分かりました。今日はお風呂に入ってもいいですか。", reading: "わかりました。きょうはおふろにはいってもいいですか。", vi: "Tôi hiểu rồi. Hôm nay tôi có được tắm bồn không ạ?" },
          { speaker: "医者", jp: "熱が高くなければ、短いシャワーなら大丈夫ですよ。", reading: "ねつがたかくなければ、みじかいシャワーならだいじょうぶですよ。", vi: "Nếu không sốt cao thì tắm vòi sen nhanh là được nhé." }
        ]
      },
      {
        id: "sh_n5_6",
        title: "Bài 6 (N5): Rủ bạn đi xem phim cuối tuần",
        lines: [
          { speaker: "A", jp: "今週の日曜日、何か予定がありますか。", reading: "こんしゅうのにちようび、なにかよていがありますか。", vi: "Chủ nhật tuần này bạn có dự định gì không?" },
          { speaker: "B", jp: "いいえ、特にありません。どうしてですか。", reading: "いいえ、とくにありません。どうしてですか。", vi: "Không, mình chẳng có kế hoạch gì đặc biệt. Sao thế?" },
          { speaker: "A", jp: "一緒に新しい日本の映画を見に行きませんか。", reading: "いっしょにあたらしいにほんのえいがをみにいきませんか。", vi: "Cùng đi xem bộ phim Nhật mới ra rạp nhé?" },
          { speaker: "B", jp: "いいですね！何時にどこで会いましょうか。", reading: "いいですね！なんじにどこであいましょうか。", vi: "Hay quá! Mấy giờ mình gặp nhau ở đâu nhỉ?" },
          { speaker: "A", jp: "午後二時に映画館の前で会いましょう。", reading: "ごごにじにえいがかんのまえであいましょう。", vi: "2 giờ chiều mình gặp nhau trước rạp chiếu phim nhé." }
        ]
      },
      {
        id: "sh_n5_7",
        title: "Bài 7 (N5): Nói về gia đình và sở thích",
        lines: [
          { speaker: "A", jp: "ご家族は何人ですか。", reading: "ごかぞくはなんにんですか。", vi: "Gia đình bạn có mấy người?" },
          { speaker: "B", jp: "四人です。両親と妹が一人います。", reading: "よにんです。りょうしんといもうとがひとりいます。", vi: "Có 4 người. Có bố mẹ và một em gái." },
          { speaker: "A", jp: "休みの日はよく何をしますか。", reading: "やすみのひはよくなにをしますか。", vi: "Ngày nghỉ bạn thường làm gì?" },
          { speaker: "B", jp: "カフェで本を読んだり、友達と写真を撮ったりします。", reading: "カフェでほんをよんだり、ともだちとしゃしんをとったりします。", vi: "Mình hay đọc sách ở quán cà phê hoặc đi chụp ảnh cùng bạn." },
          { speaker: "A", jp: "素敵ですね。今度ぜひ写真を見せてください。", reading: "すてきですね。こんどぜひしゃしんをみせてください。", vi: "Tuyệt quá nhỉ. Lần tới nhất định cho mình xem ảnh nhé." }
        ]
      },
      {
        id: "sh_n5_8",
        title: "Bài 8 (N5): Mua vé tàu và hỏi sân ga",
        lines: [
          { speaker: "客", jp: "すみません、京都までの切符を一枚ください。", reading: "すみません、きょうとまでのきっぷをいちまいください。", vi: "Xin lỗi, cho tôi mua một vé đi Kyoto." },
          { speaker: "駅員", jp: "はい、片道ですか、往復ですか。", reading: "はい、かたみちですか、おうふくですか。", vi: "Vâng, bạn mua vé một chiều hay khứ hồi?" },
          { speaker: "客", jp: "往復でお願いします。次の電車は何番線ですか。", reading: "おうふくでおねがいします。つぎのでんしゃはなんばんせんですか。", vi: "Cho tôi vé khứ hồi. Chuyến tàu tiếp theo ở sân ga số mấy ạ?" },
          { speaker: "駅員", jp: "三番線です。あと五分で出発しますよ。", reading: "さんばんせんです。あとごぶんでしゅっぱつしますよ。", vi: "Ở sân ga số 3. Còn 5 phút nữa là tàu khởi hành đấy." },
          { speaker: "客", jp: "分かりました。急いで行きます。ありがとうございます。", reading: "わかりました。いそいでいきます。ありがとうございます。", vi: "Tôi rõ rồi. Tôi đi gấp ngay đây. Cảm ơn nhiều ạ." }
        ]
      },
      {
        id: "sh_n5_9",
        title: "Bài 9 (N5): Đặt phòng khách sạn & Nhận phòng",
        lines: [
          { speaker: "客", jp: "こんにちは。今日予約しているタンです。", reading: "こんにちは。きょうよやくしているタンです。", vi: "Xin chào. Tôi là Thắng, có đặt phòng hôm nay." },
          { speaker: "受付", jp: "お待ちしておりました。パスポートを見せていただけますか。", reading: "おまちしておりました。パスポートをみせていただけますか。", vi: "Chúng tôi đã chờ quý khách. Vui lòng cho tôi xem hộ chiếu được không ạ?" },
          { speaker: "客", jp: "はい、どうぞ。朝食は何時からですか。", reading: "はい、どうぞ。ちょうしょくはなんじからですか。", vi: "Vâng, đây ạ. Bữa sáng phục vụ từ mấy giờ thế?" },
          { speaker: "受付", jp: "朝七時から九時半まで、一階のレストランでございます。", reading: "あさしちじからくじはんまで、いっかいのレストランでございます。", vi: "Từ 7 giờ đến 9 giờ rưỡi sáng tại nhà hàng tầng 1 ạ." },
          { speaker: "客", jp: "ありがとうございます。ワイファイのパスワードはどこですか。", reading: "ありがとうございます。ワイファイのパスワードはどこですか。", vi: "Cảm ơn bạn. Mật khẩu Wi-Fi xem ở đâu nhỉ?" },
          { speaker: "受付", jp: "お部屋のカードキーの裏に書いてあります。", reading: "おへやのカードキーのうらにかいてあります。", vi: "Có ghi ở mặt sau thẻ từ phòng của quý khách ạ." }
        ]
      }
    ],
    dlg_n4: [
      {
        id: "sh_n4_4",
        title: "Bài 4 (N4): Tìm thuê phòng trọ tại công ty bất động sản",
        lines: [
          { speaker: "客", jp: "駅から歩いて十分以内で、静かなアパートを探しているんです。", reading: "えきからあるいてじゅっぷんいないで、しずかなアパートをさがしているんです。", vi: "Tôi đang tìm căn hộ yên tĩnh cách nhà ga trong vòng 10 phút đi bộ." },
          { speaker: "店員", jp: "家賃はだいたいどのくらいをご希望ですか。", reading: "やちんはだいたいどのくらいをごきぼうですか。", vi: "Anh mong muốn mức tiền thuê khoảng bao nhiêu ạ?" },
          { speaker: "客", jp: "できれば六万円以下がいいんですが、日当たりがいい部屋はありますか。", reading: "できればろくまんえんいかがいんですが、ひあたりがいいへやはありますか。", vi: "Nếu được thì dưới 6 man yên, có phòng nào đón nắng tốt không ạ?" },
          { speaker: "店員", jp: "こちらの物件は南向きで、近くにスーパーもあってとても便利ですよ。", reading: "こちらのぶっけんはみなみむきで、ちかくにスーパーもあってとてもべんりですよ。", vi: "Căn này hướng Nam, gần siêu thị nên rất tiện lợi đấy ạ." },
          { speaker: "客", jp: "いいですね。今日の午後、実際に中を見学してもいいですか。", reading: "いいですね。きょうのごご、じっさいになかをけんがくしてもいいですか。", vi: "Được đấy ạ. Chiều nay tôi có thể đi xem trực tiếp bên trong không?" }
        ]
      },
      {
        id: "sh_n4_5",
        title: "Bài 5 (N4): Mở tài khoản tại ngân hàng Nhật Bản",
        lines: [
          { speaker: "客", jp: "すみません、新しく銀行口座を作りたいんですが。", reading: "すみません、あたらしくぎんこうこうざをつくりたいんですが。", vi: "Xin lỗi, tôi muốn mở một tài khoản ngân hàng mới." },
          { speaker: "行員", jp: "かしこまりました。在留カードと印鑑はお持ちですか。", reading: "かしこまりました。ざいりゅうカードといんかんはおもちですか。", vi: "Vâng ạ. Anh có mang theo thẻ lưu trú và con dấu không?" },
          { speaker: "客", jp: "はい、どちらも持ってきました。申込書はここに書けばいいですか。", reading: "はい、どちらももってきました。もうしこみしょはここにかけばいいですか。", vi: "Vâng, tôi mang đủ cả hai. Tôi điền đơn đăng ký ở đây phải không?" },
          { speaker: "行員", jp: "ええ、お名前とご住所、それから暗証番号をご記入ください。", reading: "ええ、おなまえとごじゅうしょ、それからあんしょうばんごうをごきにゅうください。", vi: "Vâng, xin vui lòng điền tên, địa chỉ và mã PIN ạ." },
          { speaker: "行員", jp: "キャッシュカードは一週間ほどでご自宅に届きます。", reading: "キャッシュカードはいっしゅうかんほどでごじたくにとどきます。", vi: "Thẻ ATM sẽ được gửi tới tận nhà sau khoảng 1 tuần ạ." }
        ]
      },
      {
        id: "sh_n4_6",
        title: "Bài 6 (N4): Gửi hàng bưu điện về Việt Nam",
        lines: [
          { speaker: "客", jp: "この荷物をベトナムまで送りたいんですが、いくらぐらいかかりますか。", reading: "このにもつをベトナムまでおくりたいんですが、いくらぐらいかかりますか。", vi: "Tôi muốn gửi kiện hàng này về Việt Nam, hết khoảng bao nhiêu tiền ạ?" },
          { speaker: "局員", jp: "航空便と船便がありますが、どちらになさいますか。", reading: "こうくうびんとふなびんがありますが、どちらになさいますか。", vi: "Có đường hàng không và đường tàu biển, anh chọn loại nào ạ?" },
          { speaker: "客", jp: "早く届いてほしいので、航空便にします。何日ぐらいで着きますか。", reading: "はやくとどいてほしいので、こうくうびんにします。なんにちぐらいでつきますか。", vi: "Tôi muốn hàng đến sớm nên chọn đường hàng không. Mất khoảng mấy ngày thì tới?" },
          { speaker: "局員", jp: "だいたい五日から一週間ほどで届きますよ。中身は何が入っていますか。", reading: "だいたいいつかからいっしゅうかんほどでとどきますよ。なかみはなにがはいっていますか。", vi: "Khoảng 5 ngày đến 1 tuần là tới nhé. Bên trong gồm những đồ gì ạ?" },
          { speaker: "客", jp: "お菓子と洋服です。壊れやすいものは入っていません。", reading: "おかしとようふくです。こわれやすいものははいっていません。", vi: "Là bánh kẹo và quần áo. Không có đồ dễ vỡ đâu ạ." }
        ]
      },
      {
        id: "sh_n4_7",
        title: "Bài 7 (N4): Trả hàng / Đổi kích cỡ quần áo ở cửa hàng",
        lines: [
          { speaker: "客", jp: "すみません、昨日ここで買ったシャツなんですが、少しサイズが小さくて。", reading: "すみません、きのうここでかったシャツなんですが、すこしサイズが小さくて。", vi: "Xin lỗi, chiếc áo sơ mi tôi mua hôm qua ở đây mặc hơi bị nhỏ." },
          { speaker: "店員", jp: "左様でございますか。レシートとタグはお持ちでしょうか。", reading: "さようでございますか。レシートとタグはおもちでしょうか。", vi: "Vậy ạ. Quý khách có mang theo hóa đơn và nhãn mác không ạ?" },
          { speaker: "客", jp: "はい、まだ着ていません。Lサイズに交換していただけますか。", reading: "はい、まだきていません。エルサイズにこうかんしていただけますか。", vi: "Vâng, tôi vẫn chưa mặc. Bạn có thể đổi sang size L giúp tôi được không?" },
          { speaker: "店員", jp: "ただいま在庫を確認して参りますので、少々お待ちくださいませ。", reading: "ただいまざいこをかくにんしてまいりますので、しょうしょうおまちくださいませ。", vi: "Tôi đi kiểm tra hàng trong kho ngay, xin quý khách vui lòng đợi chút ạ." },
          { speaker: "客", jp: "ありがとうございます。よろしくお願いします。", reading: "ありがとうございます。よろしくおねがいします。", vi: "Cảm ơn bạn. Nhờ bạn giúp nhé." }
        ]
      },
      {
        id: "sh_n4_8",
        title: "Bài 8 (N4): Bàn kế hoạch chuẩn bị đi công tác",
        lines: [
          { speaker: "上司", jp: "来週の大阪出張の準備はもう進んでいる？", reading: "らいしゅうのおおさかしゅっちょうのじゅんびはもうすすんでいる？", vi: "Chuẩn bị cho chuyến công tác Osaka tuần sau đã tiến hành chưa em?" },
          { speaker: "部下", jp: "はい、新幹線とホテルの予約はもう済ませておきました。", reading: "はい、しんかんせんとホテルのよやくはもうすませておきました。", vi: "Vâng, em đã đặt sẵn vé Shinkansen và khách sạn xong hết rồi ạ." },
          { speaker: "上司", jp: "いいね。取引先に渡す資料は二十部コピーしておいてくれるかな。", reading: "いいね。とりひきさきにわたすしりょうはにじゅうぶコピーしておいてくれるかな。", vi: "Tốt lắm. Em photo sẵn giúp anh 20 bộ tài liệu để trao cho đối tác nhé." },
          { speaker: "部下", jp: "承知しました。今日の夕方までに用意しておきます。", reading: "しょうちしました。きょうのゆうがたまでによういしておきます。", vi: "Em rõ rồi ạ. Em sẽ chuẩn bị xong trước chiều tối nay." },
          { speaker: "上司", jp: "助かるよ。当日は東京駅の新幹線改札で八時に待ち合わせよう。", reading: "たすかるよ。とうじつはとうきょうえきのしんかんせんかいさつではちじにまちあわせよう。", vi: "Cảm ơn em. Hôm đó mình hẹn nhau 8 giờ ở cổng soát vé Shinkansen ga Tokyo nhé." }
        ]
      },
      {
        id: "sh_n4_9",
        title: "Bài 9 (N4): Hỏi thăm & Cảm ơn đồng nghiệp sau giờ làm",
        lines: [
          { speaker: "A", jp: "今日も一日お疲れ様でした！ずいぶん遅くなりましたね。", reading: "きょうもいちにちおつかれさまでした！ずいぶんおそくなりましたね。", vi: "Hôm nay cả ngày vất vả rồi! Cũng muộn phết rồi nhỉ." },
          { speaker: "B", jp: "お疲れ様です。さっき手伝っていただいたおかげで、やっと終わりました。", reading: "おつかれさまです。さっきてつだっていただいたおかげで、やっとおわりました。", vi: "Anh cũng vất vả rồi. Nhờ lúc nãy anh giúp đỡ nên cuối cùng cũng xong." },
          { speaker: "A", jp: "とんでもないです。困った時はお互い様ですから。", reading: "とんでもないです。こまったときはおたがいさまですから。", vi: "Có gì đâu. Lúc khó khăn thì giúp đỡ lẫn nhau mà." },
          { speaker: "B", jp: "もしよろしければ、このあと軽くご飯でも食べに行きませんか。", reading: "もしよろしければ、このあとかるくごはんでもたべにいきませんか。", vi: "Nếu anh tiện thì lát nữa mình đi ăn gì đó nhẹ nhàng nhé?" },
          { speaker: "A", jp: "いいですね！駅前に美味しいラーメン屋ができたそうなので、そこに行きましょう。", reading: "いいですね！えきまえにおいしいラーメンやができたそうなので、そこにいきましょう。", vi: "Được đấy! Nghe nói trước ga mới mở quán Ramen ngon lắm, ra đó thôi." }
        ]
      }
    ],
    dlg_n3: [
      {
        id: "sh_n3_4",
        title: "Bài 4 (N3): Đàm phán điều chỉnh lịch trình với đối tác",
        lines: [
          { speaker: "担当", jp: "お忙しいところ恐れ入ります。今回の納期に関してご相談がございます。", reading: "おいそがしいところおそれいります。こんかいののうきにかんしてごそうだんがございます。", vi: "Xin lỗi làm phiền giữa lúc bận rộn. Tôi có việc muốn bàn liên quan đến hạn bàn giao lần này." },
          { speaker: "取引先", jp: "はい、どのような件でしょうか。", reading: "はい、どのようなけんでしょうか。", vi: "Vâng, chuyện gì vậy anh?" },
          { speaker: "担当", jp: "追加のご要望に対応するため、品質を保つにはあと三日ほどお時間をいただきたいのです。", reading: "ついかのごようぼうにたいおうするため、ひんしつをたもつにはあとみっかほどおじかんをいただきたいのです。", vi: "Để đáp ứng yêu cầu bổ sung mà vẫn giữ chất lượng, chúng tôi xin thêm khoảng 3 ngày nữa ạ." },
          { speaker: "取引先", jp: "なるほど。品質を落とすわけにはいきませんからね。分かりました、来週の水曜日に変更しましょう。", reading: "なるほど。ひんしつをおとすわけにはいきませんからね。わかりました、らいしゅうのすいようびにへんこうしましょう。", vi: "Ra vậy. Không thể để giảm chất lượng được nhỉ. Được rồi, ta dời sang thứ Tư tuần sau nhé." },
          { speaker: "担当", jp: "柔軟にご対応いただき、誠にありがとうございます。必ずご期待に応えられるよう仕上げます。", reading: "じゅうなんにごたいおういただき、まことにありがとうございます。かならずごきたいにこたえられるようしあげます。", vi: "Chân thành cảm ơn quý công ty đã linh hoạt hỗ trợ. Chúng tôi nhất định sẽ hoàn thiện xứng đáng kỳ vọng." }
        ]
      },
      {
        id: "sh_n3_5",
        title: "Bài 5 (N3): Thuyết trình đề xuất cải tiến công việc",
        lines: [
          { speaker: "発表者", jp: "本日は、作業効率を改善するための新しい提案をさせていただきます。", reading: "ほんじつは、さぎょうこうりつをかいぜんするためのあたらしいていあんをさせていただきます。", vi: "Hôm nay tôi xin phép trình bày một đề xuất mới nhằm cải thiện hiệu suất công việc." },
          { speaker: "発表者", jp: "現在の手順では、確認作業にかなりの手間がかかっているのが課題です。", reading: "げんざいのてじゅんでは、かくにんさぎょうにかなりのてまがかかっているのがかだいです。", vi: "Với quy trình hiện tại, vấn đề là khâu kiểm tra đang tốn khá nhiều công sức." },
          { speaker: "発表者", jp: "そこで、クラウドツールを導入することによって、情報共有をリアルタイム化したいと考えました。", reading: "そこで、クラウドツールをどうにゅうすることによって、じょうほうきょうゆうをリアルタイムかしたいとかんがえました。", vi: "Vì vậy tôi nghĩ bằng cách áp dụng công cụ đám mây, ta có thể đồng bộ thông tin theo thời gian thực." },
          { speaker: "部長", jp: "具体的で分かりやすいね。コスト面に関してはすでに検討済みかな。", reading: "ぐたいてきでわかりやすいね。コストめんにかんしてはすでにけんとうずみかな。", vi: "Cụ thể và dễ hiểu đấy. Về mặt chi phí thì em đã xem xét qua chưa?" },
          { speaker: "発表者", jp: "はい、資料の三ページ目に詳しい見積もりをまとめておりますのでご覧ください。", reading: "はい、しりょうのさんページめにくわしいみつもりまとめておりますのでごらんください。", vi: "Vâng, em đã tổng hợp báo giá chi tiết ở trang 3 tài liệu, mời anh xem ạ." }
        ]
      },
      {
        id: "sh_n3_6",
        title: "Bài 6 (N3): Bàn về nguyên tắc Horenso trong công sở Nhật",
        lines: [
          { speaker: "先輩", jp: "日本の会社では、報連相（報告・連絡・相談）が何より重視されるんだよ。", reading: "にほんのかいしゃでは、ほうれんそう（ほうこく・れんらく・そうだん）がなによりじゅうしされるんだよ。", vi: "Ở công ty Nhật, nguyên tắc Horenso (Báo cáo - Liên lạc - Thảo luận) được coi trọng hơn hết đấy." },
          { speaker: "後輩", jp: "はい、気をつけてはいるんですが、どのタイミングで相談すべきか迷うことがあります。", reading: "はい、きをつけてはいるんですが、どのタイミングでそうだんすべきかまようことがあります。", vi: "Vâng, em cũng để ý nhưng đôi khi vẫn phân vân không biết thời điểm nào nên trao đổi." },
          { speaker: "先輩", jp: "トラブルが起きてからでは遅いから、少しでも不安を感じた時点で早めに声をかけてね。", reading: "トラブルがおきてからではおそいから、すこしでもふあんをかんじたじてんではやめにこえをかけてね。", vi: "Đợi sự cố xảy ra rồi mới nói thì muộn rồi, chỉ cần thấy hơi bất an là cứ gọi anh sớm nhé." },
          { speaker: "後輩", jp: "なるほど。悪い報告ほど後回しにしがちなので、今後はすぐ共有するように心がけます。", reading: "なるほど。わるいほうこくほどあとまわしにしがちなので、こんごはすぐきょうゆうするようにこころがけます。", vi: "Ra là vậy. Tin xấu càng dễ có xu hướng bị trì hoãn, nên từ nay em sẽ chú ý chia sẻ ngay." },
          { speaker: "先輩", jp: "その姿勢があれば大丈夫。チーム全体で支え合っていこう。", reading: "そのしせいがあればだいじょうぶ。チームぜんたいでささえあっていこう。", vi: "Có thái độ đó là ổn rồi. Cả nhóm mình cùng hỗ trợ nhau nhé." }
        ]
      },
      {
        id: "sh_n3_7",
        title: "Bài 7 (N3): Thảo luận về lối sống xanh & Bảo vệ môi trường",
        lines: [
          { speaker: "A", jp: "最近、異常気象のニュースを見るたびに地球温暖化が心配になるよ。", reading: "さいきん、いじょうきしょうのニュースをみるたびにちきゅうおんだんかがしんぱいになるよ。", vi: "Gần đây cứ mỗi lần xem tin thời tiết cực đoan là mình lại lo về biến đổi khí hậu." },
          { speaker: "B", jp: "本当だね。一人ひとりの力は小さくても、日常生活でできることから始めるべきだよね。", reading: "ほんとうだね。ひとりひとりのちからはちいさくても、にちじょうせいかつでできることからはじめるべきだよね。", vi: "Đúng thật. Dù sức từng cá nhân nhỏ bé nhưng mình nên bắt đầu từ những việc làm được hằng ngày." },
          { speaker: "A", jp: "私はゴミを減らすために、マイボトルを持ち歩いてペットボトルを買わないようにしているんだ。", reading: "わたしはゴミをへらすために、マイボトルをもちあるいてペットボトルをかわないようにしているんだ。", vi: "Để giảm rác thải, mình luôn mang bình nước cá nhân để hạn chế mua chai nhựa." },
          { speaker: "B", jp: "素晴らしいね。経済的なだけでなく環境にも優しいから一石二鳥だ。", reading: "すばらしいね。けいざいてきなだけでなくかんきょうにもやさしいからいっせきにちょうだ。", vi: "Tuyệt quá. Không chỉ tiết kiệm tiền mà còn thân thiện môi trường, đúng là một công đôi việc." }
        ]
      },
      {
        id: "sh_n3_8",
        title: "Bài 8 (N3): Quản lý sức khỏe & Giảm căng thẳng công việc",
        lines: [
          { speaker: "A", jp: "最近、残業が続いているせいか、肩こりと目の疲れがひどいんだ。", reading: "さいきん、ざんぎょうがつづいているせいか、かたこりとめのつかれがひどいんだ。", vi: "Không biết có phải do tăng ca liên tiếp không mà dạo này mình mỏi vai và mỏi mắt kinh khủng." },
          { speaker: "B", jp: "それはよくないね。集中しているときほど、一時間おきに立ち上がってストレッチした方がいいよ。", reading: "それはよくないね。しゅうちゅうしているときほど、いちじかんおきにたちあがってストレッチしたほうがいいよ。", vi: "Thế thì không ổn rồi. Càng lúc tập trung càng nên đứng dậy giãn cơ mỗi tiếng một lần nhé." },
          { speaker: "A", jp: "確かに、気づくと何時間も同じ姿勢のままパソコンに向かっていることがあるよ。", reading: "たしかに、きづくとなんじかんもおなじしせいのままパソコンにむかっていることがあるよ。", vi: "Đúng thật, nhiều lúc giật mình nhận ra đã ngồi nguyên một tư thế trước máy tính mấy tiếng liền." },
          { speaker: "B", jp: "体調を崩してからでは仕事どころではなくなるから、休日はたっぷり睡眠をとってね。", reading: "たいちょうをくずしてからではしごとどころではなくなるから、きゅうじつはたっぷりすいみんをとってね。", vi: "Để đổ bệnh rồi thì chẳng còn sức đâu mà làm việc, cuối tuần nhớ ngủ thật đủ giấc nhé." }
        ]
      },
      {
        id: "sh_n3_9",
        title: "Bài 9 (N3): Chia sẻ bí quyết tự học ngoại ngữ hiệu quả",
        lines: [
          { speaker: "A", jp: "働きながら日本語を勉強するのは大変じゃない？どうやって時間を作っているの？", reading: "はたらきながらにほんごをべんきょうするのはたいへんじゃない？どうやってじかんをつくっているの？", vi: "Vừa đi làm vừa học tiếng Nhật có vất vả không? Bạn sắp xếp thời gian kiểu gì thế?" },
          { speaker: "B", jp: "まとまった時間を取るのは難しいから、通勤時間や昼休みの隙間時間を活用しているよ。", reading: "まとまったじかんをとるのはむずかしいから、つうきんじかんやひるやすみのすきまじかんをかつようしているよ。", vi: "Khó mà dành được khung giờ dài liền mạch nên mình tận dụng thời gian đi làm và nghỉ trưa." },
          { speaker: "A", jp: "なるほど。リスニングやスピーキングはどうやって練習しているの？", reading: "なるほど。リスニングやスピーキングはどうやってれんしゅうしているの？", vi: "Ra vậy. Thế kỹ năng nghe và nói bạn luyện bằng cách nào?" },
          { speaker: "B", jp: "毎日少なくとも十五分は声に出してシャドーイングすることにしているんだ。続けるうちに自然なリズムが身についてくるよ。", reading: "まいにちすくなくともじゅうごふんはこえにだしてシャドーイングすることにしているんだ。つづけるうちにしぜんなリズムがみについてくるよ。", vi: "Mình đặt nguyên tắc mỗi ngày ít nhất 15 phút đọc to Shadowing. Cứ kiên trì dần dần sẽ thấm nhịp điệu tự nhiên thôi." },
          { speaker: "A", jp: "いいことを聞いたよ！私も今日から早速実践してみるね。", reading: "いいことをきいたよ！わたしもきょうからさっそくじっせんしてみるね。", vi: "Nghe được bí quyết hay quá! Hôm nay mình cũng bắt tay áp dụng thử ngay." }
        ]
      }
    ]
  };

  // 2. KHO 15 ĐOẠN VĂN LUYỆN ĐỌC & ĐỌC HIỂU (読解) CHUẨN JLPT N5 – N4 – N3
  const EXTRA_READINGS = [
    // ==================== JLPT N5 (5 BÀI) ====================
    {
      id: "read_n5_1",
      level: "N5",
      topic: "Đời sống hằng ngày",
      title: "Một ngày của tôi (私の一日)",
      sentences: [
        { jp: "私は毎朝六時半に起きます。", reading: "わたしはまいあさろくじはんにおきます。", vi: "Mỗi sáng tôi thức dậy lúc 6 giờ rưỡi." },
        { jp: "顔を洗ってから、パンと卵を食べて、コーヒーを飲みます。", reading: "かおをあらってから、パンとたまごをたべて、コーヒーをのみます。", vi: "Sau khi rửa mặt, tôi ăn bánh mì với trứng và uống cà phê." },
        { jp: "七時半に家を出て、バイクで会社へ行きます。", reading: "しちじはんにいえをでて、バイクでかいしゃへいきます。", vi: "7 giờ rưỡi tôi ra khỏi nhà và đi đến công ty bằng xe máy." },
        { jp: "仕事は八時から五時までです。", reading: "しごとははちじからごじまでです。", vi: "Công việc bắt đầu từ 8 giờ đến 5 giờ chiều." },
        { jp: "夜、晩ごはんを食べたあとで、毎日一時間ぐらい日本語を勉強します。", reading: "よる、ばんごはんをたべたあとで、まいにちいちじかんぐらいにほんごをべんきょうします。", vi: "Buổi tối sau khi ăn cơm, mỗi ngày tôi học tiếng Nhật khoảng 1 tiếng." },
        { jp: "日本語は少し難しいですが、とても面白いです。", reading: "にほんごはすこしむずかしいですが、とてもおもしろいです。", vi: "Tiếng Nhật hơi khó một chút nhưng rất thú vị." }
      ],
      vocab: [
        ["毎朝 (まいあさ)", "Mỗi sáng"],
        ["～てから", "Sau khi làm V"],
        ["～あとで", "Sau khi..."],
        ["面白い (おもしろい)", "Thú vị, hay"]
      ],
      questions: [
        {
          q: "この人はどうやって会社へ行きますか。",
          options: ["歩いて行きます。", "電車で行きます。", "バイクで行きます。", "バスで行きます。"],
          answer: 2,
          explain: "Trong bài có câu: 「七時半に家を出て、バイクで会社へ行きます。」 (Đi công ty bằng xe máy)."
        },
        {
          q: "この人はいつ日本語を勉強しますか。",
          options: ["朝ごはんの前", "昼休み", "晩ごはんを食べたあと", "日曜日の朝だけ"],
          answer: 2,
          explain: "Trong bài viết: 「夜、晩ごはんを食べたあとで、毎日一時間ぐらい日本語を勉強します。」"
        }
      ]
    },
    {
      id: "read_n5_2",
      level: "N5",
      topic: "Thành phố & Quê hương",
      title: "Thành phố biển Đà Nẵng (海のきれいな町・ダナン)",
      sentences: [
        { jp: "私の住んでいる町はダナンです。", reading: "わたしのすんでいるまちはダナンです。", vi: "Thành phố nơi tôi đang sống là Đà Nẵng." },
        { jp: "ダナンはベトナムの真ん中にあって、海と山がとても綺麗です。", reading: "ダナンはベトナムのまんなかにあって、うみとやまがとてもきれいです。", vi: "Đà Nẵng nằm ở miền Trung Việt Nam, có biển và núi rất đẹp." },
        { jp: "夏は少し暑いですが、夕方に海辺を散歩すると涼しくて気持ちいいです。", reading: "なつはすこしあついですが、ゆうがたにうみべをさんぽするとすずしくてきもちいいです。", vi: "Mùa hè hơi nóng một chút, nhưng chiều tối đi dạo ven biển thì mát mẻ dễ chịu lắm." },
        { jp: "町の人はみんな親切で、食べ物も安くて美味しいです。", reading: "まちのひとはみんなしんせつで、たべものもやすくておいしいです。", vi: "Người dân thành phố ai cũng thân thiện, đồ ăn vừa rẻ vừa ngon." },
        { jp: "日本からの観光客もたくさん遊びに来ます。", reading: "にほんからのかんこうきゃくもたくさんあそびにきます。", vi: "Du khách từ Nhật Bản cũng đến chơi rất đông." }
      ],
      vocab: [
        ["真ん中 (まんなか)", "Chính giữa, miền Trung"],
        ["海辺 (うみべ)", "Bờ biển, ven biển"],
        ["気持ちいい (きもちいい)", "Dễ chịu, thoải mái"],
        ["観光客 (かんこうきゃく)", "Khách du lịch"]
      ],
      questions: [
        {
          q: "ダナンはどんな町ですか。",
          options: ["海がなくて山だけの町", "海と山が綺麗で、食べ物が美味しい町", "冬に雪がたくさん降る町", "食べ物がとても高い町"],
          answer: 1,
          explain: "Đoạn văn nêu rõ Đà Nẵng có biển và núi rất đẹp, đồ ăn rẻ và ngon."
        },
        {
          q: "いつ海辺を散歩すると気持ちいいですか。",
          options: ["昼の十二時", "夕方", "雨の日", "夜中"],
          answer: 1,
          explain: "Trong bài có câu: 「夕方に海辺を散歩すると涼しくて気持ちいいです。」"
        }
      ]
    },
    {
      id: "read_n5_3",
      level: "N5",
      topic: "Thông báo cửa hàng",
      title: "Thông báo thư viện (図書館からのお知らせ)",
      sentences: [
        { jp: "いつも市民図書館をご利用いただきありがとうございます。", reading: "いつもしみんとしょかんをごりよういただきありがとうございます。", vi: "Cảm ơn quý vị luôn sử dụng Thư viện Thành phố." },
        { jp: "来週の火曜日は本の整理のため、一日お休みになります。", reading: "らいしゅうのかようびはほんのせいりのため、いちにちおやすみになります。", vi: "Thứ Ba tuần sau thư viện đóng cửa cả ngày để sắp xếp sách." },
        { jp: "水曜日からまた朝九時に開きます。", reading: "すいようびからまたあさくじにあきます。", vi: "Từ thứ Tư thư viện mở cửa lại lúc 9 giờ sáng." },
        { jp: "休みの日に本を返したい人は、入口の横にある青い箱に入れてください。", reading: "やすみのひにほんをかえしたいひとは、いりぐちのよこにあるあおいはこにいれてください。", vi: "Người muốn trả sách vào ngày nghỉ hãy bỏ vào chiếc hộp màu xanh bên cạnh lối vào." },
        { jp: "ただし、CDやDVDは壊れやすいですから、箱に入れないでください。", reading: "ただし、シーディーやディーブイディーはこわれやすいですから、はこにいれないでください。", vi: "Tuy nhiên, đĩa CD và DVD dễ vỡ nên xin đừng bỏ vào hộp." }
      ],
      vocab: [
        ["整理 (せいり)", "Sắp xếp, chỉnh lý"],
        ["横 (よこ)", "Bên cạnh"],
        ["ただし", "Tuy nhiên (ngoại lệ)"],
        ["壊れやすい (こわれやすい)", "Dễ vỡ, dễ hỏng"]
      ],
      questions: [
        {
          q: "来週の火曜日に図書館で本を借りられますか。",
          options: ["朝九時から借りられます。", "午後だけ借りられます。", "休みですから借りられません。", "青い箱から借りられます。"],
          answer: 2,
          explain: "Thứ Ba tuần sau thư viện đóng cửa cả ngày để sắp xếp sách (一日お休みになります)."
        },
        {
          q: "休みの日に青い箱に入れてもいいものはどれですか。",
          options: ["本", "CD", "DVD", "お金"],
          answer: 0,
          explain: "Chỉ được bỏ sách vào hộp màu xanh; CD và DVD dễ vỡ nên không được bỏ vào."
        }
      ]
    },
    {
      id: "read_n5_4",
      level: "N5",
      topic: "Kỷ niệm cuối tuần",
      title: "Chuyến đi núi cùng bạn (友達と山へ行った日)",
      sentences: [
        { jp: "先週の日曜日、友達三人と近くの山へ登りました。", reading: "せんしゅうのにちようび、ともだちさんにんとちかくのやまへのぼりました。", vi: "Chủ nhật tuần trước, tôi đã leo ngọn núi gần nhà cùng 3 người bạn." },
        { jp: "朝は少し曇っていましたが、昼ごろにとてもいい天気になりました。", reading: "あさはすこしくもっていましたが、ひるごろにとてもいいてんきになりました。", vi: "Buổi sáng trời hơi nhiều mây nhưng tầm trưa thời tiết trở nên rất đẹp." },
        { jp: "上まで二時間ぐらい歩いて、足がとても疲れました。", reading: "うえまでにじかんぐらいあるいて、あしがとてもつかれました。", vi: "Đi bộ khoảng 2 tiếng lên tới đỉnh nên chân rất mỏi." },
        { jp: "でも、山の上でみんなで食べたおにぎりは本当に美味しかったです。", reading: "でも、やまのうえでみんなでたべたおにぎりはほんとうにおいしかったです。", vi: "Nhưng món cơm nắm cả nhóm ăn cùng nhau trên đỉnh núi thật sự rất ngon." },
        { jp: "写真を五十枚ぐらい撮って、夕方五時にうちへ帰りました。", reading: "しゃしんをごじゅうまいぐらいとって、ゆうがたごじにうちへかえりました。", vi: "Chụp khoảng 50 tấm ảnh rồi 5 giờ chiều tôi trở về nhà." }
      ],
      vocab: [
        ["登る (のぼる)", "Leo (núi)"],
        ["曇る (くもる)", "Trời nhiều mây"],
        ["おにぎり", "Cơm nắm"],
        ["～枚 (まい)", "Tờ, tấm (đếm ảnh/giấy)"]
      ],
      questions: [
        {
          q: "全部で何人で山へ登りましたか。",
          options: ["二人", "三人", "四人", "五人"],
          answer: 2,
          explain: "「私」 cùng 「友達三人」 (3 người bạn) => Tổng cộng là 4 người (四人)!"
        },
        {
          q: "山の上で何をしましたか。",
          options: ["ラーメンを食べました。", "おにぎりを食べました。", "映画を見ました。", "ホテルに泊まりました。"],
          answer: 1,
          explain: "Trong bài viết: 「山の上でみんなで食べたおにぎりは本当に美味しかったです。」"
        }
      ]
    },
    {
      id: "read_n5_5",
      level: "N5",
      topic: "Thư điện tử",
      title: "Email cảm ơn bạn (友達へのメール)",
      sentences: [
        { jp: "鈴木さん、こんにちは。タンです。", reading: "すずきさん、こんにちは。タンです。", vi: "Chào Suzuki, mình là Thắng đây." },
        { jp: "昨日はお宅に呼んでくれて、本当にありがとうございました。", reading: "きのうはおたくによんでくれて、ほんとうにありがとうございました。", vi: "Cảm ơn bạn rất nhiều vì hôm qua đã mời mình đến nhà chơi." },
        { jp: "鈴木さんのお母さんが作ってくれたすき焼きは、今まで食べた中で一番美味しかったです。", reading: "すずきさんのおかあさんがつくってくれたすきやきは、いまでたべたなかでいちばんおいしかったです。", vi: "Món Sukiyaki mẹ bạn nấu là món ngon nhất mình từng ăn từ trước tới nay." },
        { jp: "来月の土曜日に、今度は私の部屋でベトナム料理を作りたいと思います。", reading: "らいげつのどようびに、こんどはわたしのへやでベトナムりょうりをつくりたいとおもいます。", vi: "Thứ Bảy tháng sau, lần này mình muốn nấu món Việt tại phòng mình." },
        { jp: "都合がいい日をメールで教えてくださいね。", reading: "つごうがいいひをメールでおしえてくださいね。", vi: "Nhắn email cho mình biết ngày nào bạn tiện nhé." }
      ],
      vocab: [
        ["お宅 (おたく)", "Nhà của bạn/anh/chị (lịch sự)"],
        ["今まで (いままで)", "Từ trước tới nay"],
        ["今度 (こんど)", "Lần tới, lần này"],
        ["都合がいい (つごうがいい)", "Thuận tiện (lịch trình)"]
      ],
      questions: [
        {
          q: "昨日、誰がすき焼きを作りましたか。",
          options: ["タンさん", "鈴木さん", "鈴木さんのお母さん", "レストランの人"],
          answer: 2,
          explain: "Trong email ghi rõ: 「鈴木さんのお母さんが作ってくれたすき焼き」."
        },
        {
          q: "タンさんは来月、何をしたいですか。",
          options: ["鈴木さんの家へ行きたい", "自分の部屋でベトナム料理を作りたい", "一緒に旅行したい", "レストランへ行きたい"],
          answer: 1,
          explain: "「来月の土曜日に、今度は私の部屋でベトナム料理を作りたいと思います。」"
        }
      ]
    },

    // ==================== JLPT N4 (5 BÀI) ====================
    {
      id: "read_n4_1",
      level: "N4",
      topic: "Văn hóa Nhật Bản",
      title: "Quy tắc phân loại rác ở Nhật (日本のゴミ分別)",
      sentences: [
        { jp: "日本へ来て最初に驚いたことの一つは、ゴミの分け方がとても細かいことです。", reading: "にほんへきてさいしょにおどろいたことのひとつは、ゴミのわけかたがとてもこまかいことです。", vi: "Một trong những điều khiến tôi bất ngờ đầu tiên khi đến Nhật là cách phân loại rác rất chi tiết." },
        { jp: "燃えるゴミ、燃えないゴミ、資源ゴミなどに分けて、決められた曜日の朝に出さなければなりません。", reading: "もえるゴミ、もえないゴミ、しげんゴミなどにわけて、きめられたようびのあさにださなければなりません。", vi: "Phải phân loại thành rác cháy được, không cháy được, rác tái chế... và mang bỏ vào sáng đúng thứ quy định." },
        { jp: "特にペットボトルは、キャップとラベルを外して中を洗ってから捨てます。", reading: "とくにペットボトルは、キャップとラベルをはずしてなかをあらってからすてます。", vi: "Đặc biệt chai nhựa phải tháo nắp, bóc nhãn và rửa sạch bên trong rồi mới vứt." },
        { jp: "最初は少し面倒に感じましたが、慣れてくると町が綺麗に保たれる理由がよく分かりました。", reading: "さいしょはすこしめんどうにかんじましたが、なれてくるとまちがきれいにたもたれるりゆうがよくわかりました。", vi: "Ban đầu tôi thấy hơi phiền phức một chút, nhưng khi quen rồi thì hiểu rõ lý do thành phố luôn giữ được sạch sẽ." },
        { jp: "今では、ゴミを減らすために買い物にマイバッグを持って行くようにしています。", reading: "いまでは、ゴミをへらすためにかいものにマイバッグをもっていくようにしています。", vi: "Bây giờ để giảm rác thải, tôi luôn cố gắng mang túi cá nhân khi đi mua sắm." }
      ],
      vocab: [
        ["細かい (こまかい)", "Chi tiết, tỉ mỉ"],
        ["外す (はずす)", "Tháo ra, gỡ ra"],
        ["面倒 (めんどう)", "Phiền phức"],
        ["保つ (たもつ)", "Duy trì, giữ gìn"]
      ],
      questions: [
        {
          q: "ペットボトルを捨てる前に、何をしなければなりませんか。",
          options: ["そのまま燃えるゴミに入れる", "キャップとラベルを外して中を洗う", "夜のうちに外に出しておく", "お店に返してお金をもらう"],
          answer: 1,
          explain: "Câu thứ 3 ghi: 「キャップとラベルを外して中を洗ってから捨てます。」"
        },
        {
          q: "この人は今、日本のゴミ分別についてどう思っていますか。",
          options: ["今でも嫌いだと思っている", "町が綺麗になる理由が分かり、自分でもゴミを減らそうとしている", "ルールが分からないので困っている", "毎日捨てられて便利だと思っている"],
          answer: 1,
          explain: "Người viết đã hiểu lý do giữ thành phố sạch và chủ động mang túi cá nhân để giảm rác."
        }
      ]
    },
    {
      id: "read_n4_2",
      level: "N4",
      topic: "Kinh nghiệm sống",
      title: "Thói quen dậy sớm mỗi ngày (早起きの習慣)",
      sentences: [
        { jp: "以前の私は夜更かしが多くて、毎朝ギリギリに起きていました。", reading: "いぜんのわたしはよふかしがおおくて、まいあさギリギリにおきていました。", vi: "Trước đây tôi hay thức khuya, nên sáng nào cũng dậy sát nút giờ đi làm." },
        { jp: "朝ごはんを食べる時間もなく、午前中はいつも眠くて仕事に集中できませんでした。", reading: "あさごはんをたべるじかんもなく、ごぜんちゅうはいつもねむくてしごとにしゅうちゅうできませんでした。", vi: "Không có cả thời gian ăn sáng, buổi sáng lúc nào cũng buồn ngủ không tập trung làm việc được." },
        { jp: "そこで、先月から夜十一時には必ず寝て、朝六時に起きることにしました。", reading: "そこで、せんげつからよるじゅういちじにはかならずねて、あさろくじにおきることにしました。", vi: "Vì vậy từ tháng trước tôi quyết định 11 giờ tối nhất định đi ngủ và 6 giờ sáng thức dậy." },
        { jp: "最初の三日間は辛かったですが、一週間続けると自然に目が覚めるようになりました。", reading: "さいしょのみっかかんはつらかったですが、いっしゅうかんつづけるとしぜんにめがさめるようになりました。", vi: "3 ngày đầu rất vất vả, nhưng duy trì 1 tuần thì tự nhiên tỉnh giấc được." },
        { jp: "今では朝三十分間、静かな部屋で日本語の音声を聴くのが一番楽しい時間です。", reading: "いまではあささんじゅっぷんかん、しずかなへやでにほんごのおんせいをきくのがいちばんたのしいじかんです。", vi: "Giờ đây 30 phút buổi sáng nghe audio tiếng Nhật trong phòng yên tĩnh là khoảng thời gian vui nhất." }
      ],
      vocab: [
        ["夜更かし (よふかし)", "Thức khuya"],
        ["ギリギリ", "Sát nút, suýt soát"],
        ["～ことにする", "Quyết định làm V"],
        ["目が覚める (めがさめる)", "Tỉnh giấc"]
      ],
      questions: [
        {
          q: "以前のこの人はどうして午前中に集中できませんでしたか。",
          options: ["仕事がつまらなかったから", "夜更かしをして眠かったから", "朝ごはんを食べすぎたから", "部屋がうるさかったから"],
          answer: 1,
          explain: "Do thức khuya nhiều (夜更かしが多くて) nên buổi sáng luôn buồn ngủ."
        },
        {
          q: "今、この人は朝起きてから何を楽しみしていますか。",
          options: ["テレビを見ること", "もう一度寝ること", "三十分間日本語の音声を聴くこと", "ゲームをすること"],
          answer: 2,
          explain: "Câu cuối: 「朝三十分間、静かな部屋で日本語の音声を聴くのが一番楽しい時間です。」"
        }
      ]
    },
    {
      id: "read_n4_3",
      level: "N4",
      topic: "Công việc & Đời sống",
      title: "Thông báo cắt điện bảo trì chung cư (マンション停電のお知らせ)",
      sentences: [
        { jp: "住民の皆様へ。いつもマンションの管理にご協力ありがとうございます。", reading: "じゅうみんのみなさまへ。いつもマンションのかんりにごきょうりょくありがとうございます。", vi: "Kính gửi quý cư dân. Cảm ơn quý vị luôn hợp tác trong công tác quản lý chung cư." },
        { jp: "電気設備の点検を行うため、今月二十日の午後一時から三時まで建物全体が停電します。", reading: "でんきせつびのてんけんをおこなうため、こんげつはつかのごごいちじからさんじまでたてものぜんたいがていでんします。", vi: "Để kiểm tra thiết bị điện, từ 1 giờ đến 3 giờ chiều ngày 20 tháng này toàn tòa nhà sẽ cắt điện." },
        { jp: "その間はエレベーターも止まりますので、階段をご利用ください。", reading: "そのあいだはエレベーターもとまりますので、かいだんをごりようください。", vi: "Trong thời gian đó thang máy cũng ngừng hoạt động, xin vui lòng dùng cầu thang bộ." },
        { jp: "また、パソコンのデータが消えないように、あらかじめ電源を切っておいてください。", reading: "また、パソコンのデータがきえないように、あらかじめでんげんをきっておいてください。", vi: "Ngoài ra, để không bị mất dữ liệu máy tính, xin vui lòng tắt nguồn trước." },
        { jp: "なお、点検が早く終わった場合は、予定より前に電気がつくことがあります。", reading: "なお、てんけんがはやくおわったばあいは、よていよりまえにでんきがつくことがあります。", vi: "Lưu ý thêm, nếu việc kiểm tra xong sớm thì điện có thể có lại trước giờ dự kiến." }
      ],
      vocab: [
        ["設備 (せつび)", "Trang thiết bị"],
        ["点検 (てんけん)", "Kiểm tra, bảo trì"],
        ["停電 (ていでん)", "Mất điện, cắt điện"],
        ["あらかじめ", "Trước, sẵn từ trước"]
      ],
      questions: [
        {
          q: "今月二十日の午後二時にできないことはどれですか。",
          options: ["階段を使って外へ出ること", "エレベーターに乗ること", "外で散歩すること", "本を読むこと"],
          answer: 1,
          explain: "Từ 1 giờ đến 3 giờ chiều mất điện nên thang máy cũng dừng hoạt động (エレベーターも止まります)."
        },
        {
          q: "停電の前にパソコンはどうしておけばいいですか。",
          options: ["つけたままにしておく", "電源を切っておく", "管理人に預ける", "インターネットにつなぐ"],
          answer: 1,
          explain: "Thông báo nhắc: 「あらかじめ電源を切っておいてください。」 (Hãy tắt nguồn sẵn trước)."
        }
      ]
    },
    {
      id: "read_n4_4",
      level: "N4",
      topic: "Du lịch & Ẩm thực",
      title: "Khám phá suối nước nóng Onsen (日本の温泉文化)",
      sentences: [
        { jp: "日本には火山が多いため、全国各地にたくさんの温泉があります。", reading: "にほんにはかざんがおおいため、ぜんこくかくちにたくさんのおんせんがあります。", vi: "Vì Nhật Bản có nhiều núi lửa nên khắp cả nước có vô số suối nước nóng." },
        { jp: "温泉に入ると体の疲れが取れるだけでなく、肌も綺麗になると言われています。", reading: "おんせんにはいるとからだのつかれがとれるだけでなく、はだもきれいになるといわれています。", vi: "Người ta nói rằng ngâm suối nước nóng không chỉ giúp hết mệt mỏi mà còn làm đẹp da nữa." },
        { jp: "ただし、温泉に入るときはいくつか大切なマナーを守らなければなりません。", reading: "ただし、おんせんにはいるときはいくつもたいせつなマナーをまもらなければなりません。", vi: "Tuy nhiên, khi tắm Onsen cần phải tuân thủ một vài phép lịch sự quan trọng." },
        { jp: "まず、お湯に入る前に必ずシャワーで体を綺麗に洗います。", reading: "まず、おゆにはいるまえにかならずシャワーでからだをきれいにあらいます。", vi: "Trước hết, nhất định phải tắm rửa sạch sẽ cơ thể bằng vòi sen trước khi xuống bồn." },
        { jp: "また、タオルはお湯の中につけないように気をつけましょう。", reading: "また、タオルはおゆのなかにつけないようにきをつけましょう。", vi: "Ngoài ra, hãy chú ý không nhúng khăn tắm vào trong nước suối nóng nhé." }
      ],
      vocab: [
        ["火山 (かざん)", "Núi lửa"],
        ["疲れが取れる", "Hết mệt mỏi"],
        ["マナー", "Phép lịch sự, quy tắc"],
        ["つける", "Nhúng vào, ngâm vào"]
      ],
      questions: [
        {
          q: "どうして日本には温泉がたくさんありますか。",
          options: ["冬がとても寒いから", "火山が多いから", "海が近いから", "温泉を作る工場があるから"],
          answer: 1,
          explain: "Câu đầu tiên nêu nguyên nhân: 「日本には火山が多いため」 (Vì có nhiều núi lửa)."
        },
        {
          q: "温泉のマナーとして正しいのはどれですか。",
          options: ["体を洗わずにすぐお湯に入る", "タオルをお湯の中に入れて洗う", "お湯に入る前に体を綺麗に洗う", "水着を着て入る"],
          answer: 2,
          explain: "「まず、お湯に入る前に必ずシャワーで体を綺麗に洗います。」"
        }
      ]
    },
    {
      id: "read_n4_5",
      level: "N4",
      topic: "Kinh nghiệm cá nhân",
      title: "Trải nghiệm làm thêm đầu tiên (初めてのアルバイト)",
      sentences: [
        { jp: "先月から駅の近くにあるパン屋でアルバイトを始めました。", reading: "せんげつからえきのちかくにあるパンやでアルバイトをはじめました。", vi: "Từ tháng trước tôi bắt đầu làm thêm tại tiệm bánh mì gần nhà ga." },
        { jp: "最初はパンの名前や値段を覚えるのが大変で、レジでよく間違えてしまいました。", reading: "さいしょはパンのなまえやねだんをおぼえるのがたいへんで、レジでよくまちがえてしまいました。", vi: "Ban đầu nhớ tên và giá các loại bánh rất vất vả, tôi hay bấm nhầm ở quầy thu ngân." },
        { jp: "でも、店長や先輩がいつも優しく教えてくれたおかげで、少しずつ慣れてきました。", reading: "でも、てんちょうやせんぱいがいつもやさしくおしえてくれたおかげで、すこしずつなれてきました。", vi: "Nhưng nhờ cửa hàng trưởng và các anh chị luôn chỉ bảo dịu dàng, tôi đã dần quen việc." },
        { jp: "お客さんに「ありがとう、美味しかったよ」と言われたときが一番嬉しいです。", reading: "おきゃくさんに「ありがとう、おいしかったよ」といわれたときがいちばんうれしいです。", vi: "Lúc được khách hàng nói 'Cảm ơn, bánh ngon lắm' là khi tôi vui nhất." },
        { jp: "ここで稼いだお金で、今年の夏に家族へプレゼントを買おうと思っています。", reading: "ここでかせいだおかねで、ことしのなつにかぞくへプレゼントをかおうとおもっています。", vi: "Bằng số tiền kiếm được ở đây, mùa hè này tôi định mua quà tặng gia đình." }
      ],
      vocab: [
        ["店長 (てんちょう)", "Cửa hàng trưởng"],
        ["～おかげで", "Nhờ có..."],
        ["稼ぐ (かせぐ)", "Kiếm tiền"],
        ["～ようと思っている", "Đang dự định sẽ..."]
      ],
      questions: [
        {
          q: "最初の頃、この人は何が大変でしたか。",
          options: ["朝早く起きること", "パンの名前や値段を覚えること", "店長が厳しかったこと", "家から遠かったこと"],
          answer: 1,
          explain: "Trong bài viết: 「最初はパンの名前や値段を覚えるのが大変で」."
        },
        {
          q: "この人はアルバイトで稼いだお金を何に使うつもりですか。",
          options: ["新しいスマホを買う", "家族へプレゼントを買う", "貯金だけする", "海外旅行へ行く"],
          answer: 1,
          explain: "Câu cuối: 「今年の夏に家族へプレゼントを買おうと思っています。」"
        }
      ]
    },

    // ==================== JLPT N3 (5 BÀI) ====================
    {
      id: "read_n3_1",
      level: "N3",
      topic: "Kỹ năng học tập",
      title: "Sức mạnh của việc đọc to và Shadowing (音読とシャドーイングの効果)",
      sentences: [
        { jp: "外国語を勉強するとき、参考書を目で読むだけで終わってしまう人は少なくない。", reading: "がいこくごをべんきょうするとき、さんこうしょをめでよむだけでおわってしまうひとはすくなくない。", vi: "Khi học ngoại ngữ, không ít người chỉ dừng lại ở việc đọc sách tham khảo bằng mắt." },
        { jp: "しかし、実際に話せるようになるためには、声に出して口を動かす練習が欠かせない。", reading: "しかし、じっさいにはなせるようになるためには、こえにだしてくちをうごかすれんしゅうがかかせない。", vi: "Tuy nhiên, để thực sự nói được thì việc luyện đọc thành tiếng và vận động cơ miệng là không thể thiếu." },
        { jp: "特に、音声を聞きながら少し遅れて真似する「シャドーイング」は非常に効果的だと言われている。", reading: "とくに、おんせいをききながらすこしおくれてまねする「シャドーイング」はひじょうにこうかてきだといわれている。", vi: "Đặc biệt, phương pháp 'Shadowing' vừa nghe âm thanh vừa nhại theo chậm hơn một nhịp được cho là cực kỳ hiệu quả." },
        { jp: "最初はスピードについていけず難しく感じるものの、毎日十五分続けるうちに耳が慣れてくる。", reading: "さいしょはスピードについていけずむずかしくかんじるものの、まいにちじゅうごふんつづけるうちにみみがなれてくる。", vi: "Ban đầu tuy thấy khó vì không theo kịp tốc độ, nhưng kiên trì 15 phút mỗi ngày thì tai sẽ dần quen." },
        { jp: "その結果、リスニング力が向上するばかりでなく、自然なイントネーションも身についていくのである。", reading: "そのけっか、リスニングりょくがこうじょうするばかりでなく、しぜんなイントネーションもみについていくのである。", vi: "Kết quả là không chỉ kỹ năng nghe nâng cao, mà ngữ điệu tự nhiên cũng dần thấm vào người." }
      ],
      vocab: [
        ["少なくない (すくなくない)", "Không ít (khá nhiều)"],
        ["欠かせない (かかせない)", "Không thể thiếu"],
        ["効果的 (こうかてき)", "Có hiệu quả"],
        ["向上する (こうじょうする)", "Nâng cao, tiến bộ"]
      ],
      questions: [
        {
          q: "筆者は、話せるようになるために何が欠かせないと言っていますか。",
          options: ["高い参考書をたくさん買うこと", "声に出して口を動かす練習をすること", "文法を丸暗記すること", "辞書を使わずに黙読すること"],
          answer: 1,
          explain: "Câu 2 khẳng định rõ: 「声に出して口を動かす練習が欠かせない。」"
        },
        {
          q: "シャドーイングを続けると、どのような効果があると書かれていますか。",
          options: ["漢字が速く書けるようになる", "リスニング力だけでなく自然なイントネーションも身につく", "一日で完璧に話せるようになる", "単語を覚えなくても済むようになる"],
          answer: 1,
          explain: "Câu cuối sử dụng cấu trúc ～ばかりでなく: không chỉ nâng cao kỹ năng nghe mà còn nắm được ngữ điệu tự nhiên."
        }
      ]
    },
    {
      id: "read_n3_2",
      level: "N3",
      topic: "Kiến trúc & Đời sống",
      title: "Đặc trưng của kiến trúc nhà gỗ Nhật Bản (日本の木造建築の知恵)",
      sentences: [
        { jp: "日本は高温多湿な夏と地震が多い自然環境にあるため、昔から独自の建築技術が発達してきた。", reading: "にほんはこうおんたしつななつとじしんがおおいしぜんかんきょうにあるため、むかしからどくじのけんちくぎじゅつがはったつしてきた。", vi: "Vì Nhật Bản có môi trường tự nhiên mùa hè nóng ẩm và nhiều động đất nên từ xưa đã phát triển kỹ thuật kiến trúc độc đáo." },
        { jp: "伝統的な木造住宅では、風通しを良くするために大きな窓や襖（ふすま）が工夫されている。", reading: "でんとうてきなもくぞうじゅうたくでは、かぜとおしをよくするためにおおきなまどやふすまがくふうされている。", vi: "Trong nhà gỗ truyền thống, cửa sổ lớn và cửa trượt Fusuma được thiết kế khéo léo để tăng độ thông gió." },
        { jp: "また、木材には空気中の湿気を吸収したり放出したりする働きがあり、室内を快適に保つ役割を果たす。", reading: "また、もくざいにはくうきちゅうのしっきをきゅうしゅうしたりほうしゅつしたりするはたらきがあり、しつないをかいてきにたもつやくわりをはたす。", vi: "Ngoài ra, vật liệu gỗ có khả năng hút ẩm và nhả ẩm trong không khí, đóng vai trò giữ không gian trong nhà dễ chịu." },
        { jp: "近年では、こうした伝統の知恵と最新の耐震技術を組み合わせた現代建築が世界中で注目されている。", reading: "きんねんでは、こうしたでんとうのちえとさいしんのたいしんぎじゅつをくみあわせたげんだいけんちくがせかいじゅうでちゅうもくされている。", vi: "Những năm gần đây, kiến trúc hiện đại kết hợp trí tuệ truyền thống này với công nghệ chống động đất mới nhất đang thu hút sự chú ý toàn cầu." }
      ],
      vocab: [
        ["高温多湿 (こうおんたしつ)", "Nóng và ẩm cao"],
        ["風通し (かぜとおし)", "Sự thông thoáng gió"],
        ["湿気 (しっき)", "Độ ẩm, hơi ẩm"],
        ["耐震技術 (たいしんぎじゅつ)", "Công nghệ chống động đất"]
      ],
      questions: [
        {
          q: "伝統的な木造住宅で、大きな窓や襖が使われている主な目的は何ですか。",
          options: ["冬に部屋を暖かくするため", "風通しを良くするため", "建築の費用を安くするため", "外からの音を消すため"],
          answer: 1,
          explain: "Bài viết nêu: 「風通しを良くするために大きな窓や襖が工夫されている。」"
        },
        {
          q: "木材にはどのような働きがあると述べられていますか。",
          options: ["地震を完全に止める働き", "空気中の湿気を調節して室内を快適に保つ働き", "太陽の光を電気に変える働き", "火事に絶対に燃えない働き"],
          answer: 1,
          explain: "Gỗ giúp hút và nhả hơi ẩm (湿気を吸収したり放出したりする), giữ phòng thoải mái."
        }
      ]
    },
    {
      id: "read_n3_3",
      level: "N3",
      topic: "Công việc hiện đại",
      title: "Hai mặt của làm việc từ xa (在宅勤務のメリットと課題)",
      sentences: [
        { jp: "通信技術の進歩に伴い、会社へ出勤せずに家で働く「在宅勤務」を取り入れる企業が増えている。", reading: "つうしんぎじゅつのしんぽにともない、かいしゃへしゅっきんせずにいえではたらく「ざいたくきんむ」をとりいれるきぎょうがふえている。", vi: "Cùng với sự tiến bộ của công nghệ viễn thông, các doanh nghiệp áp dụng chế độ làm việc tại nhà không cần lên công ty ngày càng tăng." },
        { jp: "満員電車での通勤時間が省けるため、その分を家族との時間や自己投資に回せるという大きな利点がある。", reading: "まんいんでんしゃでのつうきんじかんがはぶけるため、そのぶんをかぞくとのじかんやじことうしにまわせるというおおきなりてんがある。", vi: "Vì tiết kiệm được thời gian chen chúc tàu điện đi làm nên có ưu điểm lớn là dành phần đó cho gia đình hoặc tự đầu tư bản thân." },
        { jp: "一方で、同僚との何気ない雑談が減り、コミュニケーション不足に陥りやすいという課題も指摘されている。", reading: "いっぽうで、どうりょうとのなにげないざつだんがへり、コミュニケーションぶそくにおちいりやすいというかだいもしてきされている。", vi: "Mặt khác, nhiều người cũng chỉ ra vấn đề là trò chuyện tự nhiên với đồng nghiệp giảm đi, dễ rơi vào tình trạng thiếu giao tiếp." },
        { jp: "さらに、仕事とプライベートの切り替えが難しく、かえって長時間働いてしまうケースも少なくない。", reading: "さらに、しごととプライベートのきりかえがむずかしく、かえってちょうじかんはたらいてしまうケースもすくなくない。", vi: "Hơn nữa, ranh giới giữa công việc và đời tư khó tách bạch, không ít trường hợp trái lại còn làm việc nhiều giờ hơn." },
        { jp: "今後は、出社と在宅を業務内容に応じて柔軟に組み合わせる働き方が主流になっていくだろう。", reading: "こんごは、しゅっしゃとざいたくをぎょうむないようにおうじてじゅうなんにくみあわせるはたらきかたがしゅりゅうになっていくだろう。", vi: "Từ nay về sau, cách làm việc kết hợp linh hoạt giữa lên công ty và tại nhà tùy theo tính chất công việc có lẽ sẽ trở thành xu hướng chính." }
      ],
      vocab: [
        ["～に伴い (にともない)", "Cùng với, kéo theo"],
        ["省く (はぶく)", "Lược bỏ, tiết kiệm"],
        ["一方で (いっぽうで)", "Mặt khác thì"],
        ["かえって", "Trái lại, ngược lại còn"]
      ],
      questions: [
        {
          q: "本文で挙げられている在宅勤務の課題に含まれないものはどれですか。",
          options: ["コミュニケーション不足になりやすい", "仕事と私生活の切り替えが難しい", "通勤時間が長くなってしまう", "かえって長時間働いてしまうことがある"],
          answer: 2,
          explain: "Làm việc tại nhà giúp GIẢM/TIẾT KIỆM thời gian đi làm (通勤時間が省ける), không phải làm dài thêm."
        },
        {
          q: "筆者は今後の働き方についてどう予想していますか。",
          options: ["すべての仕事が完全に在宅勤務になる", "在宅勤務は完全になくなる", "業務に応じて出社と在宅を柔軟に組み合わせる形が主流になる", "休日も働く人が増える"],
          answer: 2,
          explain: "Câu cuối: 「出社と在宅を業務内容に応じて柔軟に組み合わせる働き方が主流になっていくだろう。」"
        }
      ]
    },
    {
      id: "read_n3_4",
      level: "N3",
      topic: "Kinh doanh & Tâm lý",
      title: "Bản chất của tinh thần hiếu khách Omotenashi (おもてなしの心)",
      sentences: [
        { jp: "日本のサービス業の特徴として、よく「おもてなし」という言葉が挙げられる。", reading: "にほんのサービスぎょうのとくちょうとして、よく「おもてなし」ということばがあげられる。", vi: "Khi nói về đặc trưng ngành dịch vụ Nhật Bản, từ 'Omotenashi' thường được nhắc tới." },
        { jp: "これは単にマニュアル通りに丁寧な接客をすることだけを意味するわけではない。", reading: "これはたんにマニュアルどおりにていねいなせっきゃくをすることだけをいみするわけではない。", vi: "Điều này không hẳn chỉ có nghĩa là phục vụ lịch sự rập khuôn theo sổ tay hướng dẫn." },
        { jp: "相手が口に出して頼む前に、何を求めているかを先読みしてさりげなく行動する気配りこそが本質である。", reading: "あいてがくちにだしてたのむまえに、なにをもとめているかをさきよみしてさりげなくこうどうするきくばりこそがほんしつである。", vi: "Chính sự tinh tế đoán trước mong muốn của đối phương và hành động khéo léo trước cả khi họ mở lời nhờ vả mới là bản chất." },
        { jp: "例えば、雨の日に濡れて来店したお客様に、何も言わずに温かいタオルを差し出すような配慮だ。", reading: "たとえば、あめのひにぬれてらいてんしたおきゃくさまに、なにもいわずにあたたかいタオルをさしだすようなはいりょだ。", vi: "Chẳng hạn như sự chu đáo đưa chiếc khăn ấm mà chẳng cần hỏi han khi thấy khách bị ướt mưa bước vào quán." },
        { jp: "見返りを求めず相手の立場に立って考える姿勢は、ビジネスだけでなく日常の人間関係でも大切にしたい。", reading: "みかえりをもとめずあいてのたちばにたってかんがえるしせいは、ビジネスだけでなくにちじょうのにんげんかんけいでもたいせつにしたい。", vi: "Thái độ đặt mình vào vị trí người khác mà không đòi hỏi đền đáp là điều đáng trân trọng không chỉ trong kinh doanh mà cả giao tiếp đời thường." }
      ],
      vocab: [
        ["～わけではない", "Không hẳn là..."],
        ["先読みする (さきよみする)", "Đoán trước"],
        ["気配り (きくばり)", "Sự tinh tế, để ý chu đáo"],
        ["見返り (みかえり)", "Sự đền đáp, đáp lễ"]
      ],
      questions: [
        {
          q: "筆者が考える「おもてなし」の本質とは何ですか。",
          options: ["マニュアル通りに動くこと", "相手が求めることを先読みして気配りすること", "高価なプレゼントを渡すこと", "いつも大きな声で挨拶すること"],
          answer: 1,
          explain: "Câu 3 nhấn mạnh bằng ～こそが: 「何を求めているかを先読みしてさりげなく行動する気配りこそが本質である。」"
        },
        {
          q: "雨の日に温かいタオルを差し出す例は何を説明するためですか。",
          options: ["日本の梅雨の長さを説明するため", "相手が頼む前に行動する具体的な配慮の例", "タオルの売り上げを伸ばす方法", "客に傘を買わせる工夫"],
          answer: 1,
          explain: "Ví dụ minh họa cụ thể cho sự tinh tế đoán trước nhu cầu khách hàng."
        }
      ]
    },
    {
      id: "read_n3_5",
      level: "N3",
      topic: "Xã hội & Công nghệ",
      title: "Cách tiếp nhận thông tin trong thời đại số (デジタル時代と情報の選び方)",
      sentences: [
        { jp: "スマートフォンの普及によって、私たちはいつでもどこでも膨大な情報にアクセスできるようになった。", reading: "スマートフォンのふきゅうによって、わたしたちはいつでもどこでもぼうだいなじょうほうにアクセスできるようになった。", vi: "Nhờ sự phổ biến của điện thoại thông minh, chúng ta có thể tiếp cận lượng thông tin khổng lồ mọi lúc mọi nơi." },
        { jp: "しかし、インターネット上には正確なデータばかりでなく、根拠のない噂や誤った記事も混ざっている。", reading: "しかし、インターネットじょうにはせいかくなデータばかりでなく、こんきょのないうわさやあやまったきじもまざっている。", vi: "Tuy nhiên, trên Internet không chỉ có dữ liệu chính xác mà còn lẫn cả tin đồn vô căn cứ và bài viết sai lệch." },
        { jp: "SNSで話題になっているからといって、その内容がすべて事実だとは限らないのである。", reading: "エスエヌエスでわだいになっているからといって、そのないようがすべてじじつだとはかぎらないのである。", vi: "Không phải cứ trở thành chủ đề nóng trên mạng xã hội thì toàn bộ nội dung đó đều là sự thật." },
        { jp: "したがって、情報を受け取る側には、複数の信頼できる出典を照らし合わせて確認する力が求められる。", reading: "したがって、じょうほうをうけとるがわには、ふくすうのしんらいできるしゅってんをてらしあわせてかくにんするちからがもとめられる。", vi: "Do đó, người tiếp nhận thông tin cần có năng lực đối chiếu, kiểm chứng qua nhiều nguồn đáng tin cậy." },
        { jp: "便利な道具に振り回されるのではなく、自分の頭で冷静に判断する習慣を身につけたいものだ。", reading: "べんりなどうぐにふりまわされるのではなく、じぶんのあたまでれいせいにはんだんするしゅうかんをみにつけたいものだ。", vi: "Thay vì để công cụ tiện lợi dẫn dắt, ta hãy rèn thói quen bình tĩnh phán đoán bằng chính cái đầu của mình." }
      ],
      vocab: [
        ["膨大な (ぼうだいな)", "Khổng lồ, đồ sộ"],
        ["根拠 (こんきょ)", "Căn cứ, cơ sở"],
        ["～とは限らない", "Chưa chắc đã..."],
        ["出典 (しゅってん)", "Nguồn trích dẫn, xuất xứ"]
      ],
      questions: [
        {
          q: "SNSで話題になっている情報について、筆者はどう述べていますか。",
          options: ["多くの人が見ているので必ず正しい", "話題になっているからといって事実とは限らない", "すべて嘘だから見ない方がいい", "若者には理解できない"],
          answer: 1,
          explain: "Câu 3 dùng cấu trúc N3 kinh điển: 「話題になっているからといって、その内容がすべて事実だとは限らない」."
        },
        {
          q: "筆者が読者に勧めている行動はどれですか。",
          options: ["スマートフォンを使わないこと", "複数の信頼できる情報源を比べて冷静に判断すること", "記事をすぐSNSで拡散すること", "新聞だけを読むこと"],
          answer: 1,
          explain: "Câu 4 và 5 nhấn mạnh việc đối chiếu nhiều nguồn tin cậy và phán đoán bình tĩnh bằng chính mình."
        }
      ]
    }
  ];

  // ==========================================================================
  // 3. KHO MỞ RỘNG CHUẨN GIÁO TRÌNH (MINNA / SHADOWING / IRODORI / NHK EASY)
  //    +21 Bài Hội thoại Shadowing (Tổng 48 bài) & +18 Đoạn văn Đọc hiểu (Tổng 33 bài)
  // ==========================================================================
  const CURRICULUM_SHADOWING = {
    dlg_n5: [
      {
        id: "sh_n5_10",
        title: "Bài 10 (N5 - Minna I): Mua sắm quần áo & Thử đồ",
        lines: [
          ["客", "すみません、このシャツを見せてください。", "すみません、このシャツをみせてください。", "Xin lỗi, cho tôi xem chiếc áo sơ mi này với."],
          ["店員", "はい、どうぞ。サイズはMとLがありますよ。", "はい、どうぞ。サイズはエムとエルがありますよ。", "Vâng, xin mời ạ. Có size M và L đấy ạ."],
          ["客", "Mサイズを着てみてもいいですか。", "エムサイズをきてみてもいいですか。", "Tôi mặc thử size M có được không?"],
          ["店員", "はい、試着室はあちらです。どうぞ。", "はい、しちゃくしつはあちらです。どうぞ。", "Vâng, phòng thử đồ ở đằng kia. Xin mời ạ."],
          ["客", "ちょうどいいですね。いくらですか。", "ちょうどいいですね。いくらですか。", "Vừa in luôn. Giá bao nhiêu thế ạ?"],
          ["店員", "三千二百円です。今なら一割引になりますよ。", "さんぜんにひゃくえんです。いまならいちわりびきになりますよ。", "3.200 yên ạ. Bây giờ đang được giảm 10% đấy ạ."],
          ["客", "じゃあ、これをください。", "じゃあ、これをください。", "Vậy cho tôi lấy chiếc này nhé."]
        ]
      },
      {
        id: "sh_n5_11",
        title: "Bài 11 (N5 - Irodori A1): Gọi đồ uống ở quán cà phê",
        lines: [
          ["店員", "いらっしゃいませ。ご注文をどうぞ。", "いらっしゃいませ。ごちゅうもんをどうぞ。", "Xin chào quý khách. Mời quý khách gọi món ạ."],
          ["客", "ホットコーヒーを一つと、チーズケーキを一つください。", "ホットコーヒーをひとつと、チーズケーキをひとつください。", "Cho tôi một cà phê nóng và một bánh phô mai."],
          ["店員", "こちらでお召し上がりですか、お持ち帰りですか。", "こちらでおめしあがりですか、おもちかえりですか。", "Quý khách dùng tại quán hay mang về ạ?"],
          ["客", "ここで食べます。あ、砂糖とミルクはありますか。", "ここでたべます。あ、さとうとミルクはありますか。", "Tôi ăn tại đây. À, có đường và sữa không ạ?"],
          ["店員", "はい、あちらのカウンターにございます。ご自由にお取りください。", "はい、あちらのカウンターにございます。ごじゆうにおとりください。", "Vâng, có ở quầy đằng kia ạ. Quý khách cứ tự nhiên lấy nhé."]
        ]
      },
      {
        id: "sh_n5_12",
        title: "Bài 12 (N5 - Shadowing Sơ cấp): Hỏi giờ & Lịch sinh hoạt hằng ngày",
        lines: [
          ["A", "毎日何時に起きますか。", "まいにちなんじにおきますか。", "Mỗi ngày bạn thức dậy lúc mấy giờ?"],
          ["B", "六時半に起きます。でも日曜日は九時ごろまで寝ます。", "ろくじはんにおきます。でもにちようびはくじごろまでねます。", "Mình dậy lúc 6 giờ rưỡi. Nhưng Chủ nhật thì ngủ tới tầm 9 giờ."],
          ["A", "会社は何時から何時までですか。", "かいしゃはなんじからなんじまでですか。", "Công ty bạn làm từ mấy giờ đến mấy giờ?"],
          ["B", "九時から五時半までです。昼休みは十二時から一時です。", "くじからごじはんまでです。ひるやすみはじゅうにじからいちじです。", "Từ 9 giờ đến 5 giờ rưỡi. Nghỉ trưa từ 12 giờ đến 1 giờ."],
          ["A", "うちへ帰ってから、何をしますか。", "うちへかえってから、なにをしますか。", "Sau khi về nhà thì bạn làm gì?"],
          ["B", "晩ごはんを作って、少し日本語を勉強してから寝ます。", "ばんごはんをつくって、すこしにほんごをべんきょうしてからねます。", "Mình nấu cơm tối, học một chút tiếng Nhật rồi đi ngủ."]
        ]
      },
      {
        id: "sh_n5_13",
        title: "Bài 13 (N5 - Minna I): Nói chuyện thời tiết & Bốn mùa",
        lines: [
          ["A", "今日は本当にいい天気ですね。とても暖かいです。", "きょうはほんとうにいいてんきですね。とてもあたたかいです。", "Hôm nay thời tiết đẹp thật đấy. Rất ấm áp."],
          ["B", "ええ、もうすぐ春ですね。タンさんの国にも四季がありますか。", "ええ、もうすぐはるですね。タンさんのくににもしきがありますか。", "Ừ, sắp sang xuân rồi nhỉ. Ở nước bạn cũng có bốn mùa à?"],
          ["A", "北のほうにはありますが、私の町は一年中暖かいです。", "きたのほうにはありますが、わたしのまちはいちねんじゅうあたたかいです。", "Miền Bắc thì có, còn thành phố của mình thì ấm áp quanh năm."],
          ["B", "日本の季節の中で、いつが一番好きですか。", "にほんのきせつのなかで、いつがいちばんすきですか。", "Trong các mùa ở Nhật, bạn thích mùa nào nhất?"],
          ["A", "秋が一番好きです。涼しくて、紅葉がとても綺麗ですから。", "あきがいちばんすきです。すずしくて、もみじがとてもきれいですから。", "Mình thích mùa thu nhất. Vì mát mẻ và lá đỏ rất đẹp."]
        ]
      },
      {
        id: "sh_n5_14",
        title: "Bài 14 (N5 - Irodori A1): Hỏi thăm & Mô tả căn phòng của mình",
        lines: [
          ["A", "新しい部屋はどうですか。駅に近いですか。", "あたらしいへやはどうですか。えきにちかいですか。", "Phòng mới của bạn thế nào? Có gần nhà ga không?"],
          ["B", "はい、駅から歩いて七分ぐらいです。とても便利ですよ。", "はい、えきからあるいてななふんぐらいです。とてもべんりですよ。", "Có, đi bộ từ ga khoảng 7 phút. Tiện lợi lắm."],
          ["A", "部屋は広いですか。", "へやはひろいですか。", "Phòng có rộng không?"],
          ["B", "あまり広くないですが、明るくて静かです。", "あまりひろくないですが、あかるくてしずかです。", "Không rộng lắm nhưng sáng sủa và yên tĩnh."],
          ["A", "近くにスーパーやコンビニもありますか。", "ちかくにスーパーやコンビニもありますか。", "Gần đó có siêu thị hay cửa hàng tiện lợi không?"],
          ["B", "ええ、アパートのすぐ隣に二十四時間のコンビニがあります。", "ええ、アパートのすぐとなりににじゅうよじかんのコンビニがあります。", "Có, ngay sát cạnh khu trọ có cửa hàng tiện lợi 24 giờ."]
        ]
      },
      {
        id: "sh_n5_15",
        title: "Bài 15 (N5 - Minna I): Mượn sách tại thư viện thành phố",
        lines: [
          ["客", "すみません、この本を借りたいんですが。", "すみません、このほんをかりたいんですが。", "Xin lỗi, tôi muốn mượn quyển sách này ạ."],
          ["係員", "はい、図書館のカードはお持ちですか。", "はい、としょかんのカードはおもちですか。", "Vâng, bạn có mang thẻ thư viện không?"],
          ["客", "いいえ、まだ持っていません。今日作れますか。", "いいえ、まだもっていません。きょうつくれますか。", "Chưa, tôi chưa có. Hôm nay có làm thẻ được không ạ?"],
          ["係員", "はい、こちらの紙にお名前と住所を書いてください。", "はい、こちらのかみにおなまえとじゅうしょをかいてください。", "Được ạ, bạn vui lòng viết tên và địa chỉ vào tờ giấy này."],
          ["客", "分かりました。本は何週間借りられますか。", "わかりました。ほんはなんしゅうかんかりられますか。", "Tôi hiểu rồi. Sách được mượn trong mấy tuần ạ?"],
          ["係員", "二週間です。十冊まで借りられますよ。", "にしゅうかんです。じゅっさつまでかりられますよ。", "2 tuần ạ. Bạn có thể mượn tối đa 10 quyển nhé."]
        ]
      },
      {
        id: "sh_n5_16",
        title: "Bài 16 (N5 - Shadowing Sơ cấp): Chào hỏi hàng xóm khi mới chuyển nhà",
        lines: [
          ["A", "こんにちは。今日、隣に引っ越して来ましたタンと申します。", "こんにちは。きょう、となりにひっこしてきましたタンともうします。", "Xin chào. Tôi là Thắng, hôm nay vừa chuyển đến ở phòng bên cạnh."],
          ["B", "あ、こんにちは。佐藤です。ようこそいらっしゃいました。", "あ、こんにちは。さとうです。ようこそいらっしゃいました。", "À, xin chào. Tôi là Sato. Chào mừng bạn chuyển đến đây."],
          ["A", "これ、ベトナムのコーヒーです。よろしかったらどうぞ。", "これ、ベトナムのコーヒーです。よろしかったらどうぞ。", "Đây là cà phê Việt Nam. Nếu anh chị không chê xin mời nhận cho ạ."],
          ["B", "わあ、ありがとうございます。ベトナムのコーヒー大好きなんです。", "わあ、ありがとうございます。ベトナムのコーヒーだいすきなんです。", "Ôi, cảm ơn bạn nhiều. Tôi thích cà phê Việt Nam lắm đấy."],
          ["A", "これからどうぞよろしくお願いします。", "これからどうぞよろしくおねがいします。", "Từ nay rất mong nhận được sự giúp đỡ của anh chị ạ."]
        ]
      }
    ],
    dlg_n4: [
      {
        id: "sh_n4_10",
        title: "Bài 10 (N4 - Minna II): Xin lời khuyên khi bị hỏng đồ điện tử",
        lines: [
          ["A", "困ったなあ。パソコンの画面が急につかなくなってしまったんです。", "こまったなあ。パソコンのがめんがきゅうにつかなくなってしまったんです。", "Gay quá. Màn hình máy tính của tôi tự nhiên không lên nữa rồi."],
          ["B", "えっ、本当？電源ケーブルはちゃんと刺さっている？", "えっ、ほんとう？でんげんケーブルはちゃんとささっている？", "Ơ thật à? Dây nguồn đã cắm chặt chưa?"],
          ["A", "はい、確認したんですが、それでも動かないんです。どうしたらいいでしょうか。", "はい、かくにんしたんですが、それでもうごかないんです。どうしたらいいでしょうか。", "Rồi, tôi kiểm tra rồi nhưng vẫn không chạy. Tôi nên làm thế nào thì tốt?"],
          ["B", "保証書があるなら、買ったお店に持って行って見てもらったらいいよ。", "ほしょうしょがあるなら、かったおみせにもっていってみてもらったらいいよ。", "Nếu còn giấy bảo hành thì cậu mang ra cửa hàng đã mua nhờ họ xem cho là tốt nhất."],
          ["A", "そうですね。大切なデータが入っているので、消えないといいんですが。", "そうですね。たいせつなデータがはいっているので、きえないといいんですが。", "Đúng vậy. Trong máy có dữ liệu quan trọng, mong là không bị mất."]
        ]
      },
      {
        id: "sh_n4_11",
        title: "Bài 11 (N4 - Irodori A2): Báo mất đồ ở phòng thất lạc nhà ga",
        lines: [
          ["客", "すみません、さっき乗った電車に傘を忘れてしまったんですが。", "すみません、さっきのったでんしゃにかさをわすれてしまったんですが。", "Xin lỗi, tôi vừa lỡ để quên chiếc ô trên chuyến tàu lúc nãy."],
          ["駅員", "何時ごろ、どちら行きの電車に乗られましたか。", "なんじごろ、どちらゆきのでんしゃにのられましたか。", "Khoảng mấy giờ và anh đi chuyến tàu hướng nào ạ?"],
          ["客", "八時十分ごろの東京行きです。前から三両目の網棚に置きました。", "はちじじゅっぷんごろのとうきょうゆきです。まえからさんりょうめのあみだなにおきました。", "Chuyến đi Tokyo khoảng 8 giờ 10 phút. Tôi đặt trên giá để đồ ở toa thứ 3 từ đầu."],
          ["駅員", "どのような傘ですか。特徴を教えてください。", "どのようなかさですか。とくちょうをおしえてください。", "Chiếc ô trông như thế nào? Vui lòng cho biết đặc điểm ạ."],
          ["客", "黒い折りたたみ傘で、持ち手に青いストラップがついています。", "くろいおりたたみがさで、もちてにあおいストラップがついています。", "Là ô gấp màu đen, ở tay cầm có gắn dây móc màu xanh dương."],
          ["駅員", "ただいま終点の駅に問い合わせてみますので、少々お待ちください。", "ただいましゅうてんのえきにといあわせてみますので、しょうしょうおまちください。", "Tôi sẽ liên hệ hỏi ga cuối ngay bây giờ, xin anh vui lòng chờ chút ạ."]
        ]
      },
      {
        id: "sh_n4_12",
        title: "Bài 12 (N4 - Shadowing Sơ-Trung cấp): Cắt tóc ở tiệm làm tóc (美容院)",
        lines: [
          ["美容師", "いらっしゃいませ。今日はどのような髪型になさいますか。", "いらっしゃいませ。きょうはどのようなかみがたになさいますか。", "Xin chào quý khách. Hôm nay anh muốn cắt kiểu tóc thế nào ạ?"],
          ["客", "全体的に三センチぐらい短くして、少し軽くしてください。", "ぜんたいてきにさんセンチぐらいみじかくして、すこしかるくしてください。", "Cắt ngắn tổng thể khoảng 3 cm và tỉa mỏng nhẹ một chút giúp tôi."],
          ["美容師", "かしこまりました。前髪は眉にかかるぐらいでよろしいですか。", "かしこまりました。まえがみはまゆにかかるぐらいでよろしいですか。", "Vâng, tôi rõ rồi. Tóc mái để chạm lông mày có được không ạ?"],
          ["客", "はい、それでお願いします。横と後ろはすっきり刈り上げてください。", "はい、それでおねがいします。よことうしろはすっきりかりあげてください。", "Vâng, nhờ anh cắt vậy nhé. Hai bên và đằng sau cắt gọn gàng lên chút ạ."],
          ["美容師", "では、まずシャンプーからご案内いたしますね。", "では、まずシャンプーからごあんないいたしますね。", "Vậy trước tiên mời anh đi gội đầu nhé ạ."]
        ]
      },
      {
        id: "sh_n4_13",
        title: "Bài 13 (N4 - Minna II): Kể trải nghiệm du lịch Kyoto",
        lines: [
          ["A", "連休は京都へ旅行に行ったそうですね。どうでしたか。", "れんきゅうはきょうとへりょこうにいったそうですね。どうでしたか。", "Nghe nói kỳ nghỉ lễ bạn đi du lịch Kyoto à? Thế nào rồi?"],
          ["B", "最高でしたよ！お寺や神社がたくさんあって、まるでタイムスリップしたみたいでした。", "さいこうでしたよ！おてらやじんじゃがたくさんあって、まるでタイムスリップしたみたいでした。", "Tuyệt vời lắm! Có bao nhiêu đền chùa, cứ như thể xuyên không về quá khứ vậy."],
          ["A", "一番印象に残った場所はどこですか。", "いちばんいんしょうにのこったばしょはどこですか。", "Nơi để lại ấn tượng sâu sắc nhất với bạn là đâu?"],
          ["B", "清水寺です。夕方の景色があまりにも綺麗で、写真を撮るのも忘れるほどでした。", "きよみずでらです。ゆうがたのけしきがあまりにもきれいで、しゃしんをとるのもわすれるほどでした。", "Chùa Kiyomizu. Cảnh chiều tà đẹp quá mức đến nỗi mình quên cả chụp ảnh."],
          ["A", "いいですね。私もいつか着物を着て京都を歩いてみたいです。", "いいですね。わたしもいつかきものをきてきょうとをあるいてみたいです。", "Thích quá. Một ngày nào đó mình cũng muốn thử mặc Kimono dạo phố Kyoto."]
        ]
      },
      {
        id: "sh_n4_14",
        title: "Bài 14 (N4 - Irodori A2): Hẹn lịch & Thay đổi thời gian gặp mặt",
        lines: [
          ["A", "もしもし、鈴木さん？明日の食事のことなんだけど。", "もしもし、すずきさん？あしたのしょくじのことなんだけど。", "Alo, Suzuki à? Chuyện bữa ăn ngày mai ấy mà."],
          ["B", "ああ、タンさん。明日の六時に駅前で待ち合わせだったよね。", "ああ、タンさん。あしたのろくじにえきまえでまちあわせだったよね。", "À, Thắng đấy à. Mình hẹn nhau 6 giờ ngày mai trước ga đúng không?"],
          ["A", "本当にごめん！急に会社で残業が入ってしまって、六時に間に合いそうにないんだ。", "ほんとうにごめん！きゅうにかいしゃでざんぎょうがはいってしまって、ろくじにまにあいそうにないんだ。", "Thật sự xin lỗi nhé! Đột nhiên công ty có việc tăng ca nên có vẻ 6 giờ mình không kịp mất."],
          ["B", "そうなんだ、大変だね。七時ごろなら大丈夫そう？", "そうなんだ、たいへんだね。しちじごろならだいじょうぶそう？", "Thế à, vất vả rồi. Khoảng 7 giờ thì có ổn không?"],
          ["A", "うん、七時までには絶対行けるよ。お店の予約を変更しておいてくれる？", "うん、しちじまでにはぜったいいけるよ。おみせのよやくをへんこうしておいてくれる？", "Ừ, trước 7 giờ mình chắc chắn tới được. Cậu đổi lại giờ đặt bàn giúp mình nhé?"],
          ["B", "了解！気にしないで、仕事頑張ってね。", "りょうかい！きにしないで、しごとがんばってね。", "Ok luôn! Đừng ngại nhé, cố gắng làm việc đi nha."]
        ]
      },
      {
        id: "sh_n4_15",
        title: "Bài 15 (N4 - Minna II): Xin phép nghỉ phép & Bàn giao công việc",
        lines: [
          ["社員", "課長、来月の十日から三日間、有給休暇をいただけないでしょうか。", "かちょう、らいげつのとおかからみっかかん、ゆうきゅうきゅうかをいただけないでしょうか。", "Tổ trưởng ơi, em xin phép nghỉ phép có lương 3 ngày từ mùng 10 tháng sau có được không ạ?"],
          ["課長", "来月の十日だね。ちょうどその週は大きな会議がないから大丈夫だよ。", "らいげつのとおかだね。ちょうどそのしゅうはおおきなかいぎがないからだいじょうぶだよ。", "Mùng 10 tháng sau à. Đúng tuần đó không có cuộc họp lớn nên được đấy."],
          ["社員", "ありがとうございます。不在中の業務は佐藤さんにお願いしてあります。", "ありがとうございます。ふざいちゅうのぎょうむはさとうさんにおねがいしてあります。", "Em cảm ơn anh. Công việc trong lúc vắng mặt em đã nhờ sẵn anh Sato rồi ạ."],
          ["課長", "ちゃんと引き継ぎができていて安心だね。念のため連絡先も共有しておいてね。", "ちゃんとひきつぎができていてあんしんだね。ねんのためれんらくさきもきょうゆうしておいてね。", "Bàn giao chu đáo thế là yên tâm rồi. Cho chắc chắn thì em chia sẻ cả thông tin liên lạc nữa nhé."],
          ["社員", "承知いたしました。出発前にメールでお送りします。", "しょうちいたしました。しゅっぱつまえにメールでおおくりします。", "Em rõ rồi ạ. Em sẽ gửi email trước khi đi ạ."]
        ]
      },
      {
        id: "sh_n4_16",
        title: "Bài 16 (N4 - Shadowing Sơ-Trung cấp): Đặt lịch khám bệnh qua điện thoại",
        lines: [
          ["受付", "はい、さくら歯科クリニックでございます。", "はい、さくらしかクリニックでございます。", "Vâng, phòng khám nha khoa Sakura xin nghe ạ."],
          ["客", "すみません、奥歯が少し痛むので診察の予約をお願いしたいんですが。", "すみません、おくばがすこしいたむのでしんさつのよやくをおねがいしたいんですが。", "Xin lỗi, răng hàm của tôi hơi đau nên tôi muốn đặt lịch khám ạ."],
          ["受付", "当院は初めてのご利用でしょうか。", "とういんははじめてのごりようでしょうか。", "Đây là lần đầu tiên anh đến khám tại phòng khám chúng tôi phải không ạ?"],
          ["客", "はい、初めてです。明日の夕方五時ごろは空いていますか。", "はい、はじめてです。あしたのゆうがたごじごろはあいていますか。", "Vâng, lần đầu ạ. Chiều mai tầm 5 giờ có trống lịch không?"],
          ["受付", "五時は埋まっておりますが、五時半でしたらご案内できます。", "ごじはうまっておりますが、ごじはんでしたらごあんないできます。", "5 giờ đã kín lịch, nhưng 5 giờ rưỡi thì chúng tôi có thể tiếp nhận ạ."],
          ["客", "では五時半でお願いします。保険証を持って行けばいいですか。", "ではごじはんでおねがいします。ほけんしょうをもっていけばいいですか。", "Vậy cho tôi đặt 5 giờ rưỡi nhé. Tôi mang thẻ bảo hiểm đi là được phải không?"],
          ["受付", "はい、問診票のご記入がございますので十分前にお越しください。", "はい、もんしんひょうのごきにゅうがございますのでじゅっぷんまえにおこしください。", "Vâng, cần điền phiếu khám nên anh vui lòng đến trước 10 phút ạ."]
        ]
      }
    ],
    dlg_n3: [
      {
        id: "sh_n3_10",
        title: "Bài 10 (N3 - Business): Xử lý sự cố & Xin lỗi khách hàng chuyên nghiệp",
        lines: [
          ["客", "先日納品された製品の一部ですが、仕様と異なる箇所が見つかりました。", "せんじつのうひんされたせいひんのいちぶですが、しようとことなるかしょがみつかりました。", "Một phần sản phẩm giao hôm trước phát hiện có điểm khác với thông số yêu cầu."],
          ["担当", "大変申し訳ございません。私どもの確認不足により、ご迷惑をおかけいたしました。", "たいへんもうしわけございません。わたくしどものかくにんぶそくにより、ごめいわくをおかけいたしました。", "Thành thật vô cùng xin lỗi quý khách. Do khâu kiểm tra của chúng tôi thiếu sót nên đã gây phiền phức ạ."],
          ["担当", "ただちに原因を調査し、明日午前中までに良品と交換させていただきます。", "ただちにげんいんをちょうさし、あしたごぜんちゅうまでにりょうひんとこうかんさせていただきます。", "Chúng tôi sẽ lập tức điều tra nguyên nhân và đổi sản phẩm đạt chuẩn trước trưa mai ạ."],
          ["客", "分かりました。今後の再発防止策についても報告書を出してもらえますか。", "わかりました。こんごのさいはつぼうしさくについてもほうこくしょをだしてもらえますか。", "Tôi hiểu rồi. Về biện pháp phòng ngừa tái diễn sau này, bên anh gửi báo cáo cho tôi nhé."],
          ["担当", "承知いたしました。二度とこのようなことがないよう、検品体制を徹底いたします。", "しょうちいたしました。にどとこのようなことがないよう、けんぴんたいせいをてっていいたします。", "Vâng, tôi xin tuân lệnh. Chúng tôi sẽ siết chặt quy trình kiểm hàng để không bao giờ tái diễn nữa ạ."]
        ]
      },
      {
        id: "sh_n3_11",
        title: "Bài 11 (N3 - Try! N3): Bàn luận về ảnh hưởng của Trí tuệ nhân tạo (AI)",
        lines: [
          ["A", "最近、生成AIの進歩が凄まじいよね。翻訳や資料作成もあっという間だ。", "さいきん、せいせいエーアイのしんぽがすさまじいよね。ほんやくやしりょうさくせいもあっというまだ。", "Gần đây tốc độ tiến bộ của AI tạo sinh kinh khủng thật đấy. Dịch thuật hay làm tài liệu loáng cái là xong."],
          ["B", "本当だね。単純作業をAIに任せられる反面、人間の仕事が減るのではないかと心配する声もあるよ。", "ほんとうだね。たんじゅんさぎょうをエーアイにまかせられるはんめん、にんげんのしごとがへるのではないかとしんぱいするこえもあるよ。", "Đúng thật. Một mặt có thể giao việc đơn giản cho AI, mặt khác cũng có ý kiến lo ngại việc làm của con người giảm đi."],
          ["A", "確かに。でも、AIが出した答えが常に正しいとは限らないから、最後に判断する力は人間にしかできないと思うんだ。", "たしかに。でも、エーアイがだしたこたえがつねにただしいとはかぎらないから、さいごにはんだんするちからはにんげんにしかできないとおもうんだ。", "Đúng thế. Nhưng đáp án AI đưa ra chưa chắc lúc nào cũng đúng, nên năng lực phán đoán cuối cùng chỉ con người mới làm được."],
          ["B", "そうだね。道具に振り回されるのではなく、AIを使いこなして創造的な仕事に集中すべきだね。", "そうだね。どうぐにふりまわされるのではなく、エーアイをつかいこなしてそうぞうてきなしごとにしゅうちゅうすべきだね。", "Chuẩn luôn. Thay vì bị công cụ dẫn dắt, ta nên làm chủ AI để tập trung vào công việc sáng tạo."]
        ]
      },
      {
        id: "sh_n3_12",
        title: "Bài 12 (N3 - Shadowing Trung cấp): Nhận xét & Phản hồi bản vẽ thiết kế",
        lines: [
          ["設計士", "新しく作成した住宅のプラン案をお持ちしました。ご確認いただけますか。", "あたらしくさくせいしたじゅうたくのプランあんをおもちしました。ごかくにんいただけますか。", "Tôi mang tới phương án thiết kế nhà ở mới lập. Anh xem kiểm tra giúp tôi được không ạ?"],
          ["先輩", "全体の動線はとてもスムーズで、住む人の立場に立って工夫されているね。", "ぜんたいのどうせんはとてもスムーズで、すむひとのたちばにたってくふうされているね。", "Luồng di chuyển tổng thể rất mượt mà, được sáng tạo trên lập trường người ở đấy."],
          ["先輩", "ただ一点、キッチンの採光に関しては、窓をもう少し広げた方が明るくなるかもしれないよ。", "ただいってん、キッチンのさいこうにかんしては、まどをもうすこしひろげたほうがあかるくなるかもしれないよ。", "Chỉ có một điểm, liên quan đến ánh sáng khu bếp, mở rộng cửa sổ thêm chút có lẽ sẽ sáng hơn."],
          ["設計士", "なるほど、ご指摘ありがとうございます。構造上の耐震バランスも見直した上で修正いたします。", "なるほど、ごしてきありがとうございます。こうぞうじょうのたいしんバランスもみなおしたうえでしゅうせいいたします。", "Ra vậy, cảm ơn anh đã chỉ ra. Em sẽ rà soát lại cân bằng chịu lực kết cấu rồi chỉnh sửa ngay ạ."]
        ]
      },
      {
        id: "sh_n3_13",
        title: "Bài 13 (N3 - Thực tế Nhật Bản): Trao đổi về văn hóa giao tiếp Honne & Tatemae",
        lines: [
          ["A", "日本の人と話していると、はっきり断られずに曖昧な返事をされることがあって戸惑うんだ。", "にほんのひととはなしていると、はっきりことわられずにあいまいなへんじをされることがあってとまどうんだ。", "Khi nói chuyện với người Nhật, nhiều lúc không bị từ chối thẳng mà nhận câu trả lời mơ hồ nên mình hơi bối rối."],
          ["B", "ああ、それは相手を傷つけないように配慮する『建前』の文化が関係しているんだね。", "ああ、それはあいてをきずつけないようにするはいりょの『たてまえ』のぶんかがかんけいしているんだね。", "À, chuyện đó liên quan đến văn hóa 'Tatemae' (lời xã giao) để tránh làm tổn thương đối phương đấy."],
          ["A", "例えば『ちょっと考えておきます』と言われたら、実際には断りのサインであることが多いんだよね。", "たとえば『ちょっとかんがえておきます』といわれたら、じっさいにはことわりのサインであることが多いんだよね。", "Ví dụ khi họ nói 'Để tôi suy nghĩ thêm chút', thực tế nhiều khi đó là tín hiệu từ chối đúng không?"],
          ["B", "その通り。言葉の表面だけでなく、表情や場の空気を読み取るうちに自然とコツがつかめてくるよ。", "そのとおり。ことばのひょうめんだけでなく、ひょうじょうやばのくうきをよみとるうちにしぜんとコツがつかめてくるよ。", "Đúng thế. Không chỉ nghe bề mặt câu chữ mà dần đọc biểu cảm và không khí cuộc trò chuyện sẽ tự nắm được bí quyết thôi."]
        ]
      },
      {
        id: "sh_n3_14",
        title: "Bài 14 (N3 - Công sở): Gọi điện xác nhận lịch hẹn với công ty đối tác",
        lines: [
          ["担当", "お世話になっております。株式会社ダナン設計のタンと申します。", "おせわになっております。かぶしきがいしゃダナンせっけいのタンともうします。", "Xin chào quý công ty. Tôi là Thắng đến từ Công ty Cổ phần Thiết kế Đà Nẵng."],
          ["受付", "いつも大変お世話になっております。どのようなご用件でしょうか。", "いつもたいへんおせわになっております。どのようなごようけんでしょうか。", "Rất hân hạnh được phục vụ quý công ty. Anh cần liên hệ việc gì ạ?"],
          ["担当", "営業部の鈴木様はいらっしゃいますでしょうか。明日の打ち合わせの件でお電話いたしました。", "えいぎょうぶのすずきさまはいらっしゃいますでしょうか。あしたのうちあわせのけんでおでんわいたしました。", "Xin hỏi anh Suzuki phòng Kinh doanh có ở đó không ạ? Tôi gọi về cuộc họp bàn ngày mai."],
          ["受付", "あいにく鈴木はただいま席を外しております。戻り次第、折り返しご連絡いたしましょうか。", "あいにくすずきはただいませきをはずしております。もどりしだい、おりかえしご連絡いたしましょうか。", "Rất tiếc anh Suzuki hiện vừa rời chỗ ngồi. Ngay khi anh ấy quay lại tôi nhắn anh ấy gọi lại nhé ạ?"],
          ["担当", "恐れ入りますが、明日の開始時間を十四時に変更できないかお伝えいただけますでしょうか。", "おそれいりますが、あしたのかいしじかんをじゅうよじにへんこうできないかおつたえいただけますでしょうか。", "Xin phiền chị nhắn lại giúp xem có thể đổi giờ bắt đầu ngày mai sang 14 giờ được không ạ."]
        ]
      },
      {
        id: "sh_n3_15",
        title: "Bài 15 (N3 - Đời sống): Thảo luận về xu hướng thanh toán không tiền mặt",
        lines: [
          ["A", "最近はコンビニでもスーパーでも、キャッシュレス決済を使う人が圧倒的に増えたね。", "さいきんはコンビニでもスーパーでも、キャッシュレスけっさいをつかうひとがあっとうてきにふえたね。", "Gần đây ở cả Konbini lẫn siêu thị, người dùng thanh toán không tiền mặt tăng áp đảo thật."],
          ["B", "うん、財布から小銭を探す手間が省けるうえに、ポイントも貯まるから一石二鳥だよ。", "うん、さいふからこぜにをさがすてまがはぶけるうえに、ポイントもたまるからいっせきにちょうだよ。", "Ừ, vừa đỡ mất công tìm tiền lẻ trong ví, lại vừa tích được điểm thưởng, đúng là một công đôi việc."],
          ["A", "一方で、使いすぎに気づきにくくなったり、停電や通信障害のときに困るという欠点もあるね。", "いっぽうで、つかいすぎにきづきにくくなったり、ていでんやつうしんしょうがいのときにこまるというけってんもあるね。", "Mặt khác cũng có nhược điểm là khó kiểm soát việc tiêu quá tay, hay gặp rắc rối khi mất điện, mất mạng."],
          ["B", "だからこそ、普段はスマホ決済を使いつつ、念のため少しは現金も持ち歩くのが一番安心だね。", "だからこそ、ふだんはスマホけっさいをつかいつつ、ねんのためすこしはげんきんももちあるくのがいちばんあんしんだね。", "Chính vì thế, thường ngày dùng thanh toán điện thoại nhưng phòng hờ mang thêm chút tiền mặt là yên tâm nhất."]
        ]
      },
      {
        id: "sh_n3_16",
        title: "Bài 16 (N3 - Shadowing Trung cấp): Đánh giá & Rút kinh nghiệm sau sự kiện",
        lines: [
          ["司会", "本日は先日の交流イベントについて、良かった点と改善点を振り返りましょう。", "ほんじつはせんじつのこうりゅうイベントについて、よかったてんとかいぜんてんをふりかえりましょう。", "Hôm nay chúng ta hãy cùng nhìn lại những điểm tốt và điểm cần cải thiện của sự kiện giao lưu hôm trước."],
          ["メンバーA", "予想を上回る参加者が集まり、アンケートでも『とても楽しかった』という評価が九割を超えました。", "よそうをうわまわるさんかしゃがあつまり、アンケートでも『とてもたのしかった』というひょうかがきゅうわりをこえました。", "Số người tham gia vượt dự kiến, và trong khảo sát có trên 90% đánh giá 'Rất vui'."],
          ["メンバーB", "ただ、受付がかなり混雑してしまったので、次回は事前登録制を導入するべきだと思います。", "ただ、うけつけがかなりこんざつしてしまったので、じかいはじぜんとうろくせいをどうにゅうするべきだとおもいます。", "Tuy nhiên khâu đón tiếp khá ùn tắc, nên lần tới em nghĩ nên áp dụng hình thức đăng ký trước."],
          ["司会", "的確な意見だね。今回の経験を活かして、次はさらに満足度の高い企画に仕上げていこう。", "てきかくなけんだね。こんかいのけいけんをいかして、つぎはさらにまんぞくどのたかいきかくにしあげていこう。", "Ý kiến rất trúng đích đấy. Ta hãy phát huy kinh nghiệm lần này để lần tới tạo ra chương trình hài lòng hơn nữa."]
        ]
      }
    ]
  };

  // Chuyển mảng compact sang format object chuẩn của LazyNihon
  ['dlg_n5', 'dlg_n4', 'dlg_n3'].forEach((k) => {
    (CURRICULUM_SHADOWING[k] || []).forEach((d) => {
      EXTRA_SHADOWING[k].push({
        id: d.id,
        title: d.title,
        lines: d.lines.map(([speaker, jp, reading, vi]) => ({ speaker, jp, reading, vi }))
      });
    });
  });

  // +18 ĐOẠN VĂN ĐỌC HIỂU CHUẨN GIÁO TRÌNH (N5: +6, N4: +6, N3: +6)
  const CURRICULUM_READINGS = [
    // ==================== N5 BỔ SUNG (6 BÀI: read_n5_6 .. read_n5_11) ====================
    {
      id: "read_n5_6",
      level: "N5",
      topic: "Minna no Nihongo I",
      title: "Kỳ nghỉ hè của anh Miller (ミラーさんの夏休み)",
      sentences: [
        ["私は先週の夏休みに、友達と北海道へ旅行に行きました。", "わたしはせんしゅうのなつやすみに、ともだちとほっかいどうへりょこうにいきました。", "Kỳ nghỉ hè tuần trước tôi đã đi du lịch Hokkaido cùng bạn."],
        ["東京から飛行機で一時間半ぐらいかかりました。", "とうきょうからひこうきでいちじかんはんぐらいかかりました。", "Đi máy bay từ Tokyo mất khoảng 1 tiếng rưỡi."],
        ["北海道は東京よりずっと涼しくて、食べ物がとても美味しかったです。", "ほっかいどうはとうきょうよりずっとすずしくて、たべものがとてもおいしかったです。", "Hokkaido mát hơn Tokyo nhiều và đồ ăn cực kỳ ngon."],
        ["私たちはレンタカーを借りて、綺麗な花の畑や広い海を見に行きました。", "わたしたちはレンタカーをかりて、きれいなはなのはたけやひろうみをみにいきました。", "Chúng tôi thuê xe tự lái đi ngắm cánh đồng hoa đẹp và biển rộng."],
        ["お土産に有名な白いチョコレートをたくさん買いました。", "おみやげにゆうめいなしろいチョコレートをたくさんかいました。", "Tôi đã mua thật nhiều sô-cô-la trắng nổi tiếng làm quà lưu niệm."]
      ],
      vocab: [["夏休み (なつやすみ)", "Kỳ nghỉ hè"], ["ずっと", "Hơn hẳn"], ["レンタカー", "Xe ô tô thuê tự lái"], ["お土産 (おみやげ)", "Quà lưu niệm"]],
      questions: [
        ["この人はどうやって北海道へ行きましたか。", ["新幹線で行きました。", "飛行機で行きました。", "船で行きました。", "バスで行きました。"], 1, "Câu 2 viết rõ: 「東京から飛行機で一時間半ぐらいかかりました。」"],
        ["北海道はどうでしたか。", ["東京より暑かったですが、綺麗でした。", "東京より涼しくて、食べ物が美味しかったです。", "雨が多くて大変でした。", "食べ物がとても高かったです。"], 1, "Câu 3: 「北海道は東京よりずっと涼しくて、食べ物がとても美味しかったです。」"]
      ]
    },
    {
      id: "read_n5_7",
      level: "N5",
      topic: "Irodori A1 — Thực đơn",
      title: "Quán cà ri gần nhà ga (駅の近くのカレー屋)",
      sentences: [
        ["駅の北口から歩いて三分のところに、小さいカレー屋があります。", "えきのきたぐちからあるいてさんぷんのところに、ちいさいカレーやがあります。", "Cách cửa Bắc nhà ga 3 phút đi bộ có một quán cà ri nhỏ."],
        ["この店のカレーは辛くて美味しいですから、昼休みはいつも会社員でいっぱいです。", "このみせのカレーはからくておいしいですから、ひるやすみはいつもかいしゃいんでいっぱいです。", "Cà ri quán này vừa cay vừa ngon nên giờ nghỉ trưa lúc nào cũng chật kín nhân viên công ty."],
        ["ランチセットは七百円で、カレーとサラダと飲み物がついています。", "ランチセットはななひゃくえんで、カレーとサラダとのみものがついています。", "Suất ăn trưa giá 700 yên, bao gồm cà ri, salad và đồ uống."],
        ["辛い食べ物が苦手な人には、甘い野菜カレーもあります。", "からいたべものがにがてなひとには、あまいやさいカレーもあります。", "Với người không ăn được cay thì cũng có cà ri rau củ vị ngọt."],
        ["お店は毎週月曜日がお休みです。", "おみせはまいしゅうげつようびがおやすみです。", "Quán nghỉ vào thứ Hai hàng tuần."]
      ],
      vocab: [["北口 (きたぐち)", "Cửa Bắc (nhà ga)"], ["いっぱい", "Chật kín, đầy"], ["苦手 (にがて)", "Kém, không chịu được"], ["お休み", "Ngày nghỉ"]],
      questions: [
        ["ランチセットに入っていないものはどれですか。", ["カレー", "サラダ", "飲み物", "アイスクリーム"], 3, "Suất trưa chỉ gồm cà ri, salad và đồ uống (カレーとサラダと飲み物)."],
        ["この店はいつ休みですか。", ["毎日開いています。", "月曜日です。", "日曜日です。", "土曜日です。"], 1, "Câu cuối: 「お店は毎週月曜日がお休みです。」"]
      ]
    },
    {
      id: "read_n5_8",
      level: "N5",
      topic: "Đề mẫu JLPT N5",
      title: "Ghi chú của mẹ để trên bàn (お母さんのメモ)",
      sentences: [
        ["ケンジへ。お母さんは今からおばあちゃんの家へ行きます。", "ケンジへ。おかあさんはいまからおばあちゃんのいえへいきます。", "Gửi Kenji. Bây giờ mẹ sang nhà bà đây."],
        ["夕方六時ごろに帰ります。", "ゆうがたろくじごろにかえります。", "Tầm 6 giờ chiều tối mẹ sẽ về."],
        ["テーブルの上にりんごとお菓子が置いてありますから、食べてもいいですよ。", "テーブルのうえにりんごとおかしがおいてありますから、たべてもいいですよ。", "Trên bàn có để sẵn táo và bánh kẹo, con ăn cũng được nhé."],
        ["でも、冷蔵庫の中にある大きいケーキは食べないでください。", "でも、れいぞうこのなかにあるおおきいケーキはたべないでください。", "Nhưng chiếc bánh kem to trong tủ lạnh thì đừng ăn nhé."],
        ["今日はお父さんの誕生日ですから、夜みんなで一緒に食べましょう。", "きょうはおとうさんのたんじょうびですから、よるみんなでいっしょにたべましょう。", "Hôm nay là sinh nhật bố nên tối cả nhà cùng ăn chung nhé."]
      ],
      vocab: [["置いてあります", "Có đặt sẵn"], ["～てもいいです", "Được phép làm V"], ["～ないでください", "Xin đừng làm V"], ["誕生日 (たんじょうび)", "Sinh nhật"]],
      questions: [
        ["ケンジさんが今食べてもいいものはどれですか。", ["冷蔵庫のケーキ", "テーブルのりんごとケーキ", "テーブルのりんごとお菓子", "何も食べてはいけません"], 2, "Mẹ dặn được ăn táo và bánh kẹo trên bàn, không được ăn bánh kem trong tủ lạnh."],
        ["どうして大きいケーキを食べてはいけませんか。", ["古いケーキだから", "夜、お父さんの誕生日を祝ってみんなで食べるから", "おばあちゃんが食べるから", "ケンジさんはケーキが嫌いだから"], 1, "Hôm nay là sinh nhật bố nên tối cả nhà cùng ăn."]
      ]
    },
    {
      id: "read_n5_9",
      level: "N5",
      topic: "Đời sống Nhật Bản",
      title: "Thú cưng của gia đình tôi (私のペット・ポチ)",
      sentences: [
        ["私の家には白い犬が一匹います。名前はポチです。", "わたしのいえにはしろいいぬがいっぴきいます。なまえはポチです。", "Nhà tôi có một chú chó màu trắng. Tên nó là Pochi."],
        ["ポチは三歳で、とても元気な犬です。", "ポチはさんさいで、とてもげんきないぬです。", "Pochi 3 tuổi và là chú chó rất năng động."],
        ["毎朝、学校へ行く前に、私はポチと二十分ぐらい公園を散歩します。", "まいあさ、がっこうへいくまえに、わたしはポチとにじゅっぷんぐらいこうえんをさんぽします。", "Mỗi sáng trước khi đi học, tôi dắt Pochi đi dạo công viên khoảng 20 phút."],
        ["ポチはボールで遊ぶのが大好きですが、お風呂に入るのは嫌いです。", "ポチはボールであそぶのがだいすきですが、おふろにはいるのはきらいです。", "Pochi rất thích chơi bóng nhưng lại ghét tắm bồn."],
        ["私がうちへ帰ると、ポチはいつも玄関まで走って迎えに来ます。", "わたしがうちへかえると、ポチはいつもげんかんまではしってむかえにきます。", "Mỗi khi tôi về nhà, Pochi luôn chạy ra tận cửa đón."]
      ],
      vocab: [["一匹 (いっぴき)", "Một con (động vật nhỏ)"], ["散歩する (さんぽする)", "Đi dạo"], ["玄関 (げんかん)", "Lối vào cửa chính"], ["迎えに来る", "Ra đón"]],
      questions: [
        ["この人はいつポチと散歩しますか。", ["毎朝、学校へ行く前", "昼休みのあと", "夕方、晩ごはんのあと", "日曜日だけ"], 0, "Câu 3: 「毎朝、学校へ行く前に、私はポチと二十分ぐらい公園を散歩します。」"],
        ["ポチが嫌いなことは何ですか。", ["公園を歩くこと", "ボールで遊ぶこと", "お風呂に入ること", "玄関まで走ること"], 2, "Câu 4: 「お風呂に入るのは嫌いです。」"]
      ]
    },
    {
      id: "read_n5_10",
      level: "N5",
      topic: "Minna no Nihongo I",
      title: "Bữa tiệc sinh nhật bất ngờ (楽しい誕生日パーティー)",
      sentences: [
        ["昨日の夜、友達の家で誕生日パーティーがありました。", "きのうのよる、ともだちのいえでたんじょうびパーティーがありました。", "Tối hôm qua đã có tiệc sinh nhật ở nhà bạn tôi."],
        ["私もプレゼントの花とケーキを持って行きました。", "わたしもプレゼントのはなとケーキをもっていきました。", "Tôi cũng mang theo hoa và bánh kem làm quà tặng."],
        ["みんなで美味しい料理を食べたり、ギターを弾いて歌ったりしました。", "みんなでおいしいりょうりをたべたり、ギターをひいてうたったりしました。", "Cả nhóm cùng ăn món ngon, đánh guitar và hát hò."],
        ["友達はとても喜んでくれて、たくさん写真を撮りました。", "ともだちはとてもよろこんでくれて、たくさんしゃしんをとりました。", "Bạn tôi đã rất vui và chúng tôi chụp rất nhiều ảnh."],
        ["パーティーは十時に終わりましたが、とても楽しい思い出になりました。", "パーティーはじゅうじにおわりましたが、とてもたのしいおもいでになりました。", "Bữa tiệc kết thúc lúc 10 giờ và trở thành một kỷ niệm thật vui."]
      ],
      vocab: [["持って行く (もっていく)", "Mang theo đi"], ["～たり～たりする", "Làm lúc thì... lúc thì..."], ["喜ぶ (よろこぶ)", "Vui mừng"], ["思い出 (おもいで)", "Kỷ niệm"]],
      questions: [
        ["この人はパーティーに何を持って行きましたか。", ["ギターと写真", "花とケーキ", "料理と飲み物", "本と時計"], 1, "Câu 2 viết rõ: 「プレゼントの花とケーキを持って行きました。」"],
        ["パーティーは何時に終わりましたか。", ["八時", "九時", "十時", "十一時"], 2, "Câu cuối: 「パーティーは十時に終わりました」."]
      ]
    },
    {
      id: "read_n5_11",
      level: "N5",
      topic: "Irodori A1 — Giao thông",
      title: "Cách đi xe buýt ở Nhật (日本のバスの乗り方)",
      sentences: [
        ["日本のバスは、町によって乗り方が少し違います。", "にほんのバスは、まちによってのりかたがすこしちがいます。", "Xe buýt ở Nhật tùy từng thành phố mà cách lên xe hơi khác nhau."],
        ["京都のバスは後ろのドアから乗って、前のドアから降ります。", "きょうとのバスはうしろのドアからのって、まえのドアからおります。", "Xe buýt ở Kyoto lên từ cửa sau và xuống ở cửa trước."],
        ["降りたいバス停の名前が聞こえたら、近くにあるボタンを押します。", "おりたいバスていのなまえがきこえたら、ちかくにあるボタンをおします。", "Khi nghe tên trạm muốn xuống, hãy bấm chiếc nút ở gần chỗ ngồi."],
        ["お金は降りるときに運転手さんの横にある箱に入れます。", "おかねはおりるときにうんてんしゅさんのよこにあるはこにいれます。", "Tiền vé sẽ bỏ vào thùng cạnh bác tài xế khi xuống xe."],
        ["ICカードを使うと、小銭がなくても簡単に払えてとても便利です。", "アイシーカードをつかうと、こぜにがなくてもかんたんにはらえてとてもべんりです。", "Nếu dùng thẻ IC thì dù không có tiền lẻ vẫn trả dễ dàng rất tiện lợi."]
      ],
      vocab: [["～によって", "Tùy theo..."], ["バス停 (バスてい)", "Trạm xe buýt"], ["小銭 (こぜに)", "Tiền lẻ, tiền xu"], ["簡単 (かんたん)", "Đơn giản"]],
      questions: [
        ["京都のバスはどこから乗りますか。", ["前のドアから乗ります。", "後ろのドアから乗ります。", "真ん中のドアから乗ります。", "どちらからでも乗れます。"], 1, "Câu 2: 「京都のバスは後ろのドアから乗って、前のドアから降ります。」"],
        ["どうしてICカードが便利ですか。", ["バス代が無料になるから", "小銭がなくても簡単に払えるから", "ボタンを押さなくていいから", "必ず座れるから"], 1, "Câu cuối giải thích: vì dù không có tiền lẻ vẫn thanh toán dễ dàng."]
      ]
    },

    // ==================== N4 BỔ SUNG (6 BÀI: read_n4_6 .. read_n4_11) ====================
    {
      id: "read_n4_6",
      level: "N4",
      topic: "Minna no Nihongo II",
      title: "Kế hoạch thi đỗ JLPT của tôi (日本語能力試験への挑戦)",
      sentences: [
        ["私は今年の十二月に、日本語能力試験のN4を受けることにしました。", "わたしはことしのじゅうにがつに、にほんごのうりょくしけんのエヌよんをうけることにしました。", "Tôi đã quyết định tháng 12 năm nay sẽ dự thi kỳ thi Năng lực tiếng Nhật N4."],
        ["去年N5に合格したときは嬉しかったですが、N4は漢字も文法もずっと増えます。", "きょねんエヌごにごうかくしたときはうれしかったですが、エヌよんはかんじもぶんぽうもずっとふえます。", "Năm ngoái đỗ N5 tôi rất vui, nhưng lên N4 thì cả chữ Hán lẫn ngữ pháp đều tăng lên nhiều."],
        ["特に敬語と自動詞・他動詞の使い分けが難しくて、よく間違えてしまいます。", "とくにけいごとじどうし・たどうしのつかいわけがむずかしくて、よくまちがえてしまいます。", "Đặc biệt là kính ngữ và cách phân biệt tự/tha động từ rất khó, tôi hay làm nhầm mất."],
        ["そこで、毎朝会社へ行く前に三十分間、フラッシュカードで復習するようにしています。", "そこで、まいあさかいしゃへいくまえにさんじゅっぷんかん、フラッシュカードでふくしゅうするようにしています。", "Vì vậy tôi cố gắng mỗi sáng trước khi đi làm dành 30 phút ôn tập bằng Flashcard."],
        ["本番まであと三か月ありますから、諦めずに続けて必ず合格したいです。", "ほんばんまであとさんかげつありますから、あきらめずにつづけてかならずごうかくしたいです。", "Còn 3 tháng nữa mới đến ngày thi thật nên tôi muốn kiên trì không bỏ cuộc để nhất định thi đỗ."]
      ],
      vocab: [["使い分け (つかいわけ)", "Phân biệt cách dùng"], ["～てしまいます", "Lỡ làm gì (tiếc nuối)"], ["～ようにしている", "Cố gắng duy trì thói quen"], ["本番 (ほんばん)", "Kỳ thi thật"]],
      questions: [
        ["この人がN4の勉強で特に難しいと感じているのは何ですか。", ["ひらがなを書くこと", "敬語と自動詞・他動詞の使い分け", "挨拶を覚えること", "試験会場へ行くこと"], 1, "Câu 3 nêu rõ: 「特に敬語と自動詞・他動詞の使い分けが難しくて」."],
        ["この人は合格のために毎日何をしていますか。", ["毎晩三時間テレビを見ている", "毎朝会社へ行く前に三十分フラッシュカードで復習している", "仕事を休んで勉強している", "日本人の友達とだけ話している"], 1, "Câu 4: 「毎朝会社へ行く前に三十分間、フラッシュカードで復習するようにしています。」"]
      ]
    },
    {
      id: "read_n4_7",
      level: "N4",
      topic: "Văn hóa Nhật Bản",
      title: "Sự kỳ diệu của máy bán hàng tự động ở Nhật (日本の自動販売機)",
      sentences: [
        ["日本の町を歩いていると、あちこちに自動販売機があることに気がつきます。", "にほんのまちをあるいていると、あちこちにじどうはんばいきがあることにきがつきます。", "Khi đi dạo trên phố ở Nhật, bạn sẽ nhận ra khắp nơi đều có máy bán hàng tự động."],
        ["飲み物だけでなく、アイスクリームや温かいスープ、さらにはラーメンまで買える機械もあります。", "のみものだけでなく、アイスクリームやあたたかいスープ、さらにはラーメンまでかえるきかいもあります。", "Không chỉ đồ uống, còn có máy mua được cả kem, súp nóng, thậm chí cả mì Ramen nữa."],
        ["冬になると青い表示の冷たい飲み物が減り、赤い表示の温かい飲み物が増えます。", "ふゆになるとあおいひょうじのつめたいのみものがへり、あかいひょうじのあたたかいのみものがふえます。", "Đến mùa đông đồ uống lạnh nhãn xanh giảm đi và đồ uống nóng nhãn đỏ tăng lên."],
        ["これほど多くの機械が屋外に置かれているのは、日本の治安が良く故障も少ないからだそうです。", "これほどおおくのきかいがおくがいにおかれているのは、にほんのちあんがよくこしょうもすくないからだそうです。", "Nghe nói có nhiều máy đặt ngoài trời đến vậy là nhờ an ninh Nhật tốt và máy cũng ít hỏng."],
        ["最近では、災害で停電したときに無料で飲み物を取り出せる機械も増えています。", "さいきんでは、さいがいでていでんしたときにむりょうでのみものをとりだせるきかいもふえています。", "Gần đây máy cho phép lấy đồ uống miễn phí khi mất điện do thiên tai cũng đang tăng lên."]
      ],
      vocab: [["気がつく (きがつく)", "Nhận ra"], ["治安 (ちあん)", "An ninh trật tự"], ["～だそうです", "Nghe nói là..."], ["取り出す (とりだす)", "Lấy ra"]],
      questions: [
        ["日本の自動販売機で、赤い表示は何を意味していますか。", ["売り切れの飲み物", "温かい飲み物", "冷たい飲み物", "辛い飲み物"], 1, "Câu 3: 「赤い表示の温かい飲み物が増えます。」 (Nhãn đỏ là đồ uống nóng)."],
        ["災害で停電したとき、最近の自動販売機にはどんな便利な機能がありますか。", ["無料で飲み物を取り出せる", "携帯電話を買える", "音楽が流れる", "自動で警察を呼ぶ"], 0, "Câu cuối: khi thiên tai mất điện có thể lấy đồ uống miễn phí."]
      ]
    },
    {
      id: "read_n4_8",
      level: "N4",
      topic: "Irodori A2 — Công việc",
      title: "Thông báo tiệc chào đón nhân viên mới (歓迎会のお知らせ)",
      sentences: [
        ["設計部の皆様へ。今月から新しく二名のメンバーが私たちのチームに入りました。", "せっけいぶのみなさまへ。こんげつからあたらしくにめいのメンバーがわたしたちのチームにはいりました。", "Gửi toàn thể phòng Thiết kế. Từ tháng này có 2 thành viên mới gia nhập nhóm chúng ta."],
        ["つきましては、来週の金曜日の夜七時から、駅前のレストランで歓迎会を開きたいと思います。", "つきましては、らいしゅうのきんようびのよるしちじから、えきまえのレストランでかんげいかいをひらきたいとおもいます。", "Do đó, chúng tôi dự định tổ chức tiệc chào đón từ 7 giờ tối thứ Sáu tuần sau tại nhà hàng trước ga."],
        ["会費は一人四千円ですが、新入社員の二人は無料です。", "かいひはひとりよんせんえんですが、しんにゅうしゃいんのふたりはむりょうです。", "Phí tham dự mỗi người 4.000 yên, riêng hai nhân viên mới được miễn phí."],
        ["参加できるかどうか、今週の水曜日までに幹事の田中までメールで知らせてください。", "さんかできるかどうか、こんしゅうのすいようびまでにかんじのたなかまでメールでしらせてください。", "Có tham gia được hay không, hãy báo qua email cho người phụ trách Tanaka trước thứ Tư tuần này."],
        ["アレルギーや食べられないものがある人も、あわせて教えてください。", "アレルギーやたべられないものがあるひとも、あわせておしえてください。", "Ai bị dị ứng hoặc có món không ăn được cũng hãy báo kèm theo nhé."]
      ],
      vocab: [["歓迎会 (かんげいかい)", "Tiệc chào đón"], ["会費 (かいひ)", "Phí tham dự"], ["～かどうか", "Có... hay không"], ["幹事 (かんじ)", "Người đứng ra tổ chức"]],
      questions: [
        ["参加の返事はいつまでに誰に送らなければなりませんか。", ["来週の金曜日までに部長へ", "今週の水曜日までに田中さんへ", "当日レストランの店員へ", "返事を送らなくてもいい"], 1, "Câu 4: 「今週の水曜日までに幹事の田中までメールで知らせてください。」"],
        ["歓迎会のお金について正しいのはどれですか。", ["全員四千円払う", "新入社員だけ四千円払う", "新入社員の二人は払わなくていい", "会社が全員分を払う"], 2, "Câu 3 nêu rõ: hai nhân viên mới được miễn phí (無料です)."]
      ]
    },
    {
      id: "read_n4_9",
      level: "N4",
      topic: "NHK News Web Easy",
      title: "Chuyến tàu ngắm hoa anh đào mùa xuân (桜を見る特別電車)",
      sentences: [
        ["京都の鉄道会社は、今年も春に合わせて特別な電車を走らせることにしました。", "きょうとのてつどうがいしゃは、ことしもはるにあわせてとくべつなでんしゃをはしらせることにしました。", "Công ty đường sắt Kyoto năm nay lại quyết định cho chạy chuyến tàu đặc biệt nhân dịp mùa xuân."],
        ["この電車は、線路の両側に桜の木が並ぶ有名な場所を通ります。", "このでんしゃは、せんろのりょうがわにさくらのきがならぶゆうめいなばしょをとおります。", "Chuyến tàu này đi qua địa điểm nổi tiếng có hàng cây anh đào mọc dọc hai bên đường ray."],
        ["乗客がゆっくり景色を楽しめるように、そこを通るときはスピードを落として走ります。", "じょうきゃくがゆっくりけしきをたのしめるように、そこをとるときはスピードをおとしてはしります。", "Để hành khách thong thả thưởng ngoạn cảnh đẹp, khi đi qua đó tàu sẽ giảm tốc độ."],
        ["また、夜には桜がライトアップされるため、昼とは違った美しい景色が見られるそうです。", "また、よるにはさくらがライトアップされるため、ひるとはちがったうつくしいけしきがみられるそうです。", "Ngoài ra buổi tối hoa anh đào còn được thắp đèn chiếu sáng nên nghe nói ngắm được khung cảnh đẹp khác hẳn ban ngày."],
        ["予約はインターネットで受け付けていて、すでに週末の席はほとんど埋まっています。", "よやくはインターネットでうけつけていて、すでにしゅうまつのせきはほとんどまっています。", "Việc đặt vé nhận qua Internet và ghế ngồi cuối tuần gần như đã kín hết rồi."]
      ],
      vocab: [["線路 (せんろ)", "Đường ray tàu hỏa"], ["スピードを落とす", "Giảm tốc độ"], ["ライトアップ", "Thắp đèn chiếu sáng ban đêm"], ["埋まる (うまる)", "Kín chỗ, hết chỗ"]],
      questions: [
        ["どうして電車は桜が並ぶ場所でスピードを落としますか。", ["線路が壊れているから", "乗客がゆっくり景色を楽しめるようにするため", "夜で前が見えないから", "駅がすぐ近くにあるから"], 1, "Câu 3: 「乗客がゆっくり景色を楽しめるように、スピードを落として走ります。」"],
        ["予約の状況について正しいのはどれですか。", ["週末の席はほとんど埋まっている", "電話でしか予約できない", "今年はもう終わってしまった", "誰も予約していない"], 0, "Câu cuối: 「すでに週末の席はほとんど埋まっています。」"]
      ]
    },
    {
      id: "read_n4_10",
      level: "N4",
      topic: "Speed Master N4",
      title: "Bí quyết chọn đôi giày chạy bộ (ランニングシューズの選び方)",
      sentences: [
        ["最近、健康のためにジョギングを始める人が増えています。", "さいきん、けんこうのためにジョギングをはじめるひとがふえています。", "Gần đây số người bắt đầu chạy bộ vì sức khỏe đang tăng lên."],
        ["楽しく続けるためには、自分の足に合った靴を選ぶことが何より大切です。", "たのしくつづけるためには、じぶんのあしにあったくつをえらぶことがなによりたいせつです。", "Để duy trì vui vẻ thì việc chọn đôi giày vừa chân mình là quan trọng hơn hết."],
        ["デザインだけで選ぶと、走っているうちに足が痛くなったり怪我をしたりすることがあります。", "デザインだけでえらぶと、はしっているうちにあしがいたくなったりけがをしたりすることがあります。", "Nếu chỉ chọn theo kiểu dáng thì trong lúc chạy có thể bị đau chân hoặc chấn thương."],
        ["靴を買いに行くなら、足が少しむくんでいる夕方ごろに行くのがいいと言われています。", "くつをかいにいくなら、あしがすこしむくんでいるゆうがたごろにいくのがいいといわれています。", "Người ta khuyên rằng nếu đi mua giày thì nên đi vào tầm chiều tối khi chân hơi sưng nhẹ."],
        ["店では必ず両足を履いてみて、少し歩いて確かめてから買いましょう。", "みせではかならずりょうあしをはいてみて、すこしあるいてたしかめてからかいましょう。", "Ở cửa hàng nhất định hãy xỏ thử cả hai chân, đi lại một chút kiểm tra chắc chắn rồi mới mua nhé."]
      ],
      vocab: [["～に合う (あう)", "Hợp với, vừa với"], ["怪我 (けが)", "Chấn thương"], ["むくむ", "Bị sưng nhẹ/phù chân"], ["確かめる (たしかめる)", "Kiểm tra xác nhận"]],
      questions: [
        ["デザインだけで靴を選ぶと、どんな問題が起きるかもしれませんか。", ["靴がすぐ汚れる", "足が痛くなったり怪我をしたりする", "速く走れすぎる", "値段が高すぎる"], 1, "Câu 3: 「足が痛くなったり怪我をしたりすることがあります。」"],
        ["靴を買いに行くのに一番良いとされている時間帯はいつですか。", ["朝起きたすぐ後", "昼ごはんの前", "夕方ごろ", "夜中"], 2, "Câu 4: 「夕方ごろに行くのがいいと言われています。」"]
      ]
    },
    {
      id: "read_n4_11",
      level: "N4",
      topic: "Đề mẫu JLPT N4",
      title: "Trải nghiệm trồng rau ngoài ban công (ベランダ菜園の楽しみ)",
      sentences: [
        ["今年の春、アパートの狭いベランダでミニトマトを育ててみることにしました。", "ことしのはる、アパートのせまいベランダでミニトマトをそだててみることにしました。", "Mùa xuân năm nay tôi quyết định thử trồng cà chua bi ở ban công nhỏ của căn hộ."],
        ["最初は枯らしてしまうのではないかと心配でしたが、毎朝欠かさず水をやりました。", "さいしょはからしてしまうのではないかしんぱいでしたが、まいあさかさずみずをやりました。", "Ban đầu tôi lo sợ lỡ làm cây héo chết, nhưng sáng nào tôi cũng tưới nước không sót ngày nào."],
        ["一か月ほど経つと黄色い小さな花が咲き、やがて緑色の実がたくさんなりました。", "いっかげつほどたつときいろいちいさなはながさき、やがてみどりいろのみがたくさんなりました。", "Khoảng 1 tháng trôi qua thì hoa nhỏ màu vàng nở, rồi chẳng bao lâu kết rất nhiều quả xanh."],
        ["先週ついに真っ赤に熟したトマトを収穫してサラダに入れて食べました。", "せんしゅうついにまっかにじゅくしたトマトをしゅうかくしてサラダにいれてたべました。", "Tuần trước cuối cùng tôi đã thu hoạch cà chua chín đỏ mọng để làm salad ăn."],
        ["スーパーで買うものよりずっと甘く感じられて、育てる楽しさを知りました。", "スーパーでかうものよりずっとあまくかんじられて、そだてるたのしさをしりました。", "Cảm giác ngọt hơn hẳn mua ở siêu thị, và tôi đã hiểu được niềm vui của việc trồng trọt."]
      ],
      vocab: [["育てる (そだてる)", "Trồng trọt, nuôi dưỡng"], ["枯らす (からす)", "Làm héo chết (cây)"], ["欠かさず (かかさず)", "Không bỏ sót ngày nào"], ["収穫する (しゅうかくする)", "Thu hoạch"]],
      questions: [
        ["この人は最初、どんなことを心配していましたか。", ["トマトが高すぎること", "枯らしてしまうのではないかということ", "虫がたくさん来ること", "ベランダが広すぎること"], 1, "Câu 2: 「最初は枯らしてしまうのではないかと心配でしたが」."],
        ["自分で育てたトマトを食べて、どう感じましたか。", ["少し酸っぱかった", "スーパーで買うものよりずっと甘く感じられた", "硬くて食べられなかった", "二度と育てたくないと思った"], 1, "Câu cuối: 「スーパーで買うものよりずっと甘く感じられて」."]
      ]
    },

    // ==================== N3 BỔ SUNG (6 BÀI: read_n3_6 .. read_n3_11) ====================
    {
      id: "read_n3_6",
      level: "N3",
      topic: "Shinkanzen Master N3",
      title: "Ý nghĩa của việc ghi chép bằng tay (手で書くことの意味)",
      sentences: [
        ["パソコンやスマートフォンが普及した現在、ノートにペンで文字を書く機会は減る一方である。", "パソコンやスマートフォンがふきゅうしたげんざい、ノートにペンでもじをかくきかいはへるいっぽうである。", "Hiện nay khi máy tính và điện thoại đã phổ biến, cơ hội viết chữ bằng bút vào vở ngày càng giảm mạnh."],
        ["キーボードを使えば速く綺麗に記録できるため、手書きは非効率的だと考える人も少なくない。", "キーボードをつかえばはやくきれいにきろくできるため、てがきはひこうりつてきだとかんがえるひともすくなくない。", "Vì dùng bàn phím có thể ghi chép nhanh và đẹp nên không ít người cho rằng viết tay kém hiệu quả."],
        ["しかし、ある研究によると、手で文字を書くと脳の広い範囲が刺激され、記憶が定着しやすくなるという。", "しかし、あるけんきゅうによると、てでもじをかくと脳のひろいはんいがしげきされ、きおくがていちゃくしやすくなるという。", "Tuy nhiên, theo một nghiên cứu, viết chữ bằng tay kích thích vùng rộng lớn của não bộ giúp ký ức dễ khắc sâu hơn."],
        ["また、頭の中の曖昧な考えを紙に書き出すことによって、論理的に整理しやすくなる利点もある。", "また、あたまのなかのあいまいなかんがえをかみにかきだすことによって、ろんりてきにせいりしやすくなるりてんもある。", "Ngoài ra, việc viết những suy nghĩ mơ hồ trong đầu ra giấy còn có ưu điểm giúp dễ sắp xếp logic hơn."],
        ["デジタル機器の便利さを活用しつつも、大切な学習や思考の場面では手書きの良さを見直したいものだ。", "デジタルききのべんりさをかつようしつつも、たいせつながくしゅうやしこうのばめんではてがきのよさをみなおしたいものだ。", "Dù tận dụng sự tiện lợi của thiết bị số, ta vẫn nên nhìn nhận lại giá trị của viết tay khi học tập và tư duy quan trọng."]
      ],
      vocab: [["～一方だ (いっぽうだ)", "Ngày càng... (một chiều)"], ["定着する (ていちゃくする)", "Gắn chặt, khắc sâu"], ["書き出す (かきだす)", "Viết ra giấy"], ["見直す (みなおす)", "Nhìn nhận lại giá trị"]],
      questions: [
        ["研究によると、手で文字を書くことにはどのような効果がありますか。", ["キーボードより速く記録できる", "脳が刺激されて記憶が定着しやすくなる", "目がまったく疲れなくなる", "英語がすぐ話せるようになる"], 1, "Câu 3: 「脳の広い範囲が刺激され、記憶が定着しやすくなるという。」"],
        ["筆者はデジタル機器と手書きについて、どのように考えていますか。", ["デジタル機器は一切使わない方がいい", "手書きは時代遅れなのでやめるべきだ", "デジタルの便利さを活かしつつ、大切な場面では手書きの良さも見直すべきだ", "紙のノートだけを使うべきだ"], 2, "Câu cuối dùng cấu trúc ～つつも (vừa tận dụng kỹ thuật số, vừa nhìn nhận lại ưu điểm viết tay)."]
      ]
    },
    {
      id: "read_n3_7",
      level: "N3",
      topic: "Soumatome Dokkai N3",
      title: "Hiện tượng giảm lãng phí thực phẩm (食品ロスを減らす工夫)",
      sentences: [
        ["まだ十分に食べられるにもかかわらず捨てられてしまう食べ物を「食品ロス」と呼ぶ。", "まだじゅうぶんにたべられるにもかかわらずすてられてしまうたべものを「しょくひんロス」とよぶ。", "Thực phẩm dù vẫn hoàn toàn ăn được nhưng bị vứt bỏ gọi là 'lãng phí thực phẩm' (Shokuhin Loss)."],
        ["日本では年間数百万トンもの食品が廃棄されており、その約半分は一般家庭から出ているという。", "にほんではねんかんすうひゃくまんトンものしょくひんがはいきされており、そのやくはんぶんはいっぱんかていからでているという。", "Ở Nhật mỗi năm có hàng triệu tấn thực phẩm bị thải bỏ, và khoảng một nửa trong số đó xuất phát từ hộ gia đình."],
        ["近年では、賞味期限が近い商品を割引価格で販売するアプリや、手前に並んだ商品から取る「てまえどり」運動が広がっている。", "きんねんでは、しょうみきげんがちかいしょうひんをわりびきかかくではんばいするアプリや、てまえにならんだしょうひんからとる「てまえどり」うんどうがひろがっている。", "Những năm gần đây, ứng dụng bán giảm giá hàng cận hạn và phong trào 'lấy hàng xếp phía trước' đang lan rộng."],
        ["私たち消費者も、買い物に行く前に冷蔵庫の中身を確認するだけで、買いすぎや食べ残しをかなり防げるはずだ。", "わたしたちしょうひしゃも、かいものにいくまえにれいぞうこのなかみをかくにんするだけで、かいすぎやたべのこしをかなりふせげるはずだ。", "Người tiêu dùng chúng ta chỉ cần kiểm tra tủ lạnh trước khi đi chợ là chắc chắn ngăn được đáng kể tình trạng mua quá tay và bỏ thừa."],
        ["一人ひとりの小さな意識の変化が、環境保護と家計の節約の両方につながるのである。", "ひとりひとりのちいさないしきのへんかが、かんきょうほごとかけいのせつやくのりょうほうにつながるのである。", "Thay đổi nhận thức nhỏ của từng người sẽ dẫn tới cả bảo vệ môi trường lẫn tiết kiệm chi tiêu gia đình."]
      ],
      vocab: [["～にもかかわらず", "Mặc dù..."], ["廃棄する (はいきする)", "Thải bỏ, vứt bỏ"], ["賞味期限 (しょうみきげん)", "Hạn sử dụng ngon nhất"], ["家計 (かけい)", "Tài chính gia đình"]],
      questions: [
        ["日本の食品ロスのうち、一般家庭から出ている割合はどのくらいですか。", ["約一割", "約半分", "ほぼ百パーセント", "ほとんど出ていない"], 1, "Câu 2: 「その約半分は一般家庭から出ているという。」"],
        ["食品ロスを減らすために、消費者が日常でできる工夫として挙げられているのはどれですか。", ["冷蔵庫を使わないこと", "買い物に行く前に冷蔵庫の中身を確認すること", "毎日外食すること", "一番奥の商品だけを買うこと"], 1, "Câu 4 nêu rõ: kiểm tra đồ trong tủ lạnh trước khi đi mua sắm."]
      ]
    },
    {
      id: "read_n3_8",
      level: "N3",
      topic: "Try! N3 — Tâm lý học",
      title: "Mối liên hệ giữa giấc ngủ và trí nhớ (睡眠と記憶の深い関係)",
      sentences: [
        ["試験の前夜になると、睡眠時間を削って一夜漬けで勉強する学生は珍しくない。", "しけんのぜんやになると、すいみんじかんをけずっていちやづけでべんきょうするがくせいはめずらしくない。", "Vào đêm trước kỳ thi, sinh viên cắt bớt giấc ngủ để học nhồi nhét thâu đêm không phải hiếm."],
        ["しかし、脳科学の観点から見ると、寝不足のまま試験に臨むのはかえって逆効果になりがちだ。", "しかし、のうかがくのかんてんからみると、ねぶそくのまましけんにのぞむのはかえってぎゃくこうかになりがちだ。", "Tuy nhiên xét từ góc độ khoa học não bộ, đi thi trong tình trạng thiếu ngủ trái lại rất dễ phản tác dụng."],
        ["人間が昼間に覚えた新しい情報は、夜ぐっすり眠っている間に脳内で整理され、長期記憶へと変換されるからである。", "にんげんがひるまにおぼえたあたらしいじょうほうは、よるぐっすりねむっているあいだにのうないでせいりされ、ちょうききおくへとへんかんされるからである。", "Bởi vì thông tin mới học ban ngày sẽ được não sắp xếp và chuyển hóa thành trí nhớ dài hạn trong lúc ngủ say ban đêm."],
        ["つまり、せっかく長時間勉強しても、十分な睡眠をとらなければ記憶が頭に残りにくいのだ。", "つまり、せっかくちょうじかんべんきょうしても、じゅうぶんなすいみんをとらなければきおくがあたまにのこりにくいのだ。", "Nói cách khác, dù cất công học nhiều giờ mà không ngủ đủ giấc thì kiến thức cũng khó đọng lại trong đầu."],
        ["効率よく実力を伸ばしたいなら、勉強時間だけでなく質の良い睡眠もしっかり確保するべきである。", "こうりつよくじつりょくをのばしたいなら、べんきょうじかんだけでなくしつのよいすいみんもしっかりかくほするべきである。", "Nếu muốn nâng cao thực lực hiệu quả, không chỉ thời gian học mà giấc ngủ chất lượng cũng cần được đảm bảo."]
      ],
      vocab: [["削る (けずる)", "Cắt bớt, gọt"], ["一夜漬け (いちやづけ)", "Học tủ / Học nhồi 1 đêm"], ["逆効果 (ぎゃくこうか)", "Phản tác dụng"], ["確保する (かくほする)", "Đảm bảo, giữ chắc"]],
      questions: [
        ["昼間に覚えた新しい情報は、いつ長期記憶に変換されますか。", ["朝ごはんを食べているとき", "夜ぐっすり眠っている間", "試験を受けている最中", "歩いているとき"], 1, "Câu 3: 「夜ぐっすり眠っている間に脳内で整理され、長期記憶へと変換される」."],
        ["この文章で筆者が最も伝えたいことは何ですか。", ["試験の前夜は徹夜して勉強した方がいい", "効率よく記憶を定着させるには質の良い睡眠を確保すべきだ", "勉強時間は短ければ短いほどいい", "昼寝をすれば夜は寝なくてもいい"], 1, "Câu kết khẳng định cần đảm bảo cả giấc ngủ chất lượng để phát triển thực lực hiệu quả."]
      ]
    },
    {
      id: "read_n3_9",
      level: "N3",
      topic: "Business Email N3",
      title: "Email báo đổi lịch họp công việc (会議日程変更のご連絡)",
      sentences: [
        ["関係各位。いつも業務にご協力いただき、ありがとうございます。", "かんけいかくい。いつもぎょうむにごきょうりょくいただき、ありがとうございます。", "Kính gửi các anh chị liên quan. Cảm ơn mọi người luôn hợp tác trong công việc."],
        ["今週木曜日の午後二時から予定しておりました新プロジェクトの打ち合わせですが、急な取引先訪問が入ったため、日程を変更させていただきたく存じます。", "こんしゅうもくようびのごごにじからよていしておりましたしんプロジェクトのうちあわせですが、きゅうなとりひきさきほうもんがはいったため、にっていをおへんこうさせていただきたくぞんじます。", "Về cuộc họp dự án mới dự kiến từ 2 giờ chiều thứ Năm tuần này, do có lịch thăm đối tác đột xuất nên tôi xin phép được thay đổi lịch trình."],
        ["つきましては、翌日金曜日の午前十時より、第三会議室にて開催いたします。", "つきましては、よくじつきんようびのごぜんじゅうじより、だいさんかいぎしつにてかいさいいたします。", "Theo đó, cuộc họp sẽ được tổ chức từ 10 giờ sáng hôm sau (thứ Sáu) tại phòng họp số 3."],
        ["なお、当日使用する資料はすでに共有フォルダに保存してありますので、会議の前にあらかじめ目を通しておいてください。", "なお、とうじつしようするしりょうはすでにきょうゆうフォルダにほぞんしてありますので、かいぎのまえにあらかじめめをとおしておいてください。", "Lưu ý thêm, tài liệu dùng hôm đó đã lưu sẵn trong thư mục chung, xin vui lòng xem qua trước giờ họp."],
        ["ご都合が悪い方は、本日夕方五時までに私までご連絡ください。よろしくお願いいたします。", "ごつごうがわるいかたは、ほんじつゆうがたごじまでにわたくしまでごれんらくください。よろしくおねがいいたします。", "Ai không tiện lịch xin hãy liên hệ tôi trước 5 giờ chiều hôm nay. Trân trọng cảm ơn."]
      ],
      vocab: [["関係各位 (かんけいかくい)", "Kính gửi các bên liên quan"], ["つきましては", "Do đó, theo đó (email công sở)"], ["目を通す (めをとおす)", "Đọc lướt qua, xem qua"], ["あらかじめ", "Sẵn từ trước"]],
      questions: [
        ["新しい会議の日時はいつになりましたか。", ["今週木曜日の午後二時", "今週金曜日の午前十時", "来週月曜日の午前十時", "本日夕方五時"], 1, "Câu 3: chuyển sang 10 giờ sáng hôm sau, tức thứ Sáu tuần này (翌日金曜日の午前十時)."],
        ["参加者が会議の前にしておくべきことは何ですか。", ["取引先へ電話をかけること", "共有フォルダの資料にあらかじめ目を通しておくこと", "会議室を予約し直すこと", "全員が必ず返信すること"], 1, "Câu 4: 「会議の前にあらかじめ目を通しておいてください。」"]
      ]
    },
    {
      id: "read_n3_10",
      level: "N3",
      topic: "NHK News Web Easy",
      title: "Hiệu sách kết hợp không gian quán cà phê (カフェ併設の本屋が人気)",
      sentences: [
        ["近年、電子書籍やネット通販の普及に伴い、街の小さな本屋が閉店するケースが増えている。", "きんねん、でんししょせきやネットつうはんのふきゅうにともない、まちのちいさなほんやがへいてんするケースがふえている。", "Những năm gần đây cùng với sự phổ biến của sách điện tử và mua hàng online, các hiệu sách nhỏ trong phố đóng cửa ngày càng nhiều."],
        ["そうした厳しい状況の中で、店内にカフェを併設した新しいスタイルの書店が注目を集めている。", "そうしたきびしいじょうきょうのなかで、てんないにカフェをへいせつしたあたらしいスタイルのしょてんがちゅうもくをあつめている。", "Trong bối cảnh khắc nghiệt đó, mô hình hiệu sách mới kết hợp quán cà phê bên trong đang thu hút sự chú ý."],
        ["客は購入前の本を席へ持ち込み、温かいコーヒーを飲みながらゆっくり試し読みすることができる。", "きゃくはこうにゅうまえのほんをせきへもちこみ、あたたかいコーヒーをのみながらゆっくりためしよみすることができる。", "Khách hàng có thể mang sách chưa mua về bàn, vừa uống cà phê nóng vừa thong thả đọc thử."],
        ["ネットでは決まった本しか検索しないことが多いが、実店舗では棚を眺めるうちに思いがけない良書に出会える魅力があるという。", "ネットではきまったほんしかけんさくしないことがおおいが、じってんぽではたなをながめるうちにおもいがけないりょうしょにであえるみりょくがあるという。", "Trên mạng thường chỉ tìm cuốn sách định sẵn, nhưng ở tiệm thực tế lại có sức hút là tình cờ gặp được sách hay trong lúc ngắm giá sách."],
        ["単に本を売る場所から、人が集い新しい発見を楽しむ空間へと、書店の役割は変わりつつある。", "たんにほんをうるばしょから、ひとがつどいあたらしいはっけんをたのしむくうかんへと、しょてんのやくわりはかわりつつある。", "Từ nơi chỉ đơn thuần bán sách sang không gian giao lưu và khám phá điều mới, vai trò của hiệu sách đang dần thay đổi."]
      ],
      vocab: [["併設する (へいせつする)", "Bố trí kết hợp cùng"], ["試し読み (ためしよみ)", "Đọc thử"], ["思いがけない", "Bất ngờ, ngoài dự tính"], ["～つつある", "Đang dần dần biến đổi"]],
      questions: [
        ["筆者が述べる『実店舗の本屋』ならではの魅力は何ですか。", ["ネットより必ず安く買えること", "棚を眺めるうちに思いがけない良書に出会えること", "二十四時間いつでも本が買えること", "コーヒーが無料で飲めること"], 1, "Câu 4: 「棚を眺めるうちに思いがけない良書に出会える魅力がある」."],
        ["書店の役割は今後どのように変わりつつあると述べられていますか。", ["電子書籍だけを売る店になる", "単に本を売る場所から、人が集い発見を楽しむ空間へと変わっている", "図書館に統合されてなくなる", "雑誌だけを扱う店になる"], 1, "Câu cuối: vai trò đang chuyển thành không gian tụ họp và tận hưởng khám phá mới."]
      ]
    },
    {
      id: "read_n3_11",
      level: "N3",
      topic: "Kỹ năng sống N3",
      title: "Nghệ thuật đặt mục tiêu nhỏ mỗi ngày (小さな目標を積み重ねる力)",
      sentences: [
        ["新しい年になると、『毎日二時間勉強する』といった大きな目標を立てる人は多い。", "あたらしいとしになると、『まいにちにじかんべんきょうする』といったおおきなもくひょうをたてるひとはおおい。", "Cứ sang năm mới là nhiều người đặt mục tiêu lớn kiểu như 'Mỗi ngày học 2 tiếng'."],
        ["ところが、最初から高い目標を掲げすぎると、忙しい日に達成できなかったとき一気にやる気を失いがちだ。", "ところが、さいしょからたかいもくひょうをかかげすぎると、いそがしいひにたっせいできなかったときいっきにやるきをうしないがちだ。", "Thế nhưng nếu đặt mục tiêu quá cao ngay từ đầu, khi ngày bận không làm được ta rất dễ tụt sạch động lực."],
        ["習慣を長く続けるコツは、どんなに疲れている日でも必ずクリアできるほど小さな一歩から始めることにある。", "しゅうかんをながくつづけるコツは、どんなにつかれているひでもかならずクリアできるほどちいさないっぽからはじめることにある。", "Bí quyết duy trì thói quen lâu dài nằm ở việc bắt đầu từ bước đi nhỏ đến mức ngày mệt nhất vẫn chắc chắn hoàn thành."],
        ["例えば『単語を三つだけ見る』『音声を五分だけ聴く』と決めておけば、心理的なハードルがぐっと下がる。", "たとえば『たんごをみっつだけみる』『おんせいをごふんだけきく』ときめておけば、しんりてきなハードルがぐっとさがる。", "Chẳng hạn đặt sẵn 'Chỉ xem 3 từ' hay 'Chỉ nghe audio 5 phút' thì rào cản tâm lý sẽ giảm đi hẳn."],
        ["一度始めてしまえば不思議と集中力が高まり、結果として予定より長く続けられることも少なくないのである。", "いちどはじめてしまえばふしぎとしゅうちゅうりょくがたかまり、けっかとしてよていよりながくつづけられることもすくなくないのである。", "Một khi đã bắt đầu rồi thì kỳ diệu là sự tập trung tăng lên, kết quả là không ít khi ta lại làm lâu hơn cả dự định."]
      ],
      vocab: [["掲げる (かかげる)", "Đề ra (mục tiêu)"], ["～がちだ", "Thường hay bị (xu hướng xấu)"], ["ハードルが下がる", "Giảm rào cản"], ["結果として", "Kết quả là"]],
      questions: [
        ["最初から高すぎる目標を立てると、どんな問題が起きやすいですか。", ["すぐ目標を達成して飽きてしまう", "忙しい日にできないと一気にやる気を失いがちになる", "周りの人から笑われる", "お金がたくさんかかってしまう"], 1, "Câu 2: 「忙しい日に達成できなかったとき一気にやる気を失いがちだ。」"],
        ["筆者が勧める『習慣を長く続けるコツ』は何ですか。", ["休日にまとめて十時間勉強すること", "疲れている日でも必ず達成できるほど小さな一歩から始めること", "友達と毎日競争すること", "厳しい罰金ルールを作ること"], 1, "Câu 3: bắt đầu từ bước đi nhỏ đến mức ngày mệt nhất vẫn hoàn thành được."]
      ]
    }
  ];

  CURRICULUM_READINGS.forEach((r) => {
    EXTRA_READINGS.push({
      id: r.id,
      level: r.level,
      topic: r.topic,
      title: r.title,
      sentences: r.sentences.map(([jp, reading, vi]) => ({ jp, reading, vi })),
      vocab: r.vocab,
      questions: r.questions.map(([q, options, answer, explain]) => ({ q, options, answer, explain }))
    });
  });

  // Xuất ra biến toàn cục để index.html tự động hợp nhất
  win.EXTERNAL_SHADOWING = win.EXTERNAL_SHADOWING || { dlg_n5: [], dlg_n4: [], dlg_n3: [] };
  ['dlg_n5', 'dlg_n4', 'dlg_n3'].forEach((k) => {
    win.EXTERNAL_SHADOWING[k] = (win.EXTERNAL_SHADOWING[k] || []).concat(EXTRA_SHADOWING[k] || []);
  });
  win.EXTERNAL_READINGS = (win.EXTERNAL_READINGS || []).concat(EXTRA_READINGS);
})(typeof window !== 'undefined' ? window : globalThis);