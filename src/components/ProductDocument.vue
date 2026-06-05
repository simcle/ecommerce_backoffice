<template>
    <div>
        <div class="flex items-center justify-between">
            <div class="text-lg font-medium">Dokumen File</div>
            <div class="flex items-center">
                <label class="relative inline-flex items-center cursor-pointer">
                    <input
                        v-model="enabled"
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
        <div v-if="enabled" class="mt-1.5">
            <div class="mb-3.5 text-gray-400">
               Upload dokumen file seperti data sheet, manual instalasi dll
            </div>
            <div>

                 <div
                    v-for="(doc,index) in documents"
                    :key="index"
                    class="flex items-center gap-3 mb-3 border border-gray-300 p-3 rounded"
                >

                    <div class="flex-1">

                        <input
                            v-model="doc.name"
                            type="text"
                            placeholder="Nama dokumen (contoh: Datasheet)"
                            class="form-input"
                            :class="{'border-red-500!': doc.error}"
                            @blur="validateName(doc)"
                        />

                        <div class="text-xs text-gray-400 mt-3">
                            File: {{ doc.url }}
                        </div>

                    </div>

                    <button
                        @click="remove(index)"
                         class="flex mt-1 items-center hover:bg-red-500 hover:text-red-50 px-1 py-1 rounded disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed!"
                    >
                        <i class="ph ph-trash text-lg"></i>
                    </button>

                </div>

                <div class="mt-4">

                    <input
                        type="file"
                        ref="fileInput"
                        class="hidden"
                        multiple
                        accept=".pdf,.doc,.docx,.xls,.xlsx"
                        @change="handleUpload"
                    />

                    <button
                        @click="openFilePicker"
                        class="px-3 py-1.5 text-sm bg-gray-100 rounded hover:bg-gray-200"
                    >
                        Upload File
                    </button>

                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import * as UploadAPI from '../api/upload.api'

    const props = defineProps({
        modelValue: {
            type: Array,
            default: () => []
        },
        enabled: {
            type: Boolean,
            default: false
        }
    })

    const emit = defineEmits([
        'update:modelValue',
        'update:enabled'
    ])

    const documents = computed({
        get: () => props.modelValue,
        set: (val) => emit('update:modelValue', val)
    })

    const enabled = computed({
        get: () => props.enabled,
        set: (val) => emit('update:enabled', val)
    })

    const fileInput = ref(null)

    const openFilePicker = () => {
        fileInput.value.click()
    }

    const handleUpload = async (e) => {

        const files = Array.from(e.target.files)

        for (const file of files) {
            try {
                const res = await UploadAPI.uploadProductDocument(file)
                documents.value.push({
                    name: "",
                    url: res,
                    error: ""
                })
            } catch (error) {
                
            }
        }
        

        e.target.value = null
    }

    const remove = async (index) => {
        const uri = documents.value[index].url
        await UploadAPI.deleteProductDocument(uri)

        documents.value.splice(index,1)
    }

    const validateName = (doc) => {

        if (!doc.name || !doc.name.trim()) {
            doc.error = "Nama dokumen wajib diisi"
            return false
        }

        doc.error = ""
        return true
    }

    const validateDocuments = () => {

        let valid = true

        documents.value.forEach(doc => {

            if (!doc.name || !doc.name.trim()) {
                doc.error = "Nama dokumen wajib diisi"
                valid = false
            } else {
                doc.error = ""
            }

        })

        return valid
    }

    defineExpose({
        validateDocuments
    })


</script>
