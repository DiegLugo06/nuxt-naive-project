<template>
  <div class="error-container">
    <h1>Error: {{ error.statusCode }}</h1>
    <p>{{ error.message }}</p>
    <pre v-if="error.stack">{{ error.stack }}</pre>
    <button @click="handleError">Go Home</button>
  </div>
</template>

<script setup>
const props = defineProps(['error'])

const handleError = () => clearError({ redirect: '/' })
</script>

<style scoped>
.error-container {
  padding: 2rem;
  text-align: center;
}
pre {
  text-align: left;
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
}
</style>

