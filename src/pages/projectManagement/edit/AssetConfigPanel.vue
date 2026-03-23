<template>
  <div class="asset-config-panel">
    <!-- 顶部区域 -->
    <div class="top">
      <el-button icon="el-icon-back" @click="goBack" size="mini">返回</el-button>
      <span class="top-title">标题占位</span>
    </div>

    <!-- 资产核心区域 -->
    <div class="asset">
      <!-- 标签栏 -->
      <div class="asset-tabs">
        <el-button v-for="tab in tabList" :key="tab.name" :class="['tab-btn', { active: activeAssetType === tab.name }]"
          @click="handleTabChange(tab.name)">
          {{ tab.label }}
        </el-button>
      </div>
      <div class="asset-scroll-content">
        <AssetSelector :asset-type="activeAssetType" v-model="selectedAssetId" :asset-list="getAssetListType()"
          :config="getAssetConfigType()" @asset-click="openDescDialog" :project-id="projectId" />
      </div>
    </div>

    <SelectDescDialog :visible.sync="descDialogVisible" :resource-type="activeAssetType"
      :resource-id="selectedAssetId" :project-id="projectId" :scene-parent-id="sceneParentId" />
  </div>
</template>

<script>
import AssetSelector from '@/pages/projectManagement/edit/AssetSelector.vue';
import SelectDescDialog from '@/pages/projectManagement/edit/SelectDescDialog.vue';
export default {
  components: { AssetSelector, SelectDescDialog },
  data() {
    return {
      activeAssetType: 'character',
      selectedAssetId: '',
      descDialogVisible: false,
      projectId: '',
      // scene 弹窗拉树时需要的 parent_id（由场景卡片数据透传）
      sceneParentId: 0,
      tabList: [
        { label: '人物', name: 'character' },
        { label: '场景', name: 'scene' },
        { label: '物品', name: 'product' }
      ],
      characterAssets: [],
      sceneAssets: [],
      productAssets: []
    }
  },
  created() {
    this.projectId = this.$route.query.projectId;
  },
  methods: {
    handleTabChange(name) {
      this.activeAssetType = name;
    },
    getAssetListType() {
      return {
        character: this.characterAssets,
        scene: this.sceneAssets,
        product: this.productAssets
      }[this.activeAssetType] || [];
    },
    getAssetConfigType() {
      return {
        character: { assetName: '角色', cardWidth: '240px', cardHeight: '350px' },
        scene: { assetName: '场景', cardWidth: '420px', cardHeight: '234px' },
        product: { assetName: '物品', cardWidth: '240px', cardHeight: '350px' }
      }[this.activeAssetType] || {};
    },
    openDescDialog(payload) {
      if (this.activeAssetType === 'scene' && payload && typeof payload === 'object') {
        this.selectedAssetId = payload.sceneId;
        this.sceneParentId = payload.parent_id;
      } else {
        this.selectedAssetId = payload;
        this.sceneParentId = 0;
      }
      this.descDialogVisible = true;
    },
    goBack() {
      this.$router.go(-1);
    }
  }
}
</script>

<style scoped lang="scss">
@import "@/styles/element-variables.scss";


.asset-config-panel {
  height: 100vh;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 12px;
}


.top {
  display: flex;
  align-items: center;
  gap: 8px;

  .top-title {
    font-size: 20px;
    font-weight: bold;
    background: linear-gradient(90deg, #7A4CFF, #2A91F1);
    background-clip: text;
    color: transparent;
    text-shadow: 0 0 8px rgba(139, 92, 246, 0.5);
  }
}

.asset {
  flex: 1;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 10px;
  background-color: #121212;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: hidden;
}


.asset-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);

  .tab-btn {
    &.active {
      @include primary-button-style;
    }
  }
}

.asset-scroll-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;

}
</style>
