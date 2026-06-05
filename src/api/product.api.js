import api from './axios'

export const getProducts = async (params) => {
    const { data } = await api.get('/products/admin', {params})
    return data
}

export const getProductById = async(productId) => {
    const { data } = await api.get('/products/admin/'+productId)
    return data
}

export const createProduct = async (payload) => {
    const { data } = await api.post('/products/admin', payload)
    return data
}

export const updateProduct = async (productId, payload) => {
    const { data } = await api.put('/products/admin/'+productId, payload)
    return data
}