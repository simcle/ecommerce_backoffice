<template>
    <teleport to="body">
    <div class="z-50">
        <transition name="modal" mode="out-in">
            <div v-show="show" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                <div class="fixed inset-0 bg-black/30 transition-opacity"></div>
                <div class="absolute inset-0 overflow-y-auto">
                    <div v-show="show" class=" relative animate__animated animate__zoomIn animate__faster flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <slot></slot>
                    </div>
                </div>
            </div>
        </transition>
    </div>
    </teleport>
</template>
<script>
export default {
    props: {
        show: Boolean
    }
}
</script>

<style>
    .animate__faster {
        animation-duration: 0.2s !important;
    }
</style>


