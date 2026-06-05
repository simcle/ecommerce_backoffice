import api from './axios'

export const uploadBrandImage = async (file) => {
    const formData = new FormData()
    formData.append('logo', file)
    
    const { data } = await api.post('/upload/brand-logo', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
    return data.data.url
}

export const deleteBrandImage = async (file) => {
    const { data } = await api.delete('/upload/brand-logo', {
        data: {
            uri: file
        }
    })
    
    return data.data
}

export const uploadCategoryImage = async (file) => {
    const formData = new FormData()
    formData.append('logo', file)

    const { data } = await api.post('/upload/category-logo', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
    return data.data.url
}

export const deleteCategoryImage = async (file) => {
    const { data } = await api.delete('/upload/category-logo', {
        data: {
            uri: file
        }
    })
    return data.data
} 

export const uploadProductImage = async (file) => {
    const formData = new FormData()
    
    formData.append('image', file)

    const { data } = await api.post('/upload/product-image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })

    return data.data.url
}

export const deleteProductImage = async (file) => {
    const { data } = await api.delete('/upload/product-image', {
        data: {
            uri: file
        }
    })

    return data.data
}

export const uploadProductDocument = async (file) => {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post('/upload/product-document', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })

    return data.data.url

}

export const deleteProductDocument = async (file) => {
    const { data } = await api.delete('/upload/product-document', {
        data: {
            uri: file
        }
    })

    return data.data
}