<template>
    <div>
        <modal-center :show="open">
            <div class="bg-white rounded p-5 w-2/4 overflow-hidden">
                 <!-- HEADER -->
                <div class="flex items-center justify-between mb-3">
                    <div class="font-medium">Edit gambar</div>
                    <button @click="$emit('close')" class="flex items-center"><i class="ph ph-x text-lg"></i></button>
                </div>

                <!-- BODY -->
                 <div class="flex flex-row items-start gap-5">
                    <div class="w-[60%] h-80 rounded overflow-hidden">
                        <img ref="imageRef" class=" w-full h-full" :src="image"  alt="">
                    </div>

                    <div>
                        <div class=" font-medium mb-3">Fitur dasar</div>
                        <div class="flex items-center space-x-3">
                            <div class="flex items-center bg-gray-200 rounded overflow-hidden">
                                <button @click="zoomOut" class="h-8 bg-gray-200 w-8 rounded-l flex items-center justify-center"  :disabled="zoomVal == 0">
                                    <i class="ph ph-magnifying-glass-minus text-base" :class="{'text-gray-400':zoomVal == 0}"></i>
                                </button>
                                <div class="border-l h-4 border-gray-300"></div>
                                <button @click="zoomIn" class="h-8 bg-gray-200 w-8 rounded-r flex items-center justify-center" :disabled="zoomVal == 11">
                                    <i class="ph ph-magnifying-glass-plus text-base" :class="{'text-gray-400':zoomVal == 11}"></i>
                                </button>
                            </div>
                            <button @click="onRotate" class="h-8 bg-gray-200 w-8 rounded flex items-center justify-center">
                                <i class="ph ph-arrow-clockwise text-base"></i>
                            </button>
                            <button @click="onReset" :class="[ zoomVal || rotate ? 'text-teal-500':'text-teal-200']" :disabled=" !zoomVal && !rotate">Reset</button>
                        </div>
                    </div>
                 </div>
                 <!-- FOOTER -->
                <div class="flex justify-end gap-3 mt-5">
                    <button class="px-3 h-9 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50" @click="$emit('close')">Batal</button>
                    <button class="px-3 h-9 bg-teal-500 rounded text-sm font-medium text-white hover:bg-teal-600" @click="save">Simpan</button>
                </div>
            </div>
        </modal-center>
    </div>
</template>


<script setup>
import Cropper from 'cropperjs';
import 'cropperjs/dist/cropper.css'
import ModalCenter from './ModalCenter.vue';
import { onBeforeMount, onMounted, ref } from 'vue';

const props = defineProps({
    image: String,
    open: Boolean
})

const emit =  defineEmits(['crop', 'close'])

const imageRef = ref(null)
let cropper = null
const corpperInit = () => {
    cropper = new Cropper(imageRef.value, {
        aspectRatio: 1,
        viewMode: 1,
        autoCropArea: 1,
        responsive: true,
    })
}

const zoomVal = ref(0)
const zoomIn = () => {
    if(zoomVal.value <= 11) {
        zoomVal.value += 1
        cropper?.zoom(0.1)
    }
}
const zoomOut = () => {
    if(zoomVal.value >= 0) {
        zoomVal.value -= 1
        cropper?.zoom(-0.1)
    }
}

const rotate = ref(false)
const onRotate = () => {
    rotate.value = true
    cropper?.rotate(90)
}

const onReset = () => {
    rotate.value = false
    zoomVal.value = 0
    cropper?.reset()
}
const save = () => {
    cropper.getCroppedCanvas({
        width: 1000,
        height: 1000
    }).toBlob(blob => {
        emit('crop', blob)
    }, 'image/jpeg', 0.9)
}

onMounted(() => {
    corpperInit()
})

onBeforeMount(() => {
    cropper?.destroy()
})

</script>

<style>

.cropper-view-box {
    outline: 1px solid rgba(255,255,255,.5);
}

.cropper-line {
    background-color: #ffffff80;
}
 
.cropper-point { 
    background-color: transparent;
    width: 30px !important;
    height: 30px !important;
    opacity: 1;
}
.point-ne {
    border-top: 2px solid white;
    border-right: 2px solid white;
} 
.point-nw {
    border-top: 2px solid white;
    border-left: 2px solid white;
} 
.point-sw {
    border-bottom: 2px solid white;
    border-left: 2px solid white;
} 
.point-se {
    border-bottom: 2px solid white;
    border-right: 2px solid white;
} 

</style>