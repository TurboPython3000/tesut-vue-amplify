<script setup lang="ts">
import { onMounted } from "vue"

onMounted(() => {
  console.log("init")
})
</script>

<template>
  <router-view />
</template>
