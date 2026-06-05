import api from './axios'

export const getSocialMedia = async () => {
    const { data } = await api.get('/social-media/admin')
    return data
}

export const updateSocialMedia = async (id, payload) => {
    const {data} = await api.put('/social-media/admin/'+id, payload)
    return data
}