import type { Snapshot } from './kuma.server'

export type Service = Snapshot['groups'][number]['services'][number]

export const POLL_INTERVAL = 60_000
export const MAX_READING_AGE = 5 * 60_000

export const labels = ['Down', 'Operational', 'Pending', 'Maintenance', 'Unknown'] as const

export function serviceState(service: Service, now: number) {
  const last = service.checks.at(-1)

  return last && now - last.time < MAX_READING_AGE ? last.status : 4
}

export function overallStatus(snapshot: Snapshot | null, now: number, failed: boolean) {
  if (!snapshot) return { state: 4, label: 'Status unavailable' }
  if (failed) return { state: 2, label: 'Updates interrupted' }

  const states = snapshot.groups.flatMap((group) => group.services.map((service) => serviceState(service, now)))

  if (states.length === 0) return { state: 4, label: 'No services monitored' }

  if (states.includes(0)) {
    return { state: 0, label: states.every((state) => state === 0) ? 'All services down' : 'Partial outage' }
  }

  if (snapshot.incidents.length > 0 || snapshot.history?.some((incident) => incident.active)) {
    return { state: 2, label: 'Active incident' }
  }

  if (states.includes(4)) return { state: 4, label: 'Incomplete monitoring data' }
  if (states.includes(2)) return { state: 2, label: 'Checks pending' }
  if (states.includes(3) || snapshot.maintenance.length > 0) return { state: 3, label: 'Maintenance in progress' }

  return { state: 1, label: 'All systems operational' }
}

export function utc(time: number) {
  return `${new Date(time).toISOString().slice(11, 19)} UTC`
}
