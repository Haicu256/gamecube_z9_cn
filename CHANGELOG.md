# Nhật ký thay đổi

## v1.4.2 (versionCode 142)
- **WebUI đa ngôn ngữ (5 ngôn ngữ):** Hỗ trợ đầy đủ **Tiếng Việt (`vi`), English (`en`), Русский (`ru`), 简体中文 (`zh`), 繁體中文 (`zh-TW`)** qua `webroot/i18n.js` (tự nhận ngôn ngữ hệ thống + nút chuyển ngôn ngữ lưu `localStorage`).

## v1.4.1 (versionCode 141)
- **Cập nhật APK LSPosed `GameCube Z9 Monster+` lên `v1.2` (`versionCode=102`):**
  - Chế độ **Thể thao điện tử / Đấu giải (`COMPETITION_MODE`)** được mở khóa trong thanh Game Space nhưng **mặc định TẮT** khi vào game — chỉ bật khi người dùng tự gạt tay (sửa hành vi ROM CN gốc bật sẵn `gamecube_competition_mode_state=1` & `gamecube_competition_system_state=1`).
  - Khởi tạo mặc định TẮT **1 lần duy nhất** (`SharedPreferences` + marker `/data/adb/.gamecube_z9_esports_init`), không ghi đè lựa chọn nếu bạn tự bật lại sau này.
- **Tự động nâng cấp APK trong `gc_ctl.sh`:** Nếu bản cài trên máy cũ hơn `versionCode=102`, `service.sh` / `gc_ctl.sh apply` sẽ tự cập nhật lên `v1.2` bằng cùng chữ ký (giữ nguyên cấu hình LSPosed).

## v1.4 (versionCode 140)
- **Gỡ bỏ hoàn toàn Skin KPL & mount `/system`:** Xóa 393 tệp tài nguyên `/system/etc/gamecube/res/skin/kpl` và cả 2 prop KPL (`perist`/`persist.vivo.gamecube.kpl.support`). Module không còn mount phân vùng hệ thống (nhẹ ~98%, Soft Reboot nhanh hơn).
- **Tách riêng 21 nút bật/tắt độc lập trong WebUI:**
  - Tách `Monster+`, `Hiện FPS`, `VivoSync`, `G2M` thành 4 nút riêng.
  - Tách `Sạc nhánh trong game` và `Sạc nhánh toàn hệ thống` thành 2 nút riêng.
  - Tách `Âm thanh game tùy chỉnh`, `Tăng cường âm thanh` và `Spatializer` thành 3 nút riêng.
  - Tách `Adreno GPU Tuner` và `Driver GPU Prerelease Qualcomm` thành 2 nút riêng.
- Tự động kế thừa cấu hình cũ từ `/data/adb/gamecube_z9.conf` khi nâng cấp từ `v1.3`.

## v1.3 (versionCode 130)
- Thêm `updateJson` để SukiSU / KernelSU tự hiện nút **Cập nhật** khi có bản mới.
- Thêm Pro Touch DB auto-sync và công tắc Ổn định hình ảnh (`*#*#669#*#*`).

Các bản cũ hơn: xem mục [Releases](https://github.com/Haicu256/gamecube_z9_cn/releases).
