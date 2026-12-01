/* GUNGUN JOUTATSU N5 — từ vựng chương 4–14, chia theo bài 語彙 (A, B, C, D) của giáo trình.
   Nạp SAU data/gungun.js. Mỗi dòng: kana|kanji|nghĩa|loại   (kanji để trống nếu từ viết bằng kana;
   loại: i = tính từ い · na = tính từ な · adv = phó từ · exp = cách nói · bỏ trống = còn lại) */
(()=>{
const ch=(n,jp,vi,parts)=>{
  const vocab=[];
  for(const [p,text] of Object.entries(parts))
    for(const line of text.trim().split('\n')){
      const [kana,kanji='',mean='',type='']=line.trim().split('|');
      vocab.push([kana,kanji,mean,type,p]);
    }
  GUNGUN.chapters.push({n,jp,vi,vocab,gram:[]});
};

ch(4,'これ、何？','Cái này là gì?',{
A:`
おんなのひと|女の人|phụ nữ, con gái
おとこのひと|男の人|đàn ông, con trai
じょゆう|女優|nữ diễn viên
こども|子ども|con, trẻ con
こいびと|恋人|người yêu
いもうと|妹|em gái (của mình)
いもうとさん|妹さん|em gái (của người khác)
しけん|試験|kỳ thi, bài thi
おまつり|お祭り|lễ hội
ほんとう|本当|thật, sự thật
こんばん|今晩|tối nay
スマホケース||ốp điện thoại
デザイン||thiết kế
おとなしい||điềm tĩnh, ít nói|i
おしゃべり||hay chuyện, nói nhiều|na
あんまり||không ～ lắm|adv
うん||ừ (suồng sã của はい)|exp
ううん||không (suồng sã của いいえ)|exp
よくみて|よく見て|hãy nhìn kĩ|exp
ちがうよ|違うよ|khác, không phải|exp
こいびとかな|恋人かな|có phải người yêu không nhỉ?|exp
ほんとうかな|本当かな|có thật không nhỉ?|exp
`,
B:`
がいこく|外国|nước ngoài
がいこくじん|外国人|người nước ngoài
がいこくご|外国語|ngoại ngữ
がいこくごだいがく|外国語大学|đại học Ngoại ngữ
かみがた|髪型|kiểu tóc
びよういん|美容院|tiệm làm tóc, salon
のみかい|飲み会|buổi nhậu, buổi liên hoan
えきまえ|駅前|trước nhà ga
べんきょう|勉強|việc học
ぜんぶ|全部|toàn bộ, tất cả
ぜんぶで|全部で|tổng cộng là
サークル||câu lạc bộ
よかったね||hay nhỉ, tốt rồi nhỉ!|exp
`});

ch(5,'この本、ありますか。','Có quyển sách này không?',{
A:`
ほんや|本屋|hiệu sách
にわ|庭|sân vườn
こうえん|公園|công viên
うりば|売り場|quầy bán hàng
ワインうりば|ワイン売り場|quầy rượu vang
おかしうりば|お菓子売り場|quầy bánh kẹo
にくうりば|肉売り場|quầy bán thịt
はさみ||cái kéo
ひきだし|引き出し|ngăn kéo
つくえ|机|cái bàn
いす|椅子|ghế
ほんだな|本棚|giá sách
れいぞうこ|冷蔵庫|tủ lạnh
でんしレンジ|電子レンジ|lò vi sóng
だいどころ|台所|nhà bếp
さいふ|財布|ví tiền
じてんしゃ|自転車|xe đạp
はこ|箱|hộp
き|木|cây
まえ|前|phía trước, trước đây
うしろ|後ろ|phía sau
みぎ|右|bên phải
ひだり|左|bên trái
うえ|上|bên trên
した|下|bên dưới
なか|中|bên trong
そと|外|bên ngoài
あいだ|間|ở giữa
まんなか|真ん中|chính giữa
よこ|横|bên cạnh (ngang)
となり|隣|gần bên, hàng xóm
ちかく|近く|gần, nơi lân cận
ここ||chỗ này
そこ||chỗ đó
あそこ||chỗ kia
けしゴム|消しゴム|cục tẩy
ホッチキス||dập ghim
ノート||vở
ソファ||ghế sô-pha
ベッド||giường
あります||có, ở (đồ vật)
ない||không có
それから||ngoài ra, và còn, sau đó
あと||ngoài ra, và còn
かい|～階|tầng ～
いっかい|一階|tầng 1
にかい|二階|tầng 2
さんがい|三階|tầng 3
なんがい|何階|tầng mấy?
もうしわけありません|申し訳ありません|tôi xin lỗi (lịch sự)|exp
もうしわけございません|申し訳ございません|tôi xin lỗi (rất lịch sự)|exp
`,
B:`
えいが|映画|phim ảnh
きょうしつ|教室|lớp học
しょくどう|食堂|nhà ăn
じむしょ|事務所|văn phòng
きゅうけい|休憩|nghỉ giải lao
でんわ|電話|điện thoại
まど|窓|cửa sổ
しゃちょう|社長|giám đốc
ぶちょう|部長|trưởng bộ phận
かちょう|課長|trưởng phòng
だれか|誰か|ai đó
ねこ|猫|con mèo
いぬ|犬|con chó
とり|鳥|con chim
こわい|怖い|đáng sợ|i
います||có, ở (người, con vật)
いらっしゃいます||có, ở (kính ngữ của います)
なんだ||tưởng gì!|exp
おねがいします|お願いします|nhờ anh/chị|exp
`,
C:`
おんせん|温泉|suối nước nóng
ふくろ|袋|túi
おさら|お皿|đĩa
いちご||dâu tây
あめ||kẹo
たまご||quả trứng
おとな|大人|người lớn
あに|兄|anh trai (của mình)
おんなのこ|女の子|bé gái
おとこのこ|男の子|bé trai
ともだち|友達|bạn bè
なんさい|何歳|mấy tuổi
おいくつ||mấy tuổi (lịch sự)
テーブル||cái bàn
コップ||cốc
たくさん||nhiều|adv
おおぜい|大勢|nhiều (chỉ người)|adv
さい|～歳|～ tuổi
にん|～人|～ người
ひき|～匹|～ con (động vật nhỏ)
つ|～つ|～ cái (đồ vật)
ええ||ôi! (ngạc nhiên)|exp
いっさい|一歳|1 tuổi
にさい|二歳|2 tuổi
さんさい|三歳|3 tuổi
よんさい|四歳|4 tuổi
ごさい|五歳|5 tuổi
ろくさい|六歳|6 tuổi
ななさい|七歳|7 tuổi
はっさい|八歳|8 tuổi
きゅうさい|九歳|9 tuổi
じゅっさい|十歳|10 tuổi
はたち|二十歳|20 tuổi
`});

ch(6,'7時に起きます。','Tôi dậy lúc 7 giờ.',{
A:`
てんき|天気|thời tiết
たいちょう|体調|tình trạng cơ thể
ごはん|ご飯|cơm, bữa cơm
まいあさ|毎朝|hàng sáng
まいばん|毎晩|hàng tối
スケジュール||lịch trình
すごい||tuyệt vời, siêu, giỏi|i
はたらきます|働きます|làm việc
あるきます|歩きます|đi bộ
やすみます|休みます|nghỉ ngơi
あそびます|遊びます|chơi
ねます|寝ます|ngủ
おきます|起きます|thức dậy
つかれます|疲れます|mệt mỏi
でかけます|出かけます|ra ngoài
べんきょうします|勉強します|học
これから||từ giờ trở đi|adv
いつも||lúc nào cũng|adv
ときどき||thỉnh thoảng|adv
ゆっくり||từ từ, thong thả|adv
じかん|～時間|～ tiếng
いちじかん|一時間|1 tiếng
にじかん|二時間|2 tiếng
さんじかん|三時間|3 tiếng
くらい||khoảng ～
いちじくらい|一時くらい|khoảng 1 giờ
よじくらい|四時くらい|khoảng 4 giờ
きもちがいい|気持ちがいい|thoải mái, dễ chịu|exp
さあ||nào (thúc giục)|exp
もんだいない|問題ない|không vấn đề gì|exp
`,
B:`
じっか|実家|nhà bố mẹ đẻ
りょう|寮|kí túc xá
しゃしん|写真|ảnh
おしょうがつ|お正月|Tết Dương lịch
ねん|～年|năm ～
まいとし|毎年|hằng năm
まいつき|毎月|hàng tháng
まいしゅう|毎週|hàng tuần
ことし|今年|năm nay
きょねん|去年|năm ngoái
おととし|一昨年|năm kia
らいねん|来年|năm sau
さらいねん|再来年|năm sau nữa
こんげつ|今月|tháng này
せんげつ|先月|tháng trước
らいげつ|来月|tháng sau
たのしみ|楽しみ|mong đợi, mong chờ|na
わかります||hiểu, biết
いきます|行きます|đi
かえります|帰ります|về, trở về
きます|来ます|đến
かいものします|買い物します|mua sắm
もうすぐ||sắp|adv
`,
C:`
しあい|試合|trận đấu
もの||đồ vật
みず|水|nước
さかな|魚|cá
こうちゃ|紅茶|hồng trà
おにぎり||cơm nắm
おすし|お寿司|sushi
あさごはん|朝ご飯|bữa sáng
ひるごはん|昼ご飯|bữa trưa
ばんごはん|晩ご飯|bữa tối
ゆうはん|夕飯|bữa tối
おみやげ|お土産|quà lưu niệm
かぞく|家族|gia đình
おんがく|音楽|âm nhạc
ざっし|雑誌|tạp chí
くつ|靴|giày
たち||nhóm, bọn, các ～
かいしゃのひとたち|会社の人たち|mọi người ở công ty
たなかさんたち|田中さんたち|nhóm Tanaka
デパート||trung tâm mua sắm
サッカー||bóng đá
ねむい|眠い|buồn ngủ|i
ひとりで|一人で|một mình|adv
かいます|買います|mua
よみます|読みます|đọc
ききます|聞きます|nghe; hỏi
のみます|飲みます|uống
たべます|食べます|ăn
みます|見ます|xem, nhìn
りょこうします|旅行します|du lịch
`});

ch(7,'誰もいません。','Không có ai cả.',{
A:`
なつやすみ|夏休み|kì nghỉ hè
おぼんやすみ|お盆休み|kỳ nghỉ lễ Obon
しゅうまつ|週末|cuối tuần
うみ|海|biển
きっさてん|喫茶店|quán giải khát
プール||bể bơi
スキューバダイビング||lặn biển
します||làm
とっても||rất (nhấn mạnh)|adv
`,
B:`
しょうせつ|小説|tiểu thuyết
ふく|服|quần áo
かみ|紙|giấy
ワイシャツ||áo sơ mi
プリン||bánh pudding
スプーン||thìa
ペン||bút
バナナ||quả chuối
みじかい|短い|ngắn|i
おすすめします||giới thiệu, đề xuất
どのくらい||bao lâu, bao nhiêu|adv
よく||thường, hay|adv
たまに||thi thoảng|adv
はんとし|半年|nửa năm
ねん|～年|～ năm
かげつ|～か月|～ tháng
しゅうかん|～週間|～ tuần
さつ|～冊|～ quyển
まい|～枚|～ tờ, tấm
はい|～杯|～ cốc
こ|～個|～ cái
かしこまりました||tôi hiểu rồi ạ|exp
`,
C:`
おなか|お腹|bụng
ひる|昼|buổi trưa
こんや|今夜|đêm nay
でんどうじてんしゃ|電動自転車|xe đạp điện
じどうしゃ|自動車|xe ô tô
でんきじどうしゃ|電気自動車|xe ô tô điện
とけい|時計|đồng hồ
ラーメンや|ラーメン屋|quán mì ramen
シーエム|CM|quảng cáo
パソコン||máy tính, laptop
ほしい|欲しい|muốn|i
かるい|軽い|nhẹ|i
じょうぶ|丈夫|bền, chắc, khoẻ mạnh|na
いっしょに|一緒に|cùng nhau|adv
おなかがすきます|お腹が空きます|đói bụng|exp
`,
D:`
はじめて|初めて|lần đầu tiên|adv
えいがかん|映画館|rạp chiếu phim
じょうだん|冗談|lời nói đùa
やさい|野菜|rau
きかい|機械|máy móc
ころ||hồi, lúc
ちいさいころ|小さいころ|lúc nhỏ
こどものころ|子供のころ|hồi bé
がくせいのころ|学生のころ|thời sinh viên
きっぷ|切符|vé tàu xe
チケット||vé (xem phim, ca nhạc)
アクションえいが|アクション映画|phim hành động
トイレ||nhà vệ sinh
あいます|会います|gặp
とります|撮ります|chụp (ảnh)
せつめいします|説明します|giải thích
さんぽします|散歩します|đi dạo
りゅうがくします|留学します|du học
しょくじします|食事します|dùng bữa
ぜひ||nhất định, rất muốn|adv
`});

ch(8,'バスで行けます。','Đi được bằng xe buýt.',{
A:`
はし|箸|đũa
ふるさと|故郷|quê hương
でんしゃ|電車|tàu điện
せんとう|銭湯|nhà tắm công cộng
こと||việc
がっき|楽器|nhạc cụ
しんかんせん|新幹線|tàu shinkansen
ひこうき|飛行機|máy bay
バス||xe buýt
タクシー||xe taxi
ショッピングモール||trung tâm thương mại
スポーツ||thể thao
スポーツジム||phòng tập gym
ピアノ||piano
ギター||đàn ghi-ta
パクチー||rau mùi
カレー||cà ri
おもい|重い|nặng|i
いろいろ|色々|nhiều, đa dạng|na
およぎます|泳ぎます|bơi
つかいます|使います|sử dụng
はこびます|運びます|vận chuyển, bê vác
もちます|持ちます|cầm, có
ひきます|弾きます|chơi (nhạc cụ)
おくります|送ります|gửi
はなします|話します|nói chuyện
かかります||mất, tốn (thời gian, tiền)
やっぱり||quả nhiên|adv
いっぱい||đầy
いろんな|色んな|nhiều loại
そうなんですか||vậy sao?|exp
これくらい||cỡ này, mức này|exp
`,
B:`
みんな||mọi người
え|絵|bức tranh
うた|歌|bài hát
すうがく|数学|môn toán
にんき|人気|được yêu thích
にんきがあります|人気があります|được yêu thích|exp
たっきゅう|卓球|bóng bàn
すいえい|水泳|bơi lội
バドミントン||cầu lông
バスケットボール||bóng rổ
バレーボール||bóng chuyền
ライブ||live show
カラオケ||karaoke
ダンス||nhảy múa
ディーブイディー|DVD|DVD
いろ|色|màu sắc
なにいろ|何色|màu gì
あか|赤|màu đỏ
しろ|白|màu trắng
あお|青|màu xanh
くろ|黒|màu đen
きいろ|黄色|màu vàng
みどりいろ|緑色|màu xanh lá cây
ピンクいろ|ピンク色|màu hồng
オレンジいろ|オレンジ色|màu cam
あまい|甘い|ngọt|i
かっこいい||ngầu|i
ちかい|近い|gần|i
すき|好き|thích|na
だいすき|大好き|rất thích|na
きらい|嫌い|ghét|na
だいきらい|大嫌い|rất ghét|na
じょうず|上手|giỏi|na
へた|下手|kém|na
とくい|得意|giỏi, sở trường|na
にがて|苦手|yếu, không giỏi|na
けいさんします|計算します|tính toán
とくに|特に|đặc biệt|adv
そうそう||đúng vậy|exp
`,
C:`
ちち|父|bố (của mình)
おとうさん|お父さん|bố (người khác)
はは|母|mẹ (của mình)
おかあさん|お母さん|mẹ (người khác)
おにいさん|お兄さん|anh trai (người khác)
あね|姉|chị gái (của mình)
おねえさん|お姉さん|chị gái (người khác)
おとうと|弟|em trai (của mình)
おとうとさん|弟さん|em trai (người khác)
そふ|祖父|ông (của mình)
おじいさん||ông (người khác)
そぼ|祖母|bà (của mình)
おばあさん||bà (người khác)
あたま|頭|đầu
せ|背|lưng
かみ|髪|tóc
め|目|mắt
はな|鼻|mũi
あし|足|chân
たべもの|食べ物|đồ ăn
けしき|景色|phong cảnh
きおん|気温|nhiệt độ ngoài trời
しんちょう|身長|chiều cao cơ thể
ホテル||khách sạn
ドラマ||phim truyền hình
アニメ||anime
ひくい|低い|thấp|i
ながい|長い|dài|i
センチ||～ cm
どの||cái ～ nào
`});

ch(9,'明日の飲み会、行く？','Buổi nhậu ngày mai, đi không?',{
A:`
むりょう|無料|miễn phí
しゅみ|趣味|sở thích
ゆめ|夢|ước mơ
にっか|日課|thói quen hàng ngày
にっき|日記|nhật kí
はな|花|bông hoa
きって|切手|con tem
じぶん|自分|bản thân
しんぶん|新聞|tờ báo
くうこう|空港|sân bay
のみもの|飲み物|đồ uống
シャワー||vòi hoa sen
コーヒーマシン||máy pha cà phê
カフェ||quán cà phê
ゲーム||trò chơi
クラシック||nhạc cổ điển
コンサート||buổi hòa nhạc
スキー||trượt tuyết
シール||nhãn dán
かきます|描きます|vẽ
かきます|書きます|viết
つくります|作ります|làm, tạo ra
のぼります|登ります|leo (núi)
かたづけます|片付けます|dọn dẹp
そだてます|育てます|nuôi dạy, nuôi trồng
あつめます|集めます|sưu tầm
たてます|建てます|xây dựng
あびます|浴びます|tắm
うんてんします|運転します|lái xe
こんど|今度|lần tới
それと||thêm nữa|exp
そうだ||à, đúng rồi!|exp
`,
B:`
じ|字|chữ
クーポン||phiếu giảm giá
ランチ||bữa trưa
ニュース||tin tức
きたない|汚い|bẩn, xấu (chữ)|i
うたう|歌う|hát
そろそろ||sắp, chuẩn bị|adv
こんなに||đến mức này|adv
パーセントオフ||giảm ～%
そうか||vậy à (suồng sã)|exp
そっか||vậy à (suồng sã)|exp
なんでしょうか|何でしょうか|là gì ạ? (lịch sự)|exp
`,
C:`
さいご|最後|cuối cùng
やこうバス|夜行バス|xe buýt đêm
アクセサリー||trang sức, phụ kiện
チーズ||phô mai
ダイエット||ăn kiêng
しぬ|死ぬ|chết
ちゅう|～中|đang ～
ダイエットちゅう|ダイエット中|đang ăn kiêng
べんきょうちゅう|勉強中|đang học
しごとちゅう|仕事中|đang làm việc
`});

ch(10,'新しいカフェに行こう！','Đi quán cà phê mới nhé!',{
A:`
やくそく|約束|lời hứa, cuộc hẹn
にもつ|荷物|hành lý
じどうはんばいき|自動販売機|máy bán hàng tự động
かいぎ|会議|cuộc họp
は|歯|răng
しゅくだい|宿題|bài về nhà
エーティーエム|ATM|cây rút tiền
コンビニ||cửa hàng tiện lợi
みがく|磨く|đánh (răng), mài
ひきだす|引き出す|rút (tiền), kéo ra
おわる|終わる|kết thúc
じゅんびする|準備する|chuẩn bị
そうじする|掃除する|dọn dẹp
みんなで||mọi người cùng nhau|adv
`,
B:`
きょく|曲|ca khúc
かいがい|海外|nước ngoài
バンド||nhóm nhạc
さっき||lúc nãy|adv
ど|～度|～ lần
いちど|一度|1 lần
なんども|何度も|nhiều lần|adv
まつ|待つ|chờ
つく|着く|đến nơi
はじまる|始まる|bắt đầu
はいる|入る|vào
おくれる|遅れる|muộn
なれる|慣れる|quen với
そつぎょうする|卒業する|tốt nghiệp
ごめんなさい||xin lỗi|exp
おまたせ|お待たせ|xin lỗi đã để chờ|exp
こちらこそ||chính tôi mới phải|exp
おなかがいっぱい|お腹がいっぱい|no bụng|exp
`});

ch(11,'予約すれば大丈夫ですよ。','Đặt trước là ổn thôi.',{
A:`
せき|席|chỗ ngồi
せつめいしょ|説明書|sách hướng dẫn
りょうしん|両親|bố mẹ
おふろ|お風呂|bồn tắm
ドライブ||lái xe đi chơi
アプリ||ứng dụng
おそい|遅い|muộn, chậm|i
しょうがない||đành chịu|exp
いう|言う|nói
いそぐ|急ぐ|khẩn trương
がんばる|頑張る|cố gắng
まにあう|間に合う|kịp giờ
やる||làm
でる|出る|ra khỏi
よやくする|予約する|đặt trước
れんしゅうする|練習する|luyện tập
あんしんする|安心する|an tâm
まだ||vẫn chưa; vẫn còn|adv
おつかれさまです|お疲れ様です|anh/chị vất vả rồi|exp
おつかれさまでした|お疲れ様でした|anh/chị đã vất vả rồi|exp
かんぱい|乾杯|cạn ly!|exp
がんばってください|頑張ってください|cố gắng lên|exp
`,
B:`
せかい|世界|thế giới
せかいいっしゅう|世界一周|vòng quanh thế giới
こうこく|広告|quảng cáo
やきゅう|野球|bóng chày
けんこうしんだん|健康診断|khám sức khỏe
びょうき|病気|bệnh, ốm
ぜんいん|全員|tất cả mọi người
ふごうかく|不合格|trượt
しりょう|資料|tài liệu
せわ|世話|chăm sóc
くすり|薬|thuốc
たばこ||thuốc lá
おしらせ|お知らせ|thông báo
て|手|tay
レポート||báo cáo
だめ||không được|na
あらう|洗う|rửa
すう|吸う|hút (thuốc)
まわす|回す|xoay, vặn
のる|乗る|lên (tàu, xe)
つれていく|連れて行く|dẫn ai đi
もっていく|持っていく|mang đi
はれる|晴れる|nắng, trời quang
きをつける|気を付ける|chú ý, cẩn thận
ちゅういする|注意する|chú ý; nhắc nhở
ごうかくする|合格する|thi đỗ
せいかつする|生活する|sinh sống
ざんぎょうする|残業する|tăng ca
しゅっちょうする|出張する|đi công tác
いっしょうけんめい|一生懸命|chăm chỉ, hết sức|adv
ぜったいに|絶対に|nhất định, tuyệt đối|adv
いつか||một lúc nào đó|adv
そうなんですね||thế à (đồng cảm)|exp
そうなんだ||thế à (suồng sã)|exp
`});

ch(12,'シャワーを浴びて、寝ます。','Tắm xong rồi đi ngủ.',{
A:`
からだ|体|cơ thể
ハンバーグ||thịt viên rán
インターネット||internet
おく|置く|đặt, để
おろす|下ろす|rút (tiền)
しらべる|調べる|tra cứu
かえってくる|帰ってくる|trở về
もう||đã, rồi|adv
おやすみなさい||chúc ngủ ngon|exp
ほら||nào, này!|exp
やだ||không chịu; thôi chết!|exp
`,
B:`
そら|空|bầu trời
ゆき|雪|tuyết
かぜ|風|gió
じめん|地面|mặt đất
きゅうけいしつ|休憩室|phòng nghỉ
さがす|探す|tìm kiếm
ふる|降る|rơi (mưa, tuyết)
とぶ|飛ぶ|bay
はしる|走る|chạy
かよう|通う|đi lại thường xuyên
なく|泣く|khóc
わらう|笑う|cười
くもる|曇る|âm u, nhiều mây
つづく|続く|tiếp tục, kéo dài
ふく|吹く|thổi
ゆれる|揺れる|rung lắc
うんどうする|運動する|vận động
コピーする||photo
からだにいい|体にいい|tốt cho cơ thể|exp
おさきにしつれいします|お先に失礼します|tôi xin phép về trước|exp
`,
C:`
きょうだい|兄弟|anh em
どくしん|独身|độc thân
かいちょう|会長|chủ tịch
かびん|花瓶|bình hoa
さくら|桜|hoa anh đào
むし|虫|sâu bọ
ごみ||rác
おとしもの|落とし物|đồ đánh rơi
まわり|周り|xung quanh
たいよう|太陽|mặt trời
つき|月|mặt trăng
ちきゅう|地球|trái đất
ゆか|床|sàn nhà
パート||việc làm thêm
カード||thẻ
ドア||cửa
シャツ||áo sơ mi
ハンカチ||khăn tay
ならう|習う|học
つく|付く|dính, gắn
あく|開く|mở
しまる|閉まる|đóng
すむ|住む|sống, cư trú
しる|知る|biết
さく|咲く|(hoa) nở
たつ|立つ|đứng
まわる|回る|quay vòng
でる|出る|lộ ra
ぬれる|濡れる|bị ướt
いれる|入れる|cho vào
おちる|落ちる|rơi
よごれる|汚れる|bị bẩn
われる|割れる|bị vỡ
やぶれる|破れる|bị rách
たおれる|倒れる|ngã, đổ, ngất
けっこんする|結婚する|kết hôn
きちんと||đầy đủ, cẩn thận|adv
なかがいい|仲がいい|thân thiết|exp
ごくろうさまです|ご苦労様です|bạn vất vả rồi (bề trên nói)|exp
`});

ch(13,'サインでもいいですか。','Ký tên cũng được chứ?',{
A:`
おれ|俺|tôi, tớ (nam, thân mật)
しょうがくせい|小学生|học sinh tiểu học
ないよう|内容|nội dung
せいふく|制服|đồng phục
たくはいびん|宅配便|dịch vụ giao hàng tận nhà
えんぴつ||bút chì
はんこ||con dấu
はがき||bưu thiếp
メモ||ghi chú
メール||email
サイン||chữ ký
アルバイトさき|アルバイト先|nơi làm thêm
ティーシャツ|Tシャツ|áo phông
スーツ||âu phục
ボールペン||bút bi
クレジットカード||thẻ tín dụng
ドル||đô la
らく|楽|nhàn nhã|na
ふわふわ||mềm, bông xốp|adv
さわる|触る|sờ, chạm
もってかえる|持って帰る|mang về
とる|取る|ghi (chép), lấy
あける|開ける|mở
おぼえる|覚える|ghi nhớ
アルバイトする||làm thêm
そうたいする|早退する|về sớm
りょうりする|料理する|nấu ăn
しちゃくする|試着する|mặc thử
れんらくする|連絡する|liên lạc
さんかする|参加する|tham gia
かまわない|構わない|không sao|exp
かまいません|構いません|không vấn đề gì|exp
いかがですか||thấy thế nào ạ?|exp
いただきます||tôi xin nhận; mời dùng bữa|exp
`,
B:`
しょうひん|商品|hàng hóa
みち|道|con đường
てんちょう|店長|quản lý cửa hàng
せんぱい|先輩|tiền bối
しょっき|食器|dụng cụ ăn uống
もうしこみしょ|申込書|đơn đăng ký
めいわく|迷惑|phiền phức
じゅうしょ|住所|địa chỉ
キッチン||phòng bếp
スーツケース||va li
てつだう|手伝う|giúp đỡ
ふく|拭く|lau
たすかる|助かる|đỡ quá, được giúp
ならぶ|並ぶ|xếp hàng
とる|取る|lấy (bản photo)
かす|貸す|cho vay, cho mượn
とまる|止まる|dừng, đỗ
たりる|足りる|đủ
みせる|見せる|cho xem
とどける|届ける|gửi đến, đưa đến
つける||bật (điện, máy)
おしえる|教える|dạy, chỉ bảo
わすれる|忘れる|quên
もってくる|持ってくる|mang đến
かくにんする|確認する|xác nhận
メールする||gửi mail
チーズ||"cheese!" khi chụp ảnh|exp
`,
C:`
うでどけい|腕時計|đồng hồ đeo tay
おや|親|bố mẹ
おとしだま|お年玉|tiền mừng tuổi
けっこんしき|結婚式|đám cưới
はなたば|花束|bó hoa
くだもの|果物|hoa quả
かれし|彼氏|bạn trai
かのじょ|彼女|cô ấy, bạn gái
やきにく|焼肉|thịt nướng
このまえ|この前|trước đây, hôm trước
ありがたい||biết ơn, đáng quý|i
はらう|払う|trả tiền
おこす|起こす|đánh thức
ほめる|褒める|khen
くれる||(ai) cho mình
あげる||cho, tặng
あんないする|案内する|hướng dẫn
おうえんする|応援する|cổ vũ
しんぱいする|心配する|lo lắng
ごちそうする||mời, khao
しょうたいする|招待する|mời, rủ
かんせいする|完成する|hoàn thành
かならず|必ず|nhất định|adv
ずつ||mỗi ～
ひとりにいっこずつ|一人に一個ずつ|mỗi người một cái|exp
どちらかというと||nếu phải chọn thì|exp
いいんですか||có được không ạ?|exp
`});

ch(14,'日本語しか話せません。','Tôi chỉ nói được tiếng Nhật.',{
A:`
こぜに|小銭|tiền lẻ
せんえんさつ|千円札|tờ 1.000 yên
いちまんえんさつ|一万円札|tờ 10.000 yên
おさつ|お札|tiền giấy
ちず|地図|bản đồ
じはんき|自販機|máy bán hàng tự động
のど||cổ họng
いじょう|～以上|～ trở lên
りょうほう|両方|cả hai
はんぶん|半分|một nửa
デザート||đồ tráng miệng
クッキー||bánh quy
アイスクリーム||kem
サラダ||salad
イベント||sự kiện
ランチセット||suất ăn trưa
ジェットコースター||tàu lượn siêu tốc
こまかい|細かい|nhỏ nhặt; (tiền) lẻ|i
ひつよう|必要|cần thiết|na
かわく|渇く|khát
こまる|困る|khó khăn, khó xử
しめる|閉める|đóng
えいぎょうする|営業する|kinh doanh
こうじする|工事する|thi công
がいしゅつする|外出する|đi ra ngoài
もうすこし|もう少し|một chút nữa|adv
`,
B:`
どうが|動画|video
かお|顔|khuôn mặt
せいかく|性格|tính cách
まえ|～前|～ trước (thời gian)
いちねんまえ|一年前|1 năm trước
いちにちまえ|一日前|1 ngày trước
ふつかまえ|二日前|2 ngày trước
みっかまえ|三日前|3 ngày trước
パスポート||hộ chiếu
テニス||quần vợt
おかしい||lạ, buồn cười|i
だす|出す|lấy ra, đưa ra
あずける|預ける|gửi, giao phó
がっかりする||thất vọng
`,
C:`
しょるい|書類|giấy tờ, hồ sơ
てがみ|手紙|thư
もうしこみ|申し込み|sự đăng ký
ようふく|洋服|quần áo
おべんとう|お弁当|cơm hộp
めがね||kính
ようじ|用事|việc bận
どうぶつ|動物|động vật
エスエフ|SF|khoa học viễn tưởng
だす|出す|gửi (thư)
かう|飼う|nuôi (thú cưng)
おねがいする|お願いする|nhờ vả
かいわする|会話する|trò chuyện
ついでに||nhân tiện|adv
もし||nếu|adv
りょうかい|了解|đã hiểu, đã rõ|exp
`});
})();
