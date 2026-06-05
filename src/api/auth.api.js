import api from './axios'

export const login = async (email, password) => {
    const res = await api.post('/auth/login', {email, password})
    return res.data.data
}

export const getMe = async () => {
    const res = await api.get('/auth/me')
    return res.data.data
}

export const updateUser = async (payload) => {
    const res = await api.put('/auth', payload)
    return res.data.data
}