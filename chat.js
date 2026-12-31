export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'استخدم طلب POST.' });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'مفتاح Gemini غير موجود في إعدادات Vercel.' });
  try {
    const incoming = Array.isArray(req.body?.contents) ? req.body.contents : [];
    const contents = incoming.filter(x => ['user', 'model'].includes(x?.role) && Array.isArray(x.parts))
      .slice(-12).map(x => ({ role: x.role, parts: [{ text: String(x.parts[0]?.text || '').slice(0, 6000) }] }));
    if (!contents.length || !contents.some(x => x.role === 'user')) return res.status(400).json({ error: 'اكتب رسالة أولاً.' });
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: 'أنت ORION، مساعد ذكي مفيد. أجب باللغة العربية عندما يكتب المستخدم بالعربية، وكن واضحاً ومناسباً لعمر المستخدم. لا تدّعِ تنفيذ أفعال خارج المحادثة.' }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
      })
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(upstream.status).json({ error: result?.error?.message || 'خدمة Gemini لم تقبل الطلب.' });
    const reply = result?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!reply) return res.status(502).json({ error: 'وصل رد فارغ من Gemini. حاول مرة أخرى.' });
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: 'حدث خطأ أثناء الاتصال. حاول مرة أخرى.' });
  }
}
