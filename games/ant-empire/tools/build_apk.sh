#!/usr/bin/env bash
# 建正式版、同步到 Android 專案、打包除錯版 APK 到 release/。工具鏈借用 sprout_command（只讀）。
set -e
cd /e/1000_claude/realgames/ant-empire
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*)
export ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p artifacts/tmp/jtmp release; T='E:\1000_claude\realgames\ant-empire\artifacts\tmp\jtmp'
export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug --no-daemon --console=plain
cp app/build/outputs/apk/debug/app-debug.apk ../release/ant-empire-debug.apk
ls -la ../release
