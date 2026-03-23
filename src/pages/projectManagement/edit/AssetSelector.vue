<template>
  <div class="asset-selector">
    <!-- 资产卡片列表区域 -->
    <div class="asset-list-wrapper">
      <div class="asset-list">
        <!-- 新增入口卡片 -->
        <div class="asset-card asset-card--add" :class="{ 'scene-type': assetType === 'scene' }"
          :style="{ width: config.cardWidth, height: config.cardHeight }">
          <div class="add-card-inner">
            <div class="add-item" @click="handleAddNew">
              <i class="el-icon-plus"></i>
              <span>新增{{ config.assetName }}</span>
            </div>
            <div class="add-item" @click="hadleAssetLibrary">
              <i class="el-icon-folder-opened"></i>
              <span>库中选择</span>
            </div>
          </div>
        </div>
        <!-- 编辑卡片 -->
        <div v-if="showEditCard" class="asset-card asset-card--edit" :class="{ 'scene-type': assetType === 'scene' }"
          :style="{ width: config.cardWidth, height: config.cardHeight }">
          <div class="upload-area">
            <el-upload class="avatar-uploader" :show-file-list="false" :http-request="handleAssetUpload"
              :before-upload="beforeAssetUpload" action="#">
              <div v-if="assetForm.image" class="uploaded-image-preview">
                <img :src="assetForm.image" class="preview-img" />
                <i class="el-icon-delete delete-preview" @click.stop="handleDeletePreview"></i>
              </div>

              <button v-else class="upload-btn">
                <i class="el-icon-plus"></i>
                <span v-if="assetType === 'scene'">上传场景图</span>
                <span v-else-if="assetType === 'character'">上传人物</span>
                <span v-else>上传武器</span>
              </button>
            </el-upload>
          </div>

          <div class="form-area">
            <div class="form-item">
              <label>{{ config.assetName }}名</label>
              <el-input :placeholder="getAssetPlaceholder('name')" class="input-border-radius-asset"
                v-model="assetForm.title" />
            </div>
            <div class="form-item">
              <label>描述</label>
              <el-input :placeholder="getAssetPlaceholder('prompt')" class="input-border-radius-asset"
                v-model="assetForm.prompt" />
            </div>
            <div class="edit-actions">
              <el-button type="default" style=" border: 1px solid rgba(255, 255, 255, 0.6);"
                @click="handleCancel">取消</el-button>
              <el-button type="primary" @click="handleConfirm">确认</el-button>
            </div>
          </div>


        </div>

        <!-- 资产卡片列表 -->
        <div v-for="item in assetList" :key="item.id" class="asset-card" :class="{
          'asset-card--active': item.id === value,
          'scene-type': assetType === 'scene'
        }" :style="{ width: config.cardWidth, height: config.cardHeight }" @click="handleAssetClick(item)">
          <div class="image-area">
            <div class="asset-image" v-if="item.image">
              <img :src="item.image" />
              <i class="el-icon-close asset-card-close" @click="deleteAsset(item.id)" @click.stop></i>
              <div v-if="assetType === 'scene'" class="scene-text-layer">
                <div class="scene-title text-ellipsis">{{ item.title || '未命名场景' }}</div>
              </div>
            </div>
          </div>
          <div class="asset-info" v-if="assetType !== 'scene'">
            <div class="asset-title text-ellipsis">角色：{{ item.name || '未命名' }}</div>
            <div class="asset-prompt text-ellipsis">描述：{{ item.prompt }}</div>
          </div>
        </div>

        <!-- 占位：当资产列表为空时（只有新增 + 编辑） -->
        <div v-if="!assetList || assetList.length === 0" class="empty-tip">
          暂无{{ config.assetName }}
        </div>
      </div>
    </div>
    <AssetLibrary :visible.sync="visible" @confirm="handleAssetConfirm" />
  </div>
</template>

<script>
import { addProduct, addRole, addScene, deleteProduct, deleteRole, deleteScene, getProductList, getRoleList, getSceneList, uploadFile } from '@/api';
import AssetLibrary from '@/components/common/AssetLibrary.vue';
export default {
  name: 'AssetSelector',
  components: {
    AssetLibrary
  },
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    // 资产类型：character / scene / product
    assetType: {
      type: String,
      default: 'character'
    },
    // 资产列表
    assetList: {
      type: Array,
      default: () => []
    },
    config: {
      type: Object,
      default: () => ({
        assetName: '资产',
        cardWidth: '220px',
        cardHeight: '320px'
      })
    },
    projectId: {
      type: [String, Number],
      required: true,
      default: ''
    }
  },
  data() {
    return {
      visible:false,
      // 控制编辑卡片显示/隐藏
      showEditCard: false,
      sceneList: [],
      productList: [],
      characterList: [],
      dataLoaded: {
        scene: false,
        product: false,
        character: false
      },
      assetForm: {
        title: '',
        prompt: '',
        image: ''
      }
    }
  },
  computed: {
    // 根据当前资产类型返回对应的列表
    assetList() {
      const listMap = {
        character: this.characterList,
        scene: this.sceneList,
        product: this.productList
      };
      const list = listMap[this.assetType] || [];
      return list.map(item => ({
        id: item.id,
        name: item.title || '',
        // 仅 scene 透传给父组件，用于弹窗拉树时传 parent_id
        parent_id: item.parent_id,
        prompt: item.prompt || '',
        image: item.image || ''
      }));
    }
  },
  watch: {
    // 监听资产类型变化，切换时加载对应数据
    assetType: {
      immediate: true,
      handler(newType) {
        if (newType && this.projectId) {
          this.loadDataByType(newType);
        }
      }
    },
  },
  methods: {
    // 重置资产表单
    resetAssetForm() {
      this.assetForm = {
        title: '',
        prompt: '',
        image: ''
      };
    },
    getAssetPlaceholder(type) {
      const placeholderMap = {
        character: {
          name: '请输入角色名',
          prompt: '请输入角色描述或提示词'
        },
        scene: {
          name: '请输入场景名',
          prompt: '请输入场景描述或提示词'
        },
        product: {
          name: '请输入物品名',
          prompt: '请输入物品描述或提示词'
        }
      };
      return placeholderMap[this.assetType][type];
    },
    // 根据资产类型加载对应数据
    loadDataByType(type) {
      switch (type) {
        case 'character':
          this.loadCharacterList();
          break;
        case 'scene':
          this.loadSceneList();
          break;
        case 'product':
          this.loadProductList();
          break;
        default:
          break;
      }
    },
    // 点击新增按钮，显示编辑卡片
    handleAddNew() {
      this.showEditCard = true
    },
    //点击资产库选择
    hadleAssetLibrary() {
      this.visible = true
    },
    //资产库图片选择
    handleAssetConfirm(asset) {
      if (asset) {
        const assetUrl = asset.fullurl || asset.url;
        console.log('资产库选择的图片', assetUrl)
        if (!assetUrl) {
          this.$message.error('选择失败：未获取到图片地址');
          return;
        }
        this.visible = false;
        // 打开编辑卡片
        this.showEditCard = true;

        // 填充图片URL到上传区域
        this.assetForm.image = assetUrl;

      }
    },
    // 上传前校验
    beforeAssetUpload(file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/bmp', 'image/gif', 'image/webp'];
      const isValidType = validTypes.includes(file.type);
      const isLt10M = file.size / 1024 / 1024 < 10;

      if (!isValidType) {
        this.$message.error('仅支持上传 jpg、png、bmp、jpeg、gif、webp 格式的图片');
        return false;
      }
      if (!isLt10M) {
        this.$message.error('上传图片大小不能超过 10MB');
        return false;
      }
      return true;
    },
    async handleAssetUpload(uploadOptions) {
      // 校验文件
      const file = uploadOptions && uploadOptions.file ? uploadOptions.file : null
      if (!file) {
        if (uploadOptions && uploadOptions.onError) {
          uploadOptions.onError(new Error('未选择文件'))
        }
        return
      }

      try {
        // 调用上传接口
        const uploaded = await this.handleCommonUpload(file)
        const fullurl = uploaded.fullurl || uploaded.url

        // 校验返回结果
        if (!fullurl) {
          if (this.$message && this.$message.error) this.$message.error('上传失败：未返回图片地址')
          if (uploadOptions && uploadOptions.onError) {
            uploadOptions.onError(new Error('未返回图片地址'))
          }
          return
        }

        if (!this.formData) {
          this.formData = {}
        }
        this.assetForm.image = fullurl
        if (this.$message && this.$message.success) {
          this.$message.success('图片上传成功')
        }


        // 触发成功回调
        if (uploadOptions && uploadOptions.onSuccess) {
          uploadOptions.onSuccess(uploaded, file)
        }
      } catch (e) {
        //  异常处理
        console.error('资产图片上传失败:', e)
        if (this.$message && this.$message.error) this.$message.error('图片上传失败，请稍后重试')
        if (uploadOptions && uploadOptions.onError) {
          uploadOptions.onError(e)
        }
      }
    },

    //上传图片
    async handleCommonUpload(rawFile, context) {
      const formData = new FormData()
      formData.append('file', rawFile)
      const res = await uploadFile(formData)
      const fullurl = res && res.code ? (res.code.fullurl || '') : ''
      const url = res && res.code ? (res.code.url || '') : ''
      if (!fullurl && !url) {
        this.$message.error('上传失败：未返回文件地址')
      }
      return { fullurl, url }
    },
    //删除卡片
    async deleteAsset(assetId) {
      try {
        await this.$confirm(`确定要删除该${this.config.assetName}吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        });

        // 根据资产类型调用不同的删除接口
        let res;
        switch (this.assetType) {
          case 'character':
            res = await deleteRole({ role_id: assetId, pro_no: this.projectId });
            break;
          case 'scene':
            res = await deleteScene({ scene_id: assetId, pro_no: this.projectId });
            break;
          case 'product':
            res = await deleteProduct({ product_id: assetId, pro_no: this.projectId });
            break;
          default:
            this.$message.error('不支持的资产类型');
            return;
        }

        // 删除成功
        this.$message.success(`删除${this.config.assetName}成功`);
        // 如果删除的是当前选中的资产，清空选中状态
        if (this.value === assetId) {
          this.$emit('input', '');
        }
        // 重新加载数据
        this.reloadCurrentTypeData();
      } catch (error) {
        // 取消删除或删除失败
        if (error !== 'cancel') {
          console.error(`删除${this.config.assetName}失败:`, error);
          this.$message.error(`删除${this.config.assetName}失败，请稍后重试`);
        }
      }
    },
    // 点击确认按钮，提交新增资产
    async handleConfirm() {
      try {
        // 构造请求参数
        const params = {
          pro_no: this.projectId,
          title: this.assetForm.title,
          ...(this.assetType === 'scene'
            ? { prompt: this.assetForm.prompt }
            : { desc: this.assetForm.prompt }),
          image: this.assetForm.image,
        };

        let res;
        // 根据资产类型调用不同的新增接口
        switch (this.assetType) {
          case 'character':
            res = await addRole(params);
            break;
          case 'scene':
            res = await addScene(params);
            break;
          case 'product':
            res = await addProduct(params);
            break;
          default:
            this.$message.error('不支持的资产类型');
            return;
        }
        this.$message.success(`新增${this.config.assetName}成功`);
        // 隐藏编辑卡片
        this.showEditCard = false;
        // 重置表单
        this.resetAssetForm();
        // 重新加载对应类型的数据列表
        this.reloadCurrentTypeData();
      } catch (error) {
        console.error(`新增${this.config.assetName}失败:`, error);
      }
    },
    //重新加载列表数据
    reloadCurrentTypeData() {
      this.dataLoaded[this.assetType] = false;
      this.loadDataByType(this.assetType);
    },

    // 点击取消按钮，隐藏编辑卡片
    handleCancel() {
      this.showEditCard = false;
      // 重置表单
      this.resetAssetForm();
    },
    // 删除预览图片
    handleDeletePreview() {
      this.assetForm.image = '';
    },
    // 点击资产卡片，触发事件
    handleAssetClick(item) {
      this.$emit('input', item.id)
      if (this.assetType === 'scene') {
        this.$emit('asset-click', { sceneId: item.id, parent_id: item.parent_id })
      } else {
        this.$emit('asset-click', item.id)
      }
    },
    // 加载人物列表
    async loadCharacterList() {
      if (this.dataLoaded.character) return;
      if (!this.projectId) return;
      try {
        const res = await getRoleList({ pro_no: this.projectId });
        if (res && res.data && res.data.list) {
          this.characterList = res.data.list.map(item => ({
            id: item.role_id,
            title: item.title || '',
            image: item.image|| '',
            prompt: (item.statuslist && item.statuslist[0] && item.statuslist[0].prompt) || ''
          }));
          this.dataLoaded.character = true;
        }
      } catch (error) {
        console.error('获取人物列表失败:', error);
      }
    },
    //加载场景列表
    async loadSceneList() {
      if (this.dataLoaded.scene) return;
      if (!this.projectId) return;
      try {
        const res = await getSceneList({ pro_no: this.projectId });
        if (res && res.data && res.data.list) {
          this.sceneList = res.data.list
            .filter(item => item.parent_id === 0)
            .map(scene => ({
              id: scene.scene_id,
              title: scene.title || '',
              image: scene.image || '',
              parent_id: scene.parent_id
            }));

          this.dataLoaded.scene = true;
        }
      } catch (error) {
        console.error('获取场景列表失败:', error);
      }
    },
    // 加载物品列表
    async loadProductList() {
      if (this.dataLoaded.product) return;
      if (!this.projectId) return;
      try {
        const res = await getProductList({ pro_no: this.projectId });
        if (res && res.data && res.data.list) {
          this.productList = res.data.list.map(item => ({
            id: item.product_id,
            title: item.title || '',
            image: item.image || '',
            prompt: (item.statuslist && item.statuslist[0] && item.statuslist[0].prompt) || ''

          }));
          this.dataLoaded.product = true;
        }
      } catch (error) {
        console.error('获取物品列表失败:', error);

      }
    },
  }
}
</script>

<style scoped lang="scss">
.asset-selector {
  display: flex;
  height: 100%;
  color: #e5e5e5;
}

.add-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  cursor: pointer;
  opacity: 0.85;
}

.add-item i {
  font-size: 18px;
}

.sidebar-edit-card {
  flex: 1;
  background: #18191f;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.upload-area {
  background: #2C2C2C;
  width: 220px;
  height: 195px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.upload-btn {
  background: #666666;
  border: none;
  border-radius: 8px;
  padding: 10px 18px;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-area {
  padding: 10px;
}

.form-item {
  display: flex;
  align-items: center;
  padding: 2px;
  gap: 0px;
}

.form-item label {
  width: 80px;
  font-size: 14px;
  color: #a0a3b1;
}

.edit-actions {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.asset-list-wrapper {
  flex: 1;
}

.asset-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
}

.asset-card {
  background: #242424;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 10px;
}

.asset-card--add {
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-card-inner {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.asset-card--active {
  border-color: #409eff;
  box-shadow: 0 0 0 1px rgba(64, 158, 255, 0.4);
}

.image-area {
  border-radius: 5px;
  width: 220px;
  height: 240px;
  background: #2C2C2C;
}

.asset-image {

  display: flex;
  justify-content: center;
  position: relative;
  flex: 1;
  overflow: hidden;
}

.asset-image img {
  width: 140px;
  height: 240px;
  object-fit: cover;
}

.uploaded-image-preview {
  width: 220px;
  height: 195px;
  height: 100%;
  position: relative;
  border-radius: 8px;
  overflow: hidden;

  .preview-img {
    width: 220px;
    height: 195px;
    object-fit: cover;
  }

  .delete-preview {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(255, 0, 0, 0.7);
    }
  }
}

.asset-card-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: rgba(255, 0, 0, 0.7);
  }
}

.asset-card:hover .asset-card-close {
  opacity: 1;
  visibility: visible;
}

.asset-info {
  width: 240px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 5px;
}

.asset-title {
  margin-bottom: 4px;
}

.text-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #D9D9D9;
  font-size: 16px;
}

.scene-type {
  &.asset-card {
    padding: 0px;

    .scene-text-layer {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 8px 12px;
      text-align: center;
      box-sizing: border-box;

      .scene-title {
        font-size: 16px;
        color: #fff;
      }
    }
  }

  &.asset-card--edit {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 20px;
    padding: 20px;
    box-sizing: border-box;

    // 场景类型的上传区样式
    .upload-area {
      width: 149px;
      height: 194px;
      border: 1px dashed #666;
      background: transparent;
      border-radius: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-shrink: 0; // 防止被压缩

      // 场景上传按钮样式
      .upload-btn {
        background: transparent;
        border: none;
        font-size: 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 20px;
        padding: 0;
        color: #999;
        cursor: pointer;

        i {
          font-size: 20px;
        }
      }

      .uploaded-image-preview {
        width: 149px;
        height: 194px;
      }
    }

    // 场景类型的表单区样式
    .form-area {
      flex: 1; // 占满剩余宽度
      padding: 0;
      display: flex;
      flex-direction: column;

      // 场景表单项样式
      .form-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;

        label {
          font-size: 16px;
          color: #999;
        }

      }

      // 底部按钮区域
      .edit-actions {
        margin-top: 20px;
        display: flex;
        justify-content: center;
        gap: 12px;
      }
    }
  }

  &.asset-card {
    .image-area {
      width: 100%;
      height: 100%;
    }

    .asset-image {
      width: 420px;
      height: 234px;
    }

    .asset-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }
  }
}
</style>
