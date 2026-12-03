import farmartImages from './farmartImages'
import livestockFixtures from './livestockMockData'

export const demoLivestock = livestockFixtures.map((item, index) => ({
  ...item,
  quantity: item.quantity || index + 2,
}))

export const demoProducts = [
  {
    id: 101,
    name: 'Fresh Farm Eggs',
    type: 'Eggs',
    description: 'Free-range eggs collected fresh from the farm.',
    date_produced: '2026-11-28',
    expiry_date: '2026-12-19',
    quantity: 120,
    price: 450,
    unit: 'tray',
    location: 'Kiambu',
    image: farmartImages.products.eggs[0],
    availability: 'available',
    farmer_id: 3,
  },
  {
    id: 102,
    name: 'Whole Fresh Milk',
    type: 'Milk',
    description: 'Chilled whole milk from healthy dairy cows.',
    date_produced: '2026-12-02',
    expiry_date: '2026-12-06',
    quantity: 45,
    price: 80,
    unit: 'litre',
    location: 'Nakuru',
    image: farmartImages.products.milk[0],
    availability: 'available',
    farmer_id: 3,
  },
  {
    id: 103,
    name: 'Traditional Farm Butter',
    type: 'Butter',
    description: 'Small-batch butter made with fresh cream.',
    date_produced: '2026-11-27',
    expiry_date: '2026-12-27',
    quantity: 24,
    price: 650,
    unit: '500 g',
    location: 'Eldoret',
    image: farmartImages.products.butter[0],
    availability: 'available',
    farmer_id: 4,
  },
  {
    id: 104,
    name: 'Organic Brown Eggs',
    type: 'Eggs',
    description: 'Nutritious brown eggs from free-range hens.',
    date_produced: '2026-12-01',
    expiry_date: '2026-12-22',
    quantity: 80,
    price: 500,
    unit: 'tray',
    location: 'Machakos',
    image: farmartImages.products.eggs[1],
    availability: 'available',
    farmer_id: 4,
  },
]

export const demoUsers = [
  {
    id: 1,
    first_name: 'Wanjiku',
    last_name: 'Kamau',
    email: 'wanjiku@example.com',
    role: 'buyer',
    created_at: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 2,
    first_name: 'Peter',
    last_name: 'Mwangi',
    email: 'peter@example.com',
    role: 'farmer',
    created_at: '2026-02-20T10:00:00.000Z',
  },
  {
    id: 3,
    first_name: 'Amina',
    last_name: 'Hassan',
    email: 'amina@example.com',
    role: 'buyer',
    created_at: '2026-03-08T10:00:00.000Z',
  },
  {
    id: 4,
    first_name: 'Farmart',
    last_name: 'Admin',
    email: 'admin@example.com',
    role: 'admin',
    created_at: '2026-01-01T10:00:00.000Z',
  },
]

export const demoFarmers = [
  {
    id: 1,
    farm_name: 'Kiambu Green Pastures',
    location: 'Kiambu',
    phone_number: '+254 700 123 456',
    email: 'peter@example.com',
    description: 'A family farm producing quality dairy and livestock.',
    status: 'pending',
    joined_date: '2026-11-14',
    listing_count: 3,
    animals_sold: 8,
    rating: 4.7,
    user_id: 2,
  },
  {
    id: 2,
    farm_name: 'Nakuru Livestock Farm',
    location: 'Nakuru',
    phone_number: '+254 711 234 567',
    email: 'farm.nakuru@example.com',
    description: 'Healthy livestock raised on open pasture.',
    status: 'verified',
    joined_date: '2026-09-06',
    listing_count: 5,
    animals_sold: 17,
    rating: 4.9,
    user_id: 3,
  },
  {
    id: 3,
    farm_name: 'Machakos Poultry Co-op',
    location: 'Machakos',
    phone_number: '+254 722 345 678',
    email: 'poultry@example.com',
    description: 'Free-range poultry and fresh farm eggs.',
    status: 'verified',
    joined_date: '2026-08-22',
    listing_count: 4,
    animals_sold: 23,
    rating: 4.8,
    user_id: 4,
  },
]

export const demoOrders = [
  {
    id: 2401,
    buyer_id: 1,
    buyer_name: 'Wanjiku Kamau',
    buyer: { id: 1, name: 'Wanjiku Kamau' },
    total_amount: 25000,
    status: 'pending',
    created_at: '2026-12-01T09:30:00.000Z',
    items: [
      {
        id: 2,
        livestock_id: 2,
        name: 'Kamau',
        type: 'Goat',
        quantity: 1,
        price: 25000,
      },
    ],
  },
  {
    id: 2402,
    buyer_id: 3,
    buyer_name: 'Amina Hassan',
    buyer: { id: 3, name: 'Amina Hassan' },
    total_amount: 1350,
    status: 'completed',
    created_at: '2026-11-26T14:15:00.000Z',
    items: [
      {
        id: 101,
        product_id: 101,
        name: 'Fresh Farm Eggs',
        type: 'Eggs',
        quantity: 3,
        price: 450,
      },
    ],
  },
]

export const demoAdminMetrics = {
  total_users: 128,
  active_listings: 42,
  gmv_this_month: 684500,
  open_disputes: 3,
}

export const demoPayments = [
  {
    id: 7801,
    order_id: 2402,
    transaction_id: 'FM-KE-2402',
    amount: 1350,
    method: 'M-Pesa',
    status: 'completed',
    created_at: '2026-11-26T14:18:00.000Z',
  },
]

export const demoReviews = [
  {
    id: 501,
    rating: 5,
    comment: 'Healthy livestock and a smooth buying experience.',
    buyer_name: 'Amina Hassan',
    created_at: '2026-11-27T09:00:00.000Z',
  },
  {
    id: 502,
    rating: 4,
    comment: 'Fresh produce and quick communication from the farm.',
    buyer_name: 'Wanjiku Kamau',
    created_at: '2026-11-20T11:30:00.000Z',
  },
]

export const demoAnalytics = {
  analytics: {
    total_listings: 12,
    total_sales: 28,
    total_revenue: 684500,
    total_views: 1934,
  },
  revenue_data: [
    { date: '2026-07-01', revenue: 85000 },
    { date: '2026-08-01', revenue: 112000 },
    { date: '2026-09-01', revenue: 97000 },
    { date: '2026-10-01', revenue: 143500 },
    { date: '2026-11-01', revenue: 181000 },
  ],
  sales_data: [
    { date: '2026-07-01', quantity: 4 },
    { date: '2026-08-01', quantity: 6 },
    { date: '2026-09-01', quantity: 5 },
    { date: '2026-10-01', quantity: 7 },
    { date: '2026-11-01', quantity: 9 },
  ],
  category_data: [
    { name: 'Cattle', value: 8 },
    { name: 'Goats', value: 7 },
    { name: 'Poultry', value: 6 },
    { name: 'Farm products', value: 7 },
  ],
  order_status_data: [
    { name: 'Pending', value: 4 },
    { name: 'Confirmed', value: 5 },
    { name: 'Completed', value: 16 },
    { name: 'Cancelled', value: 3 },
  ],
}
