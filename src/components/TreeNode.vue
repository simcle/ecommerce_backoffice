<template>
    <div class="relative">

        
        <div class="relative">
            <!-- CONTINUATION LINES (DI WRAPPER PALING LUAR) -->
            <template v-for="(shouldContinue, i) in ancestorLast" :key="i">
                <div
                v-if="shouldContinue"
                class="absolute border-l border-dashed border-gray-200 top-0 bottom-0 z-10"
                :style="{
                    left: `${(i + 1) * INDENT - INDENT / 2}px`
                }"
                >
                </div>
            </template>
    
            <!-- CURRENT LEVEL LINE -->
            <div
                v-if="level > 0"
                class="absolute border-l border-dashed border-gray-200 z-10"
                :class="!isLast ? 'top-0 bottom-0' : 'top-0 h-1/2'"
                :style="{ left: `${level * INDENT - INDENT / 2}px` }"
            >
            </div>
            <!-- Node Row -->
            <div
                class="group relative flex items-center gap-0 px-3 py-1.5 rounded cursor-pointer transition-all duration-150"
                :class="[
                    selectedId === node._id
                    ? 'bg-gray-100'
                    : 'hover:bg-gray-50'
                ]"
                :style="{ paddingLeft: `${level * INDENT + 9}px` }"
                @click.stop="select"
            >
            
                <!-- Elbow line -->
                <div
                    v-if="level > 0"
                    class="absolute border-t border-dashed border-gray-200 "
                    :style="{
                        width: `${INDENT / 2}px`,
                        left: `${level * INDENT - INDENT / 2}px`,
                        top: '50%',
                        transform: 'translateY(-50%)'
                    }"
                >
                </div>
    
                <!-- Expand icon -->
                <div
                    v-if="hasChildren"
                    class="w-4 h-4 flex items-center justify-center z-10"
                    @click.stop="toggle"
                >
                    <ChevronRight
                    class="w-4 h-4 transition-transform duration-150 text-gray-400"
                    :class="{ 'rotate-90': isOpen }"
                    />
                </div>
    
                <!-- Label -->
                <span class="flex-1 text-sm text-gray-700 ml-1.5">
                {{ node.name }}
                </span>
    
                <!-- Hover Actions -->
                <div
                    class="opacity-0 group-hover:opacity-100 transition flex gap-2 text-gray-400"
                >
                    <button @click.stop="addChild" class="hover:text-teal-500 flex items-center"><i class="ph ph-plus text-lg"></i></button>
                </div>
            </div>
        </div>
        

        <!-- Children -->
        <transition name="collapse">
            <div v-show="isOpen">
                <TreeNode
                    v-for="(child, index) in node.children"
                    :key="child._id"
                    :node="child"
                    :level="level + 1"
                    :selectedId="selectedId"
                    :ancestorLast="[...ancestorLast, index !== node.children.length - 1]"
                    :isLast="index === node.children.length - 1"
                    @select="handleSelect"
                    @add-child="handleAddChild"
                />
            </div>
        </transition>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { ChevronRight } from 'lucide-vue-next';

    const INDENT = 32

    const props = defineProps({
        node: Object,
        level: Number,
        selectedId: String,
        isLast: {
            type: Boolean,
            default: false
        },
        ancestorLast: {
            type: Array,
            default: () => []
        }
    })

    const emit = defineEmits(['select', 'add-child'])

    const isOpen = ref(true)
    const hasChildren = computed(() => props.node.children?.length)

    const toggle = () => {
        if(hasChildren.value) {
            isOpen.value = !isOpen.value
        }
    }

    const select = () => {
        emit('select', props.node)
    }
    const handleSelect = (node) => {
        emit('select', node)
    }

    const addChild = () => {
        emit('add-child', props.node)
    }

    const handleAddChild = (node) => {
        emit('add-child', node)
    }
</script>

<style>
.collapse-enter-active,
.collapse-leave-active {
  transition: all 0.15s ease;
}
.collapse-enter-from,
.collapse-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>