#!/usr/bin/env bash
# 網頁版 → Capacitor Android 專案 → 除錯版 APK（release/）。JDK 與 SDK 借用 sprout_command/toolchain（唯讀）。
# 用法：python ../_shared/heavy.py --exclusive -- bash tools/build_apk.sh
set -e
R=/e/1000_claude/realgames/deep-sea; cd $R
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk
export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp release; T='E:\1000_claude\realgames\deep-sea\.tmp'
export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
npm run build
git -c safe.directory='*' rev-parse --short HEAD > dist/build.txt
[ -d android ] || npx cap add android
python tools/android_patch.py
npx cap sync android
cd android && ./gradlew assembleDebug --no-daemon
A=app/build/outputs/apk/debug/app-debug.apk
# 裝進去的一定要是剛剛那一份網頁，不是就不要放進 release/
for f in index.html build.txt; do cmp <(unzip -p $A assets/public/$f) "$R/dist/$f" || { echo "APK 裡的 $f 和 dist 不同，停止"; exit 1; }; done
cp $A $R/release/deep-sea-debug.apk
ls -la $R/release
