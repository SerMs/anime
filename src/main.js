// (runtime-only or standalone) @ 代表 src目录
import Vue from "vue";
import "normalize.css/normalize.css"; // 格式化浏览器默认样式

import ElementUI from "element-ui";
import "@/styles/element-variables.scss";
import axios from "axios";

import "@/styles/index.css"; // 全局 样式 css
import "../static/icon/iconfont.css"; // 全局 样式 css

import App from "./App";
import store from "./store";
import router from "./router";

import bus from "@/utils/bus";
import {parseTime} from "@/utils/index";
import func from "@/utils/func"; // 常用函数 注册全局
import { get, post, postJson, putJson, del } from "@/utils/request";
import { _get, _post, _postJson, _putJson, _del } from "@/utils/_request";

import components from "@/components"; // 全局组件

Vue.prototype.$axios = axios;
Vue.prototype.$get = get;
Vue.prototype.$post = post;
Vue.prototype.$postJson = postJson;
Vue.prototype.$putJson = putJson;
Vue.prototype.$del = del;
Vue.prototype.$_get = _get;
Vue.prototype.$_post = _post;
Vue.prototype.$_postJson = _postJson;
Vue.prototype.$_putJson = _putJson;
Vue.prototype.$_del = _del;
Vue.prototype.$parseTime = parseTime;

const loadingOption = {
  text: "正在处理中，请耐心等待...",
  background: "rgba(0, 0, 0, 0.5)"
};

Vue.prototype.$loadingOption = loadingOption;

Vue.use(ElementUI);
Vue.use(bus);
Vue.use(func);
Vue.use(components);

const isDebugMode = process.env.NODE_ENV !== "production";
Vue.config.debug = isDebugMode;
Vue.config.devtools = isDebugMode;
Vue.config.productionTip = isDebugMode;

/* eslint-disable no-new */
new Vue({
  el: "#animeAI",
  router,
  store,
  render: h => h(App)
});
window.eventBus = new Vue();
