#!/bin/bash
# Opens the app on a connected phone or virtual phone, starts the first mission and takes pictures. Fails if the app stops.
APP=io.github.abdelmalekramoul.solarsys
mkdir -p pictures
adb() { timeout 60 "$(type -P adb)" "$@"; }
adb shell settings put secure immersive_mode_confirmations confirmed
# a virtual phone draws slowly: give it fewer pixels, with everything at the same size
adb shell wm size 360x800; adb shell wm density 140
adb shell settings put global hide_error_dialogs 1 # other apps on it may be too slow to answer
adb install -r solarsys-native-*.apk || exit 1
"$(type -P adb)" logcat -v time > pictures/all.txt & LOG=$!
adb shell am start -W -n "$APP/.MainActivity"
picture() { adb exec-out screencap -p > "pictures/$1.png"; echo "$(date +%T) $1 $(stat -c %s "pictures/$1.png")"; }
sleep 10; picture 1-title
read -r W H < <(adb shell dumpsys window displays | grep -o 'cur=[0-9]*x[0-9]*' | head -1 | sed 's/cur=//; s/x/ /')
echo "screen $W x $H"
tap() { adb shell input tap $((W * $1 / 1000)) $((H * $2 / 1000)); }
tap 174 280 # Start flying
sleep 30; picture 2-loading
sleep 30; picture 3-flight
adb shell input swipe $((W * 810 / 1000)) $((H * 820 / 1000)) $((W * 810 / 1000)) $((H * 820 / 1000)) 5000 # Up
sleep 3; picture 4-up
tap 850 58; sleep 6; picture 5-cockpit # View
tap 650 58; sleep 6; picture 6-map # Map
adb shell input keyevent BACK; sleep 3
adb shell input keyevent HOME; sleep 4 # the window goes away and comes back
adb shell am start -W -n "$APP/.MainActivity"; sleep 8; picture 7-back
tap 176 276; sleep 5 # Continue
tap 720 58; sleep 10; picture 8-telescope # Telescope
tap 190 219; sleep 45; picture 9-centre # Centre: the black hole
for i in 1 2 3; do tap 190 404; sleep 2; done; sleep 40; picture 10-nebula # Next, three times: the Orion Nebula
adb shell dumpsys meminfo "$APP" | grep -E "TOTAL|Graphics|Native Heap" | head -5
RUNNING=$(adb shell pidof "$APP")
kill $LOG
grep -aE "Solarsys|AndroidRuntime|/DEBUG|libc  |lowmemorykiller" pictures/all.txt | tail -70 | cut -c1-300
# small copies of the pictures, so that they can be read from the log too
command -v convert > /dev/null || sudo apt-get install -y -qq imagemagick > /dev/null 2>&1
for p in pictures/*.png; do [ -s "$p" ] && { echo "::group::$p"; convert "$p" -resize 900x -quality 70 jpg:- | base64 -w 0; echo; echo "::endgroup::"; }; done
[ -n "$RUNNING" ] || { echo "The app is not running any more"; exit 1; }
! grep -aE "FATAL EXCEPTION|Fatal signal|shader .*:|program .*:" pictures/all.txt
