<script setup lang="ts">
const props = defineProps<{
  totalContacts: number
  recentContactsCount: number
  contactsByGroup: Array<{
    id?: number
    name: string
    color: string
    total: number
  }>
}>()
</script>

<template>
  <div class="card shadow-sm h-100">
    <div class="card-header bg-white">
      <h2 class="h5 mb-0">Estadístiques</h2>
    </div>
    <div class="card-body">
      <p><strong>Total de contactes:</strong> {{ totalContacts }}</p>
      <p><strong>Contactes recents:</strong> {{ recentContactsCount }}</p>

      <h3 class="h6 mt-4">Contactes per grup</h3>
      <ul class="list-group list-group-flush mt-2">
        <li v-for="group in contactsByGroup" :key="group.id"
          class="list-group-item d-flex justify-content-between align-items-center">
          {{ group.name }}
          <span class="badge rounded-pill" :style="{ backgroundColor: group.color }">
            {{ group.total }}
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>
