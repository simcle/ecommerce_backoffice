<template>
    <div ref="wrapperRef" class="w-full relative group">
        <div
			      @click="toggle"
            class="flex items-center justify-between form-input cursor-pointer"
            :class="[error ? 'border-red-500! group-hover:border-red-500':'group-hover:border-teal-500']"
            >
            <div class=" text-nowrap truncate">
                {{ selectedLabel }}
            </div>
            <div v-if="!selectedLabel" class="absolute text-gray-400">{{ placeholder }}</div>
            <i :class="[!selectedLabel ? '':'group-hover:hidden']" class="ph ph-caret-down"></i>
            <button @click.stop="$emit('reset')" :class="[selectedLabel ? 'hidden group-hover:flex items-center': 'hidden']" class="flex items-center hover:text-red-500"><i class="ph ph-x-circle text-lg"></i></button>
        </div>

        <!-- Dropdown -->
        <div v-if="open" class="absolute bg-white border border-gray-300 shadow-2xl rounded max-w-full overflow-hidden w-full mt-1.5 z-30">
            <!-- Search -->
            <div v-if="searchBox" class="relative flex items-center px-3 pt-3">
                    <input
						            ref="inputRef"
						            v-model="search"
                        type="text" 
                        name="search" 
                        class="h-8 pl-3 pr-9 w-full border border-gray-300 focus:border-gray-300 rounded" 
                        autocomplete="off"
                        placeholder="Cari"
                    >
                <div class="absolute right-6 flex items-center">
                    <i class="ph ph-magnifying-glass text-base"></i>
                </div>
            </div>

            <!-- Items -->
            <div class=" min-h-52 max-h-96 overflow-y-scroll pt-1 relative">
                <ul class="px-1.5">
                    <li 
                        v-for="item in filteredItems" 
                        :key="item._id"
                        @click="select(item)"
                        class="px-2 py-2 hover:bg-gray-100 rounded cursor-pointer my-1"
                        :class="{'bg-gray-200 hover:bg-gray-200 font-medium': modelValue === item._id}"
					          >
                        {{ item.name }}
                    </li>
                </ul>
            </div> 
            <slot></slot>
        </div>
    </div>
</template>

<script setup>
import {
  ref,
  computed,
  watch,
  nextTick,
  onMounted,
  onBeforeUnmount
} from 'vue'

const props = defineProps({
	items: {
		type: Array,
    default: () => [],
		required: true
	},
	modelValue: {
		type: [String, Number],
		default: null
	},
  searchBox: {
    type: Boolean,
    default: true
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: null
  }
})

const emit = defineEmits(['update:modelValue', 'close', 'onSelect', 'reset'])

const open = ref(false)
const search = ref('')
const wrapperRef = ref(null)
const inputRef = ref(null)

const selectedLabel = computed(() => {
    if(!props.items) return null
  	const found = props.items.find(i => i._id === props.modelValue)
  	return found?.name || ''
})

const filteredItems = computed(() => {
  if (!search.value.trim()) return props.items

  return props.items.filter(i =>
    i.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

const toggle = async () => {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    inputRef.value?.focus()
  }
}

const select = (item) => {
  emit('update:modelValue', item._id)
  emit('onSelect')
  open.value = false
  search.value = ''
}

const handleClickOutside = (e) => {
  if (!wrapperRef.value?.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
watch(()=> open.value, (val) => {
  if(!val) {
    emit('close')
  }
})
</script>
