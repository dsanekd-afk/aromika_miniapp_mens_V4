import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'

export default function Cart() {
  const [cart, setCart] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    const current = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(current)
  }, [])

  const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart])

  const changeQty = (idx, delta) => {
    const next = [...cart]
    next[idx].qty = Math.max(1, (next[idx].qty || 1) + delta)
    setCart(next)
    localStorage.setItem('cart', JSON.stringify(next))
    window.dispatchEvent(new Event('cart:changed'))
  }

  const removeItem = (idx) => {
    const next = cart.filter((_, i) => i !== idx)
    setCart(next)
    localStorage.setItem('cart', JSON.stringify(next))
    window.dispatchEvent(new Event('cart:changed'))
  }

  const submit = async () => {
    if (!name || !phone) return alert('Заполните имя и телефон')
    const tg = window?.Telegram?.WebApp
    const userId = tg?.initDataUnsafe?.user?.id || null
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart, name, phone, userId }),
    })
    const data = await res.json()
    if (data.ok) {
      alert('✨Спасибо за заказ в Aromika_Perfume! Мы скоро свяжемся с Вами✨')
      localStorage.removeItem('cart')
      window.dispatchEvent(new Event('cart:changed'))
      tg?.close?.()
    } else {
      alert('Ошибка отправки заказа')
    }
  }

  return (
    <>
      <Head>
        <title>Корзина — Aromika_Perfume</title>
      </Head>
      <Header />
      <main className="container">
        <h2 className="title">Корзина</h2>
        {cart.length === 0 ? (<p className="subtitle">Корзина пуста</p>) : (
          <>
            <table className="table">
              <thead>
                <tr><th>Товар</th><th>Объём</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th></th></tr>
              </thead>
              <tbody>
                {cart.map((i, idx) => (
                  <tr key={idx}>
                    <td>{i.name}</td>
                    <td>{i.size}</td>
                    <td>{i.price} ₽</td>
                    <td className="qty">
                      <button onClick={() => changeQty(idx, -1)}>-</button>
                      <span>{i.qty || 1}</span>
                      <button onClick={() => changeQty(idx, +1)}>+</button>
                    </td>
                    <td>{(i.qty || 1) * i.price} ₽</td>
                    <td><button className="btn" onClick={() => removeItem(idx)}>Удалить</button></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="total">Итого: {total} ₽</div>

            <div className="form">
              <input className="input" placeholder="Ваше имя" value={name} onChange={e=>setName(e.target.value)} />
              <input className="input" placeholder="+7 9XX XXX-XX-XX" value={phone} onChange={e=>setPhone(e.target.value)} />
              <div className="actions">
                <button className="btn" onClick={()=>{localStorage.removeItem('cart'); setCart([]); window.dispatchEvent(new Event('cart:changed'))}}>Очистить</button>
                <button className="btn primary" onClick={submit}>Оформить заказ</button>
              </div>
            </div>
          </>
        )}
      </main>
    </>
  )
}
