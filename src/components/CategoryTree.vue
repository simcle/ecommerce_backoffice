<template>
    <div ref="wrapperRef" class="relative w-full  group">
        <div 
            @click="open=!open"
            class="flex items-center justify-between form-input  cursor-pointer relative"
            :class="[error ? 'border-red-500! group-hover:border-red-500': 'group-hover:border-teal-500!']"
            >
            <div class=" text-nowrap truncate select-none">
                {{ selectedLabel }}
            </div>
            <div v-if="!selectedLabel" class="absolute text-gray-400">{{ placeholder }}</div>
            <i :class="[!selectedLabel ? '':'group-hover:hidden']" class="ph ph-caret-down"></i>
            <button @click.stop="reset" :class="[selectedLabel ? 'hidden group-hover:flex items-center': 'hidden']" class="flex items-center text-lg hover:text-red-500"><i class="ph ph-x-circle"></i></button>
        </div>

        <div v-if="open" class="absolute bg-white border border-gray-300 rounded min-w-full overflow-hidden mt-1.5 z-30">
            <div class="relative">
                <button 
                    v-if="canScrollLeft"
                    @click="scrollLeft"
                    class="absolute top-[45%] hover:bg-gray-300 left-3 px-1.5 py-5 bg-gray-200 rounded z-50 flex items-center">
                    <i class="ph ph-caret-left"></i>
                </button>
                <button 
                    v-if="canScrollRight"
                    @click="scrollRight"
                    class="absolute top-[45%] hover:bg-gray-300 right-3 px-1.5 py-5 bg-gray-200 rounded z-50 flex items-center">
                    <i class="ph ph-caret-right"></i>
                </button>
                <!-- Search -->
                <div class="relative flex items-center p-3">
                    <input
                        v-model="searchQuery" 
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
                <div v-if="searchQuery" class="bg-white h-96 overflow-y-scroll pb-5">
                    <ul class="px-1.5">
                        <li v-for="item in searchResults" 
                            :key="item._id" 
                            @click="selectFromSearch(item)"
                            class=" px-2 py-2 hover:bg-gray-100 rounded cursor-pointer text-nowrap">
                            {{ item.path.map(p => p.name).join(' - ') }}
                        </li>
                        <li
                        v-if="!searchResults.length"
                            class="px-2 py-2 text-gray-400"
                        >
                            Tidak ditemukan
                        </li>
                    </ul>
                </div>
                <!-- Breadcrumb -->
                <div v-if="!searchQuery" class="px-3 pt-3 pb-1.5 flex items-center font-light text-gray-500">
                    <span 
                        @click="reset"
                        class=" hover:bg-gray-100 px-1 rounded cursor-pointer">
                        Semua Kategori
                    </span>
                    <span v-for="item in breadcrumb" :key="item._id" class="flex items-center text-nowrap">
                        <i class="ph ph-caret-right px-1.5"></i>
                        <span>{{ item.name }}</span>
                    </span>
                </div>
                
                <!-- Category Column -->
                <div v-if="!searchQuery"  ref="columnsRef" class="w-full pb-5 min-w-96 flex overflow-x-auto divide-x divide-gray-300 bg-white hide-scrollbar snap-x snap-mandatory">
                    <!-- kategori utam -->
                    <div 
                        v-for="(column, colIndex) in activePath"
                        :key="colIndex"
                        class=" min-w-36 h-96 w-[35%] flex-none overflow-y-scroll z-10 bg-white snap-start snap-always column-enter"
                    >
                        <ul class=" flex flex-col space-y-1.5 overflow-y-auto px-1.5">
                            <li 
                                v-for="item in column.items"
                                :key="item._id"
                                @click="onSelect(item, colIndex)"
                                class="px-2 py-1.5 hover:bg-gray-100 rounded flex items-center justify-between cursor-pointer"
                                :class="{'bg-gray-200 font-medium hover:bg-gray-300/70': isActive(item, colIndex)}"
                            >
                               <span class="w-[90%] truncate">{{ item.name }}</span>
                               <i 
                                    v-if="item.children?.length"
                                    class="ph ph-caret-right"
                                >
                                </i>
                            </li>
                        </ul>
                    </div>                        
    
                </div>
            </div>
            
        </div>
    </div>
</template>

<script setup>
import { nextTick, computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';


    const props = defineProps({
        modelValue: {

        },
        placeholder: {
            type: String,
            default: ''
        },
        categories: {
            type: Array,
            required: true
        },
        error: {
            type: String,
            default: ''
        }
    })
    const emit = defineEmits(['update:modelValue'])

    // State
    const open = ref(false)
    const activePath = ref([])
    const selectedCategory = ref(null)
    const breadcrumb = ref([])
    const wrapperRef = ref(null)
    const columnsRef = ref(null)
    const searchQuery = ref('')

    watch(
        () => props.modelValue,
        (id) => {
            if (!id || !props.categories?.length) return

            const findPath = (nodes, targetId, parentPath = []) => {
            for (const node of nodes) {
                const currentPath = [...parentPath, node]

                if (node._id === targetId) {
                return currentPath
                }

                if (node.children?.length) {
                const found = findPath(node.children, targetId, currentPath)
                if (found) return found
                }
            }
            return null
            }

            const path = findPath(props.categories, id)

            if (path) {
            breadcrumb.value = path

            activePath.value = []
            let currentLevel = props.categories

            path.forEach((item, index) => {
                activePath.value.push({
                level: index,
                items: currentLevel
                })

                const found = currentLevel.find(c => c._id === item._id)
                currentLevel = found?.children || []
            })

            selectedCategory.value = path[path.length - 1]
            }
        },
        { immediate: true }
    )

    // init
    watch(
        () => props.categories,
        (val) => {
            if(val?.length) {
                activePath.value = [
                    {
                        level: 0,
                        items: val
                    }
                ]
            }
        },
        {immediate: true}
    )

    // fungsi search

    const flatCategories = ref([])
    const flattenCategories = (nodes, parentPath = []) => {
        let result = []

        nodes.forEach(node => {
            const currentPath = [...parentPath, node]

            if (node.children?.length) {
                result = result.concat(
                    flattenCategories(node.children, currentPath)
                )
            } else {
                result.push({
                    _id: node._id,
                    name: node.name,
                    path: currentPath,
                    node
                })
            }
        })

        return result
    }

    watch(
    () => props.categories,
        (val) => {
            if (val?.length) {
                activePath.value = [
                    {
                        level: 0,
                        items: val
                    }
                ]
                flatCategories.value = flattenCategories(val)
            }
        },
        { immediate: true }
    )

    const searchResults = computed(() => {
        if (!searchQuery.value.trim()) return []

        return flatCategories.value.filter(item =>
            item.name
            .toLowerCase()
            .includes(searchQuery.value.toLowerCase())
        )
    })
    const selectFromSearch = (item) => {
    breadcrumb.value = item.path

        activePath.value = []
        let currentLevel = props.categories

        item.path.forEach((pathItem, index) => {
            activePath.value.push({
            level: index,
            items: currentLevel
            })

            const found = currentLevel.find(c => c._id === pathItem._id)
            currentLevel = found?.children || []
        })

        selectedCategory.value = item.node
        emit('update:modelValue', item.node._id)

        searchQuery.value = ''
        open.value = false
    }

    // Method
    const onSelect = (category, columnIndex) => {
        // potong kolom setelah index ini
        activePath.value = activePath.value.slice(0, columnIndex + 1)
        breadcrumb.value = breadcrumb.value.slice(0, columnIndex)

        breadcrumb.value[columnIndex] = category
       
        if (category.children?.length) {
            activePath.value.push({
                level: category.level + 1,
                items: category.children
            })
        } else {
            // leaf category
            selectedCategory.value = category
            emit('update:modelValue', category._id)
            open.value = false
        }
    }

    const selectedLabel = computed(() => {
        if (!breadcrumb.value.length) return ''
        return breadcrumb.value.map(c => c.name).join(' - ')
    })
    const reset = () => {
        activePath.value = [
            {
            level: 0,
            items: props.categories
            }
        ]
        breadcrumb.value = []
        selectedCategory.value = null
        emit('update:modelValue', null)
    }
    defineExpose({
        reset
    })
    const isActive = (item, colIndex) => {
        return breadcrumb.value[colIndex]?._id === item._id
    }

     // fungsi tombol scroll
    const canScrollLeft = ref(false)
    const canScrollRight = ref(false)

    const updateScrollState = () => {
        const el = columnsRef.value
        if (!el) return

        const scrollLeft = el.scrollLeft
        const maxScrollLeft = el.scrollWidth - el.clientWidth

        canScrollLeft.value = scrollLeft > 0
        canScrollRight.value = scrollLeft < maxScrollLeft - 1
    }

    const scrollLeft = () => {
        columnsRef.value?.scrollBy({
            left: -300,
            behavior: 'smooth'
        })
    }

    const scrollRight = () => {
        columnsRef.value?.scrollBy({
            left: 300,
            behavior: 'smooth'
        })
    }

    
    watch(
        () => activePath.value?.length,
        async () => {
            await nextTick()
            columnsRef.value?.scrollTo({
                left: columnsRef.value?.scrollWidth,
                behavior: 'smooth'
            })
            updateScrollState()
        }
    )

    const handleClickOutside = (event) => {
        const el = wrapperRef.value
        if (!el) return

        if (!el.contains(event.target)) {
            open.value = false
        }
    }

    onMounted(() => {
        document.addEventListener('click', handleClickOutside)
        nextTick(() => {
            updateScrollState()
            const el = columnsRef.value
            if (!el) return
            
            el.addEventListener('scroll', updateScrollState)
        })
        
    })
    onBeforeUnmount(() => {
        document.removeEventListener('click', handleClickOutside)
        const el = columnsRef.value
        if (!el) return
        el.removeEventListener('scroll', updateScrollState)

    })
</script>


<style>



@keyframes columnIn {
  from {
    opacity: 0;
    transform: translateX(-100px);
    z-index: 1;
  }
  to {
    opacity: 1;
    transform: translateX(0);
    z-index: 10;
  }
}

.column-enter {
  animation: columnIn 0.15s ease-out both;
}

</style>