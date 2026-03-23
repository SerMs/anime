import store from "@/store";
import axios from "axios";
import { Message } from "element-ui";
import qs from "qs";
import apiConfig from "./config";

const expireCode = [100000, 100001, 100002, 1003]; // 异常 状态码
let needLoadingRequestCount = 0;
const service = axios.create({
  baseURL: apiConfig.baseApi // process.env.VUE_APP_BASE_API, // url = base url + request url
  // withCredentials: true, // send cookies when cross-domain requests
  // timeout: 18 * 1000 // 请求超时 时间
});

// 固定写死的token（临时使用）
// const FIXED_TOKEN = "3e9c8008-a032-4f36-bbed-00a9e44a0b2d";
// 请求拦截器
service.interceptors.request.use(
  config => {
    const isLoading = store.getters.isLoading;
    !isLoading && store.commit("common/updateLoading", true);
    needLoadingRequestCount++;

    // ========== 原有动态token逻辑（临时注释）==========
    const tokenExpireTime = sessionStorage.getItem("tokenExpireTime");
    let token = sessionStorage.getItem("token");
    const timeStamp = +new Date();
    if (tokenExpireTime && tokenExpireTime <= timeStamp) {
      store.commit("common/updateTokenTimeExpire", true);
    }
    if (token) {
      config.headers["token"] = token;
    }

    // ========== 临时使用固定token ==========
    // config.headers["token"] = FIXED_TOKEN;

    return config;
  },
  error => {
    // console.log(error) // for debug
    return Promise.reject(error);
  }
);

// 响应拦截器
service.interceptors.response.use(
  response => {
    needLoadingRequestCount--;
    if (needLoadingRequestCount <= 0) {
      needLoadingRequestCount = 0;
      const isLoading = store.getters.isLoading;
      isLoading && store.commit("common/updateLoading", false);
    }
    const res = response.data;
    if (typeof res.code === 'object' && res.msg === '上传成功') {
      return res;
    }
    if (res.code !== 1) {
      // 100000 token为空  100001 token 过期；1003：token续期失败；100002 token 错误 512系统维护
      if (res.code === 512) {
        store.commit("common/updateMaintenance", true);
        return Promise.reject(res || "Error");
      }
      if (expireCode.includes(res.code)) {
        // 重新登录
        store.commit("common/updateTokenExpire", true);
      } else if (res.code === 500) {
        // code为500会在这统一弹出处理（弹框只有一个），不需要自己单独在页面请求catch中处理
        Message({
          message: res.msg,
          type: "error",
          duration: 5 * 1000
        });
      } else {
        Message({
          message: res.msg,
          type: "error",
          duration: 5 * 1000
        });
      }
      return Promise.reject(res || "Error"); // new Error()
    }
    return res;
  },
  error => {
    needLoadingRequestCount--;
    const isResponseErr = store.getters.isResponseErr;
    !isResponseErr && store.commit("common/updateResponseErr", true);
    // console.log('err-->' + error)
    return Promise.reject(error);
  }
);

export default service;

export function get(url, params) {
  if (!params) params = {};
  params["t"] = new Date().getTime(); // get方法加一个时间参数,解决ie下可能缓存问题.
  return service({
    url,
    method: "get",
    params
  });
}

//  封装post请求
export function post(url, data, headers) {
  // 支持 FormData 上传（multipart/form-data），避免 qs.stringify 破坏文件内容
  if (typeof FormData !== "undefined" && data instanceof FormData) {
    return service({
      url,
      method: "post",
      data,
      headers
    });
  }
  return service({
    url,
    method: "post",
    data: qs.stringify(data),
    headers
  });
}

//  封装post请求 headers: {'Content-Type': 'application/json;charset=UTF-8'}
export function postJson(url, data) {
  return service({
    url,
    method: "post",
    data
  });
}

//  封装put请求
export function putJson(url, data) {
  return service({
    url,
    method: "put",
    data
  });
}

//  封装delete请求
export function del(url, params) {
  return service({
    url,
    method: "delete",
    params
  });
}
