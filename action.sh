#!/system/bin/sh
# gamecube_z9(CN)_v1.4.1 - Action: Áp dụng lại cấu hình + đồng bộ Game Space

MODDIR="${0%/*}"

echo "=== gamecube_z9(CN)_v1.4.1 ==="
echo "Đang áp dụng cấu hình & đồng bộ game từ Game Space..."

sh "$MODDIR/gc_ctl.sh" apply >/dev/null 2>&1
[ -f /data/adb/gamecube_z9.conf ] && . /data/adb/gamecube_z9.conf 2>/dev/null

echo ""
echo "[Trạng thái trên máy]"
echo "  Monster+ / FPS : monster=${ENABLE_MONSTER_PLUS:-1} fps=${ENABLE_FPS:-1} | APK=$(pm path com.z9cn.gamecube.monsterplus >/dev/null 2>&1 && echo 'Đã cài' || echo 'Chưa cài')"
echo "  VivoSync / G2M : vivosync=${ENABLE_VIVOSYNC:-1} g2m=${ENABLE_G2M:-1}"
echo "  Sạc nhánh      : game=${ENABLE_BYPASS_GAME:-1} all=${ENABLE_BYPASS_ALL:-1}"
echo "  Âm thanh game  : custom=${ENABLE_AUDIO_CUSTOM:-1} enhance=${ENABLE_AUDIO_ENHANCE:-1} spatial=${ENABLE_AUDIO_SPATIAL:-1}"
echo "  VAA / VSR      : vaa=${ENABLE_VAA:-0} vsr=${ENABLE_VSR:-0} | AutoVRS=$(settings get secure autovrs_support 2>/dev/null)"
echo "  Touch Opt/Pro  : opt=$(getprop sys.game.touch.opt.enable) pro=$(getprop ro.vivo.touch.game_para_adjust)"
echo "  Pic Stability  : enabled=${ENABLE_PIC_STABILITY:-0}"
echo "  WALT Latency   : $(cat /dev/cpuctl/top-app/cpu.uclamp.latency_sensitive 2>/dev/null)"
echo "  GPU Tuner/Drv  : tuner=${ENABLE_GPU_TUNER:-1} drv=${ENABLE_GPU_DRIVER:-1}"
echo "  perf_game_list : ${ENABLE_PERF_LIST:-1}"
echo ""
echo "Mẹo: Bấm nút [Mở / WebUI] trong SukiSU / KernelSU Manager để bật/tắt riêng 21 tính năng."
exit 0
