# Việc cần làm với âm thanh (cần người/giọng VieNeu-TTS thu lại)

Văn bản đã được sửa theo rà soát sư phạm (23/12/2026). Các file mp3 dưới đây vẫn là bản cũ, đọc khác với chữ hiện trên màn hình:

| File | Chữ hiện (đúng) | mp3 cũ đang đọc |
|---|---|---|
| `rh-at.mp3` | "Vần at. bờ at bat sắc bát. cái bát." | "Vần át. bờ át bát sắc bát." |
| `dg-gh.mp3` | "Âm gờ kép. gờ ê ghê sắc ghế..." | "Âm gờ ghép..." |
| `dg-ngh.mp3` | "Âm ngờ kép. ngờ e nghe sắc nghé..." | "Âm ngờ ghép..." |

Chạy `node scripts/export-tts-texts.mjs` để xuất lại toàn bộ văn bản cần đọc.

## Đề xuất cho lần thu âm tới (cần giáo viên lớp 1 duyệt)
- Từ minh họa chữ cái nên bắt đầu bằng chính chữ đó (hiện: A "Quả na", Ă "Mặt trăng", Â "Cái cân", Đ "Đèn ông sao", Ơ "Quả bơ", U "Quả đu đủ", H "Bông hoa", L "Chiếc lá", P "Đèn pin"). Gợi ý: ao cá, ăn cơm, cái ấm, đồng hồ, ớt, ú òa, hoa hồng, lá cây, pin.
- Nghĩa từ khó/ít quen cho trẻ: bá ("cây bá"), bạ ("danh bạ"), bì ("bì thư" → "phong bì"), la ("nốt la" → "con la"), bo ("bé Bo" → "bo tóc").
- Nên có giáo viên Tiểu học nghe duyệt 29 file `let-*.mp3` (âm đơn như "bờ", "cờ" thường bị TTS đọc sai) và các thanh điệu.
