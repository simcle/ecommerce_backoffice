import api from './axios'

export const getCategory = async () => {
    const res = await api.get('/categories/tree')
    return res.data.data
}

export const createCategory = async (payload) => {
    const res = await api.post('/categories', payload)
    return res.data.data
}

export const updateCategory = async (categoryId, payload) => {
    const res = await api.put('/categories/'+categoryId, payload)
    return res.data.data
}