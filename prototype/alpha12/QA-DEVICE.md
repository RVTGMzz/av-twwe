# CP018 — Kiểm thử trên thiết bị thật

Trạng thái: CHƯA CHẠY trên PC/điện thoại thật. Đây là checklist, không phải báo cáo PASS.

## Chuẩn bị
- Windows: mở index.html bằng Edge hoặc Chrome. Android: giải nén, mở bằng trình duyệt hỗ trợ file HTML cục bộ; nếu trình duyệt chặn file, dùng máy chủ tĩnh local phù hợp, không tắt chính sách bảo mật.
- Nếu file URL không giữ localStorage, trên PC có Python chạy `python -m http.server 8080 --bind 127.0.0.1` trong thư mục game rồi mở `http://127.0.0.1:8080/`. Đây là phục vụ file tĩnh, không có backend hoặc Internet bắt buộc.
- Từ Alpha10, xuất JSON trước khi thử Alpha11. Alpha11 dùng save v10 riêng, đọc v9 và các bản cũ; file URL ở thư mục khác có thể không chia sẻ save, khi đó nhập JSON. Không chơi song song hai phiên bản và kỳ vọng tự đồng bộ.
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

| D13 | Tại bảng nhiệm vụ, nhận Tuần tra, hoàn thành, nhận thưởng, tải lại | Đếm 2 điểm gặp khác nhau; thưởng đúng một lần; trạng thái lưu đúng |
| D14 | Nhận Khảo sát; chạm hai mốc trên bản đồ; mở/đóng Nhật ký | Đúng mốc, không đếm lặp, HUD và nút nhận thưởng không che khu vực chơi |
| D15 | Thu phục Kin tại điểm tái xuất ban đêm/mưa, đổi giờ, lưu và tải lại | Timer không bị bỏ qua do đổi giờ; Kin xuất hiện lại đúng điều kiện |

| D16 | Gặp Broomble/Leaf fox ban ngày, Crumbula ban đêm; thu phục và đổi Kin | Đúng loài và kit, đủ 3 nút kỹ năng, save và renewal đúng |
| D17 | Dùng Dew Parcel/Berry Bubble khi thiếu HP; nhận đòn khi có khiên | HP không vượt tối đa, khiên hấp thụ đòn rồi hết sau 5s, hiệu ứng đọc được |
| D18 | Thử Cross Sweep gần đá và rìa leash; thử Crust Bite lên Kin ít HP | Không đẩy xuyên đá/ra ngoài leash, hồi HP không tính overkill |

| D19 | Đi từ làng qua đồng cỏ đến bờ sông; chạm đích bên kia sông và thử đi vào nước | Tìm đường qua cầu; không xuyên nước; camera, cổng và tên vùng chính xác |
| D20 | Tìm năm Kin theo giờ/thời tiết, đánh bại, Bond, đổi đội hình | Đúng kit, không mất tiến độ, xuất hiện lại theo điều kiện |
| D21 | Dùng Bell Stumble/Veil Stitch khi Kin hoang dã chuẩn bị đánh | Ngắt đòn, Silence 1,5s và miễn khống chế 3s, hiệu ứng dễ đọc |
| D22 | Lưu tại bờ sông, nhập save v9, quay về làng | Giữ ID, tiến độ và timer; xuất/nhập v10 đúng vùng |

## Báo lỗi
Thiết bị, OS, trình duyệt/phiên bản, độ phân giải, hướng màn hình; ID ca thử; bước tái hiện; kết quả kỳ vọng/thực tế; ảnh/video và console error nếu có. Không gửi dữ liệu cá nhân hoặc token. Kết quả chưa quan sát phải ghi BLOCKED/NOT RUN.

## CP018.1 — Rare Kin (pending manual tests)
- D23: night rare availability, 90s eligible play timer, map exit/reload/clock adjustment, Bond failure and success.
- D24: Padpire at Lv31 then Lv32, Maxipire portrait and Heavy Flow tooltip, trait and save import; Crumbula marks/detonation. Verify real browser layout and combat feel.
