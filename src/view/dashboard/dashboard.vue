<template>
    <div class="p-3 overflow-y-scroll">
        <div class="grid grid-cols-3 gap-3 mb-5">
            <div class="col-span-2">
                <visitor-chart 
                    :data="visitors?.trend" 
                    @change="loadVisistors"
                />
            </div>
            <div class="col-span-1 flex flex-col space-y-3">
                <div class=" grid grid-cols-2 gap-1.5">
                    <div class="bg-white rounded p-2.5 flex flex-col items-center justify-between">
                        <div>Pengguna Aktif</div>
                        <div class="text-lg font-medium">{{ visitors?.summary?.activeUsers || 0 }}</div>
                    </div>
                    <div class="bg-white rounded p-2.5 flex flex-col items-center justify-between">
                        <div>Pengguna Baru</div>
                        <div class="text-lg font-medium">{{ visitors?.summary?.newUsers || 0 }}</div>
                    </div>
                    <div class="bg-white rounded p-2.5 flex flex-col items-center justify-between">
                        <div>Sesi Pengguna</div>
                        <div class="text-lg font-medium">{{ visitors?.summary?.sessions || 0 }}</div>
                    </div>
                    <div class="bg-white rounded p-2.5 flex flex-col items-center justify-between">
                        <div>Halam Tampil</div>
                        <div class="text-lg font-medium">{{ visitors?.summary?.pageViews || 0 }}</div>
                    </div>
                </div>
                <div class="flex-1 bg-white rounded px-5 py-3">
                    <div class="mb-1.5 text-base font-medium">Perangkat</div>
                    <div>
                        <table class="w-full divide-y">
                            <tbody>
                                <tr v-for="(dev, i) in visitors?.devices" :key="i">
                                    <td class="py-1.5">{{ dev.label }}</td>
                                    <td class="py-1.5 ">{{ dev.value }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
        <div class=" bg-white rounded overflow-hidden p-5">
            <div class=" text-base font-medium mb-3">TOP Halaman</div>
            <ul>
                <li 
                    v-for="(page, i) in visitors?.topPages" 
                    :key="i"  
                    class="flex items-center justify-between py-1.5 px-3"
                    :class="[i%2 == 0 ? 'bg-gray-100': '']"
                >
                    <div>{{ page?.path }}</div>
                    <div>{{ page?.views }}</div>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import * as AnalyticAPI from '../../api/analytic.api'
import VisitorChart from '../../components/dashboard/VisitorChart.vue'


    const visitors = ref([])

    const loadVisistors = async (range = 'today') => {
        const res = await AnalyticAPI.getDashboardStats(range)
        visitors.value = res.visitorsToday
    }

    onMounted(loadVisistors)
</script>