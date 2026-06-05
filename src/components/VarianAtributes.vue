<template>
    <div>
        <draggable
            v-model="localAttributes"
            item-key="id"
            handle=".drag-attribute"
            animation="300"
            ghost-class="ghost"
            @end="updateOrder"
        >
            <template #item="{element: attr, index}">
                <div 
                    :key="attr.id"
                    class="bg-gray-100 p-3 rounded mb-3">
                    <div class="flex items-center justify-between mb-5">
                        <div class=" flex items-center space-x-3">
                            <button  class=" drag-attribute flex items-center cursor-move!"><i class="ph ph-dots-six-vertical text-lg"></i></button>
                            <span class="font-medium">Varian</span>
                            <div class="border-r border-gray-300 h-4"></div>
                        </div>
                        <div>
                            <button
                                @click="removeAttribute(index)" 
                                class="flex items-center hover:bg-red-500 hover:text-red-50 px-1 py-1 rounded disabled:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed!"
                                :disabled="localAttributes.length <= 1"
                            >
                                <i class="ph ph-trash text-base"></i>
                            </button>
                        </div>
                    </div>
                    <div class="pl-7">
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-light">Nama varian</span>
                            <i class="ph ph-question text-base ml-1.5"></i>
                        </div>
                        <div class="mb-5">
                            <select-box 
                                v-model="attr.name"
                                :items="variants"
                                :search-box="false"
                                @close="onAddVariant=false"
                                @on-select="validateAttributes"
                                :error="attr.error"
                            >
                                <div class=" p-3 bg-gray-50 border-t border-gray-300 ">
                                    <button v-show="!onAddVariant"  @click="onAddVariant = !onAddVariant" type="button" class="h-full hover:text-teal-500">+ Tambah baru</button>
                                    <div v-show="onAddVariant" class="flex items-center space-x-3">
                                        <input v-model="varianName" type="text" name="" id="" class="form-input">
                                        <button @click="addVariant" class="h-8 px-3 bg-teal-500 rounded text-teal-50 disabled:bg-teal-500/30 disabled:cursor-not-allowed!" :disabled="!varianName">Tambah</button>
                                    </div>
                                </div>
                            </select-box>
                            <span class="text-red-500 text-xs">{{ attr.error }}</span>
                        </div>
        
                        <div class="flex items-center mb-1.5">
                            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                            <span class="font-light">Opsi</span>
                        </div>

                        <!-- OPSI / VALUES -->
                        <draggable 
                            v-model="attr.values"
                            item-key="id"
                            handle=".drag-value"
                            animation="100"
                            ghost-class="ghost"
                            :move="(evt) => chekMove(evt, attr)"
                            @end="updateOrder"
                        >
                            <template #item="{element: val, index: vIndex}">
                                <div class="flex items-start space-x-1.5 mb-1.5">
                                        
                                    <button v-if="attr.values.length > 1" 
                                        class="flex mt-1.5 items-center "
                                        :class="[attr.values.length === vIndex+1 && !val.value ? 'opacity-0 cursor-default!':'drag-value cursor-move!']"
                                        >
                                        <i class="ph ph-dots-six-vertical text-lg"></i>
                                    </button>
                                  
                                    <div class="w-full">
                                        <input 
                                            v-model="val.value"
                                            @blur="validateValue(attr)"
                                            type="text" class="form-input"
                                            :class="{'border-red-500!':val.error}"
                                        >
                                        <span class="text-red-500 text-xs">{{ val.error }}</span>
                                    </div>
                                    
                                    <!-- remove value -->
                                    <div>
                                        <button 
                                            @click="removeValue(index, vIndex)" 
                                            class="flex mt-1 items-center hover:bg-red-500 hover:text-red-50 px-1 py-1 rounded disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                                            :disabled="attr.values.length <= 1"
                                        >
                                        <i class="ph ph-trash text-base"></i>
                                    </button>
                                    </div>
                                </div>
                            </template>
                        </draggable> 
                        <!-- add value -->
                        <div 
                            class="mt-2"
                            :class="{'pl-6': attr.values.length > 1}"
                            >
                            <button  @click="addValue(index)" class="h-7 hover:text-blue-500 rounded text-xs">+ Tambah opsi</button>
                        </div>
                    </div>
                </div>
            </template>
        </draggable>

        <!-- Tambah Variant -->
        <div class="mt-1.5">
            <button v-if="localAttributes.length <= 2" @click="addAttribute" class="flex items-center space-x-1.5 text-teal-500 hover:text-teal-600">
                <i class="ph ph-plus"></i>
                <span>Tambah varian</span>
            </button>
        </div>
    </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import draggable from 'vuedraggable';
import SelectBox from './SelectBox.vue';

    const props = defineProps({
        modelValue: {
            type: Array,
            default: () => []
        }
    })

    const emit = defineEmits(['update:modelValue'])


    const varianName = ref('')
    const variants = ref([
        {_id: 'Warna', name: 'Warna'},
        {_id: 'Ukuran', name: 'Ukuran'}
    ])

    const onAddVariant = ref(false)
    const addVariant = () => {
        variants.value.push({_id: varianName.value, name: varianName.value})
        onAddVariant.value = false
        varianName.value = ''
    }

    const localAttributes = computed({
        get() {
            return props.modelValue?.length 
            ? props.modelValue
            : [
                {
                    id: crypto.randomUUID(),
                    name: '',
                    order: 0,
                    error: '',
                    values: [
                        {
                            id: crypto.randomUUID(),
                            value: '',
                            order: 0,
                            error: ''
                        },
                    
                    ]
                }
            ]
        },
        set(val) {
            emit('update:modelValue', val)
        }
    })

    const addAttribute = () => {
        if(localAttributes.value.length >= 3) return
        
        localAttributes.value = [
            ...localAttributes.value,
            {
                id: crypto.randomUUID(),
                name: '',
                order: localAttributes.value.length,
                error: '',
                values: [
                    {
                        id: crypto.randomUUID(),
                        value: '',
                        order: 0,
                        error: ''
                    }
                ]
            }
        ]
       
    }
    const removeAttribute = (index) => {
        const copy = [...localAttributes.value]
        copy.splice(index, 1)
        localAttributes.value = copy
        updateOrder()
    }
    const validateAttributes = () => {
        const nameMap = {}

        localAttributes.value.forEach(attr => {
            attr.error = '' // reset dulu

            const name = attr.name?.trim().toLowerCase()

            // ❌ kosong
            if (!name) {
                attr.error = 'Nama varian wajib diisi'
            return
            }

            // ❌ duplikat
            if (nameMap[name]) {
                attr.error = 'Nama varian sudah digunakan'
                nameMap[name].error = 'Nama varian sudah digunakan'
            } else {
                nameMap[name] = attr
            }
        })
    }

    const addValue = (attrIndex) => {
        const values = localAttributes.value[attrIndex].values

        values.push({
            id: crypto.randomUUID(),
            value: '',
            order: values.length,
            error: ''
        })
    }

    const removeValue = (attrIndex, valueIndex) => {
        localAttributes.value[attrIndex].values.splice(valueIndex, 1)
        updateOrder()
    }

    const validateValue = (attr) => {
        const map = {}
        // reset semua error dulu
        attr.values.forEach(v => v.error = '')

        attr.values.forEach(v => {
            const val = v.value?.trim().toLowerCase()

            if (!val) {
                v.error = 'Opsi tidak boleh kosong'
            }

            if (map[val] && val) {
                v.error = 'Opsi ini sudah digunakan'
            } else {
                map[val] = v
            }
        })
    }

    const chekMove = (evt, attr) => {
        const dropIndex = evt.relatedContext.index
        const item = evt.relatedContext.element
        const lastIndex = attr.values.length - 1
        if(dropIndex === lastIndex && !item.value) {
            return false
        }
        return true
    }
    const updateOrder = () => {
        localAttributes.value.forEach((attr, index) => {
            attr.order = index
            
            attr.values.forEach((val, vIndex) => {
                val.order = vIndex
            })
        })
    }
</script>

<style>
    .ghost {
        opacity: 0.3;
    }
</style>