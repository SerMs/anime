<template>

  <el-dialog :visible.sync="dialogVisible" class="asset-library-dialog" width="720px" top="20vh"
    :close-on-click-modal="true" :destroy-on-close="true" @close="handleClose" :z-index="3000" :show-close="false"
    :model="true" custom-class="blur-dialog" :append-to-body="true">
    <div class="asset-library">
      <div class="asset-page-header">
        <div class="asset-header-top">
          <span class="title-text">资产库</span>
          <i class="el-icon-close close-icon" @click="handleClose"></i>
        </div>
        <div class="asset-header-bottom">
          <div class="asset-tabs">
            <el-radio-group v-model="activeTab">
              <el-radio-button label="personal">个人</el-radio-button>
              <el-radio-button label="team">团队</el-radio-button>
            </el-radio-group>

          </div>
          <span class="tips-text">当前仅展示置顶素材</span>
        </div>
      </div>



      <!-- 资产内容区域 -->
      <div class="asset-content">
        <div class="asset-grid">
          <div class="asset-item" v-for="(asset, index) in currentAssetList" :key="index" @click="selectAsset(asset)"
            :class="{ selected: selectedAsset && selectedAsset.url === asset.url }">
            <img :src="asset.url" alt="素材图片" />
          </div>
          <!-- 空状态提示 -->
          <div v-if="currentAssetList.length === 0" class="empty-tips">
            暂无资产数据
          </div>
        </div>
      </div>
      <div class="asset-page-footer">
        <el-button type="default" @click="handleClose">取消</el-button>
        <el-button type="primary" @click="handleConfirm">
          确认
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { taskDetail } from '@/api'
export default {
  name: 'AssetLibrary',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      activeTab: 'personal',
      selectedAsset: null,
      personalAssets: [],  // 个人资产数据
      teamAssets: [],     // 团队资产数据
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit('update:visible', val);
      },

    },
    currentAssetList() {
      return this.activeTab === 'personal' ? this.personalAssets : this.teamAssets;
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.activeTab = 'personal';
        this.selectedAsset = null;
        this.loadAssetData();
      }
    },
    activeTab() {
      // 切换标签时重新加载数据
      this.loadAssetData();
    }
  },
  created() {
    this.loadAssetData();
  },
  methods: {
    selectAsset(asset) {
      this.selectedAsset = asset;
    },
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },
    handleConfirm() {
      if (this.selectedAsset) {
        this.$emit('confirm', this.selectedAsset);
        this.handleClose();
      }
    },
    //资产库详情
    async loadAssetData() {
      try {
        const requestParams = {
          type: 'image',
          status: 'completed',
          ...(this.activeTab === 'team' && { team_id: sessionStorage.getItem("team_id"), })
        };
        const res = await taskDetail(requestParams)

        const rawList = (res.data && res.data.list) ? res.data.list : [];
        console.log('资产库原始数据', rawList)
        const assetList = [];
        rawList.forEach(item => {
          try {
            if (item.output_assets) {
              const outputAssets = JSON.parse(item.output_assets);
              if (Array.isArray(outputAssets) && outputAssets.length > 0) {
                const firstAsset = outputAssets[0];
                if (firstAsset.url) {
                  assetList.push({
                    url: firstAsset.url,
                    fullurl: firstAsset.url,
                    id: item.id,
                  });
                }
              }
            }
          } catch (parseError) {
            console.error('解析 output_assets 失败:', parseError, item);
          }
        });

        console.log('处理后的资产列表', assetList);

        // 根据当前标签赋值到对应数据数组
        if (this.activeTab === 'personal') {
          this.personalAssets = assetList;
        } else {
          this.teamAssets = assetList;
        }
      } catch (error) {
        console.error('获取资产库详情失败:', error)
      }
    }
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/element-variables.scss";

.asset-library {
  display: flex;
  flex-direction: column;
  height: 600px;
}


.asset-page-header {
  padding: 20px 24px;


  .asset-header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    .title-text {
      font-size: 18px;
      font-weight: 500;
    }

    .close-icon {
      font-size: 18px;
      cursor: pointer;
      transition: color 0.2s;

    }
  }

  .asset-header-bottom {
    display: flex;
    align-items: center;
    gap: 10px;

    .tips-text {
      font-size: 12px;
      color: #00C4F9;
    }
  }
}


// 内容区域（滚动适配）
.asset-content {
  padding: 24px;
  overflow-y: auto;

  .asset-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    justify-content: flex-start;


  }

  .asset-item {
    width: 120px;
    height: 120px;
    border: 2px solid transparent;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.2s;
    border-radius: 5px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    &.selected {
      border-color: #1989fa;
      box-shadow: 0 0 0 2px rgba(25, 137, 250, 0.2);
    }

    &:hover {
      border-color: rgba(25, 137, 250, 0.5);
    }
  }
}

// 底部操作栏
.asset-page-footer {
  padding: 16px 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: auto;
}
</style>

<style lang="scss">
.blur-dialog.el-dialog {
  backdrop-filter: blur(8px);
}
</style>
