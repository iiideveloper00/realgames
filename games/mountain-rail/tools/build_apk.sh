#!/usr/bin/env bash
# 打包 Android 測試版。JDK / SDK 唯讀借用 sprout_command/toolchain；暫存檔放本機磁碟。
set -e
R=/e/1000_claude/realgames/mountain-rail; cd $R; export PYTHONUTF8=1
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
# dist 已經是最新就不重打包，免得別人正在測的檔案被清掉
[ -f dist/index.html ] && [ -z "$(find src public index.html -newer dist/index.html -type f | head -1)" ] || npm run build
[ -d android ] || npx cap add android
npx cap sync android
python tools/patch_android.py
mkdir -p "$R/.tmp" release; T="E:\\1000_claude\\realgames\\mountain-rail\\.tmp"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
cd android && ./gradlew assembleDebug --no-daemon -q
cp app/build/outputs/apk/debug/app-debug.apk "$R/release/mountain-rail-debug.apk"; ls -la "$R/release"
