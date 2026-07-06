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
};

export default orderServices;