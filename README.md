# monkey-type-jp (KanaType)

Luyện gõ romaji → hiragana / katakana, đoạn văn, và **Minna no Nihongo bài 1–25**, bộ thủ, lục thư, ngày tháng và giáo trình GUNGUN N5.

Chạy: mở `index.html`, hoặc `python -m http.server` rồi vào http://localhost:8000.

## Tab "Minna 1–25"

- **Loại**: từ vựng · kanji (từ có kanji + Hán Việt) · ngữ pháp (câu ví dụ của từng mẫu câu)
- **📚 chọn bài**: bật/tắt từng bài hoặc theo cụm 1–5, 6–10…
- **🙈 ghi nhớ**: ẩn kana, chỉ còn gợi ý (nghĩa / kanji) — gõ romaji từ trí nhớ, `space` để xem đáp án
- **Thứ tự**: ngẫu nhiên · tuần tự (nhớ vị trí đã học) · ưu tiên mục hay sai
- **📖 xem bảng**: bảng từ vựng/kanji/ngữ pháp, có che kana/nghĩa/kanji để tự kiểm tra; bảng từ vựng/kanji có ô tìm kiếm (khớp một phần theo kanji, kana, Hán Việt, nghĩa; gõ không dấu cũng được)
- Cuối lượt: danh sách mục đã ôn, mục sai nằm trên cùng, nút "luyện lại mục sai"

## Tab "Bộ thủ 214"

- **📖 bảng 214**: 214 bộ thủ chia theo số nét (tên Hán Việt, nghĩa, dạng biến thể như 亻 氵 扌), che tên / nghĩa / bộ để tự kiểm tra, đánh dấu ★ đã thuộc, bấm ô để xem cách viết
- **🧠 luyện nhớ**: gõ tên Hán Việt (không dấu cũng được) · chọn nghĩa · chọn bộ · mix; bộ trả lời sai sẽ được hỏi lại sau vài câu; cuối lượt có "luyện lại bộ sai"
- **✍ luyện viết**: xem từng nét chạy theo đúng thứ tự (có tên nét: ngang, sổ, phẩy, mác…) · tập viết theo nét mờ · viết theo trí nhớ không gợi ý. Vẽ bằng chuột hoặc cảm ứng, app chấm từng nét (đúng hình, đúng chiều, đúng thứ tự) và gợi ý khi sai nhiều lần
- Lọc theo số nét (chọn nhiều nhóm cùng lúc), "❗ hay sai", "☆ chưa thuộc"; tiến độ lưu trong trình duyệt

## Tab "Lục thư" (六書)

Hiểu kanji được tạo ra như thế nào: 象形 tượng hình · 指事 chỉ sự · 会意 hội ý · 形声 hình thanh · 転注 chuyển chú · 仮借 giả tá.

- **📘 học 6 loại**: định nghĩa, cách nhận biết, ví dụ bấm được (công thức ghép bộ, nghĩa gốc)
- **🧩 họ âm 形声**: các chữ chung một phần chỉ âm nên cùng âm On (青 → 清 晴 請 情 精 …), có che âm / che nghĩa để tự kiểm tra
- **🧱 bộ gợi nghĩa**: mỗi bộ thủ báo hiệu nhóm nghĩa nào (氵 nước, 扌 tay, 言 lời nói…), kèm các chữ ví dụ
- **🧠 luyện tập**: phân loại chữ · gõ romaji đoán âm On từ các chữ cùng họ âm · chọn bộ gợi nghĩa · ghép nghĩa các phần của chữ hội ý; câu sai được hỏi lại

`data/rikusho.js` do tôi biên soạn tay (không lấy từ trang web nào), sửa trực tiếp được. Một số chữ có nhiều cách phân tích (đặc biệt 転注), nên coi đây là cách giải thích phổ biến để dễ nhớ chứ không phải kết luận duy nhất.

## Tab "Ngày & số" (日)

Luyện đọc **ngày (mùng 1–31), tháng, thứ và số đếm** bằng cách gõ romaji. Số đếm gồm: số 0–10 · 百千万 (300 さんびゃく, 600 ろっぴゃく, 8000 はっせん, 10000 いちまん…) · ～つ · ～人 · ～時 · ～分 · ～歳.

- **📖 bảng**: 31 ngày · 12 tháng · 7 thứ · 何日/何月/何曜日, ô viền vàng là chỗ hay nhầm (4日 よっか, 14日, 17日, 19日, 20日 はつか, 24日, 27日, 29日; 4月 し · 7月 しち · 9月 く). Che cách đọc / che nghĩa, bấm vào ô bị che để xem
- **⌨ luyện gõ**: mix · mùng 1–10 · ngày hay nhầm · cả 31 ngày · tháng · thứ · tháng + ngày (vd 7月4日 → shichigatsu yokka). Hiện kanji + nghĩa / chỉ kanji / chỉ nghĩa; ngẫu nhiên hoặc ưu tiên mục hay sai (lưu trong trình duyệt). Gõ đúng là tự qua câu, `enter` để kiểm tra, câu sai được hỏi lại sau vài câu
- Chấp nhận cả `si/shi`, `ti/chi`, `tu/tsu`, `hu/fu`, `zi/ji`; ん trước nguyên âm/y gõ `nn` hoặc `n'` như bộ gõ IME

Dữ liệu ở `data/ngay.js`, sửa trực tiếp được.

## Tab "GUNGUN N5" (語)

Học theo giáo trình **GUNGUN JOUTATSU N5**, chương 1–14.

- **📚 chọn bài**: bật/tắt từng bài từ vựng (4A, 4B…), mục chữ Hán của chương (漢), cả chương, hoặc chọn nhanh 1–7 / 8–14
- **📖 học**
  - **từ vựng**: theo từng bài: kanji, cách đọc, romaji, nghĩa (có che cách đọc / che nghĩa, bấm ô bị che để xem)
  - **ngữ pháp**: chương 1–14, kèm nghĩa, ghi chú cách dùng và câu ví dụ
  - **kanji ON/KUN**: kanji của các bài đã chọn: Hán Việt, âm ON (katakana), âm KUN (hiragana, phần sau "-" là okurigana), nghĩa và từ ví dụ trong bài
  - màn từ vựng và kanji có ô tìm kiếm (khớp một phần, gõ không dấu cũng được)
- **⌨ luyện tập**: ON + KUN, âm ON, âm KUN, từ có kanji, từ vựng hoặc mix; **gõ romaji** hoặc **trắc nghiệm** (phím 1–4); ngẫu nhiên hoặc ưu tiên mục hay sai (lưu trong trình duyệt). Câu sai được hỏi lại sau vài câu; với câu ON/KUN, trả lời xong hiện các từ trong bài dùng chữ đó

Dữ liệu ở `data/gungun.js` (chương 1–3), `data/gungun2.js` (từ vựng chương 4–14) và `data/gungun3.js` (ON/KUN bổ sung, chữ Hán từng chương), sửa trực tiếp được. Từ vựng và danh sách chữ Hán lấy từ giáo trình; âm ON/KUN được bổ sung theo kiến thức chuẩn, nên đối chiếu với sách nếu thấy khác.

## Tab "Kanji N5" (漢)

Chữ Hán theo mục 漢字 của giáo trình GUNGUN N5, chương 1–14, chia theo mục (1.1, 1.2…).

- **📚 chọn mục**: bật/tắt từng mục, cả chương, hoặc chương 1–7 / 8–14
- **📖 học**: Hán Việt, âm ON / KUN theo sách, nghĩa và từ ví dụ (có che âm / che nghĩa), có ô tìm kiếm theo chữ, Hán Việt, nghĩa, âm đọc, từ ví dụ
- **⌨ luyện tập**: âm ON, âm KUN, đọc từ, Hán Việt, chọn chữ Hán hoặc mix; gõ romaji hoặc trắc nghiệm (Hán Việt và chọn chữ luôn là trắc nghiệm)

Dữ liệu ở `data/kanji.js`, ngữ pháp chương 4–14 ở `data/gungun4.js` (ghi chú và câu ví dụ được soạn lại, không chép nguyên văn sách).

## Dữ liệu

`data/minna.js` được trích từ https://riki.edu.vn/minna-no-nihongo/bai-1 … bai-25 (từ vựng, ngữ pháp, câu ví dụ).
Hán Việt của kanji được thêm tay. Có thể sửa trực tiếp file này (`v`: `[kana, kanji, nghĩa]`, `g`: mẫu câu + ví dụ).

`data/botthu.js`: danh sách 214 bộ thủ, Hán Việt và nghĩa lấy từ https://kohi.vn/blog/tron-bo-214-bo-thu-trong-tieng-nhat-m5iot (đã sửa vài ký tự lỗi trên trang gốc: 丨, 骨). Thứ tự nét viết lấy từ [KanjiVG](http://kanjivg.tagaini.net) © Ulrich Apel, giấy phép CC BY-SA 3.0. Bộ 辵 được tập ở dạng 辶. Số nét hiển thị khi viết là số nét thật của chữ trong KanjiVG nên vài bộ (瓜 臣 韋) hơn 1 nét so với bảng Khang Hy.

Lưu ý: danh sách từ vựng của Riki ở các bài sau (14–15, 18–25) không đầy đủ so với giáo trình, nên số từ ít hơn.
