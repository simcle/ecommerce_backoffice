<template>
    <div>
        <div class="flex items-center">
            <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
            <span class="font-medium">Daftar varian</span>
        </div>

        <!-- Bulk apply -->
        <div class="my-3 bg-blue-50 border-gray-300 p-2.5 rounded">
            <div class="flex items-center gap-1.5">
                <template v-for="attr in validateAttributes" :key="attr.id">
                    <div class=" w-56">
                        <div class="w-full font-light text-xs mb-1">{{attr.name}}</div>
                        <select-box 
                            v-model="bulkFilter[attr.name]"
                            :items="makeSelectItems(attr.values)"
                            :searchBox="false" 
                        />
                    </div>
                </template>
                <div class=" flex-auto">
                    <div class="w-full font-light text-xs mb-1">Harga</div>
                    <autonumeric v-model="bulk.price" class="form-input" />
                </div>
                <div class=" flex-auto">
                    <div class="w-full font-light text-xs mb-1">Stok</div>
                    <autonumeric v-model="bulk.stock" :options="[{currencySymbol: ''}, {decimalPlaces: 0}, {digitGroupSeparator: ''}, {modifyValueOnWheel: false}, {emptyInputBehavior: 'null'}]" class="form-input" />
                </div>
                <div class=" flex-auto">
                    <div class="w-full font-light text-xs mb-1">Berat</div>
                    <autonumeric v-model="bulk.weight" :options="[{currencySymbol: ''}, {decimalPlaces: 0}, {digitGroupSeparator: ''}, {modifyValueOnWheel: false}, {emptyInputBehavior: 'null'}]" class="form-input" />
                </div>
                <div>
                    <div class="w-full font-light text-xs mb-1 opacity-0">Aksi</div>
                    <button @click="applyBulk" class="bg-gray-200 hover:bg-gray-300 rounded h-8 px-3">Terapkan</button>
                </div>
            </div>
        </div>

        <div  class="rounded-t overflow-hidden w-full">
            <div ref="tableContainer" @scroll="handleScroll" class=" w-auto overflow-x-auto hide-scrollbar relative">
                <table class=" min-w-225 border-b border-gray-300">
                    <thead>
                        <tr>
                            <th 
                                v-for="(attr, index) in validateAttributes" 
                                :key="attr.id" 
                                class="px-3 bg-gray-100 py-3 font-normal text-nowrap min-w-37.5"
                                :style="getStickyStyle(index)"
                                :class="{
                                    'sticky-shadow': isScrolled && index === validateAttributes.length - 1
                                }"
                            >
                                {{ attr.name }}
                            </th>
                            <th class="px-3 bg-gray-100 py-3 font-normal text-nowrap">
                                <div class="flex items-center">
                                    <span class="text-red-500 pt-1 mr-1.5">*</span>
                                    <span>Harga</span>
                                </div>
                            </th>
                            <th class="px-3 bg-gray-100 py-3 font-normal text-nowrap">
                                <div class="flex items-center">
                                    <span class="text-red-500 pt-1 mr-1.5">*</span>
                                    <span>Stok</span>
                                </div>
                            </th>
                            <th class="px-3 bg-gray-100 py-3 font-normal text-nowrap">
                                <div class="flex items-center">
                                    <span>Penjualan</span>
                                </div>
                            </th>
                            <th class="px-3 bg-gray-100 py-3 font-normal">
                                <div class="flex items-center">
                                    <span>SKU</span>
                                </div>
                            </th>
                            <th class="px-3 bg-gray-100 py-3 font-normal text-nowrap">
                                <div class="flex items-center">
                                    <span class="text-red-500 pt-1 mr-1.5">*</span>
                                    <span>Berat (gram)</span>
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody class=" divide-y divide-gray-300">
                        <tr v-for="row in rows" :key="row.key" class="divide-x divide-gray-300">
                           
                            <td 
                                v-for="(value, name, index) in row.combinations" 
                                :key="name"
                                class="px-3 py-3 bg-white align-top z-0"
                                :style="getStickyStyle(index)"
                                :class="{
                                        'sticky-shadow': isScrolled && index === validateAttributes.length - 1
                                    }"
                            >
                                <div  class="flex  space-x-3">
                                    <div v-if="index === 0" class=" h-16 w-16">
                                        <image-uploader :uploadHandler="uploadProductImage" :deleteHandler="deleteProductImage" :label="''" v-model="row.image" />
                                    </div>
                                    <div>{{ value }}</div>
                                </div>
                            </td>
                            <td class="px-3 py-3 align-top">
                                <div class=" min-w-36">
                                    <autonumeric v-model="row.price" class="form-input" :class="{'border-red-500!': row.errors.price}" />
                                </div>
                            </td>
                            <td class="px-3 py-3 align-top">
                                <div class=" min-w-28">
                                    <autonumeric v-model="row.stock" :options="[{currencySymbol: ''}, {decimalPlaces: 0}, {digitGroupSeparator: ''}, {modifyValueOnWheel: false}, {emptyInputBehavior: 'null'}]" class="form-input" :class="{'border-red-500!': row.errors.stock}" />
                                </div>
                            </td>
                            <td class="p-3 align-top">
                                <sale-setting v-model="row.sale" :uniqueKey="row.key" />
                            </td>
                            <td class="px-3 py-3 align-top">
                                <div class="min-w-28">
                                    <input v-model="row.sku" type="text" class="form-input">
                                </div>
                            </td>
                            
                            <td class="px-3 py-3 align-top">
                                <div class="min-w-28">
                                    <autonumeric v-model="row.weight" :options="[{currencySymbol: ''}, {decimalPlaces: 0}, {digitGroupSeparator: ''}, {modifyValueOnWheel: false}, {emptyInputBehavior: 'null'}]" class="form-input" :class="{'border-red-500!': row.errors.weight}" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue';
import ImageUploader from './ImageUploader.vue';
import Autonumeric from './Autonumeric.vue';
import SelectBox from './SelectBox.vue'
import SaleSetting from './SaleSetting.vue';
import { uploadProductImage, deleteProductImage } from '../api/upload.api';

const props = defineProps({
    attributes: {
        type: Array,
        required: true
    },
    modelValue: {
        type: Array,
        default: () => []
    }
})

const emit = defineEmits(['update:modelValue'])



// HELPER
// Filter hanya attribute valid
const validateAttributes = computed(() => {
    return props.attributes
        .filter(a => 
            a.name && 
            a.values?.some(v => v.value?.trim()))
        .map(a => ({
            ...a,
            values: a.values
                .filter(v => v.value?.trim())
                .map(v => v.value?.trim())
        }))
})

// Generate cartesian product
const generateCombinations = (attributes) => {
    if(!attributes) return []
    return attributes.reduce((acc, attr) => {
        const result = []
        acc.forEach(a => {
            attr.values.forEach(val => {
                result.push({
                    ...a,
                    [attr.name]: val
                })
            })
        })
        return result
    }, [{}])

}

// Stable key generator
const makeKey = (combinations) => {
    return Object.entries(combinations)
        .map(([k, v]) => `${k}:${v}`)
        .join('|')
}

// Rows state
const rows = ref([])

// bulk apply
const bulk = ref({
    price: '',
    stock: '',
    weight: ''
})
const bulkFilter = reactive({})

const isSyncingFromParent = ref(false)

watch(
    () => props.modelValue,
    (val) => {
        if (!val?.length) return

        isSyncingFromParent.value = true

        rows.value = val.map(v => ({
            key: v.key || makeKey(v.combinations),
            combinations: v.combinations,
            sku: v.sku ?? '',
            price: v.price ?? null,
            stock: v.stock ?? null,
            weight: v.weight ?? null,
            image: v.image ?? null,
            sale: v.sale ?? {
                type: 'regular',
                preOrderDays: null
            },
            errors: {
                price: '',
                stock: '',
                weight: ''
            }
        }))
        nextTick(() => {
            isSyncingFromParent.value = false
        })
    },
    { immediate: true, deep: true }
)

// Sync Logic (CORE)
watch(
    validateAttributes,
    (attrs) => {
        if (isSyncingFromParent.value) return
         // ❗ JANGAN GENERATE kalau attribute belum lengkap
        if (
            !attrs.length ||
            attrs.some(a => a.values.length === 0)
        ) {
            rows.value = []
            emit('update:modelValue', [])
            return
        }

        // set default "semua" pada selectbox bulkapply
        attrs.forEach(attr => {
        // kalau belum ada key nya
            if (!(attr.name in bulkFilter)) {
                bulkFilter[attr.name] = ''   // default = Semua
            }
        })

        // hapus filter yang sudah tidak ada
        Object.keys(bulkFilter).forEach(key => {
            if (!attrs.find(a => a.name === key)) {
                delete bulkFilter[key]
            }
        })

        const combos = generateCombinations(attrs)

        const newRows = combos.map(combo => {
            const key = makeKey(combo)

            const existing = rows.value.find(r => r.key === key)

            return existing || {
                key,
                combinations: combo,
                sku: '',
                price: null,
                stock: null,
                weight: null,
                image: null,
                sale: {
                    type: 'regular',
                    preOrderDays: null
                },
                errors: {
                    price: '',
                    stock: '',
                    weight: ''
                }
            }
        })

        rows.value = newRows
        emit('update:modelValue', newRows)
    },
    {immediate: true}
)


const makeSelectItems = (values) => {
    return [
        { _id: '', name: 'Semua' },
            ...values.map(v => ({
            _id: v,
            name: v
        }))
    ]
}

const applyBulk = () => {
  rows.value.forEach(row => {

        const match = Object.entries(bulkFilter).every(([key, val]) => {
            if (!val) return true // kosong = tidak difilter
            return row.combinations[key] === val
        })

        if (!match) return

        if (bulk.value.price !== '') {
            row.price = Number(bulk.value.price)
        }

        if (bulk.value.stock !== '') {
            row.stock = Number(bulk.value.stock)
        }

        if (bulk.value.weight !== '') {
            row.weight = Number(bulk.value.weight)
        }
    })
}


// validate value not null
const validateRows = () => {
    let valid = true

    rows.value.forEach(row => {

        row.errors.price = ''
        row.errors.stock = ''
        row.errors.weight = ''

        if (!row.price || row.price <= 0) {
            row.errors.price = 'Harga harus lebih dari 0'
            valid = false
        }

        if (row.stock === null || row.stock === '' || row.stock < 0) {
            row.errors.stock = 'Stok tidak boleh minus'
            valid = false
        }

        if (!row.weight || row.weight <= 0) {
            row.errors.weight = 'Berat harus lebih dari 0'
            valid = false
        }

    })

    return valid
}
defineExpose({
  validateRows
})
// Emit on edit
watch(
    rows, 
    (val) => {

        if (isSyncingFromParent.value) return

        val.forEach(row => {

            if (row.price > 0) {
                row.errors.price = ''
            }

            if (row.stock !== null && row.stock >= 0) {
                row.errors.stock = ''
            }

            if (row.weight > 0) {
                row.errors.weight = ''
            }

        })
        emit('update:modelValue', val)
    },
    {deep: true}
)

// TABLE STYLE
const tableContainer = ref(null)
const isScrolled = ref(false)
const handleScroll = () => {
    isScrolled.value = tableContainer.value.scrollLeft > 0
}
const getStickyStyle = (index) => {
    return {
        position: 'sticky',
        left: `${(index) * 150}px`,
    }
}

</script>


<style>

.sticky-shadow {
    position: relative;
}

.sticky-shadow::after {
    content: "";
    position: absolute;
    top: 0;
    border-left: solid 1px oklch(98.5% 0.002 247.839);
    right: -9px;
    width: 9px;
    height: 100%;
    pointer-events: none;
    background: linear-gradient(
        to right,
        rgba(0,0,0,0.05),
        rgba(0,0,0,0)
    );
}

</style>
