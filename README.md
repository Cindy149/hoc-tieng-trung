# Học tiếng Trung (学中文)

Web app học tiếng Trung cho người mới bắt đầu, cài được lên điện thoại (PWA), không cần Play Store.

- Lộ trình 16 bài: 3 bài phát âm (thanh điệu, phụ âm đầu, vần), 9 bài HSK 1, 4 bài HSK 2.
- Mỗi bài từ vựng: Từ mới → Hội thoại → Tập viết (thứ tự nét) → Kiểm tra. Đạt từ 70% thì mở bài tiếp theo.
- App tự chấm; học viên bấm "Gửi kết quả cho giáo viên" để sao chép kết quả và dán vào Zalo/Messenger.
- Ôn tập bằng thẻ lật, kiểm tra nhanh, tra từ.
- Phát âm dùng giọng đọc tiếng Trung có sẵn của máy. Tiến độ lưu trên máy người học.

## Chạy thử trên máy
```
python3 -m http.server 8000
```
rồi mở http://localhost:8000

## Cài lên điện thoại
Mở link app bằng Chrome (Android) hoặc Safari (iPhone) → menu → "Thêm vào màn hình chính".

## Sửa nội dung bài học
Toàn bộ từ vựng, hội thoại, chữ tập viết nằm trong `js/data.js`. Chữ tập viết mới cần thêm file nét chữ vào `chars/` (lấy từ gói npm `hanzi-writer-data`). Mỗi lần cập nhật, tăng `VERSION` trong `sw.js`.

## Giấy phép
- Thư viện vẽ nét chữ: [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT) — `licenses/hanzi-writer-MIT.txt`
- Dữ liệu nét chữ: hanzi-writer-data, dựa trên Make Me a Hanzi và font Arphic (Arphic Public License) — `licenses/ARPHICPL.TXT`
