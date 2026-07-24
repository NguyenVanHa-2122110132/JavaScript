import axiosClient from '../lib/axiosClient.js';

const productServices = {
    getProducts: async () => {
        try {
            const data = await axiosClient.get('/products');
            return {
                products: data,
                currentPage: 1,
                totalPage: 1
            };
        } catch (error) {
            console.error('Lỗi khi lấy danh sách sản phẩm:', error);
            throw error;
        }
    },

    getNewProducts: async (limit = 8) => {
        try {
            const data = await axiosClient.get(`/newProducts/${limit}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm mới:', error);
            throw error;
        }
    },

    getSaleProducts: async (limit = 8) => {
        try {
            const data = await axiosClient.get(`/saleProducts/${limit}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm sale:', error);
            throw error;
        }
    },

    getHotProducts: async (limit = 8) => {
        try {
            const data = await axiosClient.get(`/hotProducts/${limit}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm hot:', error);
            throw error;
        }
    },

    getProductBySlug: async (slug) => {
        try {
            const res = await axiosClient.get(`/showDetails/${slug}`);
            return res.data;
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết sản phẩm:', error);
            throw error;
        }
    },

    getActiveProductsByPageSize: async (page = 1, pageSize = 12, catId = '', brandId = '', minPrice = '', maxPrice = '', sortBy = '', keyword = '') => {
        try {
            const params = {
                'pagination[page]': page,
                'pagination[pageSize]': pageSize,
                populate: 'category',
            };

            if (catId) params['filters[cat_id][$eq]'] = catId;
            if (brandId) params['filters[brand_id][$eq]'] = brandId;
            if (minPrice) params['filters[price][$gte]'] = minPrice;
            if (maxPrice) params['filters[price][$lte]'] = maxPrice;
            if (keyword) params['filters[product_name][$containsi]'] = keyword;

            if (sortBy === 'price_asc') params['sort'] = 'price:asc';
            if (sortBy === 'price_desc') params['sort'] = 'price:desc';
            if (sortBy === 'newest') params['sort'] = 'created_at:desc';

            const data = await axiosClient.get(`/activeProductsByPageSize`, { params });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm phân trang:', error);
            throw error;
        }
    },

    getProductsByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const data = await axiosClient.get(`/productsByPageSize`, {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                }
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm admin phân trang:', error);
            throw error;
        }
    },
    getProductById: async (id) => {
        try {
            const data = await axiosClient.get(`/products/${id}`);
            return data.data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm:', error);
            throw error;
        }
    },

    createProduct: async (formData) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.post('/products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi tạo sản phẩm:', error);
            throw error;
        }
    },

    updateProduct: async (id, formData) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.post(`/products/${id}?_method=PUT`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi cập nhật sản phẩm:', error);
            throw error;
        }
    },

    softDeleteProduct: async (id) => {
        try {
            const data = await axiosClient.delete(`/products/${id}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi xóa sản phẩm:', error);
            throw error;
        }
    },
};

export default productServices;