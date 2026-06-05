<template>
    <div class=" w-5/6 mx-auto py-5">
        <div class="text-lg font-semibold mb-5">Profile pengguna</div>
        <div class="p-5 bg-white rounded relative">
            <div class="text-base font-medium mb-3">Informasi akun</div>
            <form @submit.prevent="onSubmit" class=" grid grid-cols-2 gap-10">
                <div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Nama produk</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div>
                            <input
                                v-model="form.name" 
                                @keydown="errors.name = ''"
                                type="text" 
                                name="nama_pengguna" 
                                :class="{'border-red-500!':errors.name}"
                                class="form-input">
                                <span class="text-xs text-red-500">{{ errors.name }}</span>
                        </div>
                    </div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Email pengguna</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div>
                            <input 
                                v-model="form.email"
                                @keydown="errors.email = ''"
                                type="email" 
                                name="email_pengguna" 
                                :class="{'border-red-500!':errors.email}"
                                class="form-input">
                                <span class="text-xs text-red-500">{{ errors.password }}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="font-medium">Ganti password</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div>
                            <input 
                                v-model="form.password"
                                @keydown="errors.password = ''"
                                type="text" 
                                name="nama_pengguna" 
                                :class="{'border-red-500!':errors.password}"
                                class="form-input"
                                autocomplete="off">
                                <span class="text-xs text-red-500">{{ errors.password }}</span>
                        </div>
                    </div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="font-medium">Ulangi password</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div>
                            <input 
                                v-model="form.repeatPassword"
                                @keydown="errors.repeatPassword = ''"
                                type="text" 
                                name="nama_pengguna" 
                                :class="{'border-red-500!':errors.repeatPassword}"
                                class="form-input"
                                autocomplete="off">
                                <span class="text-xs text-red-500">{{ errors.repeatPassword }}</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <button type="submit" class="h-9 bg-teal-500 px-3 rounded hover:bg-teal-600 text-teal-50">Simpan</button>
                    </div>
                </div>
            </form>
            <div v-if="isLoading" class="absolute w-full h-full bg-white/50 top-0 flex items-center justify-center">
                <div class="loader"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import * as AuthAPI from '../../api/auth.api'
import { useToastStore } from '../../stores/toast';

    const auth = useAuthStore()
    const toas = useToastStore()
    const isLoading = ref(false)
    const form = ref({
        name: '',
        email: '',
        password: '',
        repeatPassword: ''
    })
    const errors = ref({
        name: '',
        email: '',
        password: '',
        repeatPassword: ''
    })
    const getData = async () => {
        const res = await AuthAPI.getMe()
        form.value.name = res.name,
        form.value.email = res.email
    }

    const onSubmit = async () => {
        if(!form.value.name) {
            errors.value.name = 'Nama pengguna wajid diisi'
            return
        }
        if(!form.value.email) {
            errors.value.email = 'Email wajib diisi'
            return
        }
        if(form.value.password) {
            if(!form.value.repeatPassword) {
                errors.value.repeatPassword = 'Ualngi password'
                return
            }
            if(form.value.password !== form.value.repeatPassword) {
                errors.value.repeatPassword = 'Password yang anda masukan tidak sama'
                return
            }
        }
        try {
            isLoading.value = true
            await AuthAPI.updateUser(form.value)
            await auth.fetchMe()
            toas.showToast('Profil berhasil di perbarui')
            form.value.password = ''
            form.value.repeatPassword = ''
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }
    
    onMounted(getData)
</script>