import store from '@/store'
import router from '@/router'

function checkPermission (el, binding) {
  const { value } = binding
  const btns = store.getters && store.getters.btnPermissionMenus

  let hasPermission = false
  const p0 = router.currentRoute.path // this.$route.path
  const p1 = p0.split('/')
  const p2 = p1.slice(0, 3)
  const path = p2.join('/')
  if (Array.isArray(value)) {
    let fg = true
    for (let i = 0, len = value.length; i < len; i++) {
      const ele = value[i]
      const str = ele[0] === '/' ? ele : '/' + ele
      const fullPath = path + str
      if (!btns.includes(fullPath)) {
        fg = false
        hasPermission = fg
        break
      }
      hasPermission = fg
    }
  } else {
    const str = value[0] === '/' ? value : '/' + value
    const fullPath = path + str
    hasPermission = btns.includes(fullPath)
  }
  if (!hasPermission) {
    el.parentNode && el.parentNode.removeChild(el)
  }
}

export default {
  inserted (el, binding) {
    checkPermission(el, binding)
  },
  update (el, binding) {
    checkPermission(el, binding)
  }
}
