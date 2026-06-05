import api from './axios'

export const getServices = async () => {
    const res = await api.get('/shipping')
    return res.data
}

export const toggleService = async (id, isActive) => {
    const res = await api.put(`/shipping/${id}`, {
        isActive
    })

    return res.data
}