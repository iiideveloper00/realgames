# 組裝公開 repo 的內容（不會自己推送）：bash publish.sh <dist 來源夾|auto> "slug:commit …"
# auto＝各款自己的 dist。環境變數 BUILD_ARGS 會原樣傳給 build.py（例如 "--tut <夾> --hold-new"）。產生 E:/1000_claude/realgames-pub/{site,games,portal,README.md}，並掃描不該公開的東西。
set -e; R=E:/1000_claude/realgames; PUB=E:/1000_claude/realgames-pub; D=$1; shift
mkdir -p $PUB; cd $PUB; [ -d .git ] || git init -q -b main
rm -rf site games portal; mkdir -p games portal
python -X utf8 $R/portal/build.py $([ "$D" != auto ] && echo --dist $D) --out $PUB/site --apk-base https://github.com/iiideveloper00/realgames/releases/latest/download/ $BUILD_ARGS
for x in $*; do s=${x%%:*}; h=${x##*:}; mkdir -p games/$s; git -c safe.directory='*' -C $R/$s archive $h | tar -x -C games/$s --exclude='release/*.apk' --exclude='*.apk'; echo "$s $h" >> games/VERSIONS.txt; done
cp $R/portal/build.py $R/portal/check.mjs $R/portal/meta.json portal/; cp -r $R/portal/src $R/portal/covers portal/
grep -rIlE '[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook|icloud)\.[a-z.]+' games portal | xargs -r sed -i -E 's/[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook|icloud)\.[a-z.]+/noreply@example.com/g'   # 個人信箱不公開
grep -rIlE 'iii[.][a-z]+[.]00' games portal | xargs -r sed -i -E 's/iii[.][a-z]+[.]00/iiideveloper00/g'   # 舊作者名統一
cp $R/portal/README.pub.md README.md; printf 'node_modules/\n.vercel/\n' > .gitignore
echo "== 掃描（下面應該沒有任何東西）"; grep -rIlE 'gho_[A-Za-z0-9]{20}|ghp_[A-Za-z0-9]{20}|sk-[A-Za-z0-9_-]{24}|AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-[0-9]' . --exclude-dir=.git | head; grep -rIohE '[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook|icloud)\.[a-z.]+' . --exclude-dir=.git | sort | uniq -c | head
find . -path ./.git -prune -o -type f -size +40M -print | head; find . -path ./.git -prune -o -type f \( -name '*.jks' -o -name '*.keystore' -o -name '.env*' -o -name 'local.properties' \) -print | head
echo "== 大小 site $(du -sb site | cut -f1 | awk '{printf "%.0f MB", $1/1048576}') games $(du -sb games | cut -f1 | awk '{printf "%.0f MB", $1/1048576}') 檔數 $(find site games portal -type f | wc -l)"
