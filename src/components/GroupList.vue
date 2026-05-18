<script setup lang="ts">
import type { Group } from '../data/interfaces'

defineProps<{
  groups: Group[]
  editGroup: (group: Group) => void
  deleteGroup: (group: Group) => void
}>()
</script>

<template>
  <div class="card shadow-sm border-0 h-100">
    <div class="card-header bg-white py-3">
      <h2 class="h5 mb-0 text-dark fw-bold">
        <i class="bi bi-list-task me-2 text-primary"></i>
        Llistat de grups
      </h2>
    </div>
    <div class="card-body p-0">
      <ul class="list-group list-group-flush">
        <li v-for="group in groups" :key="group.id"
          class="list-group-item d-flex justify-content-between align-items-center py-3 px-4">
          <div class="d-flex align-items-center">
            <span class="rounded-circle me-3 shadow-sm border border-white border-2"
              :style="{ backgroundColor: group.color, width: '18px', height: '18px', display: 'inline-block' }"></span>
            <span class="fw-semibold text-dark fs-6">{{ group.name }}</span>
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-secondary px-3" @click="editGroup(group)">
              <i class="bi bi-pencil me-1"></i> Editar
            </button>
            <button class="btn btn-sm btn-danger px-3" @click="deleteGroup(group)">
              <i class="bi bi-trash me-1"></i> Eliminar
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
