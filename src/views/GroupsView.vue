<script setup lang="ts">
import type { Group } from '../data/interfaces'
import GroupForm from '../components/GroupForm.vue'
import GroupList from '../components/GroupList.vue'

defineProps<{
  groups: Group[]
  groupForm: Group
  editingGroup: Group | null
  saveGroup: () => void
  resetGroupForm: () => void
  editGroup: (group: Group) => void
  deleteGroup: (group: Group) => void
}>()
</script>

<template>
  <div class="row g-4">
    <!-- Formulari de Grups -->
    <section class="col-md-5">
      <GroupForm
        :group-form="groupForm"
        :editing-group="editingGroup"
        :save-group="saveGroup"
        :reset-group-form="resetGroupForm"
      />
    </section>

    <!-- Llistat de Grups -->
    <section class="col-md-7">
      <GroupList
        :groups="groups"
        :edit-group="editGroup"
        :delete-group="deleteGroup"
      />
    </section>
  </div>
</template>
