import { get, post } from '@/utils/request'

//获取场景列表
export function getSceneList(data) {
  return post('/index/project/scene/index', data)
}

//添加场景
export function addScene(data) {
  return post('/index/project/scene/add', data)
}
//添加子场景
export function addChildScene(data) {
  return post('/index/project/scene/addChild', data)
}
//修改场景
export function editScene(data) {
  return post('/index/project/scene/edit', data)
}

//删除场景
export function deleteScene(data) {
  return get('/index/project/scene/delete', data)
}


//场景详情
export function sceneDetail(data) {
  return get('/index/project/scene/detail', data)
}
