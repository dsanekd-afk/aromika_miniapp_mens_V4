export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  try {
    const { items, name, phone, userId } = req.body || {}
    const token = process.env.TELEGRAM_BOT_TOKEN
    const ownerId = process.env.TELEGRAM_OWNER_CHAT_ID
    if (!token || !ownerId) return res.status(500).json({ ok: false, error: 'Missing env' })

    const lines = (items || []).map((i, idx) => `\n${idx+1}) ${i.name} — ${i.size} × ${i.qty||1} — ${i.price} ₽`).join('')
    const total = (items || []).reduce((s, i) => s + (i.qty||1)*i.price, 0)
    const orderText = `📦 Новый заказ в Aromika_Perfume\nИмя: ${name}\nТелефон: ${phone}${lines}\nИтого: ${total} ₽`

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: ownerId, text: orderText }),
    })

    if (userId) {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: userId, text: '✨Спасибо за заказ в Aromika_Perfume! Мы скоро свяжемся с Вами✨' }),
      })
    }

    res.status(200).json({ ok: true })
  } catch (e) {
    res.status(500).json({ ok: false, error: e?.message || 'Unknown error' })
  }
}
