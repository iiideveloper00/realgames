#!/usr/bin/env bash
# 打包 Android 測試版。用法：build_apk.sh [keep]；keep＝用現有的 dist（和網站同一次建置），不重建。
# 出新版前先把 package.json 的 androidVersionCode 加一。金鑰是這台電腦的 ~/.android/debug.keystore，不可刪除或重做，換一把玩家就蓋不上去。
# JDK / SDK 唯讀借用 sprout_command/toolchain；暫存檔放專案內 .tmp（不佔 C 槽）。
set -e
R=/e/1000_claude/realgames/fire-rescue; cd $R; export PYTHONUTF8=1
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
CODE=$(node -p "require('./package.json').androidVersionCode"); META=android/app/build/outputs/apk/debug/output-metadata.json
OLD=$([ -f $META ] && node -p "require('./$META').elements[0].versionCode" || echo 0); [ "$CODE" -gt "$OLD" ] || { echo "androidVersionCode $CODE 沒有比上一版 $OLD 大，先改 package.json"; exit 1; }
[ -f ~/.android/debug.keystore ] || { echo '找不到原本的簽章金鑰，不打包'; exit 1; }
[ "$1" = keep ] || npm run build
[ -d android ] || npx cap add android
npx cap sync android
python tools/patch_android.py
mkdir -p "$R/.tmp" release; T="E:\\1000_claude\\realgames\\fire-rescue\\.tmp"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
cd android && ./gradlew assembleDebug --no-daemon -q
cd "$R"; A=android/app/build/outputs/apk/debug/app-debug.apk
unzip -p $A assets/public/index.html | cmp - dist/index.html || { echo '安裝檔裡的網頁和 dist 不同，不交付'; exit 1; }
KEY=e740b8b8ce3dc336f29b050447bf4ee31e79f33a11149dd11b8ba573d80d8e18
java -jar "$(ls -d $ANDROID_HOME/build-tools/36*)/lib/apksigner.jar" verify --print-certs $A | grep -q $KEY || { echo '簽章和之前交出去的不同，玩家會蓋不上去，不交付'; exit 1; }
cp $A release/fire-rescue-debug.apk; echo "versionCode $CODE（上一版 $OLD）"; ls -la release
