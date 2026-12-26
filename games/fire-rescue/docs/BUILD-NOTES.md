# APK 打包注意

- Capacitor 固定用 8.5.x（compileSdk 36）。9.x 預設 compileSdk 37，gradle 會自動把 android-37 下載進
  唯讀的 `sprout_command/toolchain/android-sdk`。
- `npx cap add android` 之後、第一次跑 gradle 之前，先在 `android/gradle.properties` 加上：
  `android.builder.sdkDownload=false`
- `android/` 不進 git，所以重新產生後要再加一次；打包腳本要負責做這一步。
