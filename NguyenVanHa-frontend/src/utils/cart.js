// Lấy giỏ hàng từ localStorage
export const getCart = () => {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
        return [];
    }
};

// Lưu giỏ hàng vào localStorage
export const saveCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

// Thêm sản phẩm vào giỏ hàng
export const addToCart = (product, quantity = 1) => {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex >= 0) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            product_name: product.product_name,
            price: product.is_on_sale && product.sale_price ? product.sale_price : product.price,
            image: product.image,
            slug: product.slug,
            quantity,
        });
    }
    saveCart(cart);
    window.dispatchEvent(new Event('cartUpdated'));
    return cart;
};

// Xóa sản phẩm khỏi giỏ hàng
export const removeFromCart = (productId) => {
    const cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    window.dispatchEvent(new Event('cartUpdated'));
    return cart;
};

// Cập nhật số lượng
export const updateQuantity = (productId, quantity) => {
    const cart = getCart().map(item =>
        item.id === productId ? { ...item, quantity } : item
    );
    saveCart(cart);
    window.dispatchEvent(new Event('cartUpdated'));
    return cart;
};

// Xóa toàn bộ giỏ hàng
export const clearCart = () => {
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));
};

// Tổng số lượng
export const getCartCount = () => {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
};