#!/system/bin/sh
# gamecube_z9(CN)_v1.4 - KernelSU / SukiSU installer hook (no /system mount)

ui_print "========================================="
ui_print "   gamecube_z9(CN)_v1.4 (iQOO Z9 CN)     "
ui_print "========================================="
ui_print "- Không mount /system (đã gỡ bỏ Skin KPL)"

# Remove legacy KPL mount dir if upgrading in-place from <=v1.3
rm -rf /data/adb/modules/gamecube_z9_cn/system 2>/dev/null || true

APK="$MODPATH/apk/GameCubeZ9MonsterPlus.apk"
if [ -f "$APK" ]; then
    ui_print "- Đang cài APK LSPosed: GameCube Z9 Monster+..."
    if pm install -r -g "$APK" >/dev/null 2>&1 || pm install -r "$APK" >/dev/null 2>&1; then
        ui_print "  [OK] Đã cài xong GameCube Z9 Monster+!"
        ui_print "  -> Sau khi Soft Reboot, vào LSPosed bật 'GameCube Z9 Monster+'"
        ui_print "     (scope: com.vivo.gamecube) để hiện nút Monster+."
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
