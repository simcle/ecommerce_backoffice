<template>
    <div class="h-screen p-3 flex flex-col">
        <div class="text-xl font-bold my-3">
                Display Toko
        </div>
        <div class="rounded overflow-hidden flex flex-col">
            <div class="flex items-center border-b border-gray-300 bg-white">
                
                <!-- TAB HEADER -->
                <button 
                    v-for="tab in tabs"
                    :key="tab.path"
                    @click="goTo(tab.path)"
                    class="px-5 pt-4 pb-1.5 font-medium border-b-2 transition"
                    :class="isActive(tab.path) ? 'border-teal-500 text-teal-600': 'border-transparent hover:text-teal-600'"
                > 
                    {{ tab.label }}  
                </button>
            </div>
            <div class="overflow-y-scroll flex-1">
                <router-view v-slot="{ Component }">
                    <transition name="fade" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';


    const router = useRouter()
    const route = useRoute()

    const tabs = [
        {
            label: 'Informasi toko',
            path: '/store'
        },
        { 
            label: 'Banner utama',
            path: '/store/banner'
        },
        {
            label: 'Sosial media',
            path: '/store/social-media'
        }
    ]

    const goTo = (path) => {
        router.push(path)
    }

    const isActive = (path) => {
        return route.path == path
    }

</script>

