import {
  demoAnalytics,
  demoFarmers,
  demoOrders,
  demoPayments,
  demoProducts,
  demoReviews,
  demoUsers,
  demoLivestock,
} from '../data/demoData'

const FARMERS_KEY = 'farmartDemoFarmers'
const ORDERS_KEY = 'farmartDemoOrders'
const WISHLIST_KEY = 'farmartDemoWishlist'
const LIVESTOCK_KEY = 'farmartDemoLivestock'
const PRODUCTS_KEY = 'farmartDemoProducts'

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch (error) {
    console.error(`Unable to read demo data for ${key}:`, error)
    return fallback
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem('farmartUser') || 'null')
  } catch (error) {
    console.error('Unable to read the demo user:', error)
    return null
  }
}

function response(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function parseBody(options) {
  if (!options.body || typeof options.body !== 'string') return {}

  try {
    return JSON.parse(options.body)
  } catch {
    return {}
  }
}

function getOrders() {
  return readStorage(ORDERS_KEY, demoOrders)
}

function getFarmers() {
  return readStorage(FARMERS_KEY, demoFarmers)
}

function getWishlist() {
  return readStorage(WISHLIST_KEY, [])
}

function getLivestock() {
  return readStorage(LIVESTOCK_KEY, demoLivestock)
}

function getProducts() {
  return readStorage(PRODUCTS_KEY, demoProducts)
}

function makeDemoUser(body) {
  const email = String(body.email || 'buyer@farmart.demo').trim().toLowerCase()
  const selectedRole = ['buyer', 'farmer', 'admin'].includes(body.role)
    ? body.role
    : ''
  const emailRole = ['buyer', 'farmer', 'admin'].find((role) =>
    email.includes(role),
  )
  const role = selectedRole || emailRole || 'buyer'
  const [firstName = 'Farmart', ...lastName] = email
    .split('@')[0]
    .split(/[._-]/)

  return {
    id: role === 'admin' ? 4 : role === 'farmer' ? 2 : 1,
    first_name: firstName.charAt(0).toUpperCase() + firstName.slice(1),
    last_name: lastName.join(' ') || (role === 'admin' ? 'Admin' : 'Customer'),
    email,
    role,
    is_verified: true,
    isLoggedIn: true,
  }
}

function findOrder(id) {
  return getOrders().find((order) => String(order.id) === String(id))
}

export async function mockApiFetch(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const pathname = new URL(
    typeof url === 'string' ? url : url.url,
    window.location.origin,
  ).pathname.replace(/\/+$/, '') || '/'
  const body = parseBody(options)
  const current = currentUser()

  if (pathname === '/auth/me' && method === 'GET') {
    return current
      ? response({ success: true, user: current })
      : response({ success: false }, 401)
  }

  if (pathname === '/auth/login' && method === 'POST') {
    if (!body.email || !body.password) {
      return response({ error: 'Email and password are required.' }, 400)
    }

    return response({ success: true, user: makeDemoUser(body) })
  }

  if (pathname === '/auth/register' && method === 'POST') {
    return response({ success: true, user: makeDemoUser(body) })
  }

  if (
    pathname.startsWith('/auth/') &&
    ['POST', 'PATCH', 'PUT'].includes(method)
  ) {
    return response({
      success: true,
      message: 'Demo request completed. No account data was sent to a server.',
    })
  }

  if (pathname === '/livestock' && method === 'GET') {
    return response(getLivestock())
  }

  if (pathname === '/products' && method === 'GET') {
    return response(getProducts())
  }

  if (pathname === '/livestock' && method === 'POST') {
    const listing = {
      id: Date.now(),
      ...body,
      availability: body.availability || 'available',
    }
    writeStorage(LIVESTOCK_KEY, [listing, ...getLivestock()])
    return response({ success: true, id: listing.id, listing }, 201)
  }

  if (pathname === '/products' && method === 'POST') {
    const product = {
      id: Date.now(),
      ...body,
      availability: body.availability || 'available',
    }
    writeStorage(PRODUCTS_KEY, [product, ...getProducts()])
    return response({ success: true, id: product.id, product }, 201)
  }

  if (pathname === '/orders' && method === 'GET') {
    return response(getOrders())
  }

  if (pathname === '/orders' && method === 'POST') {
    const orders = getOrders()
    const order = {
      id: Date.now(),
      buyer_id: current?.id || 1,
      buyer_name: `${current?.first_name || 'Farmart'} ${current?.last_name || 'Buyer'}`,
      buyer: {
        id: current?.id || 1,
        name: `${current?.first_name || 'Farmart'} ${current?.last_name || 'Buyer'}`,
      },
      total_amount:
        Number(body.total_amount || body.total) ||
        (body.items || []).reduce((total, item) => {
          const listing = item.product_id
            ? getProducts().find(
                (product) => Number(product.id) === Number(item.product_id),
              )
            : getLivestock().find(
                (animal) => Number(animal.id) === Number(item.livestock_id),
              )
          return total + Number(listing?.price || 0) * Number(item.quantity || 1)
        }, 0),
      status: 'pending',
      created_at: new Date().toISOString(),
      items: body.items || body.order_items || [],
    }
    writeStorage(ORDERS_KEY, [order, ...orders])
    return response({ order_id: order.id, order }, 201)
  }

  const orderMatch = pathname.match(/^\/orders\/([^/]+)$/)
  if (orderMatch && method === 'GET') {
    const order = findOrder(orderMatch[1])
    return order
      ? response(order)
      : response({ message: 'Order not found.' }, 404)
  }

  if (orderMatch && ['PATCH', 'PUT'].includes(method)) {
    const orders = getOrders()
    const updated = orders.map((order) =>
      String(order.id) === orderMatch[1]
        ? { ...order, ...body }
        : order,
    )
    writeStorage(ORDERS_KEY, updated)
    const order = updated.find((item) => String(item.id) === orderMatch[1])
    return response(order || { success: true })
  }

  if (pathname === '/api/orders' && method === 'GET') {
    return response(getOrders())
  }

  if (pathname === '/api/users' && method === 'GET') {
    return response({ users: demoUsers })
  }

  const userMatch = pathname.match(/^\/api\/users\/([^/]+)$/)
  if (userMatch && method === 'GET') {
    const user = demoUsers.find((item) => String(item.id) === userMatch[1])
    return user
      ? response({ user })
      : response({ message: 'User not found.' }, 404)
  }

  if (userMatch && method === 'PATCH') {
    return response({ success: true })
  }

  if (pathname === '/api/farmers' && method === 'GET') {
    return response(getFarmers())
  }

  if (pathname === '/api/farmers' && method === 'POST') {
    const farmers = getFarmers()
    const farmer = {
      id: Date.now(),
      farm_name: body.farm_name || 'New Farm',
      location: body.location || 'Kenya',
      phone_number: body.phone_number || body.phone || '',
      description: body.description || '',
      status: 'pending',
      joined_date: new Date().toISOString().slice(0, 10),
      listing_count: 0,
      animals_sold: 0,
      rating: null,
      user_id: current?.id || 2,
    }
    writeStorage(FARMERS_KEY, [...farmers, farmer])
    return response({ success: true, farmer }, 201)
  }

  const farmerMatch = pathname.match(/^\/api\/farmers\/([^/]+)$/)
  if (farmerMatch) {
    const farmers = getFarmers()
    const farmer = farmers.find((item) => String(item.id) === farmerMatch[1])

    if (!farmer) return response({ message: 'Farmer not found.' }, 404)

    if (method === 'GET') return response({ farmer })

    if (method === 'PATCH' || method === 'PUT') {
      const updated = farmers.map((item) =>
        String(item.id) !== farmerMatch[1]
          ? item
          : {
              ...item,
              ...(body.action === 'verify' ? { status: 'verified' } : {}),
              ...(body.action === 'reject'
                ? { status: 'rejected', rejection_reason: body.reason }
                : {}),
            },
      )
      writeStorage(FARMERS_KEY, updated)
      return response({ success: true })
    }
  }

  if (pathname === '/api/payments' && method === 'GET') {
    return response(demoPayments)
  }

  if (pathname === '/api/profile/me' && method === 'GET') {
    const user = current || makeDemoUser({})
    const profile = {
      ...user,
      phone: '+254 700 123 456',
      phone_number: '+254 700 123 456',
      location: 'Nairobi, Kenya',
      farm_name: user.role === 'farmer' ? 'Kiambu Green Pastures' : '',
      description: 'A member of the Farmart farming community.',
    }

    return response({
      user,
      profile,
    })
  }

  if (
    pathname === '/api/profile/me' &&
    ['PATCH', 'PUT', 'POST'].includes(method)
  ) {
    return response({ success: true, user: { ...current, ...body } })
  }

  if (pathname === '/analytics' && method === 'GET') {
    return response(demoAnalytics)
  }

  if (pathname === '/reviews' && method === 'GET') {
    return response(readStorage('farmartDemoReviews', demoReviews))
  }

  if (pathname === '/reviews' && method === 'POST') {
    const reviews = readStorage('farmartDemoReviews', demoReviews)
    const review = {
      id: Date.now(),
      rating: Number(body.rating || 5),
      comment: body.comment || '',
      buyer_name: current?.first_name || 'Farmart Buyer',
      created_at: new Date().toISOString(),
    }
    writeStorage('farmartDemoReviews', [review, ...reviews])
    return response({ success: true, review }, 201)
  }

  const reviewMatch = pathname.match(/^\/reviews\/([^/]+)$/)
  if (reviewMatch && ['PUT', 'PATCH'].includes(method)) {
    const reviews = readStorage('farmartDemoReviews', demoReviews)
    const updated = reviews.map((review) =>
      String(review.id) === reviewMatch[1] ? { ...review, ...body } : review,
    )
    writeStorage('farmartDemoReviews', updated)
    return response({
      success: true,
      review: updated.find((review) => String(review.id) === reviewMatch[1]),
    })
  }

  if (reviewMatch && method === 'DELETE') {
    writeStorage(
      'farmartDemoReviews',
      readStorage('farmartDemoReviews', demoReviews).filter(
        (review) => String(review.id) !== reviewMatch[1],
      ),
    )
    return response({ success: true })
  }

  if (pathname === '/wishlist' && method === 'GET') {
    return response(getWishlist())
  }

  if (pathname === '/wishlist' && method === 'POST') {
    const wishlist = getWishlist()
    const item = {
      id: Date.now(),
      livestock_id: Number(body.livestock_id),
      ...demoLivestock.find(
        (animal) => Number(animal.id) === Number(body.livestock_id),
      ),
    }
    writeStorage(WISHLIST_KEY, [...wishlist, item])
    return response(item, 201)
  }

  const wishlistMatch = pathname.match(/^\/wishlist\/([^/]+)$/)
  if (wishlistMatch && method === 'DELETE') {
    writeStorage(
      WISHLIST_KEY,
      getWishlist().filter((item) => String(item.id) !== wishlistMatch[1]),
    )
    return response({ success: true })
  }

  if (pathname === '/payments' && method === 'POST') {
    const payment = {
      id: Date.now(),
      order_id: Number(body.order_id),
      transaction_id: `DEMO-${Date.now()}`,
      amount: findOrder(body.order_id)?.total_amount || 0,
      method: 'M-Pesa',
      status: 'completed',
      created_at: new Date().toISOString(),
    }
    return response({
      success: true,
      payment,
      message: 'Demo payment completed. No real payment was made.',
    })
  }

  const paymentMatch = pathname.match(/^\/payments\/([^/]+)$/)
  if (paymentMatch && method === 'GET') {
    const payment = demoPayments.find(
      (item) => String(item.id) === paymentMatch[1],
    )
    return payment
      ? response(payment)
      : response({
          id: paymentMatch[1],
          status: 'completed',
        })
  }

  if (pathname === '/api/admin/settings/commission') {
    return response({
      success: true,
      percentage: Number(body.percentage || body.commission_rate || 10),
    })
  }

  if (pathname === '/api/admin/announcements') {
    return response({ success: true, message: 'Demo announcement saved.' })
  }

  return response(
    { message: `No demo data is configured for ${method} ${pathname}.` },
    404,
  )
}
