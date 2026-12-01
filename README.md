# gamecube_z9(CN)_v1.4.1

Pure, zero-bloat **KernelSU / SukiSU (with built-in WebUI) + LSPosed** Game Space module built specifically for **vivo iQOO Z9 CN (`V2361A` / `PD2361` / Snapdragon 7 Gen 3 `SM7550` / OriginOS 5)** — **0 background daemons, 0 `/system` mounts, 21 independent feature toggles**.

Module mở khóa toàn diện **Game Space (Siêu trò chơi)** kèm **WebUI tách riêng 21 công tắc bật/tắt độc lập** tối ưu riêng cho **iQOO Z9 CN (`V2361A` / `PD2361` / OriginOS 5)** — không mount phân vùng hệ thống, đã loại bỏ hoàn toàn Skin KPL & các tính năng Q2 ảo, không xung đột với [`thermal_killer_z9_cn`](https://github.com/Haicu256/thermal_killer_z9_cn).

---

## 🇻🇳 Tiếng Việt

### 1. Thiết bị hỗ trợ & đặc điểm
| Thông số | Giá trị đã kiểm chứng |
|---|---|
| **Thiết bị** | vivo iQOO Z9 CN (`V2361A` / `PD2361`) |
| **Vi xử lý / GPU** | Qualcomm Snapdragon 7 Gen 3 (`SM7550` / Adreno 720) |
| **Hệ điều hành** | OriginOS 5 (Android 15 / API 35) |
| **Môi trường Root** | SukiSU / KernelSU (hỗ trợ **Temp Root Late-load**) & LSPosed |
| **Tài nguyên & Mount** | **0 tiến trình chạy ngầm · 0 mount `/system` hoặc `/vendor`** |

---

### 2. 21 công tắc bật/tắt độc lập trong WebUI
1. **Giữ xung trần GPU / CPU (2 nút, áp dụng tức thì):**
   - Khóa trần GPU (`975 MHz`) & Khóa trần CPU (`1.80 / 2.40 / 2.63 GHz`) — tự động đồng bộ qua `tk_ctl.sh` nếu [`thermal_killer_z9_cn`](https://github.com/Haicu256/thermal_killer_z9_cn) đang chạy.
2. **Đồ họa & Hiệu năng GPU / CPU (10 nút):**
   - `VAA` (mặc định TẮT), `VSR` (mặc định TẮT), `AutoVRS` (mặc định TẮT), `Ổn định hình ảnh *#*#669#*#*` (mặc định TẮT).
   - `Adreno GPU Tuner` (tách riêng), `Driver GPU Prerelease Qualcomm` (tách riêng).
   - `Đồng bộ perf_game_list`, `WALT Latency (cpu.uclamp.latency_sensitive=1)`, `Touch Opt`, `Cảm ứng Game chuyên sâu` (tự đồng bộ game vào `support_dimension_list.db`).
3. **Âm thanh & Sạc nhánh (5 nút tách riêng):**
   - `Sạc nhánh trong game`, `Sạc nhánh toàn hệ thống`.
   - `Âm thanh game tùy chỉnh`, `Tăng cường âm thanh game`, `Âm thanh không gian (Spatializer)`.
4. **Tính năng Game Space (4 nút tách riêng):**
   - `Chế độ Monster+ (prop nền)`, `Hiện FPS`, `VivoSync`, `G2M`.
5. **APK LSPosed tích hợp (`GameCube Z9 Monster+` v1.2 — `12.8 KB`):**
   - Tự cài khi flash và tự gỡ khi gỡ module; chỉ hook duy nhất `com.vivo.gamecube` để mở khóa nút Monster+ không cần quạt Bluetooth và Chế độ Đấu giải (**mặc định TẮT**, chỉ bật khi tự gạt).

---

### 3. Cài đặt & Cập nhật
1. Nếu đang cài bản `v1.3` / `v1.4` (có `updateJson`), bấm thẳng nút **Cập nhật** ngay trong **SukiSU / KernelSU Manager**; hoặc tải `gamecube_z9.CN._v1.4.1.zip` tại **[Releases](https://github.com/Haicu256/gamecube_z9_cn/releases/latest)** rồi flash và **Soft Reboot**.
2. Mở **LSPosed → bật `GameCube Z9 Monster+`** (scope: `com.vivo.gamecube`).
3. Mở **WebUI** của module trong SukiSU / KernelSU để bật/tắt riêng từng tính năng.

---

## 🇬🇧 English
- **Zero `/system` or `/vendor` mount** (KPL skin 393 assets & props completely removed in `v1.4`), **0 background daemons**, **21 independent WebUI toggles** (split Monster+, FPS, VivoSync, G2M, Game/System Bypass Charge, Custom/Enhance/Spatializer Game Audio, GPU Tuner, Qualcomm Prerelease GPU Driver, VAA/VSR/AutoVRS, Picture Stability, perf_game_list, WALT Latency, Touch Opt/Pro, and live GPU/CPU ceiling locks).
- Build from source: `bash build.sh`.
