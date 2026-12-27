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
# 簽章要和上一版同一把金鑰，不然手機會要求先解除安裝，進度就沒了
WANT=e740b8b8ce3dc336f29b050447bf4ee31e79f33a11149dd11b8ba573d80d8e18
S=$(ls -d $ANDROID_HOME/build-tools/*/lib/apksigner.jar | tail -1); "$JAVA_HOME/bin/java" -jar "$S" verify --print-certs release/mars-base-debug.apk | tr -d ':' | grep -qi $WANT && echo "簽章和上一版相同" || { echo "!! 簽章和上一版不同，不能交付"; exit 1; }
python -c "import re;c=int(re.search(r'versionCode (\d+)',open('android/app/build.gradle').read()).group(1));open('tools/version.json','w').write('{\"code\": %d}\n'%c);print('版本號',c)"   # 下一次會再加一
ls -la $R/release
