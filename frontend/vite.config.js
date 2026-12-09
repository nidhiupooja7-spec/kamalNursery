import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

function normalizeBase(rawUrl) {
  const value = (rawUrl || '').trim()
  if (!value || value === '/') return '/'

  let pathname = value
  if (/^https?:\/\//i.test(value)) {
    try {
      pathname = new URL(value).pathname
    } catch {
      pathname = '/'
    }
  }

  const trimmed = pathname.replace(/^\/+|\/+$/g, '')
  if (!trimmed) return '/'

  try {
    return encodeURI(`/${decodeURI(trimmed)}/`)
  } catch {
    return encodeURI(`/${trimmed}/`)
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = normalizeBase(env.VITE_URL || env.VITE_BASE_URL)

  return {
    base,
    plugins: [react(), tailwindcss()],
  }
})
