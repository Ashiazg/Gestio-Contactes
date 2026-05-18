<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Contact, Group } from '../data/interfaces'

const props = defineProps<{
  groups: Group[]
  contactToEdit: Contact | null
  save: (contact: Contact) => void
  cancel: () => void
}>()

const contact = ref<Contact>({
  name: '',
  surname: '',
  phone: '',
  email: '',
  groups: [],
  favorite: false,
  createdAt: '',
  callHistory: [],
})

const errors = ref<string[]>([])

watch(
  () => props.contactToEdit,
  (newContact) => {
    if (newContact) {
      contact.value = { ...newContact }
    } else {
      resetForm()
    }
  },
  { immediate: true },
)

const isEditing = computed(() => Boolean(contact.value.id))

function resetForm() {
  contact.value = {
    name: '',
    surname: '',
    phone: '',
    email: '',
    groups: [],
    favorite: false,
    createdAt: '',
    callHistory: [],
  }

  errors.value = []
}

function validateForm(): boolean {
  errors.value = []

  if (contact.value.name.trim().length < 2) {
    errors.value.push('El nom és obligatori i ha de tenir mínim 2 caràcters.')
  }

  if (contact.value.surname.trim().length < 2) {
    errors.value.push('Els cognoms són obligatoris i han de tenir mínim 2 caràcters.')
  }

  const phoneRegex = /^\+[1-9]\d{1,14}$/

  if (!phoneRegex.test(contact.value.phone)) {
    errors.value.push('El telèfon ha de tenir format E.164. Exemple: +34600111222')
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(contact.value.email)) {
    errors.value.push('El correu ha de tenir un format vàlid.')
  }

  if (contact.value.groups.length === 0) {
    errors.value.push('El contacte ha de pertànyer com a mínim a un grup.')
  }

  return errors.value.length === 0
}

function handleSubmit() {
  if (!validateForm()) return

  props.save({ ...contact.value })
  resetForm()
}

function handleCancel() {
  resetForm()
  props.cancel()
}
</script>

<template>
  <div class="card shadow-sm border-0 mb-4">
    <div class="card-header bg-white py-3">
      <h2 class="h5 mb-0 text-dark fw-bold">
        <i class="bi bi-person-plus me-2 text-primary"></i>
        {{ isEditing ? 'Editar contacte' : 'Afegir contacte' }}
      </h2>
    </div>
    <div class="card-body">
      <form @submit.prevent="handleSubmit">
        <div class="row g-3">
          <!-- Nom -->
          <div class="col-md-6">
            <label class="form-label fw-semibold text-muted">Nom</label>
            <input v-model="contact.name" type="text" class="form-control bg-light" placeholder="Ex: Anna" />
          </div>

          <!-- Cognoms -->
          <div class="col-md-6">
            <label class="form-label fw-semibold text-muted">Cognoms</label>
            <input v-model="contact.surname" type="text" class="form-control bg-light" placeholder="Ex: Garcia" />
          </div>

          <!-- Telèfon -->
          <div class="col-md-6">
            <label class="form-label fw-semibold text-muted">Telèfon</label>
            <input v-model="contact.phone" type="text" placeholder="+34600111222" class="form-control bg-light" />
          </div>

          <!-- Correu -->
          <div class="col-md-6">
            <label class="form-label fw-semibold text-muted">Correu electrònic</label>
            <input v-model="contact.email" type="email" class="form-control bg-light"
              placeholder="Ex: anna@example.com" />
          </div>

          <!-- Grups -->
          <div class="col-12 mt-3">
            <label class="form-label fw-semibold text-muted d-block">Pertany als grups</label>
            <div class="d-flex flex-wrap gap-3 mt-1">
              <div v-for="group in groups" :key="group.id" class="form-check form-check-inline">
                <input v-model="contact.groups" type="checkbox" :id="'group-' + group.id" :value="group.id"
                  class="form-check-input" />
                <label :for="'group-' + group.id" class="form-check-label fw-medium d-flex align-items-center">
                  <span class="rounded-circle me-2"
                    :style="{ backgroundColor: group.color, width: '10px', height: '10px', display: 'inline-block' }"></span>
                  {{ group.name }}
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Validacions en Vermell -->
        <div v-if="errors.length" class="alert alert-danger mt-4 d-flex align-items-center" role="alert">
          <i class="bi bi-exclamation-triangle-fill me-3 fs-4 text-danger"></i>
          <div>
            <ul class="mb-0 ps-3 text-danger">
              <li v-for="error in errors" :key="error" class="small fw-bold">
                {{ error }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Botons -->
        <div class="d-flex gap-2 mt-4 justify-content-end">
          <button v-if="isEditing" type="button" class="btn btn-outline-secondary px-4" @click="handleCancel">
            Cancel·lar
          </button>
          <button type="submit" class="btn btn-primary px-4">
            <i class="bi" :class="isEditing ? 'bi-check-circle' : 'bi-plus-circle'"></i>
            {{ isEditing ? ' Guardar canvis' : ' Afegir contacte' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>