// Demo seed: populates localStorage for products, orders, notifications, chats.
// Runs automatically when VITE_DEMO_MODE=true. Can run manually via seedIfDemo().

const DEMO_FLAG = import.meta.env.VITE_DEMO_MODE === 'true'

export function seedIfDemo() {
  if (!DEMO_FLAG) return
  try {
    const seeded = localStorage.getItem('demo_seeded')
    if (seeded) return
    const products = Array.from({ length: 8 }).map((_, i) => ({
      id: 'p' + (i + 1),
      name: `Fresh Product ${i + 1}`,
      price: 10 + i,
      image: `https://picsum.photos/seed/${i}/300/200`,
      seller: i % 2 ? 'farmer_jane' : 'farmer_john'
    }))

    const orders = [
      { id: 'o1', userId: 'demo_buyer', total: 42, items: [{ productId: 'p1', qty: 2 }], status: 'paid', createdAt: Date.now() },
    ]

    const notifications = [
      { id: 'n1', type: 'order', message: 'Order o1 confirmed', read: false, href: '/orders' },
      { id: 'n2', type: 'message', message: 'New chat message', read: false, href: '/dashboard/buyer' },
    ]

    localStorage.setItem('products', JSON.stringify(products))
    localStorage.setItem('orders', JSON.stringify(orders))
    localStorage.setItem('notifications', JSON.stringify(notifications))
    localStorage.setItem('cart', JSON.stringify([]))
    localStorage.setItem('demo_seeded', '1')
    console.info('[demoSeed] Seeded demo data')
  } catch (e) {
    console.warn('[demoSeed] Failed to seed', e)
  }
}
