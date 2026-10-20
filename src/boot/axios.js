import { boot } from 'quasar/wrappers'
import axios from 'axios'

let apiInstance = null

const getBaseUrl = () => {
  if (typeof window !== 'undefined' && window.__RUNTIME_CONFIG__ && window.__RUNTIME_CONFIG__.VUE_APP_API_URL) {
    return window.__RUNTIME_CONFIG__.VUE_APP_API_URL
  }
  return process.env.VUE_APP_API_URL || 'http://localhost:8000'
}

const getApi = () => {
  // Always create fresh instance with current config
  const instance = axios.create({ baseURL: getBaseUrl() })

  // Attach auth token (if logged in) to every request.
  // Without this, /api/zayavki/my, PATCH/DELETE etc. always got 401.
  instance.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  return instance
}

// Export a proxy object that delegates to a fresh lazy instance
const apiProxy = new Proxy({}, {
  get(target, prop) {
    const api = getApi()
    return api[prop]
  }
})

export default boot(({ app }) => {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = apiProxy

  // Anonymous visit beacon: once per browser session, counts unique session loads.
  try {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('visit_counted')) {
      sessionStorage.setItem('visit_counted', '1')
      const base = getBaseUrl()
      if (base && !base.includes('localhost')) {
        fetch(base + '/api/stats/visit', { method: 'POST', keepalive: true }).catch(() => {})
      }
    }
  } catch (e) { /* private mode etc. — ignore */ }
})

export { axios, apiProxy as api }