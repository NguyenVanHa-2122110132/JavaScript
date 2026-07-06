import axiosClient from '../lib/axiosClient.js';

const categoryServices = {
    getCategories: async () => {
        try {
            const data = await axiosClient.get('/categories');
            return data.categories;
        } catch (error) {
            console.error('Lỗi khi lấy danh mục:', error);
            throw error;
        }
    },
    getCategoriesByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const data = await axiosClient.get(`/categoriesByPageSize`, {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                }
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy danh mục phân trang:', error);
            throw error;
        }
    },
    getActiveCategories: async () => {
        try {
            const data = await axiosClient.get('/activeCategories');
            return data.categories ?? data;
        } catch (error) {
            console.error('Lỗi khi lấy danh mục active:', error);
            throw error;
        }
    },
    getCategoryById: async (id) => {
        try {
            const data = await axiosClient.get(`/showById/${id}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy danh mục:', error);
            throw error;
        }
    },
    updateCategory: async (id, payload) => {
        try {
            const data = await axiosClient.put(`/categories/${id}`, payload);
            return data;
        } catch (error) {
            console.error('Lỗi khi cập nhật danh mục:', error);
            throw error;
        }
    },
    softDeleteCategory: async (id) => {
        try {
            const data = await axiosClient.delete(`/categories/${id}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi xóa danh mục:', error);
            throw error;
        }
    },
    createCategory: async (payload) => {
        try {
            const data = await axiosClient.post('/categories', payload);
            return data;
        } catch (error) {
            console.error('Lỗi khi tạo danh mục:', error);
            throw error;
        }
    },
};

export default categoryServices;