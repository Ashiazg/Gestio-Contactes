<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Contact, Group } from './data/interfaces'
import { contactApi, groupApi } from './data/api'

const contacts = ref<Contact[]>([])
const groups = ref<Group[]>([])
const editingContact = ref<Contact | null>(null)

onMounted(async () => {
  await loadData()
})

async function loadData() {
  contacts.value = await contactApi.getAll()
  groups.value = await groupApi.getAll()
}

async function saveContact(contact: Contact) {
  const phoneExists = contacts.value.some((item) => {
    return item.phone === contact.phone && item.id !== contact.id
  })

  if (phoneExists) {
    alert('Ja existeix un contacte amb aquest telèfon.')
    return
  }

  if (contact.id) {
    await contactApi.update(contact.id, contact)
  } else {
    await contactApi.create({
      ...contact,
      createdAt: new Date().toISOString().split('T')[0],
      favorite: false,
      callHistory: [],
    })
  }

  editingContact.value = null
  await loadData()
}

async function deleteContact(contact: Contact) {
  if (!contact.id) return

  const confirmed = confirm(`Vols eliminar el contacte ${contact.name} ${contact.surname}?`)

  if (!confirmed) return

  await contactApi.remove(contact.id)
  await loadData()
}

async function toggleFavorite(contact: Contact) {
  if (!contact.id) return

  await contactApi.update(contact.id, {
    ...contact,
    favorite: !contact.favorite,
  })

  await loadData()
}

function editContact(contact: Contact) {
  editingContact.value = { ...contact }
}


//GRUPS
const editingGroup = ref<Group | null>(null)

const groupForm = ref<Group>({
  name: '',
  color: '#3498db',
})

function resetGroupForm() {
  groupForm.value = {
    name: '',
    color: '#3498db',
  }

  editingGroup.value = null
}

function editGroup(group: Group) {
  editingGroup.value = { ...group }
  groupForm.value = { ...group }
}

async function saveGroup() {
  if (groupForm.value.name.trim().length < 2) {
    alert('El nom del grup ha de tenir mínim 2 caràcters.')
    return
  }

  if (editingGroup.value?.id) {
    await groupApi.update(editingGroup.value.id, groupForm.value)
  } else {
    await groupApi.create(groupForm.value)
  }

  resetGroupForm()
  await loadData()
}

async function deleteGroup(group: Group) {
  if (!group.id) return

  const groupInUse = contacts.value.some((contact) =>
    contact.groups.some((gId) => String(gId) === String(group.id))
  )

  if (groupInUse) {
    alert('No pots eliminar un grup que està assignat a contactes.')
    return
  }

  const confirmed = confirm(`Vols eliminar el grup ${group.name}?`)

  if (!confirmed) return

  await groupApi.remove(group.id)
  await loadData()
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4 shadow-sm py-3">
    <div class="container">
      <RouterLink to="/" class="navbar-brand d-flex align-items-center fw-bold text-white fs-4">
        <i class="bi bi-person-lines-fill me-2"></i>
        <span>Gestió de Contactes</span>
      </RouterLink>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto gap-2">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link px-3" active-class="active fw-bold text-white border-bottom border-white border-2">
              <i class="bi bi-people me-1"></i> Contactes
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/groups" class="nav-link px-3" active-class="active fw-bold text-white border-bottom border-white border-2">
              <i class="bi bi-tags me-1"></i> Grups
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/history" class="nav-link px-3" active-class="active fw-bold text-white border-bottom border-white border-2">
              <i class="bi bi-clock-history me-1"></i> Historial
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <main class="container py-2">
    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        :contacts="contacts"
        :groups="groups"
        :editing-contact="editingContact"
        :group-form="groupForm"
        :editing-group="editingGroup"
        :save-contact="saveContact"
        :delete-contact="deleteContact"
        :toggle-favorite="toggleFavorite"
        :edit-contact="editContact"
        :cancel-edit="() => editingContact = null"
        :save-group="saveGroup"
        :reset-group-form="resetGroupForm"
        :edit-group="editGroup"
        :delete-group="deleteGroup"
      />
    </RouterView>
  </main>
</template>
