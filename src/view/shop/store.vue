<template>
    <div class="w-full relative bg-white px-5 pt-5 pb-10 overflow-y-scroll mb-10">
        <div class="grid grid-cols-2 gap-10">
            <div>
                <div>
                    <legend class="border-b border-gray-200 pb-1.5 mb-5 font-medium">Logo toko</legend>
                    <div>
                        <div class="flex items-center justify-center  p-1.5 h-20 mb-5 bg-gray-100 rounded">
                            <img 
                                v-if="previewLogo"
                                :src="previewLogo"
                                class=" max-h-full object-contain"
                            >
                            <div v-else class="text-gray-400">
                                Tidak ada logo
                            </div>
                        </div>
                        <div class="">
                            <button @click="openDialog" class=" h-9 px-3 border border-gray-300 rounded hover:bg-gray-100 w-full transition">
                                Pilih gambar
                            </button>
                            <input
                                ref="fileInput" 
                                type="file"
                                accept="image/*"
                                class="hidden" 
                                name="logo"
                                @change="handleFileChange"
                            >
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <legend class="border-b border-gray-200 pb-1.5 mb-5 font-medium">Informasi umum</legend>
                <div class="grid grid-cols-6 mb-5">
                    <div class="col-span-2 flex items-center">
                        Nama toko
                    </div>
                    <div class="col-span-4">
                        <input v-model="form.name" type="text" name="shop_name" class="form-input" autocomplete="off">
                    </div>
                </div>
                <div class="grid grid-cols-6 mb-5">
                    <div class="col-span-2 flex items-center">
                        Tag line
                    </div>
                    <div class="col-span-4">
                        <input v-model="form.tagLine" type="text" name="shop_name" class="form-input" autocomplete="off">
                    </div>
                </div>
                <div class="grid grid-cols-6 mb-5">
                    <div class="col-span-2 pt-3">
                        Deskripsi singkat
                    </div>
                    <div class="col-span-4">
                        <textarea v-model="form.description" name="deskripsi" id="" rows="3" class="p-3 border rounded border-gray-300 focus:outline-none focus:border-teal-500 w-full hover:border-teal-500"></textarea>
                    </div>
                </div>
            </div>
        </div>
        <div>
            <legend class="pb-1.5 border-b border-gray-200 mb-5 font-medium">Informasi kontak</legend>
            <div class="grid grid-cols-2 gap-10">
                <div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 pt-3">
                            Alamat toko
                        </div>
                        <div class="col-span-4">
                            <textarea v-model="form.address" name="deskripsi" id="" rows="5" class="p-3 border rounded border-gray-300 focus:outline-none focus:border-teal-500 w-full hover:border-teal-500"></textarea>
                        </div>
                    </div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 flex items-center">
                            Link google map
                        </div>
                        <div class="col-span-4">
                            <input v-model="form.mapLink" type="text" name="map_link" class="form-input" autocomplete="off">
                        </div>
                    </div>
                </div>
                <div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 flex items-center">
                            Nomor telepon
                        </div>
                        <div class="col-span-4">
                            <input v-model="form.phone" type="text" name="phone_number" class="form-input" autocomplete="off">
                        </div>
                    </div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 flex items-center">
                            Nomor whatsapp
                        </div>
                        <div class="col-span-4">
                            <input v-model="form.whatsapp" type="text" name="whatsapp_number" class="form-input" autocomplete="off">
                        </div>
                    </div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 flex items-center">
                            Website
                        </div>
                        <div class="col-span-4">
                            <input v-model="form.website" type="text" name="web_url" class="form-input" autocomplete="off">
                        </div>
                    </div>
                    <div class="grid grid-cols-6 mb-5">
                        <div class="col-span-2 flex items-center">
                            Alamt email
                        </div>
                        <div class="col-span-4">
                            <input v-model="form.email" type="text" name="email_address" class="form-input" autocomplete="off">
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="text-right mt-0">
            <button
                @click="save"
                :disabled="isLoading" 
                class="bg-teal-500 h-8 rounded px-3 text-teal-50">
                <span v-if="!isLoading">Simpan</span>
                <span v-else class="text-gray-400">Saving...</span>
            </button>
        </div>
        <div v-if="loadingData" class=" absolute inset-0 bg-gray-300/50 -m-5 flex items-center justify-center">
            <div class="loader"></div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import * as StoreAPI from '../../api/store.api'
import { useToastStore } from '../../stores/toast';

    const toast = useToastStore()
    const assetURL = import.meta.env.VITE_ASSET_URI 
    const fileInput = ref(null)
    const isLoading = ref(false)
    const loadingData = ref(false)
    const form = reactive({
        name: '',
        tagLine: '',
        description: '',
        address: '',
        mapLink: '',
        phone: '',
        whatsapp: '',
        website: '',
        email: '',
        logo: null
    })
    const previewLogo = ref(null)
    const openDialog = () => {
        fileInput.value.click()
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if(!file) return
        form.logo = file
        previewLogo.value = URL.createObjectURL(file)
    }

    const loadData = async () => {
        loadingData.value = true
        const data = await StoreAPI.getStoreInfo()
        Object.assign(form, data)
        loadingData.value = false
        previewLogo.value = assetURL + data.logo || null
    }

    const save = async () => {
        isLoading.value = true

        try {
            await StoreAPI.updateStoreInfo(form)
            toast.showToast('Informasi toko berhasil diperbarui')
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }

    onMounted(loadData)

</script>
