<template>
    <div class="bg-white rounded overflow-hidden">
        <div class="flex items-center justify-between">
            <div class="flex items-center">
                <button
                    v-for="tab in tabs"
                    :key="tab.value"
                    @click="changeTab(tab.value)"
                    class="border-b-2 flex flex-col items-center px-5 pt-3 pb-1.5"
                    :class="[activeTab === tab.value ? 'border-teal-500': 'border-transparent']"
                >
                    <div class="text-lg font-medium">{{ tab.count }}</div>
                    <div>{{ tab.label }}</div>
                </button>
            </div>
            <div class="p-3">
                <div class=" inline-flex relative -space-x-px ">
                    <button 
                        v-for="(range, i ) in ranges"
                        :key="i"
                        @click="changeRange(range.value)"
                        class="h-9 px-3 text-xs"
                        :class="[
                            'px-1.5 py-1 text-xs cursor-pointer border',
                            activeRange === range.value 
                            ? 'bg-teal-500 text-teal-50 border-teal-500 z-10'
                            : 'hover:bg-gray-100 border-gray-300',
                            i == 0 ? 'rounded-l': '',
                            i == ranges.length-1 ? 'rounded-r': '' 
                        ]"
                    >
                        {{ range.label }}
                    </button>
                </div>
            </div>
        </div>

        <div class="h-72 p-1.5">
            <canvas ref="canvas"></canvas>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import { Chart } from 'chart.js/auto';

    const props = defineProps({
        data: {
            type: Array,
            default: () => []
        }
    })

    const emit = defineEmits(['change'])

    const canvas = ref(null)
    const tabs = ref([
        {label: 'Pengguna aktif', value:'activeUsers', count: 0},
        {label: 'Pengguna baru', value: 'newUsers', count: 11}
    ])
    const activeTab = ref('activeUsers')

    const ranges = ref([
        {label: 'Hari ini', value: 'today'},
        {label: '7 Hari terakhir', value: 7},
        {label: '30 Hari terakhir', value: 30},
    ])
    const activeRange = ref('today')

    const changeTab = (val) => {
        activeTab.value = val
    }

    const changeRange = (val) => {
        activeRange.value = val
        emit('change', val)
    }

    let chartInstance = null

    const initChart = () => {
        if(!canvas.value) return
        if(chartInstance) {
            chartInstance.destroy()
        }

        chartInstance = new Chart(canvas.value, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        data: [],
                        borderColor: "#3b82f6",
                        backgroundColor: "rgba(59,130,246,0.2)",
                        tension: 0.4,
                        fill: true,
                        borderWidth: 2,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        grid: { display: false }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: "#f1f5f9" }
                    }
                }
            }
        })
        
        chartInstance.data.labels = props.data.map(i => i.date)
        chartInstance.data.datasets[0].data = props.data.map(i => i[activeTab.value])
        chartInstance.update()
    }
    const updateChart = () => {

        if(!chartInstance) return

        chartInstance.data.labels = props.data.map(i => i.date)

        chartInstance.data.datasets[0].data =
            props.data.map(i => i[activeTab.value])

        chartInstance.update()

    }

    onMounted(() => {
        initChart()
        updateChart()
    })

    watch(activeTab, () => {
        updateChart()
    })

    watch(
        () => props.data,
        () => {

            const activeTotal = props.data.reduce(
            (a,b)=> a + (b.activeUsers || 0),0
            )

            const newTotal = props.data.reduce(
            (a,b)=> a + (b.newUsers || 0),0
            )

            tabs.value[0].count = activeTotal
            tabs.value[1].count = newTotal
            
            updateChart()
        },
        {deep:true, immediate:true}
    )
</script>
