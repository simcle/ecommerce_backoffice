import api from './axios'

export const getDashboardStats = async (range) => {
    const { data } = await api.get('/analytics/dashboard', {
        params: {
            range
        }
    })
    return data
}