<template>
    <div class="overflow-y-scroll px-3 pt-3 pb-10">
        <div class=" my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Kelola Pesanan
            </div>
            <div>
                <!-- <button @click="createProduct" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Tambah produk</button> -->
            </div>
        </div>

        <div class="bg-white flex flex-col rounded">
            <div class="flex items-center border-b border-gray-300 bg-white">
                <!-- TAB HEADER -->
                <button 
                    v-for="tab in tabs"
                    :key="tab.path"
                    @click="changeTab(tab.value)"
                    class="px-5 pt-4 pb-1.5 font-medium border-b-2 transition"
                    :class="activeTab === tab.value ? 'border-teal-500 text-teal-600': 'border-transparent hover:text-teal-600'"
                > 
                    {{ tab.label }}  
                </button>
            </div>
            <div class="p-5 flex items-center justify-between">
                <div>
                    <input type="text" class="form-input w-72!" placeholder="Cari nama pembeli">
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';


    const tabs = ref([
        {label: 'Semua', value: 'all'},
        {label: 'Belum Bayar', value: 'unpaid'},
        {label: 'Perlu Dikirim', value: 'toship'},
        {label: 'Dikirim', value: 'shipped'},
        {label: 'Selesai', value: 'completed'},
        {label: 'Dibatalkan', value: 'cancelled'}
    ])
    const activeTab = ref('unpaid')

    const changeTab = (val) => {
        activeTab.value = val
    }
</script>