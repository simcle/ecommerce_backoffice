<template>
    <div class="relative flex flex-col pl-3 h-full">
        <div class="flex items-center justify-between">
            <div class=" text-base font-semibold">
                Kategori
            </div>
            <button @click.stop="$emit('add-root')" class="flex items-center p-2.5"><i class="ph ph-plus-square text-2xl text-gray-500"></i></button>
        </div>
        <div class="pt-1 flex-1 overflow-y-auto">
            <tree-node 
                v-for="(node, index) in tree"
                :key="node._id"
                :node="node"
                :level="0"
                :ancestorLast="[]"
                :isLast="index === tree.length - 1"
                :selectedId="selectedId"
                @select="selectNode"
                @add-child="$emit('add-child', $event)"
            />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import TreeNode from './TreeNode.vue';

    const props = defineProps({
        tree: {
            type: Array,
            default: () => []
        },
        selectedId: {
            type: String,
            default: null
        }
    })

    const emit = defineEmits(['select', 'add-root', 'add-child'])

    const selectNode = (node) => {
        emit('select', node)
    }
</script>