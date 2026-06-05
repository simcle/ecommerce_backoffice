<template>
    <aside 
        :class="isCollapsed ? 'w-16': 'w-64'"
        class="h-screen bg-slate-900 text-slate-50 transition-all duration-300 flex flex-col"
    >
        <div class="flex items-center justify-between border-b bg-slate-950 border-slate-800 h-14 px-5">
            <div v-if="!isCollapsed" class=" text-nowrap text-lg font-semibold">My APP</div>
            <button 
                @click="toggleSidebar"
                class="flex items-center justify-center cursor-pointer p-0.5"
            >   
                <i v-if="!isCollapsed" class="ph ph-caret-double-left text-base"></i>
                <i v-else class="ph ph-list text-base"></i>
            </button>
        </div>
        <div class="h-full text-slate-100">
            <ul>
                <li class="h-5 mt-5 text-slate-400 px-5 text-[0.7rem] flex items-center">
                    <span v-if="!isCollapsed" class="">RINGKASAN</span>
                    <span v-else class="flex items-center pl-0.5"><i class="ph ph-dots-three text-base"></i></span>
                </li>
                <li class="relative flex items-center group w-full">
                    <router-link to="/" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-house text-orange-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed">Beranda</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16  ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div>Beranda</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/orders" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-clipboard-text text-green-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed">Pesanan</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Pesanan</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
            
                <li class="h-5 mt-5 text-slate-400 px-5 text-[0.7rem] flex items-center">
                    <span v-if="!isCollapsed" class=" text-nowrap">BASIS DATA</span>
                    <span v-else class="flex items-center pl-0.5"><i class="ph ph-dots-three text-base"></i></span>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/products" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-package text-blue-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed">Produk</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Produk</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/categories" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-tree-view text-rose-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed">Kategori</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Kategori</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/brands" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-bookmarks text-yellow-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed">Merk</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Merk</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                
                <li class="h-5 mt-5 text-slate-400 px-5 text-[0.7rem] flex items-center">
                    <span v-if="!isCollapsed" class=" text-nowrap">PENGATURAN</span>
                    <span v-else class="flex items-center pl-0.5"><i class="ph ph-dots-three text-base"></i></span>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/store" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-storefront text-cyan-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed" class=" text-nowrap">Display toko</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Display toko</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/pages" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-file text-lime-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed" class=" text-nowrap">Halaman</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Halaman</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                <li class="relative flex items-center group">
                    <router-link to="/couriers" class="h-10 hover:bg-gray-800 flex items-center nav">
                        <div class="flex items-center space-x-3 pl-4">
                            <i class="ph ph-truck text-indigo-300 text-base pl-0.5"></i>
                            <div v-if="!isCollapsed" class=" text-nowrap">Pengiriman</div>
                        </div>
                    </router-link>
                    <div v-if="isCollapsed" class="absolute transition-all duration-300 left-16 ml-1 z-10 opacity-0 group-hover:opacity-100">
                       <div class="bg-slate-950 py-1 px-2 rounded relative flex items-center">
                            <div class=" whitespace-nowrap">Pengiriman</div>
                            <div class="absolute bg-slate-950 h-2 w-2 rotate-45 -left-1"></div>
                       </div>
                    </div>
                </li>
                
            </ul>
        </div>
    </aside>
</template>

<script setup>
import { ref } from 'vue';

    const isCollapsed = ref(false)

    const toggleSidebar = () => {
        isCollapsed.value = !isCollapsed.value
    }

</script>


