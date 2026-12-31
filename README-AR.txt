تحديث ORION للاتصال بـ Gemini عبر Vercel

محتويات الحزمة:
- index.html: واجهة ORION بعد تعديل إرسال الرسائل إلى /api/chat
- api/chat.js: وظيفة السيرفر التي تتصل بـ Gemini باستخدام GEMINI_API_KEY من إعدادات Vercel
- بقية الملفات: manifest وservice worker والصور والأيقونات

مهم:
1) لا تضع مفتاح Gemini داخل أي ملف من ملفات المشروع.
2) احتفظ بالمفتاح في Vercel > Settings > Environment Variables باسم GEMINI_API_KEY.
3) ارفع محتويات هذه الحزمة إلى جذر مستودع GitHub مع الحفاظ على المجلدات.
4) بعد Commit changes، افتح Vercel وسيبدأ Deploy جديد تلقائياً.
5) إذا ظهر خطأ متعلق بالنموذج، تحقق من النماذج المتاحة لمفتاحك في Google AI Studio؛ قد تختلف إتاحة النماذج والحصص.
