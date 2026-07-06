export const API_CONFIG = {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL ?? "",




    TIMEOUT: 5000,
    HEADERS: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

export const API_ENDPOINTS = {
    PRODUCTS: '/products',
    CATEGORIES: '/categories',
    CART: '/carts',
    ORDERS: '/orders',
};