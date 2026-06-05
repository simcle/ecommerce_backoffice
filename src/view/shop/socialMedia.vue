<template>
    <div class="bg-white p-5">
        <div class="text-lg mb-5">Daftar Sosial Media</div>
        <div class="w-full rounded overflow-hidden">
            <table class="w-full">
                <thead>
                    <tr>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium w-[30%]">Sosial Media</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Link / Url</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Type</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium">Status</th>
                        <th class=" bg-gray-200 py-2.5 text-sm px-3 font-medium w-[7%]">Tindakan</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                    <tr v-for="media in socialMedias" :key="media._id">
                        <td class="p-3">
                            <div class="flex items-center space-x-1.5">
                                <i :class="`ph ${media.icon} text-lg`"></i>
                                <div>{{ media.name }}</div>
                            </div>
                        </td>
                        <td class="p-3">
                            {{ media.url }}
                        </td>
                        <td class="p-3">
                            {{ media.type }}
                        </td>
                        <td class="p-3">
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input
                                    v-model="media.isActive"
                                    type="checkbox"
                                    class="sr-only peer"
                                    @change="handleToggle(media)"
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
                            <div class="flex items-center justify-center">
                                <button @click="onEdit(media)" class="h-6 w-6 rounded bg-gray-200 flex items-center justify-center">
                                    <i class="ph ph-note-pencil text-lg hover:bg-gray-300"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <modal-slider :show="showModalEdit">
            <div class="relative w-screen max-w-lg">
                <form @submit.prevent="handleSubmit" class="h-screen">
                    <div class="bg-white h-full flex flex-col">
                        <div class="px-5 py-3 bg-gray-100 text-sm font-semibold flex items-center">
                            <div class="uppercase">Edit sosial media</div>
                        </div>
                        <div class="p-5 h-full">
                            <div class="mb-5 flex items-start space-x-1.5">
                                <i :class="`ph ${selectedEdit?.icon} text-3xl`"></i>
                                <div class="text-base font-medium">{{ selectedEdit?.name }}</div>
                            </div>
                            <div class="mb-5">
                                <div class="flex items-center mb-1.5">
                                    <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                                    <span class="font-medium">Link / URL</span>
                                    <i class="ph ph-question text-base ml-1.5"></i>
                                </div>
                                <input 
                                    v-model="form.url" 
                                    type="text" 
                                    name="link" 
                                    class="form-input"
                                    :class="{'border-red-500! hover:border-red-500!':errorUrl}"
                                    @input="errorUrl=''"
                                    autocomplete="off"
                                >
                                <span class="text-red-500 text-xs">{{ errorUrl }}</span>
                            </div>
                            <div>
                                <div class="flex items-center mb-1.5">
                                    <span class="font-medium">Status</span>
                                    <i class="ph ph-question text-base ml-1.5"></i>
                                </div>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input
                                        v-model="form.isActive"
                                        type="checkbox"
                                        class="sr-only peer"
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
                        <div class="bg-gray-100 border-t border-gray-300 clas-w-full px-3.5 py-2.5 space-x-1.5 flex items-center justify-end">
                            <button @click="onCancel" type="button" class="h-9 px-3 border border-gray-300 rounded bg-white hover:bg-gray-100" :class="{'bg-gray-50! cursor-not-allowed!':isLoading}">Batal</button>
                            <button type="submit" class="h-9 px-3 border border-gray-300 rounded bg-teal-500 text-teal-50 hover:bg-teal-600 relative flex items-center justify-center" :class="{'bg-teal-400! cursor-not-allowed!':isLoading}" :disabled="isLoading">
                                Simpan
                                <div v-if="isLoading" class="absolute bg-teal-400 h-full w-full rounded flex items-center justify-center">
                                    <svg class="size-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                </div>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </modal-slider>
    </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import * as SocialMediaAPI from '../../api/socialMedia.api'
import ModalSlider from '../../components/ModalSlider.vue';
import { useToastStore } from '../../stores/toast';

    const toast = useToastStore()

    const socialMedias = ref([])
    const selectedEdit = ref(null)
    const showModalEdit = ref(false)
    const isLoading = ref(false)

    const form = reactive({
        url: '',
        isActive: null
    })
    const errorUrl = ref('')

    const getData = async () => {
        socialMedias.value = await SocialMediaAPI.getSocialMedia()
    }
    const handleToggle = async (media) => {
        const isActive = media.isActive
        await SocialMediaAPI.updateSocialMedia(media._id, {
            isActive: isActive
        })
        
        if (isActive) {
            toast.showToast('Sosial media berhasil di publish')
        } else {
            toast.showToast('Sosial media dinonatifkan')
        }

    }
    const onEdit = (val) => {
        selectedEdit.value = val
        showModalEdit.value = true
        form.url = val.url
        form.isActive = val.isActive
    }

    const onCancel = () => {
        selectedEdit.value = null
        showModalEdit.value = false
    }

    const handleSubmit = async () => {
        errorUrl.value = ''
        if(!form.url.trim()) {
            errorUrl.value = 'URL wajib diisi'
            return
        }
        isLoading.value = true
        await SocialMediaAPI.updateSocialMedia(selectedEdit.value._id, form)
        toast.showToast('Sosial media berhasil diperbarui')
        isLoading.value = false
        getData()
        selectedEdit.value = ''
        form.url = ''
        form.isActive = null
        showModalEdit.value = false
    }

    onMounted(getData)
</script>