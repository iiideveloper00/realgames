#!/usr/bin/env bash
# 打包 Android 測試版。JDK / SDK 唯讀借用 sprout_command/toolchain。
# 用法： python E:/1000_claude/realgames/_shared/heavy.py --exclusive -- bash tools/build_apk.sh
set -e
cd "$(dirname "$0")/.."; R=$(pwd); export PYTHONUTF8=1
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
npm run build
[ -d android ] || npx cap add android
npx cap sync android
python tools/patch_android.py
mkdir -p "$R/.tmp" release; T="$(cygpath -w "$R/.tmp")"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
cd android && ./gradlew assembleDebug --no-daemon -q
cp app/build/outputs/apk/debug/app-debug.apk "$R/release/falcon-sky-debug.apk"; ls -la "$R/release"
cd "$R" && python tools/check_apk.py   # 網頁逐檔相同、簽章和版本能直接蓋上玩家手上那一版
