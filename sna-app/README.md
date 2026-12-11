# SNA — Android APK

## الطريقة ١ (الأسهل، بدون تثبيت أي شيء): GitHub Actions
1. أنشئ مستودع جديد على GitHub وارفع محتويات هذا المجلد.
2. ادخل تبويب **Actions** ← **Build APK** ← **Run workflow**.
3. بعد ٣-٥ دقائق حمّل الملف **SNA-apk** من قسم Artifacts، وفيه `app-debug.apk`.
4. انقله للجوال وثبّته (فعّل "التثبيت من مصادر غير معروفة").

## الطريقة ٢: على جهازك
المتطلبات: Node.js 18+ ، JDK 17 ، Android SDK
```
./build.sh
```
الناتج: `android/app/build/outputs/apk/debug/app-debug.apk`

## هيكل المشروع
- `src/index.html` الواجهة (من SNA_view.html) — عدّل هنا
- `scripts/prepare.js` يحمّل الخطوط والأيقونات محلياً
