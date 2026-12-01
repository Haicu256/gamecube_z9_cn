#!/system/bin/sh
# gamecube_z9(CN)_v1.4.1 - KernelSU / SukiSU installer hook (no /system mount)

ui_print "========================================="
ui_print "  gamecube_z9(CN)_v1.4.1 (iQOO Z9 CN)    "
ui_print "========================================="
ui_print "- Không mount /system (đã gỡ bỏ Skin KPL)"

# Remove legacy KPL mount dir if upgrading in-place from <=v1.3
rm -rf /data/adb/modules/gamecube_z9_cn/system 2>/dev/null || true

# One-time default OFF for Esports / Competition Mode (manual toggle only)
if [ ! -f /data/adb/.gamecube_z9_esports_init ]; then
    settings put system gamecube_competition_mode_state 0 >/dev/null 2>&1 || true
    settings put system gamecube_competition_system_state 0 >/dev/null 2>&1 || true
    touch /data/adb/.gamecube_z9_esports_init 2>/dev/null || true
    ui_print "- Chế độ Thể thao điện tử: mặc định TẮT (chỉ bật khi tự gạt)"
fi

APK="$MODPATH/apk/GameCubeZ9MonsterPlus.apk"
if [ -f "$APK" ]; then
    ui_print "- Đang cài APK LSPosed: GameCube Z9 Monster+ v1.2..."
    if pm install -r -g "$APK" >/dev/null 2>&1 || pm install -r "$APK" >/dev/null 2>&1; then
        ui_print "  [OK] Đã cài xong GameCube Z9 Monster+ v1.2!"
        ui_print "  -> Sau khi Soft Reboot, vào LSPosed bật 'GameCube Z9 Monster+'"
        ui_print "     (scope: com.vivo.gamecube) để hiện nút Monster+ & Đấu giải."
    else
        ui_print "  [!] Sẽ tự cài lại APK sau khi khởi động xong (service.sh)."
    fi
fi

set_perm_recursive "$MODPATH" 0 0 0755 0644
set_perm "$MODPATH/gc_ctl.sh" 0 0 0755
set_perm "$MODPATH/service.sh" 0 0 0755
set_perm "$MODPATH/action.sh" 0 0 0755
set_perm "$MODPATH/uninstall.sh" 0 0 0755
[ -f "$MODPATH/bin/gc_touch_db.dex" ] && set_perm "$MODPATH/bin/gc_touch_db.dex" 0 0 0644
