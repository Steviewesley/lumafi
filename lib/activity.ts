export type ActivityStatus = 'pending' | 'success' | 'failed'

export type ActivityRecord = {
  hash: string
  chainId: number
  wallet: string
  fromSymbol: string
  toSymbol: string
  fromAmount: string
  toAmount: string
  timestamp: number
  status: ActivityStatus
}

const KEY = 'lumafi-activity'

function loadAll(): ActivityRecord[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveAll(records: ActivityRecord[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(records))
}

export function saveActivity(record: ActivityRecord) {
  const all = loadAll()
  const existing = all.findIndex((r) => r.hash.toLowerCase() === record.hash.toLowerCase())
  if (existing >= 0) {
    all[existing] = { ...all[existing], ...record }
  } else {
    all.unshift(record)
  }
  saveAll(all)
}

export function updateActivityStatus(hash: string, status: ActivityStatus) {
  const all = loadAll()
  const idx = all.findIndex((r) => r.hash.toLowerCase() === hash.toLowerCase())
  if (idx >= 0) {
    all[idx].status = status
    saveAll(all)
  }
}

export function getActivity(wallet: string, chainId: number): ActivityRecord[] {
  return loadAll().filter(
    (r) =>
      r.wallet.toLowerCase() === wallet.toLowerCase() &&
      r.chainId === chainId &&
      typeof r.hash === 'string' &&
      r.hash.startsWith('0x')
  )
}
