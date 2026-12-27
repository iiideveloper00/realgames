#!/usr/bin/env bash
# 打包 Android 版（要主對話說「收尾通過」才跑，走 heavy.py --exclusive）。只在這台電腦打包：簽章用 ~/.android/debug.keystore，換一把玩家就要先移除舊版、存檔全沒。
# JDK / SDK 唯讀借用 sprout_command/toolchain；暫存檔放本機磁碟。每次對外發佈前，android/app/build.gradle 的 versionCode 要加一，發佈後把 PUBLISHED 改成發出去的號碼。
set -e
PUBLISHED=1; CERT=e740b8b8ce3dc336f29b050447bf4ee31e79f33a11149dd11b8ba573d80d8e18
R=/e/1000_claude/realgames/mountain-rail; cd $R; export PYTHONUTF8=1; G="git -c safe.directory=E:/1000_claude/realgames/mountain-rail"
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
VC=$(sed -n 's/^ *versionCode \([0-9]*\).*/\1/p' android/app/build.gradle); [ "$VC" -gt "$PUBLISHED" ] || { echo "versionCode $VC 沒有比已發佈的 $PUBLISHED 大"; exit 1; }
[ -f "$HOME/.android/debug.keystore" ] || { echo '找不到原來的簽章金鑰，不可以重建一把，先停下來問'; exit 1; }
[ -z "$($G status --porcelain -- src public index.html vite.config.ts package.json package-lock.json android)" ] || { echo '還有沒 commit 的修改'; exit 1; }
# 網站和 APK 用同一份 dist：從現在的 commit 重打一份比對，不一樣就停，不去動別人正在測的 dist
mkdir -p .tmp release; node node_modules/vite/bin/vite.js build --emptyOutDir --outDir .tmp/distcheck > .tmp/distcheck.log 2>&1; diff -rq dist .tmp/distcheck || { echo 'dist 不是這個 commit 打出來的，先 npm run build'; exit 1; }
npx cap sync android
python tools/patch_android.py
T="E:\\1000_claude\\realgames\\mountain-rail\\.tmp"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
(cd android && ./gradlew assembleDebug --no-daemon -q)
python tools/check_apk.py android/app/build/outputs/apk/debug/app-debug.apk "$VC" "$CERT"
cp android/app/build/outputs/apk/debug/app-debug.apk "$R/release/mountain-rail-debug.apk"; ls -la "$R/release"
