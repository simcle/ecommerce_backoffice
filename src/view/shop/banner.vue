<template>
    <div class="p-5 bg-white mb-10">
        <div class="mb-0 sticky top-0 p-5 bg-white -m-5 font-medium flex items-center justify-between">
            <div class="text-lg">Daftar slide banner</div>
            <button @click="createBanner" class="h-9 bg-teal-500 rounded text-teal-50 transition hover:bg-teal-600 px-3">Tambah banner</button>
        </div>
        <ul class=" space-y-5 overflow-y-scroll">
            <li 
                v-for="banner in banners" 
                :key="banner._id"
                class=" border border-gray-300 rounded p-3"
                >
                <div class=" flex items-start justify-between space-x-5">
                    <div class="w-1/2 border rounded overflow-hidden">
                        <img 
                            :src="assetURL+banner.image" 
                            class=" w-full object-contain"
                        >
                    </div>
                    <div class="flex items-center space-x-1.5 justify-between flex-1">
                        <div class="font-medium"># {{ banner?.title }}</div>
                        <div class="flex items-center space-x-1.5">
                            <button @click="toggleStatus(banner)" 
                                class="h-8 px-3 rounded border border-green-500 text-green-50 bg-green-500"
                                :class="[banner.isActive ? 'border-green-500 bg-green-500 text-green-50':'border-red-500 bg-red-500 text-red-50']"
                            >
                                <span v-if="banner.isActive">Enabled</span>    
                                <span v-else>Disabled</span>    
                            </button>
                            <button @click="editBanner(banner)" class="h-8 px-3 rounded border border-gray-300">Edit</button>
                            <button @click="onDelete(banner)" class="h-8 px-3 rounded border border-gray-300">Hapus</button>
                        </div>
                    </div>
                </div>
            </li>
        </ul>
        <banner-form 
            :show="showFormBanner" 
            :mode="modeFormBanner" 
            :banner="selectedBanner" 
            @close="closeForm"
            @saved="handleSaved"
        />

        <modal-center :show="showModalDelete">
            <div class=" w-96 p-5 bg-white rounded flex flex-col items-center justify-center">
                <div class="text-7xl"><i class="ph ph-question"></i></div>
                <div>Apakah anda yakin ingin menghapus banner ini?</div>
                <div class="mt-5 space-x-1.5">
                    <button @click="onCancelDeleate" class="bg-white border border-gray-300 rounded px-3 h-8">Batal</button>
                    <button @click="onCofirmDelete" class="bg-red-500 border border-red-500 text-red-50 rounded px-3 h-8">Ya, Hapus</button>
                </div>
            </div>
        </modal-center>
        <div v-if="isLoading" class=" absolute inset-0 bg-gray-300/50 -m-5 flex items-center justify-center">
            <div class="loader"></div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import BannerForm from '../../components/BannerForm.vue';
import ModalCenter from '../../components/ModalCenter.vue';
import * as BannerAPI from '../../api/banner.api'
import { useToastStore } from '../../stores/toast';


    const assetURL = import.meta.env.VITE_ASSET_URI

    const toast = useToastStore()
    
    const showFormBanner = ref(false)
    const modeFormBanner = ref('create')
    const banners = ref([])
    const selectedBanner = ref(null)
    const isLoading = ref(false)
    const showModalDelete = ref(false)
    const selectedBannerId = ref(null)

    const getBanner = async () => {
        isLoading.value = true
        try {
            banners.value = await BannerAPI.getAdminBanners()
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }
    const createBanner = () => {    
        selectedBanner.value = null
        modeFormBanner.value = 'create'
        showFormBanner.value = true
    }
    const editBanner = (val) => {
        modeFormBanner.value = 'edit'
        selectedBanner.value = val
        showFormBanner.value = true
    }

    const closeForm = () => {
        showFormBanner.value = false
        selectedBanner.value = null
    }

    const handleSaved = async () => {
        await getBanner()
        closeForm()
    }
    
    const onDelete = (val) => {
        selectedBannerId.value = val._id
        showModalDelete.value = true
    }
    const onCancelDeleate = () => {
        selectedBannerId.value = null
        showModalDelete.value = false
    }
    const onCofirmDelete = async () => {
        await BannerAPI.deleteBanner(selectedBannerId.value)
        showModalDelete.value = false
        toast.showToast('Banner berhasil di hapus')
        getBanner()
    }

    const toggleStatus = async (banner) => {
        await BannerAPI.updateBanner(banner._id, {
            ...banner,
            isActive: !banner.isActive
        })
        toast.showToast('Status banner telah diperbarui')
        getBanner()
    }

    onMounted(getBanner)
</script>