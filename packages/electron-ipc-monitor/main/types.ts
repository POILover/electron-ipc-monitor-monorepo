export interface IpcMonitorData {
  id: string
  channel: string
  status: 'pending' | 'fulfilled' | 'rejected'
  args: any[]
  perf: number
  result?: any
  error?: any
}

export interface MonitorOptions {
  shortcut?: Electron.Accelerator
  language?: 'zh' | 'en'
  url?: string
}

export type MonitorOptionsResolved = {
  shortcut: Electron.Accelerator
  language: 'zh' | 'en'
  url?: string
}

export interface MonitorWindow {
  id: number
  parentWindowId: number
  title: string
}
