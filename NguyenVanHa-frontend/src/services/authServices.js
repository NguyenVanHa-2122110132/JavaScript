import axiosClient from '../lib/axiosClient.js';

const authServices = {
    loginAdmin: async (username, password) => {
        try {
            const data = await axiosClient.post('/admin/login', { username, password });
            return data;
        } catch (error) {
            console.error('Lỗi đăng nhập admin:', error);
            throw error;
        }
    },

    login: async (email, password) => {
        try {
            const data = await axiosClient.post('/auth/local', { email, password });
            return data;
        } catch (error) {
            console.error('Lỗi đăng nhập:', error);
            throw error;
        }
    },

    register: async (formData) => {
        try {
            const data = await axiosClient.post('/auth/local/register', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return data;
        } catch (err) {
            console.log(err.response?.data);
            throw err;
        }
    },

    logout: async () => {
        try {
            const data = await axiosClient.post('/logout');
            return data;
        } catch (error) {
            throw error;
        }
    },
    getAdminsByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const data = await axiosClient.get('/adminsByPageSize', {
                params: { 'pagination[page]': page, 'pagination[pageSize]': pageSize }
            });
            return data;
        } catch (error) {
            throw error;
        }
    },

    getCustomersByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const data = await axiosClient.get('/customersByPageSize', {
                params: { 'pagination[page]': page, 'pagination[pageSize]': pageSize }
            });
            return data;
        } catch (error) {
            throw error;
        }
    },
};

export default authServices;