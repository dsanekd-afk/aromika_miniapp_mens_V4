import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../products'

export default function Home() {
  const [cart, setCart] = useState([])
  const [selected, setSelected] = useState({})
  const [visible, setVisible] = useState(6)

  useEffect(() => {
    const tg = window?.Telegram?.WebApp
    tg?.ready?.()
  }, [])

  const addToCart = (name) => {
    const sel = selected[name]
    if (!sel) { alert('Выберите объём'); return }
    const item = { name, size: sel.label, price: sel.price, qty: 1 }
    const current = JSON.parse(localStorage.getItem('cart') || '[]')
    current.push(item)
    localStorage.setItem('cart', JSON.stringify(current))
    setCart(current)
    window.dispatchEvent(new Event('cart:changed'))
  }

  const chooseSize = (productName, s) => {
    setSelected(prev => ({ ...prev, [productName]: { label: s.label, price: s.price } }))
  }

  const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart])

  return (
    <>
      <Head>
        <title>Aromika_Perfume — Мужские ароматы</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />

      <main className="container">
        <div className="grid">
          {PRODUCTS.slice(0, visible).map((p) => (
            <ProductCard
              key={p.name}
              name={p.name}
              subtitle={`Мужской аромат · ${p.subtitle}`}
              img={p.img}
              sizes={p.sizes}
              onChoose={(s) => chooseSize(p.name, s)}
              onAdd={() => addToCart(p.name)}
            />
          ))}
        </div>

        {visible < PRODUCTS.length && (
          <button className="add" style={{display:'block', margin:'16px auto'}} onClick={() => setVisible(v => v + 6)}>Показать ещё</button>
        )}
      </main>
    </>
  )
}
