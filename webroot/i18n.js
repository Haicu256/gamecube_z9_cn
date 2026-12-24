(function (root) {
  "use strict";

  var SUPPORTED_LANGS = ["vi", "en", "ru", "zh", "zh-TW"];
  var VALID_PREFS = ["auto", "vi", "en", "ru", "zh", "zh-TW"];

  var LANG_META = {
    vi: { code: "vi", htmlLang: "vi", nativeName: "Tiếng Việt" },
    en: { code: "en", htmlLang: "en", nativeName: "English" },
    ru: { code: "ru", htmlLang: "ru", nativeName: "Русский" },
    zh: { code: "zh", htmlLang: "zh-CN", nativeName: "简体中文" },
    "zh-TW": { code: "zh-TW", htmlLang: "zh-TW", nativeName: "繁體中文" }
  };

  var TRANSLATIONS = {
    vi: {
      langBtnLabel: "Ngôn ngữ: Tiếng Việt",
      langModalTitle: "Chọn ngôn ngữ giao diện",
      langModalClose: "Đóng",
      langAutoTitle: "Tự động (Theo hệ thống)",
      langAutoDetected: "Phát hiện: {lang}",
      langAutoDetectedWithLocale: "Phát hiện: {lang} ({locale})",
      langChanged: "Đã chuyển ngôn ngữ: {lang}",

      secStatus: "Trạng thái hệ thống",
      lblDevice: "Thiết bị",
      lblApk: "APK Monster+",
      lblGameSpace: "Game Space",
      apkInstalled: "Đã cài",
      apkMissing: "Chưa cài",
      gameCountOne: "{n} game",
      gameCountOther: "{n} game",
      lblSyncedGames: "Game đã đồng bộ:",
      noGames: "(chưa có game nào)",
      btnSync: "Đồng bộ Game Space",
      btnRestart: "Khởi động lại GameCube",
      btnReset: "Khôi phục cài đặt mặc định",
      restartHint: "Hãy bấm {btn} để áp dụng cài đặt sau khi bật/tắt chức năng.",

      secClock: "Giữ xung trần GPU / CPU",
      tkScanning: "Đang quét...",
      tkLinked: "Đồng bộ thermal_killer_z9",
      tkStandalone: "Chế độ độc lập (/sys)",
      hwScanning: "Đang quét xung thực tế...",
      btnRescan: "Quét lại",
      hwGpuLabel: "GPU:",
      hwCpuLabel: "CPU:",

      secPerf: "Đồ họa & Hiệu năng GPU / CPU",
      secAudioCharge: "Âm thanh & Sạc nhánh",
      secSpace: "Tính năng Game Space",
      footerLine1: "0 tiến trình chạy ngầm · 0 mount /system · 21 công tắc độc lập",
      footerLine2: "Mẹo: Một số thay đổi prop/DB cần bấm \"{btn}\" để giao diện cập nhật.",

      errKsuOnly: "Chỉ chạy trong KernelSU / SukiSU WebUI",
      errTimeout: "Hết thời gian chờ lệnh",
      errBadJson: "Không đọc được JSON trạng thái",
      errPrefix: "Lỗi: {msg}",

      clockGpuName: "khóa trần GPU",
      clockCpuName: "khóa trần CPU",
      toastClockOn: "Đã BẬT {name} tức thì!",
      toastClockOff: "Đã TẮT {name} tức thì!",
      toastFeatureOn: "Đã BẬT {name} — hãy khởi động lại GameCube để áp dụng",
      toastFeatureOff: "Đã TẮT {name} — hãy khởi động lại GameCube để áp dụng",
      toastRescan: "Đã quét lại trạng thái phần cứng!",
      toastSync: "Đã đồng bộ Game Space — hãy khởi động lại GameCube để áp dụng",
      toastRestart: "Đã khởi động lại GameCube và áp dụng cài đặt!",
      toastReset: "Đã khôi phục mặc định — hãy khởi động lại GameCube để áp dụng",

      feat_LOCK_GPU_MAX_name: "Khóa trần GPU (975 MHz)",
      feat_LOCK_GPU_MAX_desc: "Giữ sàn min_pwrlevel=0 (tốn pin/nóng hơn). Áp dụng tức thì, tự đồng bộ thermal_killer_z9.",
      feat_LOCK_CPU_MAX_name: "Khóa trần CPU (1.80 / 2.40 / 2.63 GHz)",
      feat_LOCK_CPU_MAX_desc: "Giữ sàn 3 cụm CPU ở mức trần (khuyên dùng kèm sò lạnh). Áp dụng tức thì.",

      feat_ENABLE_VAA_name: "VAA (Khử răng cưa vivo)",
      feat_ENABLE_VAA_desc: "Làm mịn viền game qua GLES/Vulkan. Tắt để giảm nhẹ tải GPU.",
      feat_ENABLE_VSR_name: "VSR (Siêu độ phân giải mềm)",
      feat_ENABLE_VSR_desc: "Làm nét hậu kỳ khung hình 720p. Tắt để GPU nhẹ tải tối đa.",
      feat_ENABLE_AUTOVRS_name: "AutoVRS (Giảm nét rìa GPU)",
      feat_ENABLE_AUTOVRS_desc: "Khuyên TẮT: tiết kiệm GPU nhẹ nhưng hay làm mờ vùng rìa hình.",
      feat_ENABLE_PIC_STABILITY_name: "Ổn định hình ảnh (*#*#669#*#*)",
      feat_ENABLE_PIC_STABILITY_desc: "Mặc định TẮT: bật để thêm game vào danh sách tắt bộ lọc đồ họa chống lỗi hình; tắt sẽ xóa sạch danh sách.",
      feat_ENABLE_GPU_TUNER_name: "Adreno GPU Tuner",
      feat_ENABLE_GPU_TUNER_desc: "Bật GPUTUNER_SWITCH cho công cụ tinh chỉnh GPU Adreno.",
      feat_ENABLE_GPU_DRIVER_name: "Driver GPU Prerelease (Qualcomm)",
      feat_ENABLE_GPU_DRIVER_desc: "Dùng driver đồ họa game chính hãng Qualcomm (/vendor) cho mọi game trong Game Space.",
      feat_ENABLE_PERF_LIST_name: "Đồng bộ perf_game_list",
      feat_ENABLE_PERF_LIST_desc: "Đưa game VN/quốc tế trong Game Space vào danh sách hiệu năng ROM CN.",
      feat_ENABLE_WALT_LATENCY_name: "WALT Latency (Ưu tiên độ trễ CPU)",
      feat_ENABLE_WALT_LATENCY_desc: "Bật cpu.uclamp.latency_sensitive=1 giảm khựng 1% low FPS mà không khóa xung khi nghỉ.",
      feat_ENABLE_TOUCH_OPT_name: "Touch Opt (Tối ưu cảm ứng)",
      feat_ENABLE_TOUCH_OPT_desc: "Bật sys.game.touch.opt.enable tinh chỉnh độ nhạy cảm ứng game.",
      feat_ENABLE_TOUCH_PRO_name: "Cảm ứng Game chuyên sâu (Game Space)",
      feat_ENABLE_TOUCH_PRO_desc: "Mở ro.vivo.touch.game_para_adjust=1 và tự thêm mọi game vào danh sách 3 thanh trượt độ nhạy cảm ứng.",

      feat_ENABLE_BYPASS_GAME_name: "Sạc nhánh trong game",
      feat_ENABLE_BYPASS_GAME_desc: "Bật persist.vivo.game_bypass_charge_support=1 cấp nguồn trực tiếp khi chơi game.",
      feat_ENABLE_BYPASS_ALL_name: "Sạc nhánh toàn hệ thống",
      feat_ENABLE_BYPASS_ALL_desc: "Bật persist.vivo.all_bypass_charge_support=1 mở rộng sạc nhánh ngoài Game Space.",
      feat_ENABLE_AUDIO_CUSTOM_name: "Âm thanh game tùy chỉnh",
      feat_ENABLE_AUDIO_CUSTOM_desc: "Bật persist.vivo.audio.feature.game_custom_sound_effect.enable.",
      feat_ENABLE_AUDIO_ENHANCE_name: "Tăng cường âm thanh game",
      feat_ENABLE_AUDIO_ENHANCE_desc: "Bật persist.vivo.audio.feature.game_custom_sound_effect_enhancement.enable.",
      feat_ENABLE_AUDIO_SPATIAL_name: "Âm thanh không gian (Spatializer)",
      feat_ENABLE_AUDIO_SPATIAL_desc: "Bật persist.vivo.audio.feature.game_custom_sound_effect_spatializer.enable.",

      feat_ENABLE_MONSTER_PLUS_name: "Chế độ Monster+ (Prop nền)",
      feat_ENABLE_MONSTER_PLUS_desc: "Bật ro.vivo.support_monster_plus & combine (dùng cùng APK LSPosed Monster+).",
      feat_ENABLE_FPS_name: "Hiện FPS trong Game Space",
      feat_ENABLE_FPS_desc: "Bật persist.vivo.gamecube.support_fps=1 mở thanh theo dõi FPS.",
      feat_ENABLE_VIVOSYNC_name: "VivoSync (Đồng bộ khung hình)",
      feat_ENABLE_VIVOSYNC_desc: "Bật persist.sys.supportvivosync=1.",
      feat_ENABLE_G2M_name: "G2M (Game-to-Motion)",
      feat_ENABLE_G2M_desc: "Bật persist.sys.support.g2m=1."
    },

    en: {
      langBtnLabel: "Language: English",
      langModalTitle: "Select UI Language",
      langModalClose: "Close",
      langAutoTitle: "Auto (System)",
      langAutoDetected: "Detected: {lang}",
      langAutoDetectedWithLocale: "Detected: {lang} ({locale})",
      langChanged: "Language changed: {lang}",

      secStatus: "System Status",
      lblDevice: "Device",
      lblApk: "Monster+ APK",
      lblGameSpace: "Game Space",
      apkInstalled: "Installed",
      apkMissing: "Not installed",
      gameCountOne: "{n} game",
      gameCountOther: "{n} games",
      lblSyncedGames: "Synced games:",
      noGames: "(no games detected)",
      btnSync: "Sync Game Space",
      btnRestart: "Restart GameCube",
      btnReset: "Reset to Defaults",
      restartHint: "Tap {btn} to apply changes after toggling features.",

      secClock: "GPU / CPU Ceiling Lock",
      tkScanning: "Scanning...",
      tkLinked: "Synced with thermal_killer_z9",
      tkStandalone: "Standalone mode (/sys)",
      hwScanning: "Reading live clocks...",
      btnRescan: "Rescan",
      hwGpuLabel: "GPU:",
      hwCpuLabel: "CPU:",

      secPerf: "Graphics & GPU / CPU Performance",
      secAudioCharge: "Audio & Bypass Charging",
      secSpace: "Game Space Features",
      footerLine1: "0 background daemons · 0 /system mounts · 21 independent toggles",
      footerLine2: "Tip: Some prop/DB changes require tapping \"{btn}\" to refresh the UI.",

      errKsuOnly: "Only supported inside KernelSU / SukiSU WebUI",
      errTimeout: "Command timed out",
      errBadJson: "Failed to parse status JSON",
      errPrefix: "Error: {msg}",

      clockGpuName: "GPU ceiling lock",
      clockCpuName: "CPU ceiling lock",
      toastClockOn: "Enabled {name} immediately!",
      toastClockOff: "Disabled {name} immediately!",
      toastFeatureOn: "Enabled {name} — restart GameCube to apply",
      toastFeatureOff: "Disabled {name} — restart GameCube to apply",
      toastRescan: "Hardware status refreshed!",
      toastSync: "Game Space synced — restart GameCube to apply",
      toastRestart: "GameCube restarted and settings applied!",
      toastReset: "Defaults restored — restart GameCube to apply",

      feat_LOCK_GPU_MAX_name: "Lock GPU Max Clock (975 MHz)",
      feat_LOCK_GPU_MAX_desc: "Keeps min_pwrlevel=0 floor (higher heat & battery drain). Instant apply, auto-synced with thermal_killer_z9.",
      feat_LOCK_CPU_MAX_name: "Lock CPU Max Clocks (1.80 / 2.40 / 2.63 GHz)",
      feat_LOCK_CPU_MAX_desc: "Locks all 3 CPU cluster floors at maximum frequency (active cooler recommended). Instant apply.",

      feat_ENABLE_VAA_name: "VAA (vivo Anti-Aliasing)",
      feat_ENABLE_VAA_desc: "Smooths jagged edges via GLES/Vulkan. Disable to lighten GPU load.",
      feat_ENABLE_VSR_name: "VSR (Software Super Resolution)",
      feat_ENABLE_VSR_desc: "Post-process sharpening for 720p frames. Disable for lowest GPU overhead.",
      feat_ENABLE_AUTOVRS_name: "AutoVRS (Variable Rate Shading)",
      feat_ENABLE_AUTOVRS_desc: "Recommended OFF: saves minor GPU power but often blurs peripheral edges.",
      feat_ENABLE_PIC_STABILITY_name: "Picture Stability (*#*#669#*#*)",
      feat_ENABLE_PIC_STABILITY_desc: "Default OFF: adds games to the graphic-filter bypass list to prevent visual artifacts; turning off clears the list.",
      feat_ENABLE_GPU_TUNER_name: "Adreno GPU Tuner",
      feat_ENABLE_GPU_TUNER_desc: "Enables GPUTUNER_SWITCH for Adreno GPU tuning controls.",
      feat_ENABLE_GPU_DRIVER_name: "Qualcomm Prerelease GPU Driver",
      feat_ENABLE_GPU_DRIVER_desc: "Opts all Game Space titles into the official stock Qualcomm prerelease graphics driver (/vendor).",
      feat_ENABLE_PERF_LIST_name: "Sync perf_game_list",
      feat_ENABLE_PERF_LIST_desc: "Adds international/regional Game Space titles into the OriginOS CN performance whitelist.",
      feat_ENABLE_WALT_LATENCY_name: "WALT Latency (CPU Low-Latency Hint)",
      feat_ENABLE_WALT_LATENCY_desc: "Sets cpu.uclamp.latency_sensitive=1 to reduce 1% low FPS drops without locking idle clocks.",
      feat_ENABLE_TOUCH_OPT_name: "Touch Opt (Game Touch Optimization)",
      feat_ENABLE_TOUCH_OPT_desc: "Enables sys.game.touch.opt.enable for lower latency and tuned game touch response.",
      feat_ENABLE_TOUCH_PRO_name: "Pro Game Touch Tuning (Game Space)",
      feat_ENABLE_TOUCH_PRO_desc: "Enables ro.vivo.touch.game_para_adjust=1 and auto-adds all games to the 3-slider touch sensitivity menu.",

      feat_ENABLE_BYPASS_GAME_name: "In-Game Bypass Charging",
      feat_ENABLE_BYPASS_GAME_desc: "Enables persist.vivo.game_bypass_charge_support=1 to power the device directly while gaming.",
      feat_ENABLE_BYPASS_ALL_name: "System-Wide Bypass Charging",
      feat_ENABLE_BYPASS_ALL_desc: "Enables persist.vivo.all_bypass_charge_support=1 to allow bypass charging outside Game Space.",
      feat_ENABLE_AUDIO_CUSTOM_name: "Custom Game Audio EQ",
      feat_ENABLE_AUDIO_CUSTOM_desc: "Enables persist.vivo.audio.feature.game_custom_sound_effect.enable.",
      feat_ENABLE_AUDIO_ENHANCE_name: "Game Audio Enhancement",
      feat_ENABLE_AUDIO_ENHANCE_desc: "Enables persist.vivo.audio.feature.game_custom_sound_effect_enhancement.enable.",
      feat_ENABLE_AUDIO_SPATIAL_name: "Game Spatial Audio (Spatializer)",
      feat_ENABLE_AUDIO_SPATIAL_desc: "Enables persist.vivo.audio.feature.game_custom_sound_effect_spatializer.enable.",

      feat_ENABLE_MONSTER_PLUS_name: "Monster+ Mode (Base Props)",
      feat_ENABLE_MONSTER_PLUS_desc: "Enables ro.vivo.support_monster_plus & combine (paired with Monster+ LSPosed APK).",
      feat_ENABLE_FPS_name: "Game Space FPS Overlay",
      feat_ENABLE_FPS_desc: "Enables persist.vivo.gamecube.support_fps=1 to unlock the real-time FPS monitor.",
      feat_ENABLE_VIVOSYNC_name: "VivoSync (Frame Synchronization)",
      feat_ENABLE_VIVOSYNC_desc: "Enables persist.sys.supportvivosync=1 for smoother frame pacing.",
      feat_ENABLE_G2M_name: "G2M (Game-to-Motion)",
      feat_ENABLE_G2M_desc: "Enables persist.sys.support.g2m=1."
    },

    ru: {
      langBtnLabel: "Язык: Русский",
      langModalTitle: "Выбор языка интерфейса",
      langModalClose: "Закрыть",
      langAutoTitle: "Авто (Язык системы)",
      langAutoDetected: "Определён: {lang}",
      langAutoDetectedWithLocale: "Определён: {lang} ({locale})",
      langChanged: "Язык изменён: {lang}",

      secStatus: "Состояние системы",
      lblDevice: "Устройство",
      lblApk: "APK Monster+",
      lblGameSpace: "Game Space",
      apkInstalled: "Установлен",
      apkMissing: "Не установлен",
      gameCountOne: "{n} игра",
      gameCountOther: "{n} игр",
      lblSyncedGames: "Синхронизированные игры:",
      noGames: "(игры не найдены)",
      btnSync: "Синхр. Game Space",
      btnRestart: "Перезапустить GameCube",
      btnReset: "Сбросить по умолчанию",
      restartHint: "Нажмите {btn}, чтобы применить изменения после переключения функций.",

      secClock: "Фиксация макс. частот GPU / CPU",
      tkScanning: "Сканирование...",
      tkLinked: "Синхр. с thermal_killer_z9",
      tkStandalone: "Автономный режим (/sys)",
      hwScanning: "Чтение текущих частот...",
      btnRescan: "Обновить",
      hwGpuLabel: "GPU:",
      hwCpuLabel: "CPU:",

      secPerf: "Графика и производительность GPU / CPU",
      secAudioCharge: "Звук и обходная зарядка",
      secSpace: "Функции Game Space",
      footerLine1: "0 фоновых процессов · 0 монтирований /system · 21 независимый тумблер",
      footerLine2: "Совет: После некоторых изменений prop/БД нажмите «{btn}» для обновления интерфейса.",

      errKsuOnly: "Работает только в KernelSU / SukiSU WebUI",
      errTimeout: "Истекло время ожидания команды",
      errBadJson: "Не удалось разобрать JSON состояния",
      errPrefix: "Ошибка: {msg}",

      clockGpuName: "фиксация макс. GPU",
      clockCpuName: "фиксация макс. CPU",
      toastClockOn: "Мгновенно ВКЛ: {name}!",
      toastClockOff: "Мгновенно ВЫКЛ: {name}!",
      toastFeatureOn: "Включено: {name} — перезапустите GameCube для применения",
      toastFeatureOff: "Выключено: {name} — перезапустите GameCube для применения",
      toastRescan: "Состояние оборудования обновлено!",
      toastSync: "Game Space синхронизирован — перезапустите GameCube для применения",
      toastRestart: "GameCube перезапущен, настройки применены!",
      toastReset: "Настройки по умолчанию восстановлены — перезапустите GameCube",

      feat_LOCK_GPU_MAX_name: "Фиксация макс. GPU (975 МГц)",
      feat_LOCK_GPU_MAX_desc: "Удерживает min_pwrlevel=0 (выше нагрев и расход батареи). Мгновенное применение, синхронизация с thermal_killer_z9.",
      feat_LOCK_CPU_MAX_name: "Фиксация макс. CPU (1.80 / 2.40 / 2.63 ГГц)",
      feat_LOCK_CPU_MAX_desc: "Фиксирует нижний порог всех 3 кластеров CPU на максимуме (рекомендуется кулер). Мгновенное применение.",

      feat_ENABLE_VAA_name: "VAA (Сглаживание vivo)",
      feat_ENABLE_VAA_desc: "Сглаживает контуры в играх через GLES/Vulkan. Отключите для снижения нагрузки на GPU.",
      feat_ENABLE_VSR_name: "VSR (Программное суперразрешение)",
      feat_ENABLE_VSR_desc: "Постобработка и повышение резкости 720p-кадров. Отключите для минимальной нагрузки на GPU.",
      feat_ENABLE_AUTOVRS_name: "AutoVRS (Затенение с переменной частотой)",
      feat_ENABLE_AUTOVRS_desc: "Рекомендуется ВЫКЛ: слегка экономит ресурсы GPU, но часто размывает края кадра.",
      feat_ENABLE_PIC_STABILITY_name: "Стабильность изображения (*#*#669#*#*)",
      feat_ENABLE_PIC_STABILITY_desc: "По умолчанию ВЫКЛ: добавляет игры в список обхода графических фильтров от артефактов; выключение очищает список.",
      feat_ENABLE_GPU_TUNER_name: "Adreno GPU Tuner",
      feat_ENABLE_GPU_TUNER_desc: "Включает GPUTUNER_SWITCH для тонкой настройки GPU Adreno.",
      feat_ENABLE_GPU_DRIVER_name: "Prerelease-драйвер GPU (Qualcomm)",
      feat_ENABLE_GPU_DRIVER_desc: "Включает официальный игровой драйвер Qualcomm (/vendor) для всех игр из Game Space.",
      feat_ENABLE_PERF_LIST_name: "Синхронизация perf_game_list",
      feat_ENABLE_PERF_LIST_desc: "Добавляет глобальные игры из Game Space в список оптимизации производительности CN ROM.",
      feat_ENABLE_WALT_LATENCY_name: "WALT Latency (Приоритет задержки CPU)",
      feat_ENABLE_WALT_LATENCY_desc: "Включает cpu.uclamp.latency_sensitive=1 для снижения просадок 1% low FPS без фиксации частот в простое.",
      feat_ENABLE_TOUCH_OPT_name: "Touch Opt (Оптимизация отклика)",
      feat_ENABLE_TOUCH_OPT_desc: "Включает sys.game.touch.opt.enable для оптимизации чувствительности и отклика сенсора в играх.",
      feat_ENABLE_TOUCH_PRO_name: "Тонкая настройка сенсора (Game Space)",
      feat_ENABLE_TOUCH_PRO_desc: "Включает ro.vivo.touch.game_para_adjust=1 и добавляет все игры в меню с 3 ползунками чувствительности.",

      feat_ENABLE_BYPASS_GAME_name: "Обходная зарядка в играх",
      feat_ENABLE_BYPASS_GAME_desc: "Включает persist.vivo.game_bypass_charge_support=1 для прямого питания платы во время игры.",
      feat_ENABLE_BYPASS_ALL_name: "Обходная зарядка во всей системе",
      feat_ENABLE_BYPASS_ALL_desc: "Включает persist.vivo.all_bypass_charge_support=1 для работы обходной зарядки вне Game Space.",
      feat_ENABLE_AUDIO_CUSTOM_name: "Настраиваемый игровой звук",
      feat_ENABLE_AUDIO_CUSTOM_desc: "Включает persist.vivo.audio.feature.game_custom_sound_effect.enable.",
      feat_ENABLE_AUDIO_ENHANCE_name: "Усиление игрового звука",
      feat_ENABLE_AUDIO_ENHANCE_desc: "Включает persist.vivo.audio.feature.game_custom_sound_effect_enhancement.enable.",
      feat_ENABLE_AUDIO_SPATIAL_name: "Пространственный звук (Spatializer)",
      feat_ENABLE_AUDIO_SPATIAL_desc: "Включает persist.vivo.audio.feature.game_custom_sound_effect_spatializer.enable.",

      feat_ENABLE_MONSTER_PLUS_name: "Режим Monster+ (Базовые prop)",
      feat_ENABLE_MONSTER_PLUS_desc: "Включает ro.vivo.support_monster_plus и combine (в паре с LSPosed APK Monster+).",
      feat_ENABLE_FPS_name: "Счётчик FPS в Game Space",
      feat_ENABLE_FPS_desc: "Включает persist.vivo.gamecube.support_fps=1 для отображения панели мониторинга FPS.",
      feat_ENABLE_VIVOSYNC_name: "VivoSync (Синхронизация кадров)",
      feat_ENABLE_VIVOSYNC_desc: "Включает persist.sys.supportvivosync=1 для плавной синхронизации кадров.",
      feat_ENABLE_G2M_name: "G2M (Game-to-Motion)",
      feat_ENABLE_G2M_desc: "Включает persist.sys.support.g2m=1."
    },

    zh: {
      langBtnLabel: "语言：简体中文",
      langModalTitle: "选择界面语言",
      langModalClose: "关闭",
      langAutoTitle: "自动（跟随系统）",
      langAutoDetected: "已检测：{lang}",
      langAutoDetectedWithLocale: "已检测：{lang} ({locale})",
      langChanged: "已切换语言：{lang}",

      secStatus: "系统状态",
      lblDevice: "设备型号",
      lblApk: "Monster+ 模块",
      lblGameSpace: "游戏魔盒",
      apkInstalled: "已安装",
      apkMissing: "未安装",
      gameCountOne: "{n} 款游戏",
      gameCountOther: "{n} 款游戏",
      lblSyncedGames: "已同步游戏：",
      noGames: "（尚未检测到游戏）",
      btnSync: "同步游戏魔盒",
      btnRestart: "重启游戏魔盒",
      btnReset: "恢复默认设置",
      restartHint: "切换功能开关后，请点击 {btn} 以应用设置。",

      secClock: "GPU / CPU 满血锁频",
      tkScanning: "检测中...",
      tkLinked: "联动 thermal_killer_z9",
      tkStandalone: "独立控制模式 (/sys)",
      hwScanning: "正在读取实时频率...",
      btnRescan: "重新检测",
      hwGpuLabel: "GPU：",
      hwCpuLabel: "CPU：",

      secPerf: "图形与 GPU / CPU 性能",
      secAudioCharge: "游戏音效与旁路供电",
      secSpace: "游戏魔盒专属功能",
      footerLine1: "0 后台常驻进程 · 0 /system 挂载 · 21 项独立开关",
      footerLine2: "提示：部分系统属性或数据库更改需点击“{btn}”以刷新界面。",

      errKsuOnly: "仅支持在 KernelSU / SukiSU WebUI 中运行",
      errTimeout: "命令执行超时",
      errBadJson: "无法解析状态 JSON",
      errPrefix: "错误：{msg}",

      clockGpuName: "GPU 满频锁定",
      clockCpuName: "CPU 满频锁定",
      toastClockOn: "已即时开启 {name}！",
      toastClockOff: "已即时关闭 {name}！",
      toastFeatureOn: "已开启 {name} — 请重启游戏魔盒以生效",
      toastFeatureOff: "已关闭 {name} — 请重启游戏魔盒以生效",
      toastRescan: "已重新检测硬件频率状态！",
      toastSync: "已同步游戏魔盒 — 请重启游戏魔盒以生效",
      toastRestart: "已重启游戏魔盒并应用设置！",
      toastReset: "已恢复默认设置 — 请重启游戏魔盒以生效",

      feat_LOCK_GPU_MAX_name: "锁定 GPU 满频 (975 MHz)",
      feat_LOCK_GPU_MAX_desc: "固定 min_pwrlevel=0 下限（功耗与发热增加）。即时生效，自动联动 thermal_killer_z9。",
      feat_LOCK_CPU_MAX_name: "锁定 CPU 三丛集满频 (1.80 / 2.40 / 2.63 GHz)",
      feat_LOCK_CPU_MAX_desc: "将三个 CPU 丛集下限锁定在最高频率（建议搭配散热背夹使用）。即时生效。",

      feat_ENABLE_VAA_name: "VAA（vivo 游戏抗锯齿）",
      feat_ENABLE_VAA_desc: "通过 GLES/Vulkan 平滑游戏画面边缘。关闭可轻微降低 GPU 负载。",
      feat_ENABLE_VSR_name: "VSR（软件超分画质增强）",
      feat_ENABLE_VSR_desc: "对 720p 渲染画面进行后期锐化。关闭可最大程度减轻 GPU 负担。",
      feat_ENABLE_AUTOVRS_name: "AutoVRS（可变速率着色）",
      feat_ENABLE_AUTOVRS_desc: "建议关闭：仅轻微节省 GPU 开销，但容易导致画面边缘模糊。",
      feat_ENABLE_PIC_STABILITY_name: "画面稳定优化 (*#*#669#*#*)",
      feat_ENABLE_PIC_STABILITY_desc: "默认关闭：开启后将游戏加入免滤镜白名单以防画面异常；关闭后清空名单。",
      feat_ENABLE_GPU_TUNER_name: "Adreno GPU 调优开关",
      feat_ENABLE_GPU_TUNER_desc: "启用 GPUTUNER_SWITCH，解锁 Adreno GPU 底层调优支持。",
      feat_ENABLE_GPU_DRIVER_name: "高通预发布游戏 GPU 驱动",
      feat_ENABLE_GPU_DRIVER_desc: "为游戏魔盒中的所有游戏启用高通官方预发布图形驱动（/vendor）。",
      feat_ENABLE_PERF_LIST_name: "同步 perf_game_list 性能名单",
      feat_ENABLE_PERF_LIST_desc: "将游戏魔盒中的外服/国际版游戏同步写入国行系统性能调度白名单。",
      feat_ENABLE_WALT_LATENCY_name: "WALT 低延迟调度优先",
      feat_ENABLE_WALT_LATENCY_desc: "开启 cpu.uclamp.latency_sensitive=1，改善 1% Low 帧卡顿且待机不锁频。",
      feat_ENABLE_TOUCH_OPT_name: "Touch Opt（游戏触控优化）",
      feat_ENABLE_TOUCH_OPT_desc: "开启 sys.game.touch.opt.enable，优化游戏场景下的触控响应与灵敏度。",
      feat_ENABLE_TOUCH_PRO_name: "游戏触控精细调节（游戏魔盒）",
      feat_ENABLE_TOUCH_PRO_desc: "开启 ro.vivo.touch.game_para_adjust=1，自动为所有游戏解锁三档触控灵敏度滑块。",

      feat_ENABLE_BYPASS_GAME_name: "游戏旁路供电（直驱供电）",
      feat_ENABLE_BYPASS_GAME_desc: "开启 persist.vivo.game_bypass_charge_support=1，游戏插电时绕过电池直接供电降温。",
      feat_ENABLE_BYPASS_ALL_name: "全局旁路供电",
      feat_ENABLE_BYPASS_ALL_desc: "开启 persist.vivo.all_bypass_charge_support=1，在游戏魔盒以外的应用中也支持旁路供电。",
      feat_ENABLE_AUDIO_CUSTOM_name: "自定义游戏音效",
      feat_ENABLE_AUDIO_CUSTOM_desc: "开启 persist.vivo.audio.feature.game_custom_sound_effect.enable。",
      feat_ENABLE_AUDIO_ENHANCE_name: "游戏音效增强",
      feat_ENABLE_AUDIO_ENHANCE_desc: "开启 persist.vivo.audio.feature.game_custom_sound_effect_enhancement.enable。",
      feat_ENABLE_AUDIO_SPATIAL_name: "游戏空间音频（Spatializer）",
      feat_ENABLE_AUDIO_SPATIAL_desc: "开启 persist.vivo.audio.feature.game_custom_sound_effect_spatializer.enable。",

      feat_ENABLE_MONSTER_PLUS_name: "Monster+ 模式（底层属性）",
      feat_ENABLE_MONSTER_PLUS_desc: "开启 ro.vivo.support_monster_plus 与 combine（需配合 Monster+ LSPosed 模块使用）。",
      feat_ENABLE_FPS_name: "游戏魔盒帧率显示",
      feat_ENABLE_FPS_desc: "开启 persist.vivo.gamecube.support_fps=1，解锁游戏内实时帧率监控浮窗。",
      feat_ENABLE_VIVOSYNC_name: "VivoSync（帧率同步）",
      feat_ENABLE_VIVOSYNC_desc: "开启 persist.sys.supportvivosync=1，提升画面刷新率与帧率同步体验。",
      feat_ENABLE_G2M_name: "G2M（体感操控支持）",
      feat_ENABLE_G2M_desc: "开启 persist.sys.support.g2m=1。"
    },

    "zh-TW": {
      langBtnLabel: "語言：繁體中文",
      langModalTitle: "選擇介面語言",
      langModalClose: "關閉",
      langAutoTitle: "自動（跟隨系統）",
      langAutoDetected: "已偵測：{lang}",
      langAutoDetectedWithLocale: "已偵測：{lang} ({locale})",
      langChanged: "已切換語言：{lang}",

      secStatus: "系統狀態",
      lblDevice: "裝置型號",
      lblApk: "Monster+ 模組",
      lblGameSpace: "遊戲魔盒",
      apkInstalled: "已安裝",
      apkMissing: "未安裝",
      gameCountOne: "{n} 款遊戲",
      gameCountOther: "{n} 款遊戲",
      lblSyncedGames: "已同步遊戲：",
      noGames: "（尚未偵測到遊戲）",
      btnSync: "同步遊戲魔盒",
      btnRestart: "重新啟動遊戲魔盒",
      btnReset: "恢復預設設定",
      restartHint: "切換功能開關後，請點擊 {btn} 以套用設定。",

      secClock: "GPU / CPU 滿血鎖頻",
      tkScanning: "偵測中...",
      tkLinked: "聯動 thermal_killer_z9",
      tkStandalone: "獨立控制模式 (/sys)",
      hwScanning: "正在讀取即時頻率...",
      btnRescan: "重新偵測",
      hwGpuLabel: "GPU：",
      hwCpuLabel: "CPU：",

      secPerf: "圖形與 GPU / CPU 效能",
      secAudioCharge: "遊戲音效與旁路供電",
      secSpace: "遊戲魔盒專屬功能",
      footerLine1: "0 背景常駐程序 · 0 /system 掛載 · 21 項獨立開關",
      footerLine2: "提示：部分系統屬性或資料庫變更需點擊「{btn}」以重新整理介面。",

      errKsuOnly: "僅支援於 KernelSU / SukiSU WebUI 中執行",
      errTimeout: "指令執行逾時",
      errBadJson: "無法解析狀態 JSON",
      errPrefix: "錯誤：{msg}",

      clockGpuName: "GPU 滿頻鎖定",
      clockCpuName: "CPU 滿頻鎖定",
      toastClockOn: "已即時開啟 {name}！",
      toastClockOff: "已即時關閉 {name}！",
      toastFeatureOn: "已開啟 {name} — 請重新啟動遊戲魔盒以套用",
      toastFeatureOff: "已關閉 {name} — 請重新啟動遊戲魔盒以套用",
      toastRescan: "已重新偵測硬體頻率狀態！",
      toastSync: "已同步遊戲魔盒 — 請重新啟動遊戲魔盒以套用",
      toastRestart: "已重新啟動遊戲魔盒並套用設定！",
      toastReset: "已恢復預設設定 — 請重新啟動遊戲魔盒以套用",

      feat_LOCK_GPU_MAX_name: "鎖定 GPU 滿頻 (975 MHz)",
      feat_LOCK_GPU_MAX_desc: "固定 min_pwrlevel=0 下限（耗電與發熱較高）。即時生效，自動聯動 thermal_killer_z9。",
      feat_LOCK_CPU_MAX_name: "鎖定 CPU 三叢集滿頻 (1.80 / 2.40 / 2.63 GHz)",
      feat_LOCK_CPU_MAX_desc: "將三個 CPU 叢集下限鎖定於最高頻率（建議搭配散熱背夾使用）。即時生效。",

      feat_ENABLE_VAA_name: "VAA（vivo 遊戲抗鋸齒）",
      feat_ENABLE_VAA_desc: "透過 GLES/Vulkan 平滑遊戲畫面邊緣。關閉可略微減輕 GPU 負載。",
      feat_ENABLE_VSR_name: "VSR（軟體超解析度增強）",
      feat_ENABLE_VSR_desc: "對 720p 算繪畫面進行後製銳化。關閉可最大程度減輕 GPU 負擔。",
      feat_ENABLE_AUTOVRS_name: "AutoVRS（可變速率著色）",
      feat_ENABLE_AUTOVRS_desc: "建議關閉：僅略微節省 GPU 開銷，但容易導致螢幕邊緣畫質模糊。",
      feat_ENABLE_PIC_STABILITY_name: "畫面穩定最佳化 (*#*#669#*#*)",
      feat_ENABLE_PIC_STABILITY_desc: "預設關閉：開啟後將遊戲加入免濾鏡白名單以防畫面異常；關閉時會清空名單。",
      feat_ENABLE_GPU_TUNER_name: "Adreno GPU 調校開關",
      feat_ENABLE_GPU_TUNER_desc: "啟用 GPUTUNER_SWITCH，解鎖 Adreno GPU 底層調校支援。",
      feat_ENABLE_GPU_DRIVER_name: "高通預先發行遊戲 GPU 驅動程式",
      feat_ENABLE_GPU_DRIVER_desc: "為遊戲魔盒中的所有遊戲啟用高通官方預先發行圖形驅動程式（/vendor）。",
      feat_ENABLE_PERF_LIST_name: "同步 perf_game_list 效能名單",
      feat_ENABLE_PERF_LIST_desc: "將遊戲魔盒中的國際版／地區版遊戲同步寫入系統效能排程白名單。",
      feat_ENABLE_WALT_LATENCY_name: "WALT 低延遲排程優先",
      feat_ENABLE_WALT_LATENCY_desc: "開啟 cpu.uclamp.latency_sensitive=1，改善 1% Low 幀率卡頓且待機不鎖頻。",
      feat_ENABLE_TOUCH_OPT_name: "Touch Opt（遊戲觸控最佳化）",
      feat_ENABLE_TOUCH_OPT_desc: "開啟 sys.game.touch.opt.enable，最佳化遊戲情境下的觸控反應與靈敏度。",
      feat_ENABLE_TOUCH_PRO_name: "遊戲觸控進階微調（遊戲魔盒）",
      feat_ENABLE_TOUCH_PRO_desc: "開啟 ro.vivo.touch.game_para_adjust=1，自動為所有遊戲解鎖三段觸控靈敏度滑桿。",

      feat_ENABLE_BYPASS_GAME_name: "遊戲旁路供電（直驅供電）",
      feat_ENABLE_BYPASS_GAME_desc: "開啟 persist.vivo.game_bypass_charge_support=1，遊玩充電時繞過電池直接供電降溫。",
      feat_ENABLE_BYPASS_ALL_name: "全系統旁路供電",
      feat_ENABLE_BYPASS_ALL_desc: "開啟 persist.vivo.all_bypass_charge_support=1，在遊戲魔盒以外的應用程式也支援旁路供電。",
      feat_ENABLE_AUDIO_CUSTOM_name: "自訂遊戲音效",
      feat_ENABLE_AUDIO_CUSTOM_desc: "開啟 persist.vivo.audio.feature.game_custom_sound_effect.enable。",
      feat_ENABLE_AUDIO_ENHANCE_name: "遊戲音效增強",
      feat_ENABLE_AUDIO_ENHANCE_desc: "開啟 persist.vivo.audio.feature.game_custom_sound_effect_enhancement.enable。",
      feat_ENABLE_AUDIO_SPATIAL_name: "遊戲空間音訊（Spatializer）",
      feat_ENABLE_AUDIO_SPATIAL_desc: "開啟 persist.vivo.audio.feature.game_custom_sound_effect_spatializer.enable。",

      feat_ENABLE_MONSTER_PLUS_name: "Monster+ 模式（底層屬性）",
      feat_ENABLE_MONSTER_PLUS_desc: "開啟 ro.vivo.support_monster_plus 與 combine（需搭配 Monster+ LSPosed 模組使用）。",
      feat_ENABLE_FPS_name: "遊戲魔盒幀率顯示",
      feat_ENABLE_FPS_desc: "開啟 persist.vivo.gamecube.support_fps=1，解鎖遊戲內即時幀率監控面板。",
      feat_ENABLE_VIVOSYNC_name: "VivoSync（畫面幀率同步）",
      feat_ENABLE_VIVOSYNC_desc: "開啟 persist.sys.supportvivosync=1，提升螢幕更新率與幀率同步流暢度。",
      feat_ENABLE_G2M_name: "G2M（體感操控支援）",
      feat_ENABLE_G2M_desc: "開啟 persist.sys.support.g2m=1。"
    }
  };

  function mapLocaleToLang(rawLocale) {
    if (!rawLocale) return "en";
    var s = String(rawLocale).trim().toLowerCase().replace(/_/g, "-");
    if (!s) return "en";

    if (s === "vi" || s.indexOf("vi-") === 0) return "vi";
    if (
      s === "ru" || s.indexOf("ru-") === 0 ||
      s === "be" || s.indexOf("be-") === 0 ||
      s === "kk" || s.indexOf("kk-") === 0
    ) {
      return "ru";
    }
    if (
      s.indexOf("zh-tw") === 0 ||
      s.indexOf("zh-hk") === 0 ||
      s.indexOf("zh-mo") === 0 ||
      s.indexOf("zh-hant") === 0
    ) {
      return "zh-TW";
    }
    if (s === "zh" || s.indexOf("zh-") === 0) return "zh";
    return "en";
  }

  function isValidPref(pref) {
    return VALID_PREFS.indexOf(pref) !== -1;
  }

  function detectSystemLocale(deviceLocale) {
    if (deviceLocale && String(deviceLocale).trim()) {
      return String(deviceLocale).trim();
    }
    if (typeof navigator !== "undefined" && navigator) {
      if (navigator.languages && navigator.languages.length > 0 && navigator.languages[0]) {
        return String(navigator.languages[0]).trim();
      }
      if (navigator.language) {
        return String(navigator.language).trim();
      }
    }
    return "en";
  }

  function resolveLang(pref, deviceLocale) {
    if (pref && pref !== "auto" && SUPPORTED_LANGS.indexOf(pref) !== -1) {
      return pref;
    }
    return mapLocaleToLang(detectSystemLocale(deviceLocale));
  }

  function format(str, vars) {
    if (!vars) return str;
    return String(str).replace(/\{([a-zA-Z0-9_]+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m;
    });
  }

  function getText(lang, key, vars) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    var val = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key) ? TRANSLATIONS.en[key] : key);
    return format(val, vars);
  }

  var api = {
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    VALID_PREFS: VALID_PREFS,
    LANG_META: LANG_META,
    TRANSLATIONS: TRANSLATIONS,
    isValidPref: isValidPref,
    mapLocaleToLang: mapLocaleToLang,
    detectSystemLocale: detectSystemLocale,
    resolveLang: resolveLang,
    format: format,
    getText: getText
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.GC_I18N = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
