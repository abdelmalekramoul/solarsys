#!/bin/bash
# Opens the app on a connected phone or virtual phone, starts the first mission and takes pictures.
# Fails if the game does not get as far as flying.
set -u
APP=io.github.abdelmalekramoul.spaceship
mkdir -p pictures
adb install -r spaceship-simulator-*.apk || exit 1
adb logcat -c
adb shell am start -W -n "$APP/.MainActivity"
picture() { adb exec-out screencap -p > "pictures/$1.png"; }
sleep 30; picture 1-title
read -r W H < <(adb shell dumpsys window displays | grep -o 'cur=[0-9]*x[0-9]*' | head -1 | sed 's/cur=//; s/x/ /')
echo "screen $W x $H"
adb shell input tap $((W * 86 / 100)) $((H * 22 / 100))
sleep 75; picture 2-flight
adb shell input swipe $((W * 81 / 100)) $((H * 74 / 100)) $((W * 81 / 100)) $((H * 74 / 100)) 6000
sleep 8; picture 3-up
adb shell input keyevent BACK
sleep 5; picture 4-back
adb logcat -d -s Spaceship:V chromium:V AndroidRuntime:E > pictures/log.txt
adb shell dumpsys meminfo "$APP" | head -40 > pictures/memory.txt
adb shell dumpsys package com.google.android.webview | grep -m1 versionName >> pictures/memory.txt
cat pictures/log.txt pictures/memory.txt
# small copies of the pictures, so that they can be read from the log too
command -v convert > /dev/null || sudo apt-get install -y -qq imagemagick > /dev/null
for p in pictures/*.png; do echo "::group::$p"; convert "$p" -resize 900x -quality 70 jpg:- | base64 -w 0; echo; echo "::endgroup::"; done
! grep -E "FATAL EXCEPTION|The page was stopped|Uncaught" pictures/log.txt
