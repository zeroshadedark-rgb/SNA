#!/usr/bin/env bash
# يتطلب: Node.js 18+ ، JDK 17 ، Android SDK (أو Android Studio)
set -e
npm install
[ -d android ] || npx cap add android
npm run prepare-web
npx cap sync android
cd android && ./gradlew assembleDebug
echo "APK: android/app/build/outputs/apk/debug/app-debug.apk"
