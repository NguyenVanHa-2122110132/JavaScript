// services/productServices.js
import axiosClient from '../lib/axiosClient.js';

// goi API
export const productServices = {
    // Hàm lấy toàn bộ danh sách sản phẩm từ backend Laravel
    getAllProducts: async () => {
        try {
            return await axiosClient.get('/products');
        } catch (error) {
            console.error('Lỗi khi lấy danh sách sản phẩm tại Service:', error);
            throw error;
        }
    },

    // Hàm lấy chi tiết một sản phẩm theo ID (nếu sau này cần dùng)
    getProductById: async (id) => {
        try {
            return await axiosClient.get(`/products/${id}`);
        } catch (error) {
            console.error(`Lỗi khi lấy sản phẩm ID ${id} tại Service:`, error);
            throw error;
        }
    }
};

// --- PHẦN 2: CÁC HÀM XỬ LÝ LOGIC  ---

export function filterByCategory(products, category) {
    return products.filter(item => item.category === category);
}

export function filterByPriceRange(products, min, max) {
    return products.filter(item => item.price >= min && item.price <= max);
}

export function searchProducts(products, keyword) {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return products.filter(item =>
        item.name.toLowerCase().includes(normalizedKeyword)
    );
}

export function sortByPrice(products, order) {
    return [...products].sort((a, b) =>
        order === "asc" ? a.price - b.price : b.price - a.price
    );
}