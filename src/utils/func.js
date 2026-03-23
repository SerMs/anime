import Vue from 'vue'
import * as func from '@/utils'
// 注册全局函数

let install = function () {
  Object.keys(func).forEach(key => {
    Vue.prototype[key] = func[key]
  })
}
export default { install }
