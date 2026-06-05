<template>
    <div>
        <modal-slider :show="show">
            <div class=" relative w-screen max-w-lg">
                <form @submit.prevent="handleSubmit" class="h-screen">
                    <div class="bg-white h-full flex flex-col">
                        <div class="px-5 py-3 bg-gray-100 text-sm font-semibold flex items-center">
                            <div class="uppercase">{{ title }}</div>
                        </div>
                        <div class="p-5 h-full flex items-start space-x-5">
                            <div class=" w-32">
                                <image-uploader v-model="logo" :uploadHandler="uploadBrandImage" :deleteHandler="deleteBrandImage" />
                            </div>
                            <div class="flex-1">
                                <div class="mb-5">
                                    <div class="flex items-center mb-1.5">
                                        <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                                        <span class="font-medium">Nama merk</span>
                                        <i class="ph ph-question text-base ml-1.5"></i>
                                    </div>
                                    <div class="mt-1.5">
                                        <input v-model="name" @keydown="errorName=''" type="text" name="brand_name" :class="{'border-red-500!':errorName}" class="form-input" autocomplete="off">
                                        <span class="text-red-500 text-xs">{{ errorName }}</span>
                                    </div>
                                </div>
                                <div>
                                    <div class="flex items-center mb-1.5">
                                        <span class="font-medium">Deskripsi</span>
                                        <i class="ph ph-question text-base ml-1.5"></i>
                                    </div>
                                    <div class="mt-1.5">
                                        <textarea v-model="description" name="deskripsi" class="border border-gray-300 hover:border-teal-500 rounded w-full focus:outline-none focus:border-teal-500 p-3" rows="3" cols="3"></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="bg-gray-100 border-t border-gray-300 clas-w-full px-3.5 py-2.5 space-x-1.5 flex items-center justify-end">
                            <button @click="close" type="button" class="h-9 px-3 border border-gray-300 rounded bg-white hover:bg-gray-100" :class="{'bg-gray-50! cursor-not-allowed!':isLoading}">Batal</button>
                            <button type="submit" class="h-9 px-3 border border-gray-300 rounded bg-teal-500 text-teal-50 hover:bg-teal-600 relative flex items-center justify-center" :class="{'bg-teal-400! cursor-not-allowed!':isLoading}" :disabled="isLoading">
                                Simpan
                                <div v-if="isLoading" class="absolute bg-teal-400 h-full w-full rounded flex items-center justify-center">
                                    <svg class="size-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                </div>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </modal-slider>
    </div>
</template>

<script setup>
import ModalSlider from './ModalSlider.vue'
import ImageUploader from './ImageUploader.vue'
import * as BrandAPI from '../api/brand.api'
import { ref, watch } from 'vue'
import { uploadBrandImage, deleteBrandImage } from '../api/upload.api'
import { useToastStore } from '../stores/toast'

    const props = defineProps({
        brand: Object,
        show: Boolean
    })

    const emit = defineEmits(['close', 'success'])

    const toast = useToastStore()

    const name = ref('')
    const description = ref('')
    const logo = ref(null)
    const isLoading = ref(false)
    const errorName = ref('')
    const title = ref('Tambah merk')

    watch(() => props.brand, (val) => {
        if (val) {
            title.value = 'Edit merk'
            name.value = val.name
            description.value = val.description
            logo.value = val.logo || null
        } else {
            title.value = 'Tambah merk'
            name.value = ''
            description.value = ''
            logo.value = ''
        }
    }, {immediate: true})

    const handleSubmit = async () => {
        if(!name.value.trim()) {
            errorName.value = 'Nama merk wajib diisi'
        }
        isLoading.value = true
        try {
            if(props.brand) {
                await BrandAPI.updateBrand(props.brand._id, {
                    name: name.value,
                    description: description.value,
                    logo: logo.value || null
                })
                toast.showToast('Merk berhasil diperbarui')
            } else {
                await BrandAPI.createBrand({
                    name: name.value,
                    description: description.value,
                    logo: logo.value || null
                })
                toast.showToast('Merk berhasil disimpan')
            }
            emit('success')
            clearForm()
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }
    const close = () => {
        emit('close')
        clearForm()
    }
    const clearForm = () => {
        name.value = ''
        description.value = ''
        logo.value = null
    }
</script>