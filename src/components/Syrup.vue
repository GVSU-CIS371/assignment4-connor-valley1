<template>
  <div class="syrup vanilla" :style="syrupStyle"></div>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useBeverageStore } from "../stores/beverageStore";

  const store = useBeverageStore();

  const syrupStyle = computed(() => {
    const selectedSyrup = store.syrups.find((s) => s.id === store.currentSyrup);
    const color = selectedSyrup!.color;

    return {
      background: `repeating-linear-gradient(45deg, white, white 10px, ${color} 10px, ${color} 20px)`
    };
  });
</script>
<style lang="scss" scoped>
.syrup {
  transform: translateY(400%);
  position: relative;
  width: 100%;
  height: 20%;
  animation: pour-tea 2s 1s forwards;
  z-index: 2;
  background: repeating-linear-gradient(
    45deg,
    var(--texture-color),
    var(--texture-color) 10px,
    rgba(225, 207, 149, 1) 10px,
    rgba(225, 207, 149, 1) 20px
  );
}
</style>
