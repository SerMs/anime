
const state = {
  winWidth: 1366,        // 浏览器窗口宽度（初始默认值）
  winHeight: 768,        // 浏览器窗口高度（初始默认值）
  loading: false,        // 全局请求加载状态
  responseErr: false,    // 全局请求响应错误状态
  tokenTimeExpire: false,// Token超时状态
  maintenance: false,    // 系统维护状态（code=512）
  tokenExpire: false,     // Token过期/错误状态（expireCode列表）
};

const mutations = {
  // 更新全局加载状态
  updateLoading(state, status) {
    state.loading = status;
  },
  // 更新全局响应错误状态
  updateResponseErr(state, status) {
    state.responseErr = status;
  },
  // 更新Token超时状态
  updateTokenTimeExpire(state, status) {
    state.tokenTimeExpire = status;
  },
  // 更新系统维护状态
  updateMaintenance(state, status) {
    state.maintenance = status;
  },
  // 更新Token过期状态
  updateTokenExpire(state, status) {
    state.tokenExpire = status;
  },
  // 更新浏览器窗口尺寸
  updateWinSize(state, { width, height }) {
    state.winWidth = width;
    state.winHeight = height;
  },
};

const actions = {
  // 异步更新窗口尺寸（支持外部调用）
  setWinSize({ commit }, size) {
    commit('updateWinSize', size);
  }
};

const getters = {
  isLoading: state => state.loading,        // 获取全局加载状态
  isResponseErr: state => state.responseErr // 获取全局响应错误状态
};

export default {
  namespaced: true, // 开启命名空间，避免mutation/actions命名冲突
  state,
  mutations,
  actions,
  getters
};
