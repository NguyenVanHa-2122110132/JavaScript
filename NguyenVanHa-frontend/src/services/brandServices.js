import axiosClient from '../lib/axiosClient.js';

const brandServices = {
    getBrands: async () => {
        try {
            const data = await axiosClient.get('/activeBrands');
            console.log('brands data:', data);
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy thương hiệu:', error);
            throw error;
        }
    },
};

export default brandServices;