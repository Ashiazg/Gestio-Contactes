<script setup lang="ts">
import { computed } from 'vue'
import type { Contact } from '../data/interfaces'
import CallHistory from '../components/CallHistory.vue'

const props = defineProps<{
  contacts: Contact[]
}>()

const allHistory = computed(() => {
  return props.contacts
    .flatMap((contact) =>
      contact.callHistory.map((item) => ({
        ...item,
        contactName: `${contact.name} ${contact.surname}`,
        contactPhone: contact.phone,
      })),
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})
</script>

<template>
  <div class="row g-4">
    <!-- Historial de trucades i missatges -->
    <section class="col-12">
      <CallHistory :history="allHistory" />
    </section>
  </div>
</template>
