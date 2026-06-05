<template>
    <div class="w-full">
        <div class="flex items-center space-x-3 mb-1.5">
            <span class="font-medium">Tambah varian</span>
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
        <div class="text-gray-400 mb-1.5">Tambahkan hingga 3 varian produk untuk beragam ukuran, warna, bahan, atau yang lain.</div>
        
        <!-- ATRIBUTES -->
        <div v-if="enabled" class="mb-9">
            <varian-atributes v-model="attributes" />
        </div>

        <!-- TABLE -->
        <div v-if="enabled" class="mb-5">
            <varian-table ref="variantTableRef" :attributes="attributes" v-model="variants" />
        </div>
        
        <!-- SINGLE -->
        <div v-if="!enabled" class="my-5">
            <div class="flex items-center mb-1.5">
                <span class="text-red-500 mr-1.5 translate-y-0.5">*</span>
                <span class="font-medium">Harga dan Stok</span>
            </div>
            <div class="w-full rounded overflow-hidden">
                <table class="w-full border-b border-gray-300">
                    <thead>
                        <tr>
                            <th class="p-3 bg-gray-100">
                                <div class="flex items-center">
                                    <span class="text-red-500 pt-1 mr-1.5">*</span>
                                    <span>Harga</span>
                                </div>
                            </th>
                            <th class="p-3 bg-gray-100">
                                <div class="flex items-center">
                                    <span class="text-red-500 pt-1 mr-1.5">*</span>
                                    <span>Stok</span>
                                </div>
                            </th>
                            <th class="p-3 bg-gray-100">
                                <div class="flex items-center">
                                    <span>Penjuaalan</span>
                                </div>
                            </th>
                            <th class="p-3 bg-gray-100">
                                SKU
                            </th>
                        </tr>
                    </thead>
                    <tbody >
                        <tr>
                            <td class="px-3 pt-3 pb-5 relative">
                                <autonumeric v-model="single.price" class="form-input" :class="{'border-red-500!': singleError.price }" />
                                <span class="text-red-500! text-xs absolute bottom-1 left-3">{{ singleError.price }}</span>
                            </td>
                            <td class="px-3 pt-3 pb-5 relative">
                                <autonumeric v-model="single.stock" :options="[{currencySymbol: ''}, {decimalPlaces: 0}, {digitGroupSeparator: ''}, {modifyValueOnWheel: false}, {emptyInputBehavior: 'null'}]" class="form-input" :class="{'border-red-500!': singleError.stock}" />
                                <span class="text-red-500! absolute bottom-1 left-3 text-xs">{{ singleError.stock }}</span>
                            </td>
                            <td class="px-3 pt-3 pb-5">
                                <sale-setting v-model="single.sale" />
                            </td>
                            <td class="px-3 pt-3 pb-5">
                                <input v-model="single.sku" type="text" class="form-input">
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
        </div>

        <!-- Batas pembelian -->
        <div class="mt-7">
            <div class="flex items-center space-x-3 mb-1.5">
                <span class="font-medium">Batas pembelian</span>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input
                        v-model="purchaseLimitEnabled"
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
            <div v-if="purchaseLimitEnabled">
                <div class="flex items-center mb-1.5">
                    <span class="text-gray-400">Tentukan batas minimal pembelian</span>
                </div>

                <div class="w-40">
                    <autonumeric
                        v-model="purchaseLimit.min"
                        :options="[
                            { currencySymbol: '' },
                            { decimalPlaces: 0 },
                            { digitGroupSeparator: '' },
                            { modifyValueOnWheel: false },
                            {emptyInputBehavior: 'null'}
                        ]"
                        class="form-input"
                        :class="{'border-red-500!': purchaseLimitError.min}"
                    />
                    <div v-if="purchaseLimitError.min" class="text-xs text-red-500 mt-1">
                    {{ purchaseLimitError.min }}
                    </div>
                </div>
                </div>
        </div>
    </div>
</template>

<script setup>
import { nextTick, ref, watch } from 'vue';
import VarianAtributes from './VarianAtributes.vue';
import VarianTable from './VarianTable.vue';
import Autonumeric from './Autonumeric.vue'
import SaleSetting from './SaleSetting.vue';

const props = defineProps({
    modelValue: {
        type: Object,
        required: true
    }
})

const emit = defineEmits(['update:modelValue'])

const enabled = ref(false)
const attributes = ref([])
const variants = ref([])
const variantTableRef = ref(null)
const single = ref({
    price: null,
    stock: null,
    sku: '',
    sale: {
        type: 'regular',
        preOrderDays: null
    }
})
const singleError = ref({})

const purchaseLimitEnabled = ref(false)

const purchaseLimit = ref({
    min: 1
})

const purchaseLimitError = ref({
    min: ''
})


const validate = () => {
  let valid = true

  // RESET ERROR
  singleError.value = {}
  purchaseLimitError.value = { min: '' }

  // ===============================
  // SINGLE MODE
  // ===============================
  if (!enabled.value) {

    if (!single.value.price || single.value.price <= 0) {
      singleError.value.price = 'Harga wajib diisi'
      valid = false
    }

    if (single.value.stock === null || single.value.stock === '' || single.value.stock < 0) {
      singleError.value.stock = 'Stok wajib diisi'
      valid = false
    }

    // SKU opsional → tidak divalidasi
  }

  // ===============================
  // VARIANT MODE
  // ===============================
  if (enabled.value) {
    const tableValid = variantTableRef.value?.validateRows()
    if (!tableValid) valid = false
  }

  // ===============================
  // PURCHASE LIMIT
  // ===============================
  if (purchaseLimitEnabled.value) {

    if (!purchaseLimit.value.min || purchaseLimit.value.min < 1) {
      purchaseLimitError.value.min = 'Minimal pembelian harus ≥ 1'
      valid = false
    }

  }

  return valid
}

defineExpose({
    validate
})

watch(single, (val) => {
  if (val.price > 0) singleError.value.price = ''
  if (val.stock >= 0) singleError.value.stock = ''
}, { deep: true })

watch(() => purchaseLimit.value.min, (val) => {
  if (val >= 1) purchaseLimitError.value.min = ''
})

// ini saat toggle on / enabled true
watch(enabled, (val) => {

    if (isSyncingFromParent.value) return

    if(val && attributes.value.length == 0) {
        attributes.value = [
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
    }

    if(!val) {
        variants.value = []
        attributes.value = []
    }

    if(val) {
        single.value = {
            price: null,
            stock: null,
            sku: ''
        }
    }
})

const isSyncingFromParent = ref(false)
watch(
    () => props.modelValue,
    (val) => {
        if (!val) return

        isSyncingFromParent.value = true

        enabled.value = val.enabled ?? false
        attributes.value = val.attributes ?? []
        variants.value = val.variants ?? []

        if (!val.enabled && val.single) {
        single.value = { ...val.single }
        }

        purchaseLimitEnabled.value = !!val.purchaseLimit
        purchaseLimit.value.min = val.purchaseLimit || 1

        nextTick(() => {
            isSyncingFromParent.value = false
        })
    },
    { immediate: true }
)

watch(
  [enabled, attributes, variants, single, purchaseLimitEnabled, () => purchaseLimit.value.min],
  () => {
    if (isSyncingFromParent.value) return
    emitData()
  },
  { deep: true }
)


const emitData = () => {
  emit('update:modelValue', {
    enabled: enabled.value,
    attributes: enabled.value ? attributes.value : [],
    variants: enabled.value ? variants.value : [],
    single: single.value,
    purchaseLimit: purchaseLimitEnabled.value
      ? purchaseLimit.value.min
      : null
  })
}

</script>