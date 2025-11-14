import { useMemo, useState } from 'react'

export function useCart(menu) {
  const [cart, setCart] = useState({}) // { [id]: qty }

  const add = (id) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))

  const inc = (id) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }))

  const dec = (id) =>
    setCart((c) => {
      const next = { ...c }
      next[id] = Math.max(0, (next[id] || 0) - 1)
      if (next[id] === 0) delete next[id]
      return next
    })

  const items = useMemo(
    () =>
      menu
        .filter((m) => cart[m.id])
        .map((m) => ({ ...m, qty: cart[m.id] })),
    [cart, menu]
  )

  const total = useMemo(
    () => items.reduce((sum, it) => sum + it.qty * it.price, 0),
    [items]
  )

  const fmt = (n) =>
    new Intl.NumberFormat('sv-SE', {
      style: 'currency',
      currency: 'SEK',
    }).format(n)

  return { cart, items, total, fmt, add, inc, dec }
}
