<template>
    <!-- Sidebar -->
    <sidebar v-if="auth.isAuth" />
    <div class="content-wrapper">
        <!-- Navbar -->
        <navbar v-if="auth.isAuth" />
        
        <div class="content-inner">
			<router-view v-slot="{ Component }">
				<transition name="fade" mode="out-in">
					<component :is="Component" />
				</transition>
			</router-view>
		</div>

        <!-- toast -->
        <toast />
    </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';
import Toast from './components/Toast.vue'

import { useAuthStore } from './stores/auth';
import { onMounted } from 'vue';

    const auth = useAuthStore()
    
    onMounted(() => {
        if(auth.token && !auth.user) {
            auth.fetchMe()
        }
    })
</script>