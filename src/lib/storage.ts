import type { ScanResult } from './types'

const KEY = 'smartcare-scans'

export function loadScans(): ScanResult[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]') as ScanResult[]
  } catch {
    return []
  }
}

export function saveScan(r: ScanResult): ScanResult[] {
  const list = [{ ...r, at: new Date().toLocaleString() }, ...loadScans()].slice(0, 5)
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* storage unavailable */ }
  return list
}
