import { get, post } from '@/utils/request'

//获取物品列表
export function getProductList(data) {
  return post('/index/project/product/index', data)
}

//添加物品
export function addProduct(data) {
  return post('/index/project/product/add', data)
}
//修改物品
export function editProduct(data) {
  return post('/index/project/product/edit', data)
}
//删除物品
export function deleteProduct(data) {
  return get('/index/project/product/delete', data)
}


//物品详情
export function productDetail(data) {
  return get('/index/project/product/delete', data)
}


//状态列表
export function getProductStatusList(data) {
  return post('/index/project/product_status/index', data)
}

//添加状态
export function addProductStatus(data) {
  return post('/index/project/product_status/add', data)
}

//修改状态
export function editProductStatus(data) {
  return post('/index/project/product_status/edit', data)
}

//删除状态
export function deleteProductStatus(data) {
  return get('/index/project/product_status/delete', data)
}

//状态详情
export function productStatusDetail(data) {
  return get('/index/project/product_status/detail', data)
}
