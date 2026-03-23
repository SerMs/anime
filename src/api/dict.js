import { get } from '@/utils/request'

//获取项目列表
export function getVisal(params) {
  return get('/index/project/index/getAspectStyleList', params)
}
