# CP015 — Kiểm thử trên thiết bị thật

Trạng thái: CHƯA CHẠY trên PC/điện thoại thật. Đây là checklist, không phải báo cáo PASS.

## Chuẩn bị
- Windows: mở index.html bằng Edge hoặc Chrome. Android: giải nén, mở bằng trình duyệt hỗ trợ file HTML cục bộ; nếu trình duyệt chặn file, dùng máy chủ tĩnh local phù hợp, không tắt chính sách bảo mật.
- Nếu file URL không giữ localStorage, trên PC có Python chạy `python -m http.server 8080 --bind 127.0.0.1` trong thư mục game rồi mở `http://127.0.0.1:8080/`. Đây là phục vụ file tĩnh, không có backend hoặc Internet bắt buộc.
- Từ Alpha07, xuất JSON trước khi thử Alpha08. Alpha08 dùng nguyên schema/key v7. Không chạy hai bản cùng lúc trên cùng origin; file URL ở thư mục khác có thể không chia sẻ save, khi đó nhập JSON.
- Chạy `node test-all.cjs` (Node 18+) nếu có môi trường Node. Không thay thế playtest bằng bộ kiểm thử mô phỏng.

## Ca kiểm thử (ghi PASS / FAIL / BLOCKED cho từng thiết bị)
| ID | Thao tác | Kết quả mong đợi |
|---|---|---|
| D01 | Khởi động offline, chọn mỗi starter ở một bản lưu riêng | Không thiếu hình, không lỗi tải JS, đúng starter |
| D02 | WASD/mũi tên; chạm đất; kéo joystick ngang/chéo | Không tăng tốc chéo, không đi xuyên vật cản |
| D03 | Giữ joystick và chạm kỹ năng bằng ngón khác; nhả hai ngón | Không kẹt joystick hoặc lệnh di chuyển |
| D04 | Chuyển tab, thu nhỏ, mở menu Save JSON, Escape | Dừng input, thời gian mô phỏng tạm dừng khi tab ẩn hoặc modal Save mở |
| D05 | Chọn Kin xa hơn 8 ô, đến gần rồi tấn công | Attack bị khóa ngoài vùng, bật khi trong vùng |
| D06 | Tung chiêu Moffi rồi chạy ra ngoài vùng liên kết trước khi trúng | Không gây sát thương ngoài vùng, cooldown đã cam kết không hoàn lại |
| D07 | Chồng hai Kin, chọn Kin ở trước; di chuyển camera | Chạm đúng mục tiêu trước, không lệch tọa độ |
| D08 | Đánh bại Kin, thử Bond, đổi đội hình, gửi/rút Sanctuary | Chi phí đúng, không trùng ID, không mất Kin |
| D09 | Hoàn thành Chronicle, vào/ra di tích, đổi giờ, trò chuyện NPC | Tiến độ và thưởng nhất quán, không nhân đôi |
| D10 | Xuất JSON, tải lại, nhập JSON cũ và JSON lỗi | Dữ liệu đúng; JSON lỗi bị từ chối; bản trước import có thể phục hồi |
| D11 | Xoay ngang/dọc, thay đổi kích thước cửa sổ | HUD không che các nút thiết yếu, chạm đúng vị trí, chữ đọc được |
| D12 | Chơi 10-15 phút, đi qua các bản đồ nhiều lần | Không crash, không đen màn hình, ghi FPS/giật/tiêu hao RAM quan sát được |

## Báo lỗi
Thiết bị, OS, trình duyệt/phiên bản, độ phân giải, hướng màn hình; ID ca thử; bước tái hiện; kết quả kỳ vọng/thực tế; ảnh/video và console error nếu có. Không gửi dữ liệu cá nhân hoặc token. Kết quả chưa quan sát phải ghi BLOCKED/NOT RUN.
