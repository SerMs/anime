import { post } from '@/utils/request'

// 文件/图片上传接口
export function uploadFile(file) {
  return post('/index/ajax/upload', file )
}
