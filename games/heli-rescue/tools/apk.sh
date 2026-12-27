#!/usr/bin/env bash
# Android 除錯版 APK： python ../_shared/heavy.py --exclusive -- bash tools/apk.sh   （等主對話說「收尾通過」才跑；KEEP=1 直接裝測過的 dist/，不重建）
# 只能在這台電腦打包：簽章用這台的 ~/.android/debug.keystore，換一把玩家就裝不上去、要先移除而且存檔全沒了。這支腳本不碰那個檔
# JDK 與 SDK 唯讀借用旁邊的 sprout_command/toolchain；gradle 暫存放自己的資料夾
set -e
R="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; cd "$R"; TC="${TOOLCHAIN:-$(cd "$R/../.." && pwd)/sprout_command/toolchain}"
[ -s "$HOME/.android/debug.keystore" ] || { echo "FAIL 找不到這台電腦的 debug.keystore，不打包（自動產生新的一把會讓玩家存檔不見）"; exit 5; }
export JAVA_HOME=$(ls -d "$TC"/jdk21/jdk-21* | head -1) ANDROID_HOME="$TC/android-sdk"; export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp release; T="$(cygpath -w "$R/.tmp")"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
[ -n "$KEEP" ] || npm run build
python tools/apkcheck.py --pre   # 版本號有沒有加大、dist 是不是這份原始碼建的：不對就不用花時間打包
npx cap sync android
(cd android && ./gradlew assembleDebug --no-daemon -q)
N=android/app/build/outputs/apk/debug/app-debug.apk
python tools/apkcheck.py "$N"    # 全部通過才換掉 release 裡那一個
cp "$N" release/heli-rescue-debug.apk; ls -la release
echo "發給玩家之後，把 tools/released.json 改成這一版的版本號"
