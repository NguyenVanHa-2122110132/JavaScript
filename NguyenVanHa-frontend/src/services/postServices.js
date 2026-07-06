import axiosClient from '../lib/axiosClient.js';

const postServices = {
    getPosts: async () => {
        try {
            const data = await axiosClient.get('/posts');
            return data.data;
        } catch (error) {
            console.error('Lỗi khi lấy bài viết:', error);
            throw error;
        }
    },

    getPostsByPageSize: async (page = 1, pageSize = 10) => {
        try {
            const data = await axiosClient.get('/postsByPageSize', {
                params: {
                    'pagination[page]': page,
                    'pagination[pageSize]': pageSize,
                }
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi lấy bài viết phân trang:', error);
            throw error;
        }
    },

    getPostBySlug: async (slug) => {
        try {
            const data = await axiosClient.get(`/posts/${slug}`);
            return data.data;
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết bài viết:', error);
            throw error;
        }
    },

    createPost: async (formData) => {
        try {
            const data = await axiosClient.post('/posts', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi tạo bài viết:', error);
            throw error;
        }
    },

    updatePost: async (id, formData) => {
        try {
            const data = await axiosClient.post(`/posts/${id}?_method=PUT`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return data;
        } catch (error) {
            console.error('Lỗi khi cập nhật bài viết:', error);
            throw error;
        }
    },

    deletePost: async (id) => {
        try {
            const data = await axiosClient.delete(`/posts/${id}`);
            return data;
        } catch (error) {
            console.error('Lỗi khi xoá bài viết:', error);
            throw error;
        }
    },
};

export default postServices;