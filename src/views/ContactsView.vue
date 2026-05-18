<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Contact, Group } from '../data/interfaces'
import StatsPanel from '../components/StatsPanel.vue'
import ContactForm from '../components/ContactForm.vue'
import ContactList from '../components/ContactList.vue'

const props = defineProps<{
  contacts: Contact[]
  groups: Group[]
  editingContact: Contact | null
  saveContact: (contact: Contact) => void
  deleteContact: (contact: Contact) => void
  toggleFavorite: (contact: Contact) => void
  editContact: (contact: Contact) => void
  cancelEdit: () => void
}>()

const searchText = ref('')
const selectedGroup = ref('')
const sortBy = ref<'name' | 'createdAt'>('name')

const filteredContacts = computed(() => {
  let result = [...props.contacts]

  if (searchText.value.trim()) {
    const text = searchText.value.toLowerCase()
    result = result.filter((contact) =>
      `${contact.name} ${contact.surname}`.toLowerCase().includes(text),
    )
  }

  if (selectedGroup.value) {
    const groupId = Number(selectedGroup.value)
    result = result.filter((contact) => contact.groups.includes(groupId))
  }

  result.sort((a, b) => {
    if (sortBy.value === 'name') {
      return a.name.localeCompare(b.name)
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return result
})

const contactsByGroup = computed(() => {
  return props.groups.map((group) => {
    const total = props.contacts.filter((contact) => contact.groups.includes(Number(group.id))).length
    return {
      ...group,
      total,
    }
  })
})

const recentContacts = computed(() => {
  const today = new Date()
  return props.contacts.filter((contact) => {
    const createdAt = new Date(contact.createdAt)
    const difference = today.getTime() - createdAt.getTime()
    const days = difference / (1000 * 60 * 60 * 24)
    return days <= 7
  })
})
</script>

<template>
  <div class="row g-4">
    <!-- Estadístiques -->
    <section class="col-md-4">
      <StatsPanel
        :total-contacts="contacts.length"
        :recent-contacts-count="recentContacts.length"
        :contacts-by-group="contactsByGroup"
      />
    </section>

    <!-- Filtres -->
    <section class="col-md-8">
      <div class="card shadow-sm h-100 border-0">
        <div class="card-header bg-white py-3 border-0">
          <h2 class="h5 mb-0 text-dark fw-bold"><i class="bi bi-funnel me-2 text-primary"></i>Filtres</h2>
        </div>
        <div class="card-body pt-0">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-semibold text-muted">Cercar per nom o cognom</label>
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0"><i class="bi bi-search text-muted"></i></span>
                <input v-model="searchText" type="text" class="form-control bg-light border-start-0" placeholder="Ex: Anna Garcia" />
              </div>
            </div>

            <div class="col-md-3">
              <label class="form-label fw-semibold text-muted">Filtrar per grup</label>
              <select v-model="selectedGroup" class="form-select bg-light">
                <option value="">Tots els grups</option>
                <option v-for="group in groups" :key="group.id" :value="group.id">
                  {{ group.name }}
                </option>
              </select>
            </div>

            <div class="col-md-3">
              <label class="form-label fw-semibold text-muted">Ordenar per</label>
              <select v-model="sortBy" class="form-select bg-light">
                <option value="name">Nom</option>
                <option value="createdAt">Data d'afegiment</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Formulari de Contacte -->
    <section class="col-12 mt-4">
      <ContactForm
        :groups="groups"
        :contact-to-edit="editingContact"
        :save="saveContact"
        :cancel="cancelEdit"
      />
    </section>

    <!-- Llistat de contactes -->
    <section class="col-12 mt-4 mb-5">
      <ContactList
        :contacts="filteredContacts"
        :groups="groups"
        :toggle-favorite="toggleFavorite"
        :edit-contact="editContact"
        :delete-contact="deleteContact"
      />
    </section>
  </div>
</template>
