import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);
/**
 * 重写路由的push方法 避免报错
 */
const routerPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(error => error);
};
const staticRoutes = [
  {
    path: "/",
    name: "login",
    component: () => import(/* webpackChunkName: "base" */ "@/pages/login.vue")
  },
  {
    path: "/home",
    name: "home",
    redirect: "/imageGgeneration",
    component: () =>
      import(/* webpackChunkName: "base" */ "@/pages/layout/home.vue"),
    children: [
      {
        path: "/imageGgeneration",
        name: "imageGgeneration",
        component: () =>
          import(
            /* webpackChunkName: "base" */ "@/pages/imageGgeneration/index.vue"
          )
      },
      {
        path: "/imageEditing",
        name: "imageEditing",
        component: () =>
          import(
            /* webpackChunkName: "base" */ "@/pages/imageEditing/index.vue"
          )
      },
      {
        path: "/videoGeneration",
        name: "videoGeneration",
        component: () =>
          import(
            /* webpackChunkName: "base" */ "@/pages/videoGeneration/index.vue"
          )
      },
      {
        path: "/lipSync",
        name: "lipSync",
        component: () =>
          import(/* webpackChunkName: "base" */ "@/pages/lipSync/index.vue")
      },
      {
        path: "/userManagement",
        name: "userManagement",
        component: () =>
          import(
            /* webpackChunkName: "base" */ "@/pages/userManagement/index.vue"
          )
      },
      {
        path: "/projectManagement",
        name: "projectManagement",
        component: () =>
          import(
            /* webpackChunkName: "base" */ "@/pages/projectManagement/index.vue"
          )
      }, {
        path: "/projectManagement/edit/:id?",
        name: "projectManagementEdit",
        component: () =>
          import(/* webpackChunkName: "base" */ "@/pages/projectManagement/edit/index.vue"),
        meta: { title: "项目编辑" }

      },
      {
        path: "/assetConfig",
        name: "assetConfig",
        component: () =>
          import(/* webpackChunkName: "asset" */ "@/pages/projectManagement/edit/AssetConfigPanel.vue"),
        meta: { title: "资产库配置" }
      },
	  {
	    path: "/projectManagement/:pro_id/:volume_id",
	    name: "StoryboardManagement",
	    component: () =>
	      import(/* webpackChunkName: "base" */ "@/pages/projectManagement/edit/storyboard.vue"),
	    meta: { title: "分镜工作台" }
	  
	  },

      { path: "*", redirect: "/user-manage" }
    ]
  }
];

const router = new Router({
  mode: "history",
  routes: staticRoutes
});

export default router;
