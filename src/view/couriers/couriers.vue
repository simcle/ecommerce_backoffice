<template>
    <div class=" overflow-y-scroll px-3 pt-3 pb-10 min-h-screen">
         <div class=" my-3 flex items-center justify-between mb-5">
            <div class="text-xl font-bold">
                Kelola Pengiriman
            </div>
        </div>
        <div class="bg-white rounded p-5 mb-10">
            <div class="w-1/4  mb-5 relative flex items-center">
                <input
                    v-model="search" 
                    type="text" 
                    name="search" 
                    class="form-input pr-9!"
                    autocomplete="off"
                    placeholder="Cari nama kurir"
                >
                <button v-if="search" @click="search = ''" class="absolute right-3 flex items-center p-px text-lg hover:text-red-500 transition"><i class="ph ph-x-circle"></i></button>
                <div v-else class="absolute right-3 flex items-center text-gray-400 text-lg"><i class="ph ph-magnifying-glass"></i></div>
            </div>
            <div class="columns-2 gap-5 items-start">
                <div v-for="(services, courier) in groupedServices" :key="courier" class="break-inside-avoid bg-white rounded border border-gray-300 mb-5 overflow-hidden">
                    <div class="bg-gray-100 py-2 px-3 flex items-center justify-between">
                        <div class="font-medium">{{ courier }}</div>
                    </div>
                    <div class="p-3">
                        <div class="flex items-start justify-between gap-5">
                            <div class="p-1.5 border border-gray-200 rounded w-1/3 mt-3 overflow-hidden">
                               <img 
                                    :src="`${assetURL }/uploads/couriers/${services[0].courierCode}.webp`">
                            </div>
                            <div class="flex-1">
                                <div 
                                    v-for="service in services"
                                    :key="service._id"
                                    class="flex items-center justify-between py-2 border-b border-gray-200"
                                >
                                    <div>
                                        {{ service.serviceName }} <span class="text-xs italic text-gray-500">({{ service.description }})</span>
                                    </div>
                                    <label class="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            class="sr-only peer"
                                            :checked="service.isActive"
                                            @change="toggle(service)"
                                        
                                        />

                                        <!-- Track -->
                                        <div
                                            class="w-8 h-4.5 bg-gray-300 rounded-full
                                                peer-checked:bg-teal-500
                                                transition-colors duration-200"
                                        ></div>

                                        <!-- Thumb -->
                                        <div
                                            class="absolute left-0.5
                                                w-3.5 h-3.5 bg-white rounded-full
                                                transition-transform duration-200
                                                peer-checked:translate-x-3.5"
                                        ></div>
                                    </label>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import { computed, onMounted, ref } from 'vue';
import * as ShippingAPI from '../../api/shipping.api'

    const assetURL = import.meta.env.VITE_ASSET_URI
    const search = ref('')
    const services = ref([])

    const getServies = async () => {
        services.value = await ShippingAPI.getServices()
    }

    const toggle = async (service) => {
        
        const oldStatus = service.isActive
        service.isActive = !oldStatus

        try {

            await ShippingAPI.toggleService(
            service._id,
            service.isActive
            )

        } catch (err) {
            console.log(err)
            service.isActive = oldStatus

        }

    }

    onMounted(getServies)

    const groupedServices = computed(() => {
        const keyword = search.value.toLowerCase()
        const map = {}

        const filtered = services.value.filter(s => 
            s.courierName.toLowerCase().includes(keyword)
        )
        for (const s of filtered) {
            if(!map[s.courierName]) {
                map[s.courierName] = []
            }

            map[s.courierName].push(s)

        }

        return map
    })
</script>
