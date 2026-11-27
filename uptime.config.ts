// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: '服务状态监控',
  links: [],
}

const workerConfig: WorkerConfig = {
  monitors: [
    {
      id: 'supabase_api_1',
      name: 'veloceon Supabase p',
      method: 'GET',
      target: 'https://gsljuhzrnzqsfvhitkox.supabase.co/rest/v1/',
      tooltip: 'veloceon 保活与状态监控',
      expectedCodes: Array.of(401),
      timeout: 10000,
    },
    {
      id: 'supabase_api_2',
      name: 'veloceon Supabase s',
      method: 'GET',
      target: 'https://vjhrckjwayuobusqzasu.supabase.co/rest/v1/',
      tooltip: 'veloceon 保活与状态监控',
      expectedCodes: Array.of(401),
      timeout: 10000,
    },
  ],
  notification: {
    timeZone: 'Asia/Shanghai',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
