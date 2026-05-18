<script setup lang="ts">
import type { Group } from '../data/interfaces'

defineProps<{
  groupForm: Group
  editingGroup: Group | null
  saveGroup: () => void
  resetGroupForm: () => void
}>()
</script>

<template>
  <div class="card shadow-sm border-0 h-100">
    <div class="card-header bg-white py-3">
      <h2 class="h5 mb-0 text-dark fw-bold">
        <i class="bi bi-tag-fill me-2 text-primary"></i>
        {{ editingGroup ? 'Editar grup' : 'Afegir grup' }}
      </h2>
    </div>
    <div class="card-body">
      <div class="mb-3">
        <label class="form-label fw-semibold text-muted">Nom del grup</label>
        <input v-model="groupForm.name" type="text" class="form-control bg-light" placeholder="Ex: Treball, Amics..." />
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold text-muted">Color identificador</label>
        <div class="d-flex gap-2 align-items-center">
          <input v-model="groupForm.color" type="color" class="form-control form-control-color border-0 rounded-circle" style="width: 42px; height: 42px; padding: 2px; cursor: pointer;" />
          <span class="text-muted small fw-medium">Prem el selector per canviar el color del grup</span>
        </div>
      </div>

      <div class="d-grid gap-2 mt-4">
        <button class="btn btn-success" @click="saveGroup">
          <i class="bi" :class="editingGroup ? 'bi-check-circle' : 'bi-plus-circle'"></i>
          {{ editingGroup ? ' Guardar grup' : ' Afegir grup' }}
        </button>
        <button v-if="editingGroup" class="btn btn-outline-secondary" @click="resetGroupForm">
          Cancel·lar
        </button>
      </div>
    </div>
  </div>
</template>
