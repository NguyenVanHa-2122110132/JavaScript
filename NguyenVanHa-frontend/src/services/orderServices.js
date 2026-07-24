import axiosClient from '../lib/axiosClient.js';

const orderServices = {
    getOrdersByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get('/ordersByPageSize', {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                    'populate[0]': 'user',
                },
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy đơn hàng:', error);
            throw error;
        }
    },

    updateOrderStatus: async (id, status) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.patch(`/updateStatusOrder/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi cập nhật trạng thái:', error);
            throw error;
        }
    },
    getOrdersByUser: async (userId) => {
        try {
            const token = localStorage.getItem('token');
            const data = await axiosClient.get(`/ordersByUser/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy đơn hàng của người dùng:', error);
            throw error;
        }
    },

    // Dùng trong trang admin (Quản lý người dùng) để xem đơn hàng của 1 khách hàng cụ thể
    getOrdersByUserAdmin: async (userId, page = 1, pageSize = 10) => {
        try {
            const token = localStorage.getItem('admin_token');
            const data = await axiosClient.get(`/ordersByUser/${userId}`, {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                },
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy đơn hàng của khách hàng (admin):', error);
            throw error;
        }
    },

    getOrderById: async (id) => {
        try {
            const token = localStorage.getItem('token');
            const data = await axiosClient.get(`/orders/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết đơn hàng:', error);
            throw error;
        }
    },

    getOrderItems: async (orderId) => {
        try {
            const token = localStorage.getItem('token');
            const data = await axiosClient.get(`/getByOrderId/${orderId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy sản phẩm trong đơn hàng:', error);
            throw error;
        }
    },
};

export default orderServices;