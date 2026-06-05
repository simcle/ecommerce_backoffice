<template>
    <div>
        <div class="flex items-center justify-between">
            <div class="text-lg font-medium">Spesifikasi</div>
            <div class="flex items-center">
                <label class="relative inline-flex items-center cursor-pointer">
                    <input
                        v-model="show"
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

        <div v-if="show" class="mt-1.5 w-full rounded overflow-hidden">
            <div class="mb-3.5 text-gray-400">
                Tambah informasi spesifikasi produk misalnya material, fungsi dll.
            </div>
            <table class="w-full border-b border-gray-300 mb-3">
                <thead>
                    <tr>
                        <th class="px-3 py-2 bg-gray-100 w-72">Nama Atribut</th>
                        <th class="px-3 py-2 bg-gray-100">Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr 
                        v-for="(spec, index) in specifications"
                        :key="index"
                    >
                        <td class="p-3">
                            <input
                                v-model="spec.name" 
                                type="text" 
                                class="form-input"
                                autocomplete="off"
                                placeholder="Contoh: Material"
                            >
                        </td>
                        <td class="p-3">
                            <div class="flex items-center space-x-3">
                                <input
                                    v-model="spec.value" 
                                    type="text" 
                                    class="form-input"
                                    placeholder="Contoh: Plastik"
                                    autocomplete="off"
                                >
                                <button
                                    @click="removeRow(index)"
                                    class="flex mt-1 items-center hover:bg-red-500 hover:text-red-50 px-1 py-1 rounded disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed!"
                                    :disabled="specifications.length <= 1"
                                >
                                    <i class="ph ph-trash text-base"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
            <button  @click="addRow" class="flex items-center text-teal-500 hover:text-teal-600 space-x-1.5"><i class="ph ph-plus"></i> <span>Tambah Attribut</span></button>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';


    const props = defineProps({
        modelValue: {
            type: Array,
            default:() => []
        },
        enabled: Boolean
    })

    const emit = defineEmits(['update:modelValue', 'update:enabled'])

    const specifications = computed({
        get: () => props.modelValue,
        set: (val) => emit('update:modelValue', val)
    })

    const show = computed({
        get: () => props.enabled,
        set: (val) => emit("update:enabled", val)
    })

    const addRow = () => {
        specifications.value.push({
            name: "",
            value: ""
        })
    }

    const removeRow = (index) => {
        specifications.value.splice(index, 1)
    }

    watch(show, (val) => {

    if (val) {
        if (!specifications.value.length) {
        specifications.value.push({
            name: "",
            value: ""
        })
        }
    } else {

        const allEmpty = specifications.value.every(
            s => !s.name?.trim() && !s.value?.trim()
        )

        if (allEmpty) {
            specifications.value = []
        }

    }

    })
    
</script>