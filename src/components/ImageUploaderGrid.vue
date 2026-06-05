<template>
    <div class=" grid grid-cols-6 grid-rows-2 gap-3">
        <div class=" col-span-2 row-span-2 ">
            <ImageUploader 
                :model-value="images[0].url"
                :upload-handler="uploadProductImage"
                :delete-handler="deleteProductImage"
                label="Unggah gambar utama"
                @update:modelValue="url => onImageChange(0, url)"
                @remove="onRemove(0)"
                :error="error"
            />
            <span class="text-xs text-red-500">{{ error }}</span>
        </div>
        <div
            v-for="(img, index) in images.slice(1)" :key="img.id" 
            class="col-span-1">
            <image-uploader 
                :model-value="images[index + 1].url"
                :upload-handler="uploadProductImage"
                :delete-handler="deleteProductImage"
                @update:modelValue="url => onImageChange(index+1, url)"
                @remove="onRemove(index + 1)"
                :disabled="isDisabled(index+1)" 
            />
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import ImageUploader from './ImageUploader.vue'
import { uploadProductImage, deleteProductImage } from '../api/upload.api';
// FUNGSI UNTUK GAMBAR
const props = defineProps({
    modelValue: {
        type: Array,
        default: () => []
    },
    error: {type: String, default: ''}
})

const emit = defineEmits(['update:modelValue']);

const images = ref(
    Array.from({length: 9}, (_, i) => ({
        id: i === 0 ? 'primary': String(i),
        url: null
    }))
)

// SYNC EDIT MODE
watch(
    () => props.modelValue,
    (val) => {
        images.value.forEach((img, i) => {
            img.url = val?.[i] || null
        })
    },
    {immediate: true}
)

// DISABLE SLOT BERURUTAN
const isDisabled = (index) => {
    if(index === 0) return false
    return !images.value[index -1].url
}

// UPDATE IMAGE
const onImageChange = (index, url) => {
    images.value[index].url = url
}

// SHIFT LOGIC
const shiftImages = (startIndex) => {
    for (let i = startIndex; i < images.value.length -1; i++) {
        images.value[i].url = images.value[i + 1].url
    }

    images.value[images.value.length - 1].url = null
}

const onRemove = (index) => {
    shiftImages(index)
}

// EMIT KE PARENT
watch(
    images,
    (val) => {
        const urls = val
            .filter(img => img.url)
            .map(img => img.url)
        
        emit('update:modelValue', urls)
    },
    {deep: true}
)
</script>