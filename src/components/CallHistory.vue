<script setup lang="ts">
defineProps<{
  history: Array<{
    id: number
    type: 'call' | 'message'
    date: string
    direction: 'received' | 'sent'
    description: string
    contactName: string
    contactPhone: string
  }>
}>()
</script>

<template>
  <div class="card shadow-sm border-0">
    <div class="card-header bg-white py-3">
      <h2 class="h5 mb-0 text-dark fw-bold">
        <i class="bi bi-clock-history me-2 text-primary"></i>
        Historial de crides i missatges
      </h2>
    </div>
    <div class="card-body p-0">
      <div v-if="history.length === 0" class="p-5 text-center text-muted">
        <i class="bi bi-chat-square-text fs-1 text-muted opacity-50 mb-3 d-block"></i>
        <span>No hi ha historial disponible.</span>
      </div>

      <div class="table-responsive">
        <table v-if="history.length > 0" class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">Tipus</th>
              <th>Direcció</th>
              <th>Contacte</th>
              <th>Telèfon</th>
              <th>Data</th>
              <th class="pe-4">Descripció</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in history" :key="item.id">
              <td class="ps-4">
                <span class="badge rounded-pill px-3 py-2 fw-semibold" :class="item.type === 'call' ? 'bg-primary text-white' : 'bg-info text-dark'">
                  <i class="bi me-1" :class="item.type === 'call' ? 'bi-telephone-fill' : 'bi-chat-left-dots-fill'"></i>
                  {{ item.type === 'call' ? 'Trucada' : 'Missatge' }}
                </span>
              </td>
              <td>
                <span class="fw-semibold small d-inline-flex align-items-center">
                  <i class="bi me-1" :class="item.direction === 'received' ? 'bi-arrow-down-left text-success fs-5' : 'bi-arrow-up-right text-primary fs-5'"></i>
                  {{ item.direction === 'received' ? 'Rebut' : 'Enviat' }}
                </span>
              </td>
              <td class="fw-semibold text-dark">{{ item.contactName }}</td>
              <td class="text-muted">{{ item.contactPhone }}</td>
              <td class="small">{{ new Date(item.date).toLocaleString('ca-ES', { dateStyle: 'short', timeStyle: 'short' }) }}</td>
              <td class="pe-4 text-secondary small">{{ item.description }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
