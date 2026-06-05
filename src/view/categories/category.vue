<template>
    <div class="p-3 h-screen flex flex-col overflow-hidden relative">
        <div class="my-3">
            <div class="text-xl font-bold">
                Kelola Kategori
            </div>
        </div>
        <div class=" flex border border-gray-300 h-full rounded overflow-hidden divide-x divide-gray-300">
            <div class=" bg-white w-96  p-3">
                <tree-view 
                    :tree="categories" 
                    :selectedId="selectedId"
                    @select="handleSelect"
                    @add-root="handleAddRoot"
                    @add-child="handleAddChild"
                />
            </div>
            <div class=" flex-1 bg-white">
                <category-form 
                    v-if="formMode"
                    :mode="formMode"
                    :category="selectedCategory"
                    :parentId="parentId"
                    @saved="handleSaved"
                    @cancel="formMode = null"
                />
            </div>
        </div>
        <div v-if="isLoading" class="absolute inset-0 bg-gray-900/50 z-50 flex items-center justify-center">
            <div class="loader"></div>
        </div>
    </div>
</template>


<script setup>
import { onMounted, ref } from 'vue';
import TreeView from '../../components/TreeView.vue';
import CategoryForm from '../../components/CategoryForm.vue';
import * as CategoryAPI from '../../api/category.api'

const isLoading = ref(false)
const categories = ref([])
const selectedCategory = ref(null)
const selectedId = ref(null)
const formMode = ref(null)
const parentId = ref(null)

const handleSelect = (category) => {
  selectedCategory.value = category
  selectedId.value = category._id
  formMode.value = 'edit'
  parentId.value = null
}

const handleAddRoot = () => {
  selectedCategory.value = null
  parentId.value = null
  formMode.value = 'create-root'
}

const handleAddChild = (category) => {
  selectedCategory.value = null
  parentId.value = category._id
  formMode.value = 'create-child'
}

const handleSaved = async () => {
  await getData()

  formMode.value = null
  selectedCategory.value = null
  selectedId.value
  parentId.value = null
}

const getData = async () => {
    isLoading.value = true
    categories.value = await CategoryAPI.getCategory()
    isLoading.value = false
}

onMounted(() => {
    getData()
})

</script>