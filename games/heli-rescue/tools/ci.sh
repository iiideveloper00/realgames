# 本機 commit： bash tools/ci.sh "訊息"
export GIT_CONFIG_COUNT=2 GIT_CONFIG_KEY_0=safe.directory GIT_CONFIG_VALUE_0=E:/1000_claude/realgames/heli-rescue GIT_CONFIG_KEY_1=core.autocrlf GIT_CONFIG_VALUE_1=false
git add -A && git -c user.name="iii.developer.00" -c user.email=noreply@example.com commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git log --oneline | head -1
