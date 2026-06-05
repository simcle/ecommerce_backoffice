<template>
    <div>
        <div>
            <button 
                @click="modalOpen = true"
                class="flex items-center text-teal-500 hover:text-teal-600 space-x-1.5"
            >
                <span>{{ modelValue?.type === 'regular'? 'Reguler':'Pre-order' }}</span>
                <i class="ph ph-note-pencil"></i>
            </button>
            <div v-if="modelValue?.type === 'preorder'" class="text-xs text-gray-400 text-nowrap">Durasi pengiriman: {{ modelValue?.preOrderDays }} hari</div>
        </div>
        <modal-center :show="modalOpen">
            <div class="bg-white rounded overflow-hidden p-5 w-2/6">
                <div class="flex items-center justify-between mb-5">
                    <div class="text-lg">Pengaturan penjualan</div>
                    <button @click="modalOpen = false" class="h-5 w-5 border border-transparent rounded hover:border-gray-300"><i class="ph ph-x"></i></button>
                </div>

                <div>
                    <div class="flex items-center space-x-1.5 mb-1.5">
                        <span class="text-red-500 mt-1">*</span>
                        <div>Opsi penjualan</div>
                    </div>

                    <!-- Opsi -->
                    <div class="flex items-center space-x-5 mb-5">
                        <label :for="`regular-${uniqueKey}`" class="flex items-center cursor-pointer">
                            <input v-model="localSale.type" type="radio" value="regular" :name="`sale-${uniqueKey}`" :id="`regular-${uniqueKey}`" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>
                            <span class="ml-1.5">Regular</span>
                        </label>
                        <label :for="`pre-order-${uniqueKey}`" class="flex items-center cursor-pointer">
                            <input v-model="localSale.type" type="radio" value="preorder" :name="`sale-${uniqueKey}`" :id="`pre-order-${uniqueKey}`" class="peer hidden">
                            <div
                                class="w-4 h-4 rounded-full border-[5px] border-gray-300 
                                    flex items-center justify-center
                                    peer-checked:border-teal-500"
                            >
                            </div>

                            <span class="ml-1.5">Pre-order</span>
                        </label>
                    </div>

                    <!-- Durasi -->
                    <div v-if="localSale.type === 'preorder'" class="mb-5">
                        <div class="flex items-center space-x-1.5 mb-1.5">
                            <span class="text-red-500 mt-1">*</span>
                            <div>Durasi pengiriman barang</div>
                        </div>
                        <div class="relative flex items-center">
                            <autonumeric
                                v-model="localSale.preOrderDays"
                                :options="[
                                    { currencySymbol: '' },
                                    { decimalPlaces: 0 },
                                    { digitGroupSeparator: '' },
                                    { modifyValueOnWheel: false },
                                    {emptyInputBehavior: 'null'}
                                ]"
                                class="form-input"
                                :class="{'border-red-500! hover:border-red-500!': errorPreOderDays}"
                            />
                            <div class="absolute right-3 font-light">hari</div>
                        </div>
                        <div class="text-red-500 text-xs text-left">{{ errorPreOderDays }}</div>
                    </div>
                    <div class="justify-end flex items-center space-x-3">
                        <button @click="modalOpen = false" class="h-9 bg-gray-100 hover:bg-gray-200 rounded px-3">Batalkan</button>
                        <button @click="handleSave" class="h-9 bg-teal-500 hover:bg-teal-600 text-teal-50 rounded px-3">Selesai</button>
                    </div>
                </div>
            </div>
        </modal-center>
    </div>
</template>

<script setup>
import ModalCenter from './ModalCenter.vue';
import Autonumeric from './Autonumeric.vue';
import { ref, watch } from 'vue';

const props = defineProps({
    modelValue: {
        type: Object,
        default: () => ({
            type: 'regular',
            preOrderDays: null
        })
    },
    uniqueKey: String
})

const emit = defineEmits(['update:modelValue'])

const modalOpen = ref(false)

const localSale = ref({
    type: 'regular',
    preOrderDays: null
})

watch(
    modalOpen,
    (open) => {
        if(open) {
            localSale.value = JSON.parse(
                JSON.stringify(
                    props.modelValue || {
                        type: 'regular',
                        preOrderDays: null
                    }
                )
            )
        }
    },
    {immediate: true}
)
const errorPreOderDays = ref('')

const handleSave = () => {
    errorPreOderDays.value = ''
    if(localSale.value.type === 'preorder') {
        if(!localSale.value.preOrderDays || localSale.value.preOrderDays < 1) {
            errorPreOderDays.value = 'Durasi pengiriman harus diisi'
            return 
        }
    }
    if (localSale.value.type === 'regular') {
        localSale.value.preOrderDays = null
    }

    emit('update:modelValue', {...localSale.value})
    modalOpen.value = false
}
watch(
    () => localSale.value,
    (val) => {
        if(val?.preOrderDays) {
            errorPreOderDays.value = ''
        }
    },
    {deep: true}
)

watch(
  () => localSale.value.type,
  (val) => {
    if (val === 'regular') {
      errorPreOderDays.value = ''
      localSale.value.preOrderDays = null
    }
  }
)
</script>