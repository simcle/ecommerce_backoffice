import { defineStore } from "pinia";
import { getToken, setToken, clearToken } from '../auth/token'
import * as AuthAPI from '../api/auth.api.js'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: getToken()

    }),
    getters: {
        isAuth: state => !!state.token
    },
    actions: {
        async login (email, password) {
            const data = await AuthAPI.login(email, password)
            this.token = data.token
            setToken(this.token)
            
            this.user = await AuthAPI.getMe()
        },
        async fetchMe () {
            if(!this.token) return
            try {
                this.user = await AuthAPI.getMe()
            } catch (error) {
                this.logout()
            }
        },
        logout () {
            this.token = null
            this.user = null
            clearToken()
        }
    }
})