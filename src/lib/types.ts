export type Severity = 'low' | 'mod' | 'high'

export interface ScanResult {
  name: string
  sev: Severity
  label: string
  steps: string[]
  at?: string
}

export interface ChatMsg {
  me: boolean
  text: string
}
