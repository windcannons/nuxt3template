import { http } from '~/api/request'

export interface DashboardStats {
  totalUsers: number
  activeUsers: number
  newToday: number
  growth: number
  trend: { date: string; value: number }[]
  roles: { name: string; value: number }[]
}

export const getDashboardStats = () => http.get<DashboardStats>('/api/stats')
