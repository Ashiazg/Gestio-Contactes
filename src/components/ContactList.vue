<script setup lang="ts">
import type { Contact, Group } from '../data/interfaces'
import ContactCard from './ContactCard.vue'

defineProps<{
  contacts: Contact[]
  groups: Group[]
  toggleFavorite: (contact: Contact) => void
  editContact: (contact: Contact) => void
  deleteContact: (contact: Contact) => void
}>()
</script>

<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h4 mb-0">Llistat de contactes</h2>
      <span class="badge bg-secondary">{{ contacts.length }} trobats</span>
    </div>

    <div v-if="contacts.length === 0" class="alert alert-info">
      No hi ha contactes disponibles amb aquests filtres.
    </div>

    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
      <article v-for="contact in contacts" :key="contact.id" class="col">
        <ContactCard
          :contact="contact"
          :groups="groups"
          :toggle-favorite="toggleFavorite"
          :edit-contact="editContact"
          :delete-contact="deleteContact"
        />
      </article>
    </div>
  </div>
</template>
