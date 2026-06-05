<template>
    <div>
        <modal-slider :show="show">
            <div class=" relative w-screen max-w-xl">
                <form @submit.prevent="handleSubmit" class="h-screen">
                    <div class="bg-white h-full flex flex-col">
                        <div class="px-5 py-3 bg-gray-100 text-sm font-semibold flex items-center">
                            <div class="uppercase">{{ title }}</div>
                        </div>
                        <div class="p-5 h-full">
                            <div class="mb-5">
                                <div 
                                        class=" border relative border-gray-300 border-dashed rounded overflow-hidden h-36 flex items-center justify-center group"
                                        :class="{'border-red-500':errorImage}"
                                    >
                                    <div
                                        v-if="!previewUrl" 
                                        @click="openDialog"
                                        class="flex flex-col items-center cursor-pointer h-full w-full justify-center"
                                    >
                                        <div class="text-gray-300"><i class="ph ph-upload-simple text-3xl"></i></div>
                                        <div class="text-gray-400">Unggah banner</div>
                                    </div>
                                    
                                    <img
                                        v-if="previewUrl" 
                                        :src="previewUrl"
                                        class="w-full object-contain"
                                    >
                                    <input
                                        ref="fileInput"
                                        type="file"
                                        class="hidden"
                                        accept="image/*"
                                        name="banner"
                                        @change="handleFileChange"
                                    />
                                    <div 
                                        v-if="previewUrl"
                                        class="h-full w-full bg-gray-900/50 absolute flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                                        >
                                        <button @click.stop="removeImage" class="px-3 h-7 bg-red-500 rounded text-red-50">Hapus</button>
                                    </div>
                                </div>
                                <span class="text-red-500 text-xs">{{ errorImage }}</span>
                            </div>
                            <div class="mb-5">
                                <div class="flex items-center">
                                    <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                                    <span class="font-medium">Jutul banner</span>
                                    <i class="ph ph-question text-base ml-1.5"></i>
                                </div>
                                <div class="mt-1.5">
                                    <input 
                                        v-model="form.title" 
                                        name="title_banner" 
                                        type="text" 
                                        class="form-input"
                                        :class="{'border-red-500!':errorTitle}"
                                        @keydown="errorTitle = ''"
                                        autocomplete="off"
                                    >
                                    <span class="text-red-500 text-xs">{{ errorTitle }}</span>
                                </div>
                            </div>
                            <div class="mb-5">
                                <div class="flex items-center">
                                    <span class="font-medium">Traget URL</span>
                                    <i class="ph ph-question text-base ml-1.5"></i>
                                </div>
                                <div class="mt-1.5">
                                    <input v-model="form.targetUrl" name="target_url" type="text" class="form-input" autocomplete="off">
                                </div>
                            </div>
                            <div class="mb-5">
                                <div class="flex items-center">
                                    <span class="font-medium">Deskripsi singkat</span>
                                    <i class="ph ph-question text-base ml-1.5"></i>
                                </div>
                                <div class="mt-1.5">
                                    <input v-model="form.description" name="deskripsi" type="text" class="form-input" autocomplete="off">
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
import { reactive, ref, watch } from 'vue';
import ModalSlider from './ModalSlider.vue';
import * as BannerAPI from '../api/banner.api'
import { useToastStore } from '../stores/toast';

    const props = defineProps({
        show: Boolean,
        banner: Object,
        mode: {
            type: String,
            default: 'create'
        }
    })

    const emit = defineEmits(['close', 'saved'])
    
    const assetURL = import.meta.env.VITE_ASSET_URI
    
    const toast = useToastStore()

    const previewUrl = ref('')
    const fileInput = ref(null)
    const isLoading = ref(false)
    const form = reactive({
        title: '',
        description: '',
        targetUrl: '',
        isActive: true,
        image: null
    })
    const title = ref('Tambah banner')

    watch(
        () => props.banner,
        (val) => {
            if(val) {
                form.title = val.title
                form.description = val.description
                form.targetUrl = val.targetUrl
                form.isActive = val.isActive
                form.image = null
                previewUrl.value = assetURL + val.image
                title.value = 'Edit banner'
            }
        },
        {immediate: true}
    )

    const openDialog = () => {
        fileInput.value.click()
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if(!file) return
        errorImage.value = ''
        form.image = file
        previewUrl.value = URL.createObjectURL(file)
    }

    const removeImage = () => {
        form.image = null
        previewUrl.value = null
        errorImage.value = ''
    }

    const errorTitle = ref('')
    const errorImage = ref('')

    const resetForm = () => {
        form.title = ''
        form.description = ''
        form.targetUrl = ''
        form.isActive = true
        form.image = null
        previewUrl.value = ''
        errorTitle.value = ''
        errorImage.value = ''
        title.value = 'Tambah banner'
    }

    const handleSubmit = async () => {
        errorTitle.value = ''
        errorImage.value = ''

        if(!form.title) {
            errorTitle.value = 'Judul banner wajib diisi'
            return
        }

        if(props.mode === 'create' && !form.image) {
            console.log('hallo')
            errorImage.value = 'Gambar wajib diisi'
            return
        }
        isLoading.value = true

        try {
            if(props.mode === 'edit') {
                await BannerAPI.updateBanner(props.banner._id, form)
                toast.showToast('Banner berhasil diperbarui')
            } else {
                await BannerAPI.createBanner(form)
                toast.showToast('Banner baru berhasil ditambahkan')
            }
            emit('saved')
            emit('close')
            resetForm()
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }
    
    const close = () => {
        resetForm()
        emit('close')
    }

</script>