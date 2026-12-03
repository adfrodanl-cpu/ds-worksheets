const MAX_TOTAL_CHARS = 28000;
const MESSAGE_CHUNK_SIZE = 3600;
const MAX_ANSWER_FIELDS = 300;

function plainText(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.slice(0, maxLength).trim();
}

function splitMessage(text) {
  const chunks = [];
  let remaining = text;
  while (remaining.length > MESSAGE_CHUNK_SIZE) {
    let boundary = remaining.lastIndexOf('\n', MESSAGE_CHUNK_SIZE);
    if (boundary < MESSAGE_CHUNK_SIZE / 2) boundary = MESSAGE_CHUNK_SIZE;
    chunks.push(remaining.slice(0, boundary));
    remaining = remaining.slice(boundary).trimStart();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(503).json({ error: 'Telegram ще не налаштовано.' });
  }

  const body = req.body || {};
  const page = plainText(body.page, 120);
  const answers = body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
    ? body.answers
    : {};
  const completed = Array.isArray(body.completed) ? body.completed.slice(0, 20) : [];
  const selected = Array.isArray(body.selectedDiscussion) ? body.selectedDiscussion.slice(0, 20) : [];

  let message = `Нові відповіді\nАркуш: ${page || 'Без назви'}\n`;
  if (completed.length) message += `Виконані розділи: ${completed.map(x => plainText(String(x), 80)).join(', ')}\n`;
  if (selected.length) message += `Обрані питання: ${selected.map(x => plainText(String(x), 20)).join(', ')}\n`;
  message += '\n';

  for (const [label, value] of Object.entries(answers).slice(0, MAX_ANSWER_FIELDS)) {
    const answer = plainText(value, 2000);
    if (answer) message += `${plainText(label, 100)}\n${answer}\n\n`;
  }

  if (message.length > MAX_TOTAL_CHARS) {
    return res.status(413).json({ error: 'Відповіді задовгі для надсилання.' });
  }
  if (!message.trim()) return res.status(400).json({ error: 'Немає даних для надсилання.' });

  try {
    for (const text of splitMessage(message)) {
      const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text })
      });
      const result = await telegramResponse.json();
      if (!telegramResponse.ok || !result.ok) {
        return res.status(502).json({ error: 'Telegram не прийняв повідомлення.' });
      }
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Не вдалося зв’язатися з Telegram.' });
  }
};
