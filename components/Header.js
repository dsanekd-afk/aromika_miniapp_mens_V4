import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Header() {
  const [qty, setQty] = useState(0)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]')
    setQty(stored.reduce((s, i) => s + i.qty, 0))
    const handler = () => {
      const s = JSON.parse(localStorage.getItem('cart') || '[]')
      setQty(s.reduce((sum, i) => sum + i.qty, 0))
    }
    window.addEventListener('cart:changed', handler)
    return () => window.removeEventListener('cart:changed', handler)
  }, [])

  return (
    <header>
      <div className="header-inner">
        <div className="brand">
          <Image src="/logo.png" alt="Aromika_Perfume" width={100} height={28} />
          <div className="brand-title">Aromika_Perfume</div>
        </div>
        <Link className="cart-link" href="/cart">
          Корзина
          {qty > 0 && <span className="cart-badge">{qty}</span>}
        </Link>
      </div>
    </header>
  )
}
