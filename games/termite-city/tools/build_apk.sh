#!/usr/bin/env bash
# 建正式版、同步到 Android 專案、打包除錯版 APK 到 release/。工具鏈借用 sprout_command（只讀）。
set -eo pipefail
cd /e/1000_claude/realgames/termite-city
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*)
export ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p artifacts/tmp/jtmp release; T='E:\1000_claude\realgames\termite-city\artifacts\tmp\jtmp'
export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
expected=E740B8B8CE3DC336F29B050447BF4EE31E79F33A11149DD11B8BA573D80D8E18
test -f "$HOME/.android/debug.keystore" || { echo "FAIL missing debug.keystore"; exit 1; }
keytool -list -v -keystore "$HOME/.android/debug.keystore" -storepass android -alias androiddebugkey | tr -d ':' | tr 'a-f' 'A-F' | grep -aF "$expected" >/dev/null   # Git Bash 的 grep -Fi 會當掉，先統一大寫
npm run build
if compgen -G 'dist/assets/pilot-*' >/dev/null || compgen -G 'dist/assets/bake-*' >/dev/null; then echo "FAIL test assets"; exit 1; fi
npx cap sync android
cd android
./gradlew assembleDebug --no-daemon --console=plain
apk=app/build/outputs/apk/debug/app-debug.apk
unzip -p "$apk" assets/public/index.html | cmp - ../dist/index.html || { echo "FAIL APK index.html"; exit 1; }
signer=$(find "$ANDROID_HOME/build-tools" -name apksigner.bat | sort -V | tail -1)
test -n "$signer"
"$signer" verify --print-certs "$apk" | tr -d ':\r' | grep -a '^Signer #1 certificate SHA-256 digest' | tr 'a-f' 'A-F' | grep -aF "$expected" >/dev/null
cp "$apk" ../release/termite-city-debug.apk
ls -la ../release
