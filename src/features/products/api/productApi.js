import api from '../../../api/axios';

export const productApi = {
    list: async () => {
        const { data } = await api.get('/api/products/');
        return data;
    },
    byId: async (id) => {
        const { data } = await api.get(`/api/products/${id}`) 
        return data;
    },
    create: async (dataProduct) => {
        const formData = new FormData();
        for (const key in dataProduct) {
            formData.append(key, dataProduct[key]);
        }
        const { data } = await api.post('/api/products/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return data;
    },
    update: async (id, dataProduct) => {
        const { data } = await api.put(`/api/products/${id}`, dataProduct);
        return data;
    },
    remove: async (id) => {
        await api.delete(`/api/products/${id}`)
    },
    removeImage: async (productId, imageUrl) => {
        const { data } = await api.patch(`/api/products/${productId}/remove-image`, { imageUrl });
        return data;
    }

}

