import { post } from '@/utils/request'

//获取分镜列表
export function getStoryboardList(data) {
  return post('/index/project/volume_chapter/index', data)
}
