<script setup lang="ts">
import { computed } from 'vue'
import type { Contact, Group } from '../data/interfaces'

const props = defineProps<{
  contact: Contact
  groups: Group[]
  toggleFavorite: (contact: Contact) => void
  editContact: (contact: Contact) => void
  deleteContact: (contact: Contact) => void
}>()

const initials = computed(() => {
  return `${props.contact.name.charAt(0)}${props.contact.surname.charAt(0)}`.toUpperCase()
})

const contactGroups = computed(() => {
  return props.groups.filter((group) => props.contact.groups.includes(Number(group.id)))
})
</script>

<template>
  <div class="card h-100 shadow-sm border-0 contact-card-bs">
    <div class="card-body d-flex gap-3">
      <div
        class="avatar bg-light text-primary rounded-circle d-flex align-items-center justify-content-center"
        style="width: 50px; height: 50px; font-weight: bold;">
        {{ initials }}
      </div>

      <div class="flex-grow-1">
        <h3 class="h5 mb-1">
          {{ contact.name }} {{ contact.surname }}
          <span v-if="contact.favorite" class="text-warning small"><i class="bi bi-star-fill"></i></span>
        </h3>

        <div class="small text-muted mb-2">
          <p class="mb-0"><i class="bi bi-telephone me-2"></i>{{ contact.phone }}</p>
          <p class="mb-0"><i class="bi bi-envelope me-2"></i>{{ contact.email }}</p>
        </div>

        <div class="d-flex flex-wrap gap-1 mb-3">
          <span v-for="group in contactGroups" :key="group.id" class="badge rounded-pill"
            :style="{ backgroundColor: group.color }">
            {{ group.name }}
          </span>
        </div>

        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-outline-secondary" @click="toggleFavorite(contact)">
            <i :class="['bi', contact.favorite ? 'bi-star-fill' : 'bi-star']"></i>
          </button>
          <button class="btn btn-sm btn-outline-primary" @click="editContact(contact)">
            <i class="bi bi-pencil"></i>
          </button>
          <button class="btn btn-sm btn-outline-danger" @click="deleteContact(contact)">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
