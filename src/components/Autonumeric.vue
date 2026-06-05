<script setup>
import { ref, onMounted, watch } from "vue";
import AutoNumeric from "autonumeric";

const props = defineProps({
  modelValue: [String, Number], // Ganti `value` dengan `modelValue`
  options: {
    type: [Object, String, Array],
    required: false,
    default: () => ({
      digitGroupSeparator: ".",
      decimalCharacter: ",",
      currencySymbol: "Rp ",
      decimalPlaces: 0,
      modifyValueOnWheel: false,
      emptyInputBehavior: 'null'
    }),
  },
});

const emit = defineEmits(["update:modelValue"]);

const inputEl = ref(null);
let anElement = null;

// Inisialisasi AutoNumeric
onMounted(() => {
  anElement = new AutoNumeric(inputEl.value, props.options);

  // Set nilai awal dari v-model
  if (props.modelValue !== undefined) {
    anElement.set(props.modelValue);
  }

  // Event listener untuk update v-model
  anElement.domElement.addEventListener("autoNumeric:rawValueModified", () => {
    emit("update:modelValue", anElement.getNumber());
  });
});

// Update AutoNumeric ketika modelValue berubah
watch(
  () => props.modelValue,
  (newValue) => {
    if (anElement && newValue !== anElement.getNumber()) {
      anElement.set(newValue);
    }
  }
);
</script>

<template>
  <input ref="inputEl" type="text" @contextmenu.prevent />
</template>
