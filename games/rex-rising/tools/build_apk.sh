#!/usr/bin/env bash
# 建置網頁 → 同步到 Capacitor Android 專案 → 產生除錯版 APK。重的步驟都走共用限流器。
set -e
R=/e/1000_claude/realgames/rex-rising; cd $R; export PYTHONUTF8=1; H="python ../_shared/heavy.py"
TC=/e/1000_claude/sprout_command/toolchain; export JAVA_HOME=$(ls -d $TC/jdk21/jdk-21*) ANDROID_HOME=$TC/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
mkdir -p .tmp/jtmp release; T='E:\1000_claude\realgames\rex-rising\.tmp\jtmp'; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
[ -n "$KEEP_DIST" ] || $H -- npm run build  # KEEP_DIST=1：直接用現有、已驗收的 dist/
python tools/apk_check.py dist  # 版本號沒加大、dist 不是目前的原始碼就停
[ -d android ] || { npx cap add android; python tools/android_setup.py; }
npx cap sync android
cd android; python ../../_shared/heavy.py --exclusive -- ./gradlew.bat assembleDebug --no-daemon
cd ..; A=android/app/build/outputs/apk/debug/app-debug.apk; python tools/apk_check.py apk $A  # 網頁相同、版本號、同一把簽章；沒過就不放進 release/
cp $A release/rex-rising-debug.apk; ls -la release
