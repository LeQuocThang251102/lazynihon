// LazyNihon - Ngữ pháp JLPT N2 (40 mẫu)
// Nạp sau data-n2n1.js, trước plus.js
(function (win) {
  const data = [
{"id":"n2-g-161","level":"N2","pattern":"〜あまりに","structure":"V(る・た) / Nの","meaning":"Vì quá… đến nỗi…","note":"Nâng cao – Nguyên nhân","exampleJp":"喜びのあまりに涙がこぼれた。","exampleVi":"Vì quá vui đến nỗi rơi nước mắt."},
{"id":"n2-g-162","level":"N2","pattern":"〜とばかりに","structure":"V・A・N(普通)","meaning":"Như thể muốn nói rằng…","note":"Nâng cao – So sánh","exampleJp":"彼は帰れとばかりにドアを指さした。","exampleVi":"Anh ấy chỉ tay ra cửa như thể bảo tôi về đi."},
{"id":"n2-g-163","level":"N2","pattern":"〜かのようだ","structure":"V・A・N(普通)","meaning":"Cứ như thể là…","note":"Nâng cao – So sánh","exampleJp":"何事もなかったかのように振る舞う。","exampleVi":"Cư xử cứ như thể chưa từng có chuyện gì xảy ra."},
{"id":"n2-g-164","level":"N2","pattern":"〜を余儀なくされる","structure":"N","meaning":"Buộc phải (do hoàn cảnh khách quan)","note":"Nâng cao – Văn viết","exampleJp":"計画は中止を余儀なくされた。","exampleVi":"Kế hoạch buộc phải hủy bỏ."},
{"id":"n2-g-165","level":"N2","pattern":"〜てはかなわない","structure":"V(て) / A(くて)","meaning":"Nếu cứ… thì không chịu nổi","note":"Nâng cao – Cảm xúc","exampleJp":"毎日残業してはかなわない。","exampleVi":"Ngày nào cũng tăng ca thế này thì không chịu nổi."},
{"id":"n2-g-166","level":"N2","pattern":"〜てはいられない","structure":"V(て)","meaning":"Không thể cứ mãi… được","note":"Nâng cao – Tình huống","exampleJp":"もうすぐ締切なので、のんびりしてはいられない。","exampleVi":"Sắp đến hạn rồi nên không thể cứ thong thả mãi được."},
{"id":"n2-g-167","level":"N2","pattern":"〜に越したことはない","structure":"V(る) / A / N","meaning":"…là tốt nhất, không gì bằng","note":"Nâng cao – Đánh giá","exampleJp":"準備は早いに越したことはない。","exampleVi":"Chuẩn bị sớm là tốt nhất, không gì bằng."},
{"id":"n2-g-168","level":"N2","pattern":"〜からといって","structure":"V・A・N(普通)","meaning":"Chỉ vì… mà (phía sau phủ định)","note":"Nâng cao – Lý do","exampleJp":"安いからといって、何でも買ってはいけない。","exampleVi":"Không phải cứ thấy rẻ là cái gì cũng mua."},
{"id":"n2-g-169","level":"N2","pattern":"〜というより","structure":"N / V・A(普通)","meaning":"Nói là… thì đúng hơn là…","note":"Nâng cao – So sánh","exampleJp":"彼は友達というより、兄のような存在だ。","exampleVi":"Nói anh ấy là bạn thì chưa đúng, anh ấy giống như anh trai hơn."},
{"id":"n2-g-170","level":"N2","pattern":"〜といっても","structure":"V・A・N(普通)","meaning":"Tuy nói là… nhưng thực tế…","note":"Nâng cao – Nhượng bộ","exampleJp":"料理ができるといっても、簡単なものだけだ。","exampleVi":"Tuy nói là biết nấu ăn nhưng chỉ làm được mấy món đơn giản."},
{"id":"n2-g-171","level":"N2","pattern":"〜とは","structure":"V・A・N(普通)","meaning":"Thật không ngờ rằng… / định nghĩa","note":"Nâng cao – Cảm thán","exampleJp":"彼が辞めるとは思わなかった。","exampleVi":"Tôi không ngờ rằng anh ấy lại nghỉ việc."},
{"id":"n2-g-172","level":"N2","pattern":"〜ものとする","structure":"V(る)","meaning":"Quy định là, coi như là… (luật/quy chế)","note":"Nâng cao – Văn viết","exampleJp":"乙は期日までに代金を支払うものとする。","exampleVi":"Bên B phải thanh toán tiền trước thời hạn (theo quy định)."},
{"id":"n2-g-173","level":"N2","pattern":"〜ものではない","structure":"V(る)","meaning":"Không phải là thứ nên…","note":"Nâng cao – Lời khuyên","exampleJp":"他人の秘密を話すものではない。","exampleVi":"Không nên kể bí mật của người khác."},
{"id":"n2-g-174","level":"N2","pattern":"〜てやまない","structure":"V(て)","meaning":"Vô cùng…, hết mực… (chúc/cầu nguyện)","note":"Nâng cao – Văn viết","exampleJp":"皆様のご成功を願ってやみません。","exampleVi":"Kính chúc quý vị gặt hái thật nhiều thành công."},
{"id":"n2-g-175","level":"N2","pattern":"〜に決まっている","structure":"V・A・N(普通)","meaning":"Chắc chắn là…","note":"Nâng cao – Phỏng đoán","exampleJp":"そんなに努力したんだから、受かるに決まっている。","exampleVi":"Nỗ lực nhiều như thế thì chắc chắn sẽ đỗ."},
{"id":"n2-g-176","level":"N2","pattern":"〜に相違ない","structure":"V・A・N(普通)","meaning":"Chắc chắn là… (trang trọng của に違いない)","note":"Nâng cao – Văn viết","exampleJp":"これは重要な資料に相違ない。","exampleVi":"Đây chắc chắn là tài liệu quan trọng."},
{"id":"n2-g-177","level":"N2","pattern":"〜お陰をもちまして","structure":"N","meaning":"Nhờ có… (rất trang trọng)","note":"Nâng cao – Kính ngữ","exampleJp":"皆様のお陰をもちまして、無事完成しました。","exampleVi":"Nhờ có quý vị mà dự án đã hoàn thành tốt đẹp."},
{"id":"n2-g-178","level":"N2","pattern":"〜につきまして（は）","structure":"N","meaning":"Về vấn đề… (rất trang trọng)","note":"Nâng cao – Kính ngữ","exampleJp":"変更点につきましては、資料をご覧ください。","exampleVi":"Về các điểm thay đổi, xin xem trong tài liệu."},
{"id":"n2-g-179","level":"N2","pattern":"〜に際しまして","structure":"N / V(る)","meaning":"Nhân dịp… (rất trang trọng)","note":"Nâng cao – Kính ngữ","exampleJp":"開会に際しまして、一言ご挨拶申し上げます。","exampleVi":"Nhân dịp khai mạc, tôi xin đôi lời phát biểu."},
{"id":"n2-g-180","level":"N2","pattern":"〜をもちまして","structure":"N","meaning":"Bằng việc… / vào lúc… (kết thúc sự kiện)","note":"Nâng cao – Kính ngữ","exampleJp":"以上をもちまして、会議を終了いたします。","exampleVi":"Với phần trên, cuộc họp xin được kết thúc tại đây."},
{"id":"n2-g-181","level":"N2","pattern":"〜つつ","structure":"V(ます)","meaning":"Vừa… vừa… / mặc dù…","note":"Nâng cao – Văn viết","exampleJp":"健康に気をつけつつ、仕事を進める。","exampleVi":"Vừa giữ gìn sức khỏe vừa triển khai công việc."},
{"id":"n2-g-182","level":"N2","pattern":"〜どころではなく","structure":"N / V(る)","meaning":"Không còn là lúc / không còn tâm trí để…","note":"Nâng cao – Nhấn mạnh","exampleJp":"雨で遊ぶどころではなくなった。","exampleVi":"Vì trời mưa nên không còn tâm trí đâu mà chơi nữa."},
{"id":"n2-g-183","level":"N2","pattern":"〜ないものでもない","structure":"V(ない)","meaning":"Không phải là hoàn toàn không thể…","note":"Nâng cao – Khả năng","exampleJp":"条件が合えば、参加しないものでもない。","exampleVi":"Nếu điều kiện phù hợp thì không phải là tôi không tham gia."},
{"id":"n2-g-184","level":"N2","pattern":"〜に耐える","structure":"N / V(る)","meaning":"Chịu đựng được…, xứng đáng để…","note":"Nâng cao – Văn viết","exampleJp":"この建物は地震に耐える構造だ。","exampleVi":"Tòa nhà này có kết cấu chịu được động đất."},
{"id":"n2-g-185","level":"N2","pattern":"〜に値する","structure":"N / V(る)","meaning":"Xứng đáng với…","note":"Nâng cao – Văn viết","exampleJp":"彼の努力は高く評価するに値する。","exampleVi":"Nỗ lực của anh ấy xứng đáng được đánh giá cao."},
{"id":"n2-g-186","level":"N2","pattern":"〜をものともせず","structure":"N","meaning":"Bất chấp, không màng đến…","note":"Nâng cao – Văn viết","exampleJp":"彼は雨をものともせず走り続けた。","exampleVi":"Anh ấy tiếp tục chạy bất chấp trời mưa."},
{"id":"n2-g-187","level":"N2","pattern":"〜を踏まえて","structure":"N","meaning":"Dựa trên cơ sở… (thực tế/kết quả)","note":"Nâng cao – Văn viết","exampleJp":"前回の反省を踏まえて改善する。","exampleVi":"Cải thiện dựa trên rút kinh nghiệm lần trước."},
{"id":"n2-g-188","level":"N2","pattern":"〜を機に","structure":"N","meaning":"Nhân cơ hội… / lấy làm bước ngoặt","note":"Nâng cao – Văn viết","exampleJp":"転職を機に、一人暮らしを始めた。","exampleVi":"Nhân dịp đổi việc, tôi bắt đầu sống tự lập."},
{"id":"n2-g-189","level":"N2","pattern":"〜を皮切りにして","structure":"N","meaning":"Bắt đầu từ… rồi lan rộng","note":"Nâng cao – Văn viết","exampleJp":"大阪を皮切りにして各地で展示会を開く。","exampleVi":"Bắt đầu từ Osaka, triển lãm được mở tại nhiều nơi."},
{"id":"n2-g-190","level":"N2","pattern":"〜に限ったことではない","structure":"N","meaning":"Không chỉ giới hạn ở…","note":"Nâng cao – Phạm vi","exampleJp":"この問題は日本に限ったことではない。","exampleVi":"Vấn đề này không chỉ giới hạn riêng ở Nhật Bản."},
{"id":"n2-g-191","level":"N2","pattern":"〜とは比べものにならない","structure":"N","meaning":"Không thể so sánh với…","note":"Nâng cao – So sánh","exampleJp":"今年の暑さは去年とは比べものにならない。","exampleVi":"Cái nóng năm nay không thể so với năm ngoái."},
{"id":"n2-g-192","level":"N2","pattern":"〜にひきかえ","structure":"N / V・A(普通)","meaning":"Trái ngược hẳn với…","note":"Nâng cao – Đối lập","exampleJp":"兄にひきかえ、弟は真面目だ。","exampleVi":"Trái ngược hẳn với anh trai, em trai rất nghiêm túc."},
{"id":"n2-g-193","level":"N2","pattern":"〜ないうちに","structure":"V(ない)","meaning":"Trước khi… / nhân lúc chưa…","note":"Nâng cao – Thời gian","exampleJp":"暗くならないうちに帰ろう。","exampleVi":"Về trước khi trời tối nào."},
{"id":"n2-g-194","level":"N2","pattern":"〜てからでないと","structure":"V(て)","meaning":"Nếu chưa… thì không thể…","note":"Nâng cao – Điều kiện","exampleJp":"確認してからでないと提出できない。","exampleVi":"Nếu chưa kiểm tra thì không thể nộp được."},
{"id":"n2-g-195","level":"N2","pattern":"〜てたまらない","structure":"V(て) / A(くて)","meaning":"…không chịu nổi","note":"Nâng cao – Cảm xúc","exampleJp":"結果が気になってたまらない。","exampleVi":"Tò mò kết quả không chịu nổi."},
{"id":"n2-g-196","level":"N2","pattern":"〜てしかたがない","structure":"V(て) / A(くて)","meaning":"…vô cùng, không biết làm sao","note":"Nâng cao – Cảm xúc","exampleJp":"眠くてしかたがない。","exampleVi":"Buồn ngủ không chịu nổi."},
{"id":"n2-g-197","level":"N2","pattern":"〜てみて初めて","structure":"V(て)","meaning":"Thử… rồi mới thấy…","note":"Nâng cao – Điều kiện","exampleJp":"自分で作ってみて初めて難しさが分かった。","exampleVi":"Tự làm thử rồi mới hiểu hết độ khó."},
{"id":"n2-g-198","level":"N2","pattern":"〜ようによっては","structure":"V(ます)","meaning":"Tùy vào cách… mà…","note":"Nâng cao – Điều kiện","exampleJp":"この道具は使いようによってはとても便利だ。","exampleVi":"Dụng cụ này tùy cách dùng mà rất tiện lợi."},
{"id":"n2-g-199","level":"N2","pattern":"〜といったところだ","structure":"N / 普通","meaning":"Chỉ khoảng chừng… thôi","note":"Nâng cao – Mức độ","exampleJp":"今回のテストは70点といったところだ。","exampleVi":"Bài kiểm tra lần này chắc chỉ khoảng 70 điểm."},
{"id":"n2-g-200","level":"N2","pattern":"〜というものではない","structure":"N / 普通","meaning":"Không hẳn cứ… là được","note":"Nâng cao – Đánh giá","exampleJp":"高ければいいというものではない。","exampleVi":"Không hẳn cứ đắt là tốt."}
  ];
  win.GRAMMAR_N2 = data;
  // Đưa vào tab N2 (LN_HIGH). Mục đã có thì cập nhật nhưng giữ id cũ để không mất tiến độ.
  const high = (win.LN_HIGH = win.LN_HIGH || []);
  const key = (x) => String(x.jp || x.char || x.pattern).replace(/〜/g, '～');
  const seen = new Map(high.filter((x) => x.level === 'N2' && x._t === 'grammar').map((x) => [key(x), x]));
  data.forEach((raw) => {
    const x = { ...raw, _t: 'grammar' };
    const old = seen.get(key(x));
    if (old) Object.assign(old, x, { id: old.id });
    else { high.push(x); seen.set(key(x), x); }
  });
})(typeof window !== 'undefined' ? window : globalThis);
