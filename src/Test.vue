<script setup lang="ts">
defineProps<{ msg?: string }>()
</script>

<template>
    <h2>これは Test ページです！</h2>
    <div>{{ msg }}</div>
</template>
