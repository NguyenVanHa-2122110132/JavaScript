import axiosClient from '../lib/axiosClient.js';

const brandServices = {
    getBrands: async () => {
        try {
            const data = await axiosClient.get('/activeBrands');
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy thương hiệu:', error);
            throw error;
        }
    },

    getBrandsByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get('/brandsByPageSize', {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                },
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy thương hiệu phân trang:', error);
            throw error;
        }
    },

    getBrandById: async (id) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get(`/brands/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy thương hiệu:', error);
            throw error;
        }
    },

    createBrand: async (payload) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.post('/brands', payload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi tạo thương hiệu:', error);
            throw error;
        }
    },

    updateBrand: async (id, payload) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.put(`/brands/${id}`, payload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi cập nhật thương hiệu:', error);
            throw error;
        }
    },

    softDeleteBrand: async (id) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.delete(`/softDeleteBrand/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi xóa thương hiệu:', error);
            throw error;
        }
    },
};

export default brandServices;