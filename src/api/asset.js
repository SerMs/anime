import { post } from '@/utils/request'

// 新建资产库详情
export function taskDetail(data) {
  return post('/index/tasks/index', data)
}
