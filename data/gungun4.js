/* GUNGUN N5 — ngữ pháp chương 4–14, theo mục lục và phần 文型 của giáo trình.
   Nạp SAU data/gungun2.js. Mỗi mẫu: dòng đầu "# mẫu câu | ý nghĩa", dòng "! ghi chú", các dòng còn lại "câu Nhật = nghĩa". */
(()=>{
const gram=(n,text)=>{
  const out=[];
  for(const line of text.trim().split('\n')){
    const s=line.trim();
    if(s.startsWith('#')){const [t,vi]=s.slice(1).trim().split(' | ');out.push({t,vi,note:'',e:[]});}
    else if(s.startsWith('!')) out[out.length-1].note=s.slice(1).trim();
    else out[out.length-1].e.push(s.split(' = '));
  }
  GUNGUN.chapters.find(c=>c.n===n).gram=out;
};

gram(4,`
# N1（は）từ để hỏi / N2 / A な？ | Câu hỏi thể thường (danh từ, tính từ な)
! Bỏ「ですか」và lên giọng ở cuối câu; trợ từ「は」thường được lược. Trả lời: うん / ううん.
これ、何？ = Cái này là gì?
明日、ひま？ = Mai rảnh không?
# （N1 は）N2 / A な（だよ・だね・だよね） | Câu khẳng định thể thường
! 「です」→「だ」, thường lược「だ」. Giữ「だ」khi có よ・ね・よね theo sau hoặc khi vừa phát hiện ra điều gì.
うん、学生（だよ）。 = Ừ, là sinh viên đấy.
あ、田中さんだ。 = A, anh Tanaka kìa.
# （N1 は）N2 / A な じゃない | Không phải là ～
! Thể thường của「じゃないです / じゃありません」.
ううん、恋人じゃない。 = Không, không phải người yêu.
今日はひまじゃない。 = Hôm nay không rảnh.
# （N1 は）N2 / A な じゃない？ | Chẳng phải là ～ sao?
! Lên giọng ở cuối, dùng để xác nhận ý kiến với người nghe. Ngữ điệu khác với câu phủ định.
あの人、女優じゃない？ = Người kia chẳng phải diễn viên sao?
本当じゃない？ = Thật chứ còn gì nữa?
# （N1 は）N2 / A な だった？ / だった | Đã là ～ (quá khứ)
! Câu hỏi lên giọng ở「だった」; câu khẳng định hạ giọng.
試験、大変だった？ = Thi có vất vả không?
うん、大変だった。 = Ừ, vất vả lắm.
# （N1 は）N2 / A な じゃなかった | Đã không phải là ～
! Thể thường của「じゃなかったです」.
お祭りはひまじゃなかった。 = Hôm lễ hội không rảnh.
昨日は休みじゃなかった。 = Hôm qua không phải ngày nghỉ.
# （N は）A い？ | Câu hỏi thể thường (tính từ い)
! Bỏ「ですか」và lên giọng.
そのケーキ、おいしい？ = Bánh đó ngon không?
忙しい？ = Bận không?
# （N は）A い | Khẳng định thể thường (tính từ い)
! Chỉ bỏ「です」, không thêm「だ」. Trợ từ cuối câu nối trực tiếp: いいね.
うん、おいしい。 = Ừ, ngon.
その髪型、いいね。 = Kiểu tóc đó đẹp nhỉ.
# （N は）～けど、～ | ～ nhưng ～
! Nghĩa giống「が」nhưng thân mật hơn; vế trước và sau thường ở thể thường.
高いけど、おいしい。 = Đắt nhưng ngon.
学生だけど、働いている。 = Là sinh viên nhưng đang đi làm.
# （N は）A いくない / A いかった / A いくなかった | Phủ định và quá khứ của tính từ い (thể thường)
! Bỏ「です」ở cuối câu. いい → よくない・よかった.
映画はおもしろくなかった。 = Phim không hay.
旅行、楽しかった。 = Chuyến đi vui lắm.
`);

gram(5,`
# N（đồ vật）（は）ありますか | Có ～ không?
! Hỏi khi tìm đồ hoặc hỏi cửa hàng có bán không. Phủ định: ありません / ないです. Thêm「ね」cho mềm mại.
この本はありますか。 = Có quyển sách này không?
いいえ、ないですね。 = Không, không có ạ.
# N1（vật, địa điểm）は N2（địa điểm）です | N1 ở N2
! Vị trí so với mốc: 【mốc】の【上・下・中・横・隣・近く】; ở giữa: A と B の間.
本屋は二階です。 = Hiệu sách ở tầng 2.
はさみは机の上です。 = Cái kéo ở trên bàn.
# N1（địa điểm）に N2（vật, địa điểm）が あります | Ở N1 có N2
! Hỏi trong đó có gì dùng「何」.
引き出しの中にはさみがあります。 = Trong ngăn kéo có cái kéo.
銀行と学校の間に何がありますか。 = Giữa ngân hàng và trường có gì?
# N（người, động vật）（は）いますか | ～ có ở đó không?
!「います」dùng cho người và động vật. Lịch sự với bề trên:「いらっしゃいます」.
田中さんはいますか。 = Anh Tanaka có ở đó không?
いいえ、いません。 = Không, không có.
# N1（người, động vật）は N2（địa điểm）です | N1 ở N2
! Cho biết vị trí của người, động vật.
社長は食堂です。 = Giám đốc ở nhà ăn.
猫は椅子の下です。 = Con mèo ở dưới ghế.
# N1（địa điểm）に N2（người, động vật）が います | Ở N1 có N2
! Hỏi: 誰がいますか (người), 何がいますか (động vật).
教室に先生がいます。 = Trong lớp có thầy giáo.
窓の外に何がいますか。 = Ngoài cửa sổ có con gì?
# N には ～ / N にも ～ | Ở N thì ～ / Ở N cũng ～
!「は」nhấn mạnh địa điểm,「も」nghĩa là cũng. Có thể lược「に」.
二階にはトイレがあります。 = Ở tầng 2 thì có nhà vệ sinh.
庭にも犬がいます。 = Ngoài sân cũng có chó.
# N1 と N2 | N1 và N2
! Nối hai danh từ cùng loại. Không dùng khi cùng một người/vật giữ cả hai vai, hoặc nối từ không phải danh từ.
机と椅子があります。 = Có bàn và ghế.
猫と犬がいます。 = Có mèo và chó.
# Số lượng từ ＋ います / あります | Có (số lượng) người / con / cái
! Lượng từ đứng ngay trước động từ, không thêm「が」. Đếm: ～人, ～匹, ～つ. Sở hữu dùng「（に）は」.
子どもが二人います。 = Có hai đứa con.
りんごが三つあります。 = Có ba quả táo.
`);

gram(6,`
# V ます / V ました | Làm V (hiện tại, tương lai) / đã làm V
! ます: phi quá khứ (thói quen, sẽ làm); ました: quá khứ.
毎日働きます。 = Hằng ngày tôi làm việc.
昨日は早く寝ました。 = Hôm qua tôi ngủ sớm.
# ～時に V | Làm V vào lúc ～ giờ
!「に」chỉ thời điểm. Không dùng「に」với từ chỉ thời gian chung: 今日, 昨日, 明日, 毎朝, 来週…
7時に起きます。 = Tôi dậy lúc 7 giờ.
何時に寝ますか。 = Bạn ngủ lúc mấy giờ?
# ～時間 / ～分 V | Làm V trong ～ tiếng / phút
! Không thêm trợ từ sau lượng từ chỉ khoảng thời gian.
毎日2時間勉強します。 = Hằng ngày tôi học 2 tiếng.
30分歩きます。 = Tôi đi bộ 30 phút.
# ～から ～まで V | Làm V từ ～ đến ～
!「から」điểm bắt đầu,「まで」điểm kết thúc; dùng riêng từng từ cũng được.
9時から5時まで働きます。 = Tôi làm việc từ 9 giờ đến 5 giờ.
水曜日まで東京にいます。 = Tôi ở Tokyo đến thứ Tư.
# V ません / V ませんでした | Không làm V / đã không làm V
! Phủ định của V ます và V ました.
今日は出かけません。 = Hôm nay tôi không ra ngoài.
昨日は休みませんでした。 = Hôm qua tôi không nghỉ.
# N（địa điểm）へ / に 帰ります | Về N
! N là nơi thân thuộc (nhà, quê, nước mình). 「へ」đọc là え, thay bằng「に」được.
毎年実家に帰ります。 = Hằng năm tôi về nhà bố mẹ.
8時にうちへ帰ります。 = 8 giờ tôi về nhà.
# N（địa điểm）へ / に 行きます | Đi đến N
! Di chuyển rời xa chỗ người nói, hoặc giữa hai nơi khác.
明日デパートへ行きます。 = Mai tôi đi trung tâm mua sắm.
どこに行きますか。 = Bạn đi đâu?
# N（địa điểm）へ / に 来ます | Đến N
! N là nơi người nói đang ở; dùng khi di chuyển lại gần.
去年日本へ来ました。 = Năm ngoái tôi đến Nhật.
いつここに来ますか。 = Khi nào bạn đến đây?
# N を V | Làm V với đối tượng N
!「を」đứng sau đối tượng chịu tác động. Hỏi: 何を V ますか.
昨日、本を買いました。 = Hôm qua tôi mua sách.
今朝、何を食べましたか。 = Sáng nay bạn ăn gì?
# N（địa điểm）で V | Làm V ở N
!「で」nơi diễn ra hành động;「に」nơi tồn tại;「へ」hướng di chuyển.
食堂で昼ご飯を食べます。 = Tôi ăn trưa ở nhà ăn.
うちで音楽を聞きます。 = Tôi nghe nhạc ở nhà.
# N と V | Làm V cùng N
!「と」chỉ người cùng làm. Làm một mình:「一人で」.
家族と旅行します。 = Tôi đi du lịch cùng gia đình.
一人で映画を見ます。 = Tôi xem phim một mình.
# N1 とか N2（とか）～ / N1 や N2（など） | Nào là N1, N2…
! Liệt kê tiêu biểu.「とか」dùng khi nói,「や～など」dùng khi viết; không trộn hai cách.
サッカーとかテニスとかをします。 = Tôi chơi bóng đá, quần vợt các thứ.
本や雑誌などを読みます。 = Tôi đọc sách, tạp chí v.v.
`);

gram(7,`
# どこ / 誰 / 何 ＋ か（trợ từ）＋ V か | Có V đâu đó / ai đó / cái gì đó không?
! Hỏi xem hành động có xảy ra không. へ・に・を・が lược được; と・で không lược.
どこか行きますか。 = Bạn có đi đâu đó không?
誰かいますか。 = Có ai ở đó không?
# どこ / 誰 / 何 ＋（trợ từ）も ＋ V phủ định | Chẳng ～ gì / ai / đâu
! Phủ định hoàn toàn.
どこも行きません。 = Tôi chẳng đi đâu cả.
今朝は何も食べませんでした。 = Sáng nay tôi chẳng ăn gì.
# N を（số lượng）ください / お願いします | Cho tôi (số lượng) N
! Đếm: ～冊, ～枚, ～本, ～杯, ～個, ～台. Nối nhiều món bằng「と」sau lượng từ.
コーヒーを二つください。 = Cho tôi hai cà phê.
この紙を3枚とペンを1本お願いします。 = Cho tôi 3 tờ giấy này và 1 cái bút.
#（khoảng thời gian）に（tần suất / số lượng）V | Làm V bao nhiêu lần trong ～
! Phó từ tần suất よく, ときどき, たまに, あまり đứng trước động từ.
一週間に2回泳ぎます。 = Một tuần tôi bơi 2 lần.
よく映画を見ますか。 = Bạn hay xem phim không?
`);

gram(8,`
#（N は）～が V（thể khả năng） | N có thể V
! Chỉ năng lực hoặc điều kiện cho phép.「を」thường đổi thành「が」. Nhóm 1: い→え＋ます; nhóm 2: ～られます; します→できます; 来ます→来られます.
妹は料理が作れます。 = Em gái tôi nấu ăn được.
今日は泳げますね。 = Hôm nay bơi được nhỉ.
# N（phương tiện, công cụ）で V | Làm V bằng N
! Hỏi:「何で」. Đi bộ nói「歩いて」, không dùng「で」.
バスで行けます。 = Đi được bằng xe buýt.
何で学校へ行きますか。 = Bạn đến trường bằng gì?
# số tiền / thời gian ＋ くらいです / かかります | Mất khoảng ～
! Diễn tả tiền hoặc thời gian cần thiết. から・まで còn dùng cho địa điểm.
駅まで10分くらいです。 = Đến ga khoảng 10 phút.
飛行機で5時間かかります。 = Đi máy bay mất 5 tiếng.
# số tiền / thời gian ＋ で V | Làm V được với ～ (tiền) / trong ～ (thời gian)
! Hỏi: いくらで / どのくらいで.
この店では100円でアイスクリームが食べられます。 = Quán này 100 yên là ăn được kem.
1万円で何が買えますか。 = 10.000 yên mua được gì?
# N1 は N2 が 好き・嫌い / 上手・下手 / 得意・苦手 です | N1 thích, ghét / giỏi, kém N2
!「が」đứng sau nội dung. Thêm được とても・まあまあ・あまり・全然 phía trước.
妹は料理が苦手です。 = Em gái tôi nấu ăn không giỏi.
山田さんは歌があまり上手じゃないです。 = Anh Yamada hát không giỏi lắm.
# ～から、～ | Vì ～ nên ～
! Thể thường ＋から dùng phổ biến. Hỏi lý do: どうして.「から」đặt cuối câu trả lời được.
明日は休みだから、遊びに行きます。 = Mai nghỉ nên tôi đi chơi.
どうしてですか。… 好きですから。 = Tại sao? … Vì tôi thích.
# N1 は N2 が A です | N1 có N2 (mang đặc điểm) A
! N2 là một bộ phận hay khía cạnh của N1.
妹は髪が長いです。 = Em gái tôi tóc dài.
日本は食べ物がおいしいです。 = Nhật Bản đồ ăn ngon.
# N が V ます / A です | Chính N là ～
!「が」khi N là thông tin mới hoặc cần nhấn mạnh; sau từ để hỏi bắt buộc dùng「が」. Chủ đề đã biết dùng「は」.
マイさんが来ました。 = Chị Mai đến rồi.
どの料理が一番有名ですか。 = Món nào nổi tiếng nhất?
`);

gram(9,`
# V ます → V る | Thể từ điển (khẳng định thể thường)
! Nhóm 1: い→う; nhóm 2: ます→る; nhóm 3: します→する, 来ます→来る.
明日、飲み会に行く。 = Mai tôi đi nhậu.
7時に起きる。 = Tôi dậy lúc 7 giờ.
# V ますか → V る？ | Câu hỏi thể thường
! Lên giọng ở cuối. Trả lời: うん、行く / ううん、行かない.
明日の飲み会、行く？ = Buổi nhậu mai đi không?
コーヒー、飲む？ = Uống cà phê không?
# V る こと / N が できます | Có thể V / làm được N
!「こと」danh từ hóa động từ. Hay dùng trong văn viết, văn nói thường dùng thể khả năng.
ピアノを弾くことができます。 = Tôi có thể chơi piano.
ここで予約ができます。 = Có thể đặt trước ở đây.
# ～V る ことです | ～ là việc V
! Dùng nói về sở thích, ước mơ.
趣味は切手を集めることです。 = Sở thích là sưu tầm tem.
夢は家を建てることです。 = Ước mơ là xây nhà.
# V ません → V ない | Thể phủ định thường
! Nhóm 1: い→あ＋ない (い cuối → わ); nhóm 2: ます→ない; します→しない; 来ます→来ない; あります→ない.
今日は行かない。 = Hôm nay không đi.
朝ご飯は食べない。 = Không ăn sáng.
#（一緒に）V ない？ | Cùng V không?
! Thể thường của「V ませんか」, dùng với bạn bè, người thân. Lên giọng ở cuối.
お昼ご飯、食べない？ = Ăn trưa không?
一緒に映画を見ない？ = Đi xem phim cùng không?
# V（khả năng）ます → V る / ない | Thể khả năng ở thể thường
! Chia giống động từ nhóm 2: 泳げる / 泳げない.
漢字が書ける。 = Viết được chữ Hán.
お酒は飲めない。 = Không uống được rượu.
# V ました → V た | Thể quá khứ thường
! Chia giống thể て: ます→た; します→した. Phủ định: ～なかった. 行きます→行った.
昨日ドラマ、見た？ = Hôm qua xem phim không?
ううん、見なかった。 = Không, không xem.
# V（khả năng）た / なかった ・ V たい ở thể thường | Quá khứ của thể khả năng, và muốn V
! Thể khả năng chia như nhóm 2. ～たい chia như tính từ い: bỏ「です」.
昨日は寝られなかった。 = Hôm qua không ngủ được.
いちごケーキ、食べたい。 = Muốn ăn bánh dâu.
`);

gram(10,`
# V ましょう → V よう | Thể ý chí (Cùng V nào)
! Nhóm 1: い→おう; nhóm 2: ます→よう; します→しよう; 来ます→来よう（こよう）.
新しいカフェに行こう。 = Đi quán cà phê mới nào.
一緒に勉強しよう。 = Cùng học nào.
# V1 る / N の ＋ 前に、V2 | Trước khi V1 / N thì V2
! V1 luôn ở thể từ điển dù câu ở quá khứ; thì của câu theo V2.
ご飯を食べる前に、手を洗います。 = Trước khi ăn tôi rửa tay.
コンサートの前に、食事しました。 = Trước buổi hòa nhạc tôi đã ăn.
# V1 た / N の ＋ 後で、V2 | Sau khi V1 / N thì V2
! V1 luôn ở thể た; thì của câu theo V2.
仕事が終わった後で、飲みに行きます。 = Xong việc tôi đi uống.
授業の後で、図書館へ行きました。 = Sau giờ học tôi đến thư viện.
# V1 たら、V2 | V1 xong thì V2
! Vế sau thường là hành động có ý chí. Hai chủ thể khác nhau thì chủ thể vế trước đi với「が」.
駅に着いたら、電話するね。 = Đến ga thì mình gọi nhé.
家に帰ったら、テレビを見ます。 = Về nhà tôi sẽ xem tivi.
# V た ばかりだ | Vừa mới V
! Khoảng thời gian tùy cảm nhận người nói.「ばかり」xử lý như danh từ.
さっき起きたばかりだ。 = Vừa mới ngủ dậy.
このかばんは昨日買ったばかりだから、きれいです。 = Cặp này mới mua hôm qua nên còn đẹp.
# V た ことが あります | Đã từng V
! Hay đi với 前に, ～度. Chưa từng: 一度も V たことがありません.
日本へ行ったことがあります。 = Tôi đã từng đến Nhật.
母は一度も海外に行ったことがありません。 = Mẹ tôi chưa từng ra nước ngoài.
`);

gram(11,`
# V ば / A い ければ、～ | Nếu ～ thì ～
! Nhóm 1: う→えば; nhóm 2: る→れば; すれば, 来れば（くれば）; い→ければ; ない→なければ. Vế sau là điều mong đợi; nếu vế trước là động từ ý chí thì vế sau không dùng câu ý chí, thúc giục.
予約すれば大丈夫ですよ。 = Đặt trước là ổn thôi.
高ければ、買いません。 = Nếu đắt thì không mua.
# Từ nghi vấn ＋ V ば、～か | Nên V thế nào / khi nào / ở đâu thì ～?
! Hỏi ý kiến, xin lời khuyên; thường đi với「いい」.
お金がありません。どうすればいいですか。 = Tôi không có tiền. Nên làm thế nào?
どこで買えばいいですか。 = Nên mua ở đâu?
# V なければ、～（phủ định） | Nếu không V thì không ～
! Câu điều kiện phủ định.
急がなければ、間に合いません。 = Không nhanh thì không kịp.
勉強しなければ、合格できません。 = Không học thì không đỗ được.
# V なければ なりません / いけません・V ないと いけません | Phải V
! Nghĩa vụ hoặc việc tự thấy cần làm.「ないといけません」thân mật hơn, có thể lược「いけません」.
予約しなければいけません。 = Phải đặt trước.
薬を飲まないといけません。 = Phải uống thuốc.
# V なきゃ、～ | Nếu không V thì ～ (văn nói)
! Nói ngắn của「なければ」.
急がなきゃ、遅れるよ。 = Không nhanh là muộn đấy.
行かなきゃ、わからない。 = Không đi thì không biết được.
# V なきゃ いけない | Phải V (văn nói)
! 「なりません / いけない / だめだ」phía sau có thể lược.
明日は早く起きなきゃいけない。 = Mai phải dậy sớm.
もう帰らなきゃ。 = Phải về rồi.
`);

gram(12,`
# V1 て、V2 て、…V | V1 rồi V2, rồi…
! Thể て chia giống thể た (行きます→行って). Liệt kê 2–3 hành động theo thứ tự; thì theo động từ cuối.
シャワーを浴びて、寝ます。 = Tắm rồi đi ngủ.
朝起きて、ご飯を食べて、出かけました。 = Sáng dậy, ăn cơm rồi ra ngoài.
# V1 てから V2 | Sau khi V1 rồi mới V2
! Nhấn mạnh thứ tự; hai vế có thể khác chủ thể; một câu chỉ dùng một lần.
日本に来てから、日本語を勉強しました。 = Sau khi đến Nhật tôi mới học tiếng Nhật.
父が帰ってから、ご飯を食べます。 = Bố về rồi mới ăn cơm.
#（N は）V て います（đang diễn ra） | N đang V
! Văn nói thân mật hay lược「い」: V てる.
今、ご飯を食べています。 = Bây giờ đang ăn cơm.
何をしていますか。 = Bạn đang làm gì?
# N が V て います（hiện tượng trước mắt） | N đang V (ngay trước mắt)
! Báo cho người nghe điều đang xảy ra; chủ thể đi với「が」.
雨が降っています。 = Trời đang mưa.
鳥が飛んでいます。 = Chim đang bay.
#（N は）V て います（thói quen） | N thường V
! Thói quen, lối sống, hành động lặp lại.
毎朝走っています。 = Sáng nào tôi cũng chạy.
週に1回ジムに通っています。 = Mỗi tuần tôi đi tập gym 1 lần.
# N が V て います（trạng thái kết quả） | N đang ở trạng thái ～
! Kết quả còn lại của hành động.「ある・いる」không có dạng này. ていました: trạng thái thấy trong quá khứ.
かばんが開いていますよ。 = Cặp đang mở kìa.
桜が咲いています。 = Hoa anh đào đang nở.
#（N は）V て います（trạng thái kéo dài） | Đang V (lâu dài)
! Với 住む, 結婚する, 働く, 勉強する…
東京に住んでいます。 = Tôi đang sống ở Tokyo.
兄は結婚しています。 = Anh tôi đã kết hôn.
# N を 知っていますか | Bạn có biết N không?
! Biết: 知っています. Không biết: 知りません (không dùng 知っていません). Trước đó không biết: 知りませんでした.
「東京タワー」を知っていますか。 = Bạn biết tháp Tokyo không?
いいえ、知りません。 = Không, tôi không biết.
`);

gram(13,`
# N でも いい / 大丈夫 です | N cũng được
! Phương án chấp nhận được. Theo sau: いい, 大丈夫, 構いません, thể khả năng. Từ để hỏi＋でも: いつでも, 誰でも, どこでも.
サインでもいいですか。 = Ký tên cũng được chứ?
いつでも大丈夫です。 = Lúc nào cũng được.
# V ても いいですか | Tôi V được không?
! Xin phép. Đồng ý: はい、どうぞ. Từ chối nhẹ: すみません、（～は）ちょっと….
写真を撮ってもいいですか。 = Tôi chụp ảnh được không?
すみません、写真はちょっと…。 = Xin lỗi, ảnh thì hơi…
# V ても いいです | V cũng được
! Chủ động cho phép (kèm よかったら) hoặc nói điều quy định cho phép.
よかったら、座ってもいいですよ。 = Nếu muốn thì ngồi cũng được.
ここで食べてもいいです。 = Ăn ở đây được.
# V なくても いいです | Không V cũng được
! Có thể thay いい bằng 大丈夫, 構いません.
明日は来なくてもいいです。 = Mai không đến cũng được.
靴を脱がなくても大丈夫です。 = Không cởi giày cũng không sao.
# V て ください / V ないで ください | Hãy V / Xin đừng V
! Yêu cầu, chỉ thị, mời. Thân mật: V て / V ないで. Nhờ việc có lợi cho mình nên dùng cách lịch sự hơn.
ここに名前を書いてください。 = Hãy viết tên vào đây.
写真を撮らないでください。 = Xin đừng chụp ảnh.
# V て くれますか（→ V て くれる？） | V giúp tôi được không?
! Nhờ lịch sự hơn「V てください」; thể thường dùng với người ngang hàng, thân thiết.
ちょっと手伝ってくれる？ = Giúp mình một chút được không?
ドアを開けてくれますか。 = Mở cửa giúp tôi được không?
# V て くれませんか / V て くださいませんか | Làm ơn V giúp tôi được không?
! Dùng khi không chắc đối phương có làm không; くださいませんか lịch sự hơn, dùng với bề trên.
すみませんが、もう一度説明してくれませんか。 = Phiền bạn giải thích lại được không?
先生、この漢字を教えてくださいませんか。 = Thưa thầy, thầy dạy em chữ này được không ạ?
# N1 は / が（私に）N2 を くれる / くださる | N1 cho tôi N2
! N1 là người cho; người bề trên dùng くださる (ます: くださいます).
友達が（私に）花をくれました。 = Bạn tặng tôi hoa.
先生が本をくださいました。 = Thầy cho tôi sách.
# N は / が（私に）～V て くれる / くださる | N làm ～ cho tôi
! Thể hiện lòng biết ơn.
母がお弁当を作ってくれました。 = Mẹ làm cơm hộp cho tôi.
先輩が仕事を手伝ってくださいました。 = Tiền bối đã giúp tôi làm việc.
# N1 は / が N2 に N3 を あげる / さしあげる | N1 tặng N2 cái N3
! あげる với bạn bè, người dưới; さしあげる với bề trên. Hạn chế nói trực tiếp với bề trên.
私は妹にお年玉をあげました。 = Tôi mừng tuổi cho em gái.
部長にお土産をさしあげました。 = Tôi biếu quà trưởng phòng.
# N1 は / が N2 に V て あげる / さしあげる | N1 làm ～ cho N2
! Tránh dùng với bề trên hoặc người chưa thân vì nghe như ban ơn.
弟に宿題を教えてあげました。 = Tôi chỉ bài cho em trai.
友達に傘を貸してあげた。 = Tôi cho bạn mượn ô.
`);

gram(14,`
# V ましょうか / V ようか | Để tôi V nhé
! Đề nghị giúp; không mang cảm giác ban ơn.
荷物を持ちましょうか。 = Để tôi cầm hành lý nhé.
手伝おうか。 = Để mình giúp nhé.
# N / số từ ＋ しか ～ない | Chỉ ～ (ít, không đủ)
!「しか」luôn đi với phủ định; thay「を・が」, đứng sau に・で・から.
日本語しか話せません。 = Tôi chỉ nói được tiếng Nhật.
100円しかない。 = Chỉ có 100 yên.
# N / số từ ＋ だけ | Chỉ ～
! Giới hạn trung tính. Đứng trước を・が (có thể lược); trước hoặc sau に・へ・で・と・から.
朝はコーヒーだけ飲みます。 = Buổi sáng tôi chỉ uống cà phê.
一つだけください。 = Cho tôi một cái thôi.
# N（chủ đề）は ～ | Còn N thì ～
!「は」nêu chủ đề: には, へは, では, とは; thay cho を・が. Không đi sau từ để hỏi.
デザートは食べますか。 = Tráng miệng thì bạn ăn không?
図書館へはバスで行きます。 = Đến thư viện thì đi xe buýt.
# N1 は ～が / けど、N2 は ～ | N1 thì ～ còn N2 thì ～
! So sánh, nhấn sự khác biệt; bỏ một vế vẫn hiểu ngầm điều ngược lại.
肉は食べるけど、魚は食べない。 = Thịt thì ăn, cá thì không.
サッカーはしませんが…。 = Bóng đá thì tôi không chơi… (môn khác thì có).
# A い / A な ＋ さ | Danh từ chỉ mức độ
! おいしい→おいしさ, いい→よさ, 大変→大変さ. Một số tính từ な như 嫌い không đi với さ.
この料理のおいしさに驚きました。 = Tôi ngạc nhiên vì món này ngon đến thế.
富士山の高さはどのくらいですか。 = Núi Phú Sĩ cao bao nhiêu?
# N / V（thể thường）＋ なら | Nếu (nói về) ～ thì ～
! Nhắc lại chủ đề đối phương đang nói rồi đưa lời khuyên, yêu cầu.
ベトナム料理なら、駅前の店がいいですよ。 = Món Việt thì quán trước ga ngon đấy.
郵便局に行くなら、この手紙を出してくれる？ = Nếu đi bưu điện thì gửi giúp lá thư này nhé?
# N / A な ＋ なら | Nếu ～ thì
! Điều kiện cho danh từ và tính từ な (động từ, tính từ い dùng thể ば).
ひまなら、遊びに行こう。 = Rảnh thì đi chơi.
雨なら、行きません。 = Mưa thì tôi không đi.
`);
})();
