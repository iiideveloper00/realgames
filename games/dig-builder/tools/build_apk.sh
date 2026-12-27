#!/usr/bin/env bash
# 打包 Android 測試版。JDK / SDK 唯讀借用 sprout_command/toolchain；暫存檔放本機磁碟。
set -eo pipefail
R=/e/1000_claude/realgames/dig-builder; cd $R; export PYTHONUTF8=1
export JAVA_HOME=$(ls -d /e/1000_claude/sprout_command/toolchain/jdk21/jdk-21*) ANDROID_HOME=/e/1000_claude/sprout_command/toolchain/android-sdk; export PATH="$JAVA_HOME/bin:$PATH"
# 簽章金鑰沒了就停：不能讓 gradle 另生一把，換了金鑰的 APK 蓋不過玩家手上那個
test -f "$HOME/.android/debug.keystore"
# 一律從原始碼重建，包進去的一定是這次的程式
npm run build
[ -d android ] || npx cap add android
npx cap sync android
python tools/patch_android.py
mkdir -p "$R/.tmp" release; T="E:\\1000_claude\\realgames\\dig-builder\\.tmp"; export TMP="$T" TEMP="$T" JAVA_TOOL_OPTIONS="-Djdk.net.unixdomain.tmpdir=$T -Djava.io.tmpdir=$T"
cd android && ./gradlew assembleDebug --no-daemon -q
A=$PWD/app/build/outputs/apk/debug/app-debug.apk; OLD="$R/release/dig-builder-debug.apk"
# 出廠前核對：裡面的網頁就是 dist、簽章跟上一版同一把、版本號有往上加
unzip -p "$A" assets/public/index.html | cmp - "$R/dist/index.html"
test -s "$OLD" || { echo '找不到上一版 APK，無法核對簽章和版本'; exit 1; }
BT=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)
cert() {
  java -jar "$BT/lib/apksigner.jar" verify --print-certs "$(cygpath -w "$1")" |
    sed -n 's/^Signer #1 certificate SHA-256 digest: //p' | tr -d '\r'
}
code() {
  "$BT/aapt2.exe" dump badging "$(cygpath -w "$1")" |
    sed -n "s/^package: .*versionCode='\([0-9]*\)'.*/\1/p"
}
newCert=$(cert "$A")
oldCert=$(cert "$OLD")
[[ $newCert =~ ^[[:xdigit:]]{64}$ && $newCert == "$oldCert" ]] || { echo '簽章無法核對或與上一版不同，不出版'; exit 1; }
newCode=$(code "$A")
oldCode=$(code "$OLD")
[[ $newCode =~ ^[0-9]+$ && $oldCode =~ ^[0-9]+$ && $newCode -gt $oldCode ]] || { echo "版本號無法核對或沒有增加（$oldCode → $newCode）"; exit 1; }
cp "$A" "$OLD"; echo "versionCode $newCode"; ls -la "$R/release"
