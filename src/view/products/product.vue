<template>
    <div class=" overflow-y-scroll px-3 pt-3 pb-10 min-h-screen">
        <div class=" my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Kelola Produk
            </div>
            <div>
                <button @click="createProduct" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Tambah produk</button>
            </div>
        </div>
        <div class=" bg-white flex flex-col space-y-3 rounded p-5">
            <div class="border-b border-gray-300 relative h-8">
                <ul class="absolute flex items-center space-x-7 -bottom-px left-0">
                    <li 
                        v-for="tab in tabs"
                        :key="tab.value"
                        @click="changeTab(tab.value)"
                        :class="[
                            'h-8 flex items-center border-b-2 font-medium cursor-pointer',
                            activeTab === tab.value
                            ? 'border-teal-600 text-teal-600'
                            : 'border-transparent hover:text-teal-500'
                        ]"
                    >
                        {{ tab.label }} <span class=" font-light text-gray-500 ml-1">{{ tab.count }}</span>
                    </li>
                </ul>
            </div>

            <div class="flex items-center space-x-1.5">
                <div class="relative flex items-center">
                    <input 
                        v-model="search"
                        type="text" 
                        name="search" 
                        class="form-input w-60!"
                        placeholder="Nama product atau SKU"
                    >
                    <button v-if="search" @click="clearSearch" class=" absolute flex items-center right-3 hover:text-red-500"><i class="ph ph-x-circle text-lg"></i></button>
                    <div v-if="!search" class="absolute right-3 flex items-center text-gray-300"><i class="ph ph-magnifying-glass text-lg"></i></div>
                </div>
                <div class=" w-52 flex relative items-center">
                    <category-tree
                        v-model="categoryId" 
                        :categories="categories"
                        placeholder="Kategori"
                    />
                </div>
                <div class="w-52">
                    <select-box 
                        v-model="brandId"
                        :items="brands"
                        placeholder="Merk"
                        @reset="brandId = ''"
                    />
                </div>
                <div ref="sortRef" class="ml-auto relative">
                    <button @click="sortOpen = !sortOpen" class="h-8 px-3 rounded bg-gray-200 flex items-center space-x-1.5">
                        <i class="ph ph-arrows-down-up"></i>
                        <span>Urutkan berdasarkan</span>
                    </button>
                    <div v-if="sortOpen" class="absolute bg-white p-3 rounded right-0 min-w-56 border border-gray-300 mt-1.5 shadow-lg">
                        <ul>
                            <li v-for="item in sortOptions" :key="item.value">
                                <label :for="item.value" class="flex items-center cursor-pointer p-1.5 rounded hover:bg-gray-100">
                                    <input v-model="sort" type="radio" :value="item.value" name="sort" :id="item.value" class="peer hidden">
                                    <div
                                        class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                            flex items-center justify-center
                                            peer-checked:border-teal-500"
                                    >
                                    </div>
                                    <span class="ml-1.5 select-none">{{ item.label }}</span>
                                </label>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- TABEL -->
            <div class="w-full rounded overflow-hidden mb-3">
                <table class="w-full border-b border-gray-300">
                    <thead>
                        <tr>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal w-[35%]">Produk</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal">Terjual</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal">Stok</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal">Harga jual</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-normal w-[7%]">Tindakan</th>
                        </tr>
                    </thead>
                    <tbody v-if="isLoading">
                        <tr v-for="i in 20" :key="i">
                            <td class="p-3">
                                <div class="flex items-start space-x-2.5 relative skeleton">
                                    <div class="h-16 w-16 rounded bg-gray-100 overflow-hidden">
                                        
                                    </div>
                                    <div class=" w-full flex-1 space-y-1.5">
                                        <div class="h-4 rounded bg-gray-100 w-full"></div>
                                        <div class="h-4 rounded bg-gray-100 w-1/3"></div>
                                        <div class="h-4 rounded bg-gray-100  w-1/2"></div>
                                    </div>
                                </div>
                            </td>
                            <td class="p-3">
                                <div class="h-4 rounded bg-gray-100 relative overflow-hidden skeleton w-10"></div>
                            </td>
                            <td class="p-3">
                                <div class="h-4 rounded bg-gray-100 relative overflow-hidden skeleton w-10"></div>
                            </td>
                            <td class="p-3">
                                <div class="h-4 rounded bg-gray-100 relative overflow-hidden skeleton w-18"></div>
                            </td>
                            <td class="p-3">
                                <div class="flex items-center justify-center">
                                    <div class="h-6 rounded bg-gray-100 relative overflow-hidden skeleton w-6"></div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                    <tbody class="divide-y divide-gray-300">
                        <tr v-for="product in products" :key="product._id">
                            <td class="p-3">
                                <div class=" flex items-start space-x-2.5">
                                    <div class="h-16 w-16 rounded overflow-hidden">
                                        <img :src="assetURL+product.images?.[0]" alt="">
                                    </div>
                                    <div class=" flex-1">
                                        <div class="leading-5 mb-1.5 line-clamp-2">{{ product.name }}</div>
                                        <div class="text-gray-400 text-xs">SKU: {{ getDisplaySKU(product) }}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="p-3">
                                0
                            </td>
                            <td class="p-3">
                                {{ getTotalStock(product) }}
                            </td>
                            <td class="p-3">
                                Rp{{ formatPrice(getDisplayPrice(product)) }}
                            </td>
                            <td>
                                <div class="flex items-center justify-center space-x-1.5">
                                    <button @click="editProduct(product._id)" class="h-6 w-6 rounded bg-gray-200 flex items-center justify-center">
                                        <i class="ph ph-note-pencil text-lg hover:bg-gray-300"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class=" text-right">
                <paginate :pages="pages" @get-page="getProducts"/>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import debounce from 'lodash.debounce';
import * as ProductAPI from '../../api/product.api'
import * as CategoryAPI from '../../api/category.api'
import * as BrandAPI from '../../api/brand.api'
import Paginate from '../../components/Paginate.vue'
import CategoryTree from '../../components/CategoryTree.vue';
import SelectBox from '../../components/SelectBox.vue';

    const router = useRouter()

    const sortRef = ref(null)
    const sortOpen = ref(false)
    const sort = ref('')
    const sortOptions = [
        { label: 'Terbaru', value: 'newest' },
        { label: 'Terlama', value: 'oldest' },
        { label: 'Stok tertinggi', value: 'stock_high' },
        { label: 'Stok terendah', value: 'stock_low' },
        { label: 'Harga tertinggi', value: 'price_high' },
        { label: 'Harga terendah', value: 'price_low' }
    ]

    const tabs = ref([
        {label: 'Semua', value: 'all', count: 0},
        {label: 'Aktif', value: 'published', count: 0},
        {label: 'Nonaktif', value: 'inactive', count: 0},
        {label: 'Draf', value: 'draft', count: 0},
        {label: 'Dihapus', value: 'archived', count: 0},
    ])
    const activeTab = ref('published')

    const search = ref('')
    const categories = ref([])
    const categoryId = ref('')
    const brands = ref([])
    const brandId = ref('')
    const products = ref([])
    const meta = ref({})
    const pages = ref({
        current_page: '',
        last_page: ''

    })
    const isLoading = ref(false)

    const assetURL = import.meta.env.VITE_ASSET_URI
    
    const getData = async () => {
        categories.value = await CategoryAPI.getCategory()
        const brandData = await BrandAPI.getBrandLists()
        brands.value = brandData
    }

    const getProducts = async (page = 1) => {
        isLoading.value = true
        try {
            const params = {
                search: search.value,
                categoryId: categoryId.value,
                brandId: brandId.value,
                sort: sort.value,
                page: page,
                limit: 20
            }
            if(activeTab.value !== 'all') {
                params.status = activeTab.value
            }
            const result = await ProductAPI.getProducts(params)

            products.value = result.data 
            meta.value = result.meta
            tabs.value = tabs.value.map(tab => ({
                ...tab,
                count: result.status[tab.value] ?? 0
            }))
            pages.value = {
                current_page: result.meta.page,
                last_page: result.meta.totalPages
            }
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }

    const changeTab = (status) => {
        activeTab.value = status,
        getProducts(1)
    }
    // SEARCH
    const clearSearch = () => {
        search.value = ''

    }
    const searchData = debounce(() => {
        getProducts(1)
    }, 300)

    watch(search, () => {
        searchData()
    })

    //  FILTER CATEGORY
    watch(categoryId, () => {
        getProducts(1)
    })

    // FILTER BRAND
    watch(brandId, () => {
        getProducts(1)
    })

    // SORT
     watch(sort, () => {
        sortOpen.value = false
        getProducts(1)
    })

    const closeSortOutside = (e) => {
        if(!sortRef.value?.contains(e.target)) {
            sortOpen.value = false
        }
    }
    

    // HELPER DISPLAY
    const getDisplaySKU = (product) => {
        if (!product.hasVariant) return product.sku
        return product.variants?.[0]?.sku || '-'
    }
    const getDisplayPrice = (product) => {
        if (!product.hasVariant) return product.price

        const prices = product.variants?.map(v => v.price) || []
        return Math.min(...prices)
    }

    const getTotalStock = (product) => {
        if (!product.hasVariant) return product.stock

        return product.variants?.reduce((sum, v) => sum + v.stock, 0)
    }

    const formatPrice = (price) => {
        return Number(price || 0).toLocaleString('id-ID')
    }


    // CREATE PRODUCT
    const createProduct = () => {
        router.push('/products/create')
    }

    // EDIT PRODUCT
    const editProduct = (id) => {
        router.push('/products/'+id+'/edit')
    }
    onMounted(() => {
        getData()
        getProducts()
        document.addEventListener('click', closeSortOutside)
    })
    onBeforeUnmount(() => {
        document.removeEventListener('click', closeSortOutside)
    })
</script>