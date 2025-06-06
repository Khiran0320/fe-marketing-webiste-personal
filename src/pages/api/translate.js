export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { text, targetLanguage } = req.body;

  try {
    const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: text,
        target: targetLanguage,
        format: 'text'
      })
    });

    const data = await response.json();
    return res.status(200).json({
      translatedText: data.data.translations[0].translatedText
    });
  } catch (error) {
    return res.status(500).json({ message: 'Translation failed' });
  }
}