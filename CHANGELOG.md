# Nhật ký thay đổi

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
