#!/bin/bash
# Opens the app on a connected phone or virtual phone, starts the first mission and takes pictures.
# Fails if the app stops, or if the page reports an error.
APP=io.github.abdelmalekramoul.spaceship
mkdir -p pictures
adb() { timeout 60 "$(type -P adb)" "$@"; }
adb shell settings put secure immersive_mode_confirmations confirmed
# a virtual phone draws slowly: give it fewer pixels, with everything at the same size
adb shell wm size 540x1200; adb shell wm density 210
adb install -r spaceship-simulator-*.apk || exit 1
"$(type -P adb)" logcat -v time > pictures/all.txt & LOG=$!
adb shell am start -W -n "$APP/.MainActivity"
picture() { adb exec-out screencap -p > "pictures/$1.png"; echo "$(date +%T) $1 $(stat -c %s "pictures/$1.png")"; }
sleep 12; picture 1-title
read -r W H < <(adb shell dumpsys window displays | grep -o 'cur=[0-9]*x[0-9]*' | head -1 | sed 's/cur=//; s/x/ /')
echo "screen $W x $H"
sleep 12; picture 2-title
adb shell input tap $((W * 90 / 100)) $((H * 26 / 100))
for i in 3 4 5; do sleep 20; picture $i-flight; done
adb shell input swipe $((W * 81 / 100)) $((H * 74 / 100)) $((W * 81 / 100)) $((H * 74 / 100)) 6000
sleep 4; picture 6-up
adb shell input keyevent BACK
sleep 4; picture 7-back
adb shell dumpsys meminfo "$APP" | grep -E "TOTAL|Graphics|Native Heap" | head -5
adb shell dumpsys webviewupdate | grep -m1 "Current WebView package"
RUNNING=$(adb shell pidof "$APP")
kill $LOG
grep -aE "/Spaceship|/chromium|AndroidRuntime|/DEBUG|lowmemorykiller" pictures/all.txt | tail -40 | cut -c1-300
# small copies of the pictures, so that they can be read from the log too
command -v convert > /dev/null || sudo apt-get install -y -qq imagemagick > /dev/null 2>&1
for p in pictures/*.png; do [ -s "$p" ] && { echo "::group::$p"; convert "$p" -resize 900x -quality 70 jpg:- | base64 -w 0; echo; echo "::endgroup::"; }; done
[ -n "$RUNNING" ] || { echo "The app is not running any more"; exit 1; }
! grep -aE "Spaceship.*(The page was stopped|Uncaught)" pictures/all.txt
