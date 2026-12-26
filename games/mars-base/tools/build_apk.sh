#!/usr/bin/env bash
# 建置網頁版 → 同步到 Capacitor Android 專案 → 組出除錯版 APK，放到 release/。
# JDK 與 Android SDK 借用 sprout_command/toolchain（唯讀），暫存檔都放在自己的資料夾。
set -e
R=/e/1000_claude/realgames/mars-base; cd $R
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp release; T='E:\1000_claude\realgames\mars-base\.tmp'
export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
[ "$1" = nobuild ] || npm run build   # nobuild：直接用現在的 dist/，打包的和測過的是同一份
[ -d android ] || npx cap add android
python tools/android_patch.py
npx cap sync android
cd android && ./gradlew assembleDebug --no-daemon
cp app/build/outputs/apk/debug/app-debug.apk $R/release/mars-base-debug.apk; cd $R; python tools/check_apk.py
ls -la $R/release
