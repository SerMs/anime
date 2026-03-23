import TextEllipsis from "@/components/textEllipsis";

// 设为全局组件
const components = { TextEllipsis };

export default {
  install: Vue => {
    Object.keys(components).forEach(key => {
      Vue.component(components[key].name, components[key]);
    });
  }
};
