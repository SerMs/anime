import axios from 'axios'
import qs from 'qs'
import apiConfig from './config'

const service = axios.create({
  baseURL: apiConfig.baseApi
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const token = sessionStorage.getItem('token')
    if (token) config.headers['token'] = token
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code !== 0) return Promise.reject(res || 'Error')
    return res
  },
  error => {
    return Promise.reject(error)
  }
)

export function _get (url, params, timeout = null) {
  if (!params) params = {}
  params['t'] = new Date().getTime() // get方法加一个时间参数,解决ie下可能缓存问题.
  return service({
    url,
    method: 'get',
    timeout,
    params
  })
}

//  封装post请求
export function _post (url, data, timeout = null) {
  return service({
    url,
    method: 'post',
    timeout,
    data: qs.stringify(data)
  })
}

//  封装post请求 headers: {'Content-Type': 'application/json;charset=UTF-8'}
export function _postJson (url, data, timeout = null) {
  return service({
    url,
    method: 'post',
    timeout,
    data
  })
}

//  封装put请求
export function _putJson (url, data) {
  return service({
    url,
    method: 'put',
    data
  })
}

//  封装delete请求
export function _del (url, params) {
  return service({
    url,
    method: 'delete',
    params
  })
}
