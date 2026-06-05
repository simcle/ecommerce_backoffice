<template>
    <div class="h-14 bg-white border-b border-gray-300 flex justify-between items-center px-3">
        <div>

        </div>
        <div class="h-full flex leading-none">
            <div class="relative">
                <button class="h-full px-3.5 hover:bg-gray-200/50 relative">
                    <i class="ph ph-bell-simple" style="font-size: 25px"></i>
                    <div v-show="false" class=" absolute rounded-full bg-yellow-400 top-1.5 min-w-5 h-5 left-6 px-1 flex items-center justify-center">
                        <span class="text-xs text-gray-900">8</span>
                    </div>
                </button>
            </div>
            <div class="relative h-full flex flex-col justify-center hover:bg-gray-300/50 -mr-2">
                <button ref="dropdownRef" @click="showDropdown=!showDropdown" class="text-left h-full w-full px-3.5">
                    <div class="font-semibold uppercase">{{ store.user?.name }}</div>
                    <div class="text-xs font-light">NAMA PENGGUNA</div>
                </button>
                <ul v-show="showDropdown" class="absolute w-52 z-40 top-14 mt-2.5 bg-white text-gray-600 rounded border border-gray-300 right-0 py-1.5 shadow-lg">
                    <div class="absolute h-3 w-3 border border-b-0 border-gray-300 border-r-0 bg-white right-4 rotate-45" style=" top: -7px"></div>
                    <li class=" items-center space-x-1.5 text-left border-b border-gray-300 ">
                        <div class="p-3.5 text-center flex flex-col items-center justify-center space-y-3">
                            <div class="h-11 w-11 rounded-full bg-gray-300 overflow-hidden">
                                <img :src="store.logo" alt="">
                            </div>
                            <div class="uppercase text-base font-semibold">{{ store.unorName }}</div>
                        </div>
                    </li>
                    <li @click="router.push('/profile')" class=" py-2.5 hover:bg-gray-300/50 flex items-center space-x-1.5 text-left px-3 cursor-pointer">
                        <i class="ph ph-user text-lg"></i><span>Profil pegngguna</span>
                    </li>
                    <li @click="router.push('/notifications')" class=" py-2.5 hover:bg-gray-300/50 flex items-center space-x-1.5 text-left px-3 cursor-pointer">
                        <i class="ph ph-bell-ringing text-lg"></i><span>Pusat Notifikasi</span>
                    </li>
                    <li @click="signout"  class=" py-2.5 hover:bg-gray-300/50 flex items-center space-x-1.5 text-left px-3 cursor-pointer">
                        <i class="ph ph-power text-lg"></i><span>Keluar</span>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, onUnmounted, ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

    const store = useAuthStore()
    const router = useRouter()

    const showDropdown = ref(false)
    const dropdownRef = ref(null)
    const closeDropDown = (e) => {
        if(dropdownRef.value && !dropdownRef.value.contains(e.target)) {
            showDropdown.value = false
        }
    }

    const signout = () => {
        store.logout()
        showDropdown.value = false 
        router.push('/login')   
    }


    onMounted(() => {
        document.addEventListener('click', closeDropDown)
    })

    onBeforeUnmount(() => {
        document.removeEventListener('click', closeDropDown)
    })


    
</script>