import api from './axios'

export const getStoreInfo = async () => {
    const { data } = await api.get('/store')
    return data
}

export const updateStoreInfo = async (payload) => {
    const formData = new FormData()

    for (const key in payload) {
        if(payload[key] !== null) {
            formData.append(key, payload[key])
        }
    }

    const { data } = api.put('/store', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
    return data
}
