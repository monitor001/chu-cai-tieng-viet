# Việc cần làm với âm thanh (cần người/giọng VieNeu-TTS thu lại)

Đã thu lại 23/12/2026 bằng VieNeu-TTS-Rust v0.2.5 (giọng mặc định `ngoc_huyen`): `rh-at.mp3`, `dg-gh.mp3`, `dg-ngh.mp3` — khớp với chữ đã sửa (vần at, gờ kép, ngờ kép). Chưa có người nghe duyệt.

Chạy `node scripts/export-tts-texts.mjs` để xuất văn bản; tạo lại bằng `_tools/vieneu_batch.py` khi cần.

## Đề xuất cho lần thu âm tới (cần giáo viên lớp 1 duyệt)
- Từ minh họa chữ cái nên bắt đầu bằng chính chữ đó (hiện: A "Quả na", Ă "Mặt trăng", Â "Cái cân", Đ "Đèn ông sao", Ơ "Quả bơ", U "Quả đu đủ", H "Bông hoa", L "Chiếc lá", P "Đèn pin"). Gợi ý: ao cá, ăn cơm, cái ấm, đồng hồ, ớt, ú òa, hoa hồng, lá cây, pin.
- Nghĩa từ khó/ít quen cho trẻ: bá ("cây bá"), bạ ("danh bạ"), bì ("bì thư" → "phong bì"), la ("nốt la" → "con la"), bo ("bé Bo" → "bo tóc").
- Nên có giáo viên Tiểu học nghe duyệt 29 file `let-*.mp3` (âm đơn như "bờ", "cờ" thường bị TTS đọc sai) và các thanh điệu.
