<template>

    <div class="relative group border overflow-hidden border-dashed rounded aspect-square flex items-center justify-center cursor-pointer"
        :class="previewUrl ? 'border-transparent' : error ? 'border-red-500 hover:border-red-500':'border-gray-300 hover:border-teal-500'">

        <!-- FILE INPUT -->
        <input
            ref="fileInput"
            type="file"
            accept="image/*"
            class="absolute inset-0 opacity-0 cursor-pointer hidden"
            @change="onFileChange"
        />

        <!-- EMPTY STATE -->
        <div v-if="!previewUrl" @click="openFileDialog" class="text-center h-full w-full flex flex-col items-center justify-center text-gray-400 group-hover:text-gray-700 cursor-pointer">
            <i class="ph ph-upload-simple text-lg"></i>
            <div class="text-sm">{{ label }}</div>
        </div>
        <!-- PREVIEW -->
        <img
            v-else
            :src="previewUrl"
            class="absolute inset-0 w-full h-full object-cover rounded border border-gray-300"
        />

        <!-- ACTIONS -->
        <div
            v-if="previewUrl"
            class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5"
        >
            <button
                type="button"
                class="px-3 py-1 bg-white text-xs rounded"
                @click.stop="openCropper"
            >
                Edit
            </button>

            <button
                type="button"
                class="px-3 py-1 bg-red-500 text-white text-xs rounded"
                @click.stop="removeImage"
            >
                Hapus
            </button>
        </div>
        <div v-if="disabled" class="absolute inset-0 bg-gray-100 cursor-not-allowed!">

        </div>
        <div v-if="isLoading"
            class="absolute inset-0 bg-white/70 flex items-center justify-center z-10">
            <div class="animate-spin h-6 w-6 border-2 border-teal-500 border-t-transparent rounded-full"></div>
        </div>

    </div>
    <!-- CROPPER MODAL -->
    <ImageCropper
        v-if="showCropper"
        :open="showCropper"
        :image="previewUrl"
        @close="showCropper = false"
        @crop="onCropDone"
    />
</template>

<script setup>
import { ref, watch } from 'vue'
import ImageCropper from './ImageCropper.vue'


const props = defineProps({
  modelValue: {
    type: [File, Blob, String, null],
    default: null
  },
  uploadHandler: {
    type: Function,
    required: true
  },
  deleteHandler: {
    type: Function,
    required: true
  },
  label: {
    type: String,
    default: 'Unggah gambar'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'remove'])

const fileInput = ref(null)
const previewUrl = ref(null)
const showCropper = ref(false)
const isLoading = ref(false)

// sync dari parent (edit mode)
watch(
    () => props.modelValue,
    (val) => {
        if(!val) {
            previewUrl.value = null
            return
        }
        if(typeof val === 'string') {
            if (val.startsWith('http')) {
                previewUrl.value = val
            } else {
                previewUrl.value = import.meta.env.VITE_ASSET_URI + val
            }
        }
    },
    { immediate: true }
)

const openFileDialog = () => {
    if(props.disabled || isLoading.value) return
    fileInput.value?.click()
}


const uploadFile = async (file) => {
  try {
    isLoading.value = true

    const oldUrl = props.modelValue
    const url = await props.uploadHandler(file)

    // preview image
    previewUrl.value = import.meta.env.VITE_ASSET_URI + url
    emit('update:modelValue', url)
    if (oldUrl && props.deleteHandler) {
        await props.deleteHandler(oldUrl)
    }

  } catch (err) {
    alert('Upload gagal')
    previewUrl.value = null
  } finally {
    isLoading.value = false
  }
}

const onFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
        alert('File harus berupa gambar')
        return
    }

    if (file.size > 5 * 1024 * 1024) {
        alert('Maksimal ukuran 5MB')
        return
    }

    await uploadFile(file)
    e.target.value = ''
}

const openCropper = () => {
    if(props.disabled || isLoading.value) return
    showCropper.value = true
}

const onCropDone = async (blob) => {
    showCropper.value = false
    const file = new File(
        [blob],
        `product-${Date.now()}.jpeg`,
        { type: blob.type || 'image/jpeg' }
    )
    await uploadFile(file)
}

const removeImage = async () => {
    if(props.disabled || isLoading.value) return
    isLoading.value = true
    
    if (props.modelValue && props.deleteHandler) {
        await props.deleteHandler(props.modelValue)
    }
    
    previewUrl.value = null
    emit('update:modelValue', null)
    emit('remove')
    isLoading.value = false
}
</script>