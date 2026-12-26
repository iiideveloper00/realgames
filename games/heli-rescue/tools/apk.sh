#!/usr/bin/env bash
# Android 除錯版 APK： python ../_shared/heavy.py --exclusive -- bash tools/apk.sh
# JDK 與 SDK 唯讀借用 sprout_command/toolchain；gradle 暫存放自己的資料夾
set -e
cd /e/1000_claude/realgames/heli-rescue
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*)
export ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp; T='E:\1000_claude\realgames\heli-rescue\.tmp'
export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug --no-daemon -q
cp app/build/outputs/apk/debug/app-debug.apk ../release/heli-rescue-debug.apk
ls -la ../release
