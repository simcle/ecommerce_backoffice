<template>
    <div class="overflow-y-scroll px-3 pt-3 pb-10 min-h-screen">
        <div class=" my-3 flex items-center justify-between">
            <div class="text-xl font-bold">
                Kelola Halaman
            </div>
            <div>
                <button @click="createPage" class="h-8 bg-teal-500 px-3 rounded text-teal-50 hover:bg-teal-600">Tambah halaman</button>
            </div>
        </div>

        <div class="bg-white flex flex-col space-y-3 rounded">
            <div class="w-full rounded overflow-hidden mb-3">
                <table class="w-full">
                    <thead>
                        <tr>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium w-[30%]">Judul</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Slug</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Type</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Status</th>
                            <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium w-[7%]">Tindakan</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        <tr v-for="page in pages" :key="page._id">
                            <td class="px-3 py-3">{{ page.title }}</td>
                            <td class="px-3 py-3">{{ page.slug }}</td>
                            <td class="px-3 py-3">{{ page.type }}</td>
                            <td class="px-3 py-3">
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input
                                        v-model="page.isPublished"
                                        type="checkbox"
                                        class="sr-only peer"
                                        @change="handleToggle(page)"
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
                            </td>
                            <td class="p-3 text-center">
                                <div class="flex items-center justify-center space-x-1.5">
                                    <button @click="editPage(page._id)" class="h-6 w-6 rounded bg-gray-200 flex items-center justify-center">
                                        <i class="ph ph-note-pencil text-lg hover:bg-gray-300"></i>
                                    </button>
                                    <button
                                        @click="onDelete(page._id)" 
                                        class="h-6 w-6 rounded flex text-gray-50 items-center justify-center"
                                        :class="[page.isSystem ? 'bg-red-200 cursor-not-allowed!':'bg-red-500 hover:bg-red-600']"
                                        :disabled="page.isSystem"
                                        >
                                        
                                        <i class="ph ph-trash text-lg"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <modal-center :show="showModalDelete">
            <div class=" w-96 p-5 bg-white rounded flex flex-col items-center justify-center">
                <div class="text-7xl"><i class="ph ph-question"></i></div>
                <div>Apakah anda yakin ingin menghapus halaman ini?</div>
                <div class="mt-5 space-x-1.5 flex">
                    <button @click="onCancelDeleate" class="bg-white border border-gray-300 rounded px-3 h-8">Batal</button>
                    <button @click="deletePage" 
                        class="bg-red-500 border w-24 border-red-500 text-red-50 rounded px-3 h-8 flex items-center justify-center"
                        :disabled="loadingDelete"
                    >
                    <span v-if="!loadingDelete">Ya, Hapus</span>
                    <span v-else class="flex items-center animate-spin text-lg"><i class="ph ph-spinner"></i></span>
                </button>
                </div>
            </div>
        </modal-center>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import * as PageAPI from '../../api/page.api'
import { onMounted, ref } from 'vue';
import ModalCenter from '../../components/ModalCenter.vue';
import { useToastStore } from '../../stores/toast';

    const router = useRouter()
    const toast = useToastStore()

    const pages = ref([])
    const isLoading = ref(false)
    const showModalDelete = ref(false)
    const selectedPageId = ref(null)
    const loadingDelete = ref(false)

    const createPage = () => {
        router.push('/pages/create')
    }
    
    const handleToggle = async (page) => {
        const isPublished = page.isPublished
        await PageAPI.updatePage(page._id, {
            isPublished: isPublished
        })

        if(isPublished) {
            toast.showToast('Halama berhasil di publish')
        } else {
            toast.showToast('Halaman dinonaktifkan')
        }
    }

    const editPage = (id) => {
        router.push(`/pages/${id}/edit`)
    }

    const deletePage = async (i) => {
        loadingDelete.value = true
        await PageAPI.deletePage(selectedPageId.value)
        loadingDelete.value = false
        showModalDelete.value = false
        getPages()
    }

    const onDelete = (id) => {
        selectedPageId.value = id
        showModalDelete.value = true
    }

    const onCancelDeleate = () => showModalDelete.value = false


    const getPages = async () => {
        isLoading.value = true
        pages.value = await PageAPI.getPges()
        isLoading.value = false
    }

    onMounted(getPages)

</script>