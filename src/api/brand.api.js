import api from './axios'



export const getBrand = async (params) => {
    const res = await api.get('/brands', {params})
    return res.data.data
}

export const getBrandLists = async (params) => {
    const res = await api.get('/brands/list', {params})
    return res.data.data
}

export const createBrand = async (payload) => {
    const res = await api.post('/brands', payload)
    return res.data.data
}

export const updateBrand = async (brandId, payload) => {
    const res = await api.put('/brands/'+brandId, payload)
    return res.data.data
}