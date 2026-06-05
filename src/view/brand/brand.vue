<template>
    <div class="overflow-y-scroll px-3 pt-3 pb-10 min-h-screen">
        <div class=" my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Kelola Merk
            </div>
        </div>
        <div class="flex items-center justify-between my-3">
            <div class="relative flex items-center">
                <input v-model="search" type="text" class="form-input w-96!" placeholder="Cari nama merk">
                <button v-if="search" @click="search=''" class="absolute flex items-center justify-center right-3"><i class="ph ph-x-circle text-lg"></i></button>
            </div>
            <div>
                <button @click="openCreate" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Tambah merk</button>
            </div>
        </div>

        <div class="w-full rounded overflow-hidden mb-3">
            <table class="w-full border-b border-gray-300">
                <thead>
                    <tr>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal w-[30%]">Merk</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal">Deskripsi</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal w-[7%]">Tindakan</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-300">
                    <tr v-for="brand in brands" :key="brand._id">
                        <td class="p-3">
                            <div class=" flex items-start space-x-2.5">
                                <div class="h-16 w-16 rounded overflow-hidden bg-gray-200">
                                    <img v-if="brand?.logo" :src="assetURL+brand?.logo" alt="">
                                </div>
                                <div class=" flex-1">
                                    <div class="leading-5 mb-1.5 line-clamp-2">{{ brand?.name }}</div>
                                </div>
                            </div>
                        </td>
                        <td class="p-3">
                            {{ brand?.description || '--' }}
                        </td>
                        <td>
                            <div class="flex items-center justify-center space-x-1.5">
                                <button @click="openEdit(brand)"  class="h-6 w-6 rounded bg-gray-200 flex items-center justify-center">
                                    <i class="ph ph-note-pencil text-lg hover:bg-gray-300"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div>
            <div class=" text-right mb-5">
                <paginate :pages="pages" @get-page="getData"/>
            </div>
        </div>
        <div>
            <BrandForm 
                :show="showForm"
                :brand="selectedBrand"
                @close="closeForm"
                @success="handleSucess"
            />
        </div>
    </div>
</template>

<script setup>
import BrandForm from '../../components/BrandForm.vue';
import * as BrandAPI from '../../api/brand.api'
import { onMounted, ref } from 'vue';
import Paginate from '../../components/Paginate.vue';

const assetURL = import.meta.env.VITE_ASSET_URI
const search = ref('')
const brands = ref([])
const pages = ref({
        current_page: '',
        last_page: ''

    })
const showForm = ref(false)
const selectedBrand = ref(null)


const getData = async (page = 1) => {
    const params = {
        page: page,
        search: search.value
    }
    const data = await BrandAPI.getBrand(params)
    brands.value = data.data
    pages.value = {
        current_page: data.pagination.page,
        last_page: data.pagination.totalPages
    }
}

const openCreate = () => {
    selectedBrand.value = null
    showForm.value = true
}

const openEdit = (brand) => {
    selectedBrand.value = brand
    showForm.value = true
}

const closeForm = () => {
    showForm.value = false
}

const handleSucess = async () => {
    await getData()
    closeForm()
}

onMounted(() => {
    getData()
})

</script>
