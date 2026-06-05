import { createWebHistory, createRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: () => import('../view/dashboard/dashboard.vue'),
        meta: {
            auth: true
        }
    },
    {
        path: '/orders',
        component: () => import('../view/orders/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Pesanan',
                component: () => import('../view/orders/orders.vue'),
                meta: {
                    auth: true
                }
            }
        ]
    },
    {
        path: '/products',
        component: () => import('../view/products/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Produk',
                component: () => import('../view/products/product.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: 'create',
                name: 'Tambah produk',
                component: () => import('../view/products/create.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: ':id/edit',
                name: 'Edit produk',
                component: () => import('../view/products/edit.vue'),
                meta: {
                    auth: true
                }
            }
        ]
    },
    {
        path: '/categories',
        name: 'Kategori',
        component: () => import('../view/categories/category.vue'),
        meta: {
            auth: true
        }
    },
    {
        path: '/brands',
        name: 'Merk',
        component: () => import('../view/brand/brand.vue'),
        meta: {
            auth: true
        }
    },
    {
        path: '/store',
        component: () => import('../view/shop/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Toko',
                component: () => import('../view/shop/store.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: 'banner',
                name: 'Herro Banner',
                component: () => import('../view/shop/banner.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: 'social-media',
                name: 'Sosial Media',
                component: () => import('../view/shop/socialMedia.vue')
            }
        ]
    },
    {
        path: '/pages',
        component: () => import('../view/pages/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Halaman',
                component: () => import('../view/pages/pages.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: 'create',
                name: 'Tambah halaman',
                component: () => import('../view/pages/create.vue'),
                meta: {
                    auth: true
                }
            },
            {
                path: ':id/edit',
                name: 'Edit halaman',
                component: () => import('../view/pages/edit.vue'),
                meta: {
                    auth: true
                }
            }
        ]
    },
    {
        path: '/couriers',
        component: () => import('../view/couriers/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Kurir',
                component: () => import('../view/couriers/couriers.vue'),
                meta: {
                    auth: true
                }
            }
        ]
    },
    {
        path: '/profile',
        component: () => import('../view/user/index.vue'),
        meta: {
            auth: true
        },
        children: [
            {
                path: '',
                name: 'Profile',
                component: () => import('../view/user/profile.vue'),
                meta: {
                    auth: true
                }
            }
        ]
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../view/auth/login.vue')
    }
]

const router = createRouter({
    scrollBehavior() {
        return  document.querySelector('.content-inner').scrollTo({top: 0, behavior: 'smooth'})
    },
    linkActiveClass: 'active',
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    const store = useAuthStore()
    if(to.meta.auth && !store.isAuth || to.meta.auth && !store.isAuth && !to.path === '/register') {
        next('/login')
    } else if (to.path === '/login' && store.isAuth || to.path === '/register' && store.isAuth) {
        next('/')
    } else {
        next()
    }
})

export default router