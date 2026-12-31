import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import apiService from 'src/services/api'

export const useZayavkaStore = defineStore('zayavka', () => {
  const zayavki = ref([])
  const loading = ref(false)
  const error = ref(null)
  const pagination = ref({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0,
    hasNext: false,
    hasPrev: false
  })
  const filters = ref({})
  const stats = ref(null)

  const activeZayavki = computed(() => (zayavki.value || []).filter(z => z.status === 'Активная'))
  const byTzeh = computed(() => {
    const grouped = {}
    for (const z of (zayavki.value || [])) {
      if (!grouped[z.tzeh]) grouped[z.tzeh] = []
      grouped[z.tzeh].push(z)
    }
    return grouped
  })
  const uniqueTzehs = computed(() => [...new Set((zayavki.value || []).map(z => z.tzeh))].sort())
  const uniqueProfessias = computed(() => [...new Set((zayavki.value || []).map(z => z.professia))].sort())

  // Полный список (из статичного vacancies.json на GitHub Pages или API).
  // Витрина больше не ждёт пробуждения Render: статика отдаётся мгновенно,
  // API в фоне лишь освежает данные, если доступен.
  const allZayavki = ref([])
  const staticLoaded = ref(false)

  function sortKey(i) {
    const d = String(i.date || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/)
    return d ? Number(d[3]) * 10000 + Number(d[2]) * 100 + Number(d[1]) : 0
  }

  function applyView() {
    const f = filters.value || {}
    let arr = [...allZayavki.value]
    if (f.tzeh) arr = arr.filter(z => String(z.tzeh) === String(f.tzeh))
    if (f.professia) {
      const q = String(f.professia).toLowerCase()
      arr = arr.filter(z => String(z.professia || '').toLowerCase().includes(q))
    }
    if (f.schedule) arr = arr.filter(z => z.schedule === f.schedule)
    if (f.experience_required) arr = arr.filter(z => z.experience_required === f.experience_required)
    arr.sort((a, b) => sortKey(b) - sortKey(a))

    const limit = 20
    const pages = Math.max(1, Math.ceil(arr.length / limit))
    const page = Math.min(Math.max(1, Number(f.page) || 1), pages)
    const slice = arr.slice((page - 1) * limit, page * limit)
    zayavki.value = slice
    pagination.value = {
      page, limit, total: arr.length, pages,
      hasNext: page < pages, hasPrev: page > 1
    }
  }

  function saveCache() {
    try {
      localStorage.setItem('uvz_zayavki_cache', JSON.stringify({
        data: allZayavki.value, ts: Date.now()
      }))
    } catch (e) { /* quota — ignore */ }
  }

  async function fetchStatic() {
    try {
      const res = await fetch('/vacancies.json', { cache: 'no-cache' })
      if (!res.ok) return false
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) {
        allZayavki.value = data
        staticLoaded.value = true
        return true
      }
    } catch (e) { /* ignore */ }
    return false
  }

  async function fetchAllFromApi() {
    try {
      const response = await apiService.getZayavki({ limit: 500 })
      const data = response?.data || []
      if (data.length > 0) {
        allZayavki.value = data
        staticLoaded.value = true
        return true
      }
    } catch (e) { /* Render спит или недоступен — остаёмся на статике */ }
    return false
  }

  // Фоновое освежение: если API доступен — обновляем полный список тихо
  function refreshFromApiInBackground() {
    fetchAllFromApi().then(ok => {
      if (ok) { applyView(); saveCache() }
    }).catch(() => {})
  }

  async function fetchZayavki(newFilters = {}) {
    loading.value = true
    error.value = null
    const hadAll = allZayavki.value.length > 0
    Object.assign(filters.value, newFilters)

    if (!hadAll) {
      // 1) свежий localStorage-кэш (мгновенно)
      try {
        const cached = JSON.parse(localStorage.getItem('uvz_zayavki_cache') || 'null')
        if (cached && cached.data?.length > 0) {
          allZayavki.value = cached.data
          staticLoaded.value = true
        }
      } catch (e) { /* ignore */ }
      // 2) статичный JSON с GitHub Pages (быстро, без Render)
      if (!allZayavki.value.length) {
        await fetchStatic()
      }
      // 3) API — только если статики нет вовсе
      if (!allZayavki.value.length) {
        await fetchAllFromApi()
      }
      if (allZayavki.value.length) saveCache()
      else error.value = 'Не удалось загрузить вакансии'
    }

    if (allZayavki.value.length) {
      applyView()
      // фон: освежить с API, если он проснулся
      refreshFromApiInBackground()
    }

    loading.value = false
  }

  async function fetchNextPage() {
    if (!pagination.value.hasNext || loading.value) return
    await fetchZayavki({ ...filters.value, page: pagination.value.page + 1 })
  }

  async function fetchPrevPage() {
    if (!pagination.value.hasPrev || loading.value) return
    await fetchZayavki({ ...filters.value, page: pagination.value.page - 1 })
  }

  async function setFilters(newFilters) {
    await fetchZayavki({ ...newFilters, page: 1 })
  }

  async function clearFilters() {
    filters.value = {}
    await fetchZayavki({})
  }

  async function fetchStats() {
    try {
      stats.value = await apiService.getZayavkiStats()
    } catch (e) {
      console.error('fetchStats error:', e)
    }
  }

  async function createZayavka(data) {
    loading.value = true
    try {
      const newZayavka = await apiService.createZayavka(data)
      zayavki.value.unshift(newZayavka)
      pagination.value.total += 1
      return newZayavka
    } catch (e) {
      error.value = e.message || 'Failed to create vacancy'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function updateZayavka(id, data) {
    try {
      const updated = await apiService.updateZayavka(id, data)
      const index = zayavki.value.findIndex(z => (z._id || z.id) === id)
      if (index !== -1) {
        zayavki.value[index] = { ...zayavki.value[index], ...updated }
      }
      return updated
    } catch (e) {
      error.value = e.message || 'Failed to update vacancy'
      throw e
    }
  }

  async function archiveZayavka(id) {
    try {
      const updated = await apiService.archiveZayavka(id)
      const index = zayavki.value.findIndex(z => (z._id || z.id) === id)
      if (index !== -1) {
        zayavki.value[index] = { ...zayavki.value[index], ...updated }
      }
      return updated
    } catch (e) {
      error.value = e.message || 'Failed to archive vacancy'
      throw e
    }
  }

  async function deleteZayavka(id) {
    try {
      await apiService.deleteZayavka(id)
      const index = zayavki.value.findIndex(z => (z._id || z.id) === id)
      if (index !== -1) {
        zayavki.value.splice(index, 1)
        pagination.value.total -= 1
      }
    } catch (e) {
      error.value = e.message || 'Failed to delete vacancy'
      throw e
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    zayavki, loading, error, pagination, filters, stats,
    activeZayavki, byTzeh, uniqueTzehs, uniqueProfessias,
    fetchZayavki, fetchNextPage, fetchPrevPage, setFilters, clearFilters,
    fetchStats, createZayavka, updateZayavka, archiveZayavka, deleteZayavka, clearError
  }
})