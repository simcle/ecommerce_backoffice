<template>
    <div class="p-5 relative h-full">
        <div class="text-base font-semibold mb-5">{{ title }}</div>
        <div class="flex items-start space-x-5">
            <div class=" w-48">
                <image-uploader :uploadHandler="uploadCategoryImage" :deleteHandler="deleteCategoryImage" v-model="form.logo"/>
            </div>
            <div class="flex-1">
                <form @submit.prevent="handleSubmit">
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-medium">Nama kategori</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div class="mt-1.5">
                            <input v-model="form.name" @keydown="errorName = ''" name="category_name" type="text" :class="{'border-red-500!':errorName}" class="form-input" autocomplete="off">
                        </div>
                        <span class="text-xs text-red-500">{{ errorName }}</span>
                    </div>
                    <div class="mb-5">
                        <div class="flex items-center mb-1.5">
                            <span class="font-medium">Nama kategori</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div class="mt-1.5">
                            <textarea v-model="form.description" name="category_description" class="w-full border border-gray-300 rounded p-3 focus:border-teal-500 focus:outline-none hover:border-teal-500"></textarea>
                        </div>
                    </div>
                    <div class="flex justify-end">
                        <div class="flex space-x-1.5">
                            <button @click="$emit('cancel')" type="button" class="bg-white border border-gray-300 px-3 h-8 rounded hover:bg-gray-100 transition">Batal</button>
                            <button class="bg-blue-500 text-blue-50 px-3 h-8 rounded hover:bg-blue-600 transition">{{ buttonLable }}</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
        <div v-if="isLoading" class="absolute inset-0 bg-gray-500/10 flex items-center justify-center">
            <div class="loader"></div>
        </div>
    </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue';
import ImageUploader from './ImageUploader.vue'
import * as CategoryAPI from '../api/category.api'
import { uploadCategoryImage, deleteCategoryImage } from '../api/upload.api';
import { useToastStore } from '../stores/toast';


    const toast = useToastStore()

    const props = defineProps({
        mode: {
            type: String,
            default: 'create-root'
        },
        category: {
            type: Object,
            default: null
        },
        parentId: {
            type: String,
            default: ''
        }
    })

    const emit = defineEmits(['saved', 'cancel'])

    const isLoading = ref(false)
    const form = reactive({
        name: '',
        description: '',
        logo: null
    })

    const resetForm = () => {
        form.name = ''
        form.description = ''
        form.logo = null
    }

    // Sync ketika edit
    watch(() => props.category, (val) => {
        if(val) {
            form.name = val.name,
            form.description = val.description,
            form.logo = val.logo || null
        } else {
            resetForm()
        }
    }, {immediate: true})

    const title = computed(() => {
        if(props.mode === 'edit') return 'Edit kategori'
        if(props.mode === 'create-child') return 'Tambah subkategori'
        return 'Tambah kategori'
    })

    const buttonLable = computed(() => {
        return props.mode === 'edit' ? 'Update' : 'Simpan'
    })
    const errorName = ref('')

    const handleSubmit = async () => {
        if(!form.name) {
            errorName.value = 'Nama ketegori wajib diisi'
            return
        }
        isLoading.value = true
        try {
            if(props.mode === 'edit') {
                await CategoryAPI.updateCategory(props.category._id, form)
                toast.showToast('Kategori berhasil diperbarui')
            } else {
                await CategoryAPI.createCategory({
                    ...form,
                    parentId: props.mode === 'create-child' ? props.parentId : null
                })
                toast.showToast('Kategori baru berhasil disimpan')
            }
            emit('saved')
            resetForm()
        } catch (error) {
            console.log(error)
        } finally {
            isLoading.value = false
        }
    }
</script>