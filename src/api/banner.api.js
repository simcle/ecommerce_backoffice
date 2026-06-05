import api from './axios'

export const getAdminBanners = async () => {
    const { data } = await api.get('/banner/admin')
    return data
}


export const createBanner = async (payload) => {
    const formData = new FormData()

    formData.append('title', payload.title)
    formData.append('description', payload.description || '')
    formData.append('targetUrl', payload.targetUrl || '')
    formData.append('isActive', payload.isActive)

    if (payload.image) {
        formData.append('image', payload.image)
    }

    const { data } = await api.post('/banner/admin', formData)
    return data
}

export const updateBanner = async (id, payload) => {
	const formData = new FormData()

	formData.append('title', payload.title)
	formData.append('description', payload.description || '')
	formData.append('targetUrl', payload.targetUrl || '')
	formData.append('isActive', payload.isActive)

	if (payload.image instanceof File) {
		formData.append('image', payload.image)
	}

	const { data } = await api.put(`/banner/admin/${id}`, formData)
	return data
}

export const deleteBanner = async (id) => {
	const { data } = await api.delete(`/banner/admin/${id}`)
	return data
}