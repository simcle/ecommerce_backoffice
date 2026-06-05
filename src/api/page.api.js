import api from './axios'

export const getPges = async () => {
    const { data } = await api.get('/pages/admin')
    return data.data
}

export const createPage = async (payload) => {
    const { data } = await api.post('/pages/admin', payload)
    return data
}

export const getPageById = async (id) => {
    const { data } = await api.get(`/pages/admin/${id}`)
    return data.data
}

export const updatePage = async (id, payload) => {
    const { data } = await api.put(`/pages/admin/${id}`, payload)
    return data
}

export const deletePage = async (id) => {
    const {data} = await api.delete(`/pages/admin/${id}`)
    return data
}

