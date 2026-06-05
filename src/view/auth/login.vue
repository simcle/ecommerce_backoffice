<template>
    <div class="fixed inset-0 bg-gray-100 h-screen">
        <div class=" mx-auto my-20 w-2/4">
            <div class="flex items-center justify-between my-5">
                <div class=" text-2xl font-semibold">Masuk</div>
                <div class="text-gray-500">Gunakan akun admin toko</div>
            </div>
            <div class=" flex flex-row gap-5 bg-white rounded-md">
                <div class=" w-[40%] flex flex-col items-center justify-center p-5">
                    <i class="ph ph-storefront text-7xl text-teal-500"></i>
                </div>
                <div class="w-[60%] p-5">
                    <form @submit.prevent="hadleLogin">
                        <div class="mb-5">
                            <label for="email" class="font-semibold">Alamat email</label>
                            <div class="mt-1.5">
                                <input 
                                    v-model="form.email"
                                    @keydown="errorEmail = ''"
                                    :class="{'border-red-500':errorEmail, 'bg-gray-50':isLoading}"
                                    type="email" 
                                    name="email" 
                                    id="email" 
                                    class="h-11 w-full px-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
                                    placeholder="Alamat email"
                                    :disabled="isLoading"
                                >
                                <span class="text-red-500 text-xs">{{ errorEmail }}</span>
                            </div>
                        </div>
                        <div class="mb-5">
                            <label for="password" class="font-semibold">Kata sandi</label>
                            <div class="mt-1.5">
                                <input
                                    v-model="form.password"
                                    @keydown="errorPassword = ''"
                                    :class="{'border-red-500': errorPassword, 'bg-gray-50':isLoading}" 
                                    type="password" 
                                    name="password" 
                                    id="password" 
                                    class="h-11 w-full px-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500" 
                                    placeholder="Masukan kata sandi Anda"
                                    autocomplete="new-password"
                                    :disabled="isLoading"
                                >
                                <span class="text-red-500 text-sm">{{ errorPassword }}</span>
                            </div>
                            <span class="text-red-500 text-xs">{{ apiError }}</span>
                        </div>
                        <div>
                            <button 
                                class="h-11 bg-teal-500 px-3 rounded w-full text-teal-50 hover:bg-teal-600 relative overflow-hidden"
                                :disabled="isLoading"
                            >
                                <span v-if="isLoading" class="absolute w-full h-full bg-teal-400 top-0 left-0 flex items-center justify-center space-x-1">
                                    <i class="ph ph-spinner animate-spin text-lg"></i>
                                    <span class=" text-teal-100">Mohon tunggu...</span>
                                </span>
                                Masuk
                            </button>
                        </div>
                    </form>
                    <div class="my-5 flex items-center justify-center space-x-1.5">
                        <div class=" border-t w-full border-gray-300"></div>
                        <div class=" text-nowrap text-gray-400">shopping center</div>
                        <div class=" border-t w-full border-gray-300"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

    const router = useRouter()
    const store = useAuthStore()


    const isLoading = ref(false)
    const apiError = ref(null)
    
    const errorEmail = ref(null)
    const errorPassword = ref(null)

    const form = reactive({
        email: '',
        password: ''
    })

    const validateForm = () => {
        let valid = true
        errorEmail.value = null
        errorPassword.value = null
        
        if(!form.email) {
            errorEmail.value = 'Email tidak boleh kosong',
            valid = false
        }

        if(!form.password) {
            errorPassword.value = 'Kata sandi tidak boleh kosong'
            valid = false
        }

        return valid
         
    }
    const hadleLogin =  async () => {
        apiError.value = null
        if(!validateForm()) return

        isLoading.value = true

        try {
            await store.login(form.email, form.password)
            router.push('/')
        } catch (err) {
            apiError.value = err.response?.data?.message || 'Login gagal'
        } finally {
            isLoading.value = false
        }
    }
</script>