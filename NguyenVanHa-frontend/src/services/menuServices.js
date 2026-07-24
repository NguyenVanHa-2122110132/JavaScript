import axiosClient from '../lib/axiosClient.js';

const menuServices = {
    // Lấy menu đang hiển thị (dùng cho phía shop - menu động từ CSDL)
    getActiveMenus: async () => {
        try {
            const data = await axiosClient.get('/activeMenus');
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy menu:', error);
            throw error;
        }
    },

    getMenusByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get('/menusByPageSize', {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                },
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy menu phân trang:', error);
            throw error;
        }
    },

    getMenuById: async (id) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get(`/menus/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy menu:', error);
            throw error;
        }
    },

    createMenu: async (payload) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.post('/menus', payload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi tạo menu:', error);
            throw error;
        }
    },

    updateMenu: async (id, payload) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.put(`/menus/${id}`, payload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi cập nhật menu:', error);
            throw error;
        }
    },

    softDeleteMenu: async (id) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.delete(`/softDeleteMenu/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi xóa menu:', error);
            throw error;
        }
    },
};

export default menuServices;
