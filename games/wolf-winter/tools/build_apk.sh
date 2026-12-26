#!/usr/bin/env bash
# 打包除錯版 APK → release/wolf-winter-debug.apk
# 用法：python E:/1000_claude/realgames/_shared/heavy.py --exclusive -- bash tools/build_apk.sh
set -e
cd "$(dirname "$0")/.."; ROOT=$(pwd)
TC=/e/1000_claude/sprout_command/toolchain                       # 唯讀使用
export JAVA_HOME=$(ls -d $TC/jdk21/jdk-21*) ANDROID_HOME=$TC/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp release; T=$(cygpath -w "$ROOT/.tmp"); export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
npm run build
[ -d android ] || npx cap add android
npx cap sync android
cp tools/android/MainActivity.java android/app/src/main/java/tw/ayan/wolfwinter/MainActivity.java
python tools/android/patch.py
cd android && ./gradlew assembleDebug --no-daemon -q
cp app/build/outputs/apk/debug/app-debug.apk "$ROOT/release/wolf-winter-debug.apk"; ls -la "$ROOT/release"
