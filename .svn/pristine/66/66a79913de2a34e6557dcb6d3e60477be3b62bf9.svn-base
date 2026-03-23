<!-- 主体框架页面 -->
<template>
  <div class="admin-layout">
    <!-- 左侧侧边栏 -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <img src="@/assets/logo.jpg" style="width: 142px;height: 40px;" />
        <img src="@/assets/icons/pre-left.png" style="width: 22px; height: 22px;" />
      </div>

      <nav class="menu">
        <router-link v-for="item in menuList" :key="item.path" :to="item.path" class="menu-item"
          :class="{ active: $route.path === item.path }">
          <img :src="item.icon" :alt="item.name" class="menu-icon" />
          <span class="menu-text">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <div class="qrcode">
          <p>专线客服</p>
          <img src="@/assets/wechat.png" />
        </div>
        <div class="points">
          <span>充值 0</span>
          <span>赠送 0</span>
        </div>
        <div class="user-info">
          <span class="username">
            <i class="iconfont iconyonghu-1"></i>{{$store.getters.userData.nickname}}
          </span>
          <el-popover
            placement="top-end"
            width="170"
			trigger="hover"
          	>
            <div>
              <div @click="lout">退出</div>
            </div>
            <span class="pot" slot="reference">...</span>
          </el-popover>
        </div>
      </div>
    </aside>

    <!-- 右侧主内容区 -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: "AdminLayout",
  data() {
    return {
      menuList: [
        {
          path: "/imageGgeneration",
          name: "图片生成",
          icon: require('@/assets/icons/icon_generation.png')
        },
        {
          path: "/imageEditing",
          name: "图像编辑",
          icon: require('@/assets/icons/icon_edit.png')
        },
        {
          path: "/videoGeneration",
          name: "视频生成",
          icon: require('@/assets/icons/icon_video_generation.png')
        },
        {
          path: "/lipSync",
          name: "对口型",
          icon: require('@/assets/icons/icon_lip.png')
        },
        {
          path: "/userManagement",
          name: "用户管理",
          icon: require('@/assets/icons/icon_user_management.png')
        },
        {
          path: "/projectManagement",
          name: "项目管理",
          icon: require('@/assets/icons/icon_pro_management.png')
        }
      ]
    };
  },
  methods: {
  	  lout(){
  		  sessionStorage.clear()
  		  this.$router.push({ path: "/" });
  	  },
  }
};
</script>

<style lang="scss" scoped>
// 全局变量
$bg-main: #03101a;
$sidebar-bg: #020b13;
$menu-item-bg: rgba(255, 255, 255, 0.05);
$active-color: #409eff;
$text-light: #a8accc;
$border-color: rgba(255, 255, 255, 0.1);

.admin-layout {
  display: flex;
  width: 100vw;
  height: 100vh;
  background: $bg-main;
  overflow: hidden;
}

// 左侧侧边栏
.sidebar {
  width: 240px;
  background: $sidebar-bg;
  display: flex;
  flex-direction: column;
  border-right: 1px solid $border-color;

  .sidebar-header {
    padding: 20px;
    border-bottom: 1px solid $border-color;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 27px;
  }

  .menu {
    flex: 1;
    padding: 20px 0;

    .menu-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 20px;
      color: $text-light;
      text-decoration: none;
      transition: all 0.3s;
      border-left: 3px solid transparent;

      &:hover {
        background: $menu-item-bg;
        color: #fff;
      }

      &.active {
        background: rgba($active-color, 0.1);
        color: $active-color;
        border-left-color: $active-color;
      }

      .menu-icon {
        width: 20px;
        height: 17.5px;
      }

      .menu-text {
        font-size: 14px;
        color: white;
      }
    }
  }

  .sidebar-footer {
    padding: 20px 20px 30px;
    border-top: 1px solid $border-color;

    .qrcode {
      text-align: center;
      margin-bottom: 15px;

      p {
        color: white;
        font-size: 16px;
        margin: 0 0 12px;
      }

      img {
        width: 100px;
        height: 100px;
        border-radius: 8px;
        margin-bottom: 8px;
      }
    }

    .points {
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: white;
      padding: 0 10px 20px;
    }

    .user-info {
      width: 100%;
      height: 40px;
      display: flex;
      align-items: center;
      background: #181a1f;
      border-radius: 20px;
      position: relative;

      .username {
        color: white;
        font-size: 14px;
        padding: 0 20px;
        i {
          margin-right: 6px;
        }
      }

      .pot {
        color: white;
        position: absolute;
        right: 0;
		top: 0;
        width: 40px;
        height: 40px;
        line-height: 24px;
        font-size: 24px;
        text-align: center;
        background: #24262a;
        border-radius: 50%;
        cursor: pointer;
      }
    }
  }
}

// 右侧主内容区
.main-content {
  flex: 1;
  padding: 40px 30px 20px;
  color: white;
  font-size: 14px;
  overflow-y: auto;

  // 隐藏滚动条
  &::-webkit-scrollbar {
    width: 0;
  }
  scrollbar-width: none;
}
</style>
