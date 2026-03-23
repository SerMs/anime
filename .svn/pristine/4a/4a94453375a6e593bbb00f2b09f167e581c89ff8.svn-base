<template>
  <div class="storyboard-container">
    <div class="top">
      <div class="top-left">
        <el-button class="back-btn" icon="el-icon-back" @click="goBack"></el-button>
        <div class="title-wrapper">
          <!-- 普通显示状态 -->
          <span v-if="!isEditingTitle" class="main-title-text" @click="startEditTitle">
            {{ mainTitle }}
          </span>
          <!-- 编辑输入状态 -->
          <el-input v-else ref="titleInput" v-model="mainTitle" class="title-edit-input" @blur="saveTitle"
            @keyup.enter.native="saveTitle" autofocus />
          <i v-if="!isEditingTitle" class="el-icon-edit pencil-icon" @click="startEditTitle"></i>
        </div>
      </div>

    </div>

    <div class="edit">
      <!-- 左侧：资产库 -->
      <div class="panel asset-panel">
        <div class="panel-header">
          <span class="panel-title">资产库</span>
          <el-button size="mini" class="edit-btn" @click="handleToEdit">去编辑</el-button>
        </div>
        <div class="asset-tabs">
          <el-tabs v-model="activeAssetTab" size="mini" class="asset-tab-container">
            <el-tab-pane name="character">
              <template #label>
                <el-button size="mini" class="tab-btn"
                  :class="{ active: activeAssetTab === 'character' }">人物</el-button>
              </template>
              <div class="asset-list asset-scroll-container">
                <div v-for="item in characterList" :key="item.id" class="asset-item">
                  <div class="asset-cover">
                    <img :src="item.appearance_image" />
                  </div>
                  <div class="asset-info">
                    <h4>{{ item.title }}</h4>
                    <p>{{ item.description || '' }}</p>
                  </div>
                </div>
                <div v-if="characterList.length === 0" class="empty-tip">暂无人物数据</div>
              </div>
            </el-tab-pane>
            <el-tab-pane name="scene">
              <template #label>
                <el-button size="mini" class="tab-btn" :class="{ active: activeAssetTab === 'scene' }">场景</el-button>
              </template>
              <div class="scene-list asset-scroll-container">
                <div v-if="sceneCarouselList.length > 0" class="scene-carousel-container">
                  <div v-for="carousel in sceneCarouselList" :key="carousel.parentScene.scene_id"
                    class="scene-carousel-item">
                    <CardCarousel v-model="carousel.selectedId" :items="carousel.carouselItems" item-key="scene_id"
                      title-key="title" image-key="image" :scroll-step="280"
                      @change="(id, item) => handleSceneChange(id, item, carousel.parentScene)" />
                  </div>
                </div>
                <div v-else class="empty-tip">暂无场景数据</div>
              </div>
            </el-tab-pane>
            <el-tab-pane name="item">
              <template #label>
                <el-button size="mini" class="tab-btn" :class="{ active: activeAssetTab === 'item' }">物品</el-button>
              </template>
              <div class="asset-scroll-container">
                <div class="item-grid">
                  <div v-for="it in itemList" :key="it.id" class="item-card">
                    <div class="item-card-image">
                      <img :src="it.image" :alt="it.title" />
                    </div>
                    <div class="item-card-title">{{ it.title }}</div>
                  </div>
                  <div v-if="itemList.length === 0" class="empty-tip">暂无物品数据</div>
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>

      <!-- 中间：分集列表 -->
      <div class="panel episode-panel">
        <div class="panel-header">
          <span class="panel-title">分集列表</span>
          <el-button size="mini" class="add-btn" @click="addeDiversity()">新增分集</el-button>
        </div>
        <div class="episode-list">
          <div class="episode-item" v-for="item in volumeList" :key="item.id" @click="selectVolume(item.id)"
            :class="{ 'episode-item-active': volumeId === item.id }">
            <div class="episode-cover">
              <img :src="item.cover"/>
            </div>
            <div class="episode-info">
              <div class="episode-title">
                <div class="leftTitle">
                  <span class="episode-name">{{ item.title }}</span>
                  <el-progress type=line class="episode-progress" :percentage="Number(item.progress) || 0"
                    :stroke-width="17" :text-inside="true" :format="(percentage) => `完成度${percentage}%`"></el-progress>
                </div>
                <div class="episode-actions">
                  <el-button class="icon-btn-14" icon="el-icon-edit" @click="handleEditVolume(item.id)"></el-button>
                  <el-button class="icon-btn-14" icon="el-icon-delete" @click="handleDeleteVolume(item.id)"></el-button>
                </div>
              </div>
              <p class="episode-desc">{{ item.desc }}</p>
              <div class="episode-stats">
                <span>分镜 <span class="num-large">{{ item.shotCount }}</span></span>
                <span>|</span>
                <span>图片 <span class="num-large">{{ item.imageCount }} </span></span>
                <span>|</span>
                <span>视频 <span class="num-large">{{ item.videoCount }}</span></span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- 右侧：分镜列表 -->
      <div class="panel shot-panel">
        <div class="panel-header">
          <span class="panel-title">分镜列表</span>
          <el-button size="mini" class="workbench-btn">工作台</el-button>
        </div>
        <div class="shot-list">
          <div class="shot-item" v-for="item in shotList" :key="item.id">
            <div class="shot-title">
              <span>{{ item.title }}</span>
              <div class="shot-type">
                <!-- 图片状态 -->
                <span :class="{ 'text-success': item.hasImage, 'text-danger': !item.hasImage }">
                  图片
                  <i v-if="item.hasImage" class="el-icon-check"></i>
                  <i v-else class="el-icon-close"></i>
                </span>

                <!-- 视频状态 -->
                <span :class="{ 'text-success': item.hasVideo, 'text-danger': !item.hasVideo }">
                  视频
                  <i v-if="item.hasVideo" class="el-icon-check"></i>
                  <i v-else class="el-icon-close"></i>
                </span>
              </div>
            </div>
            <div class="shot-content" v-if="item.hasImage">
              <img :src="item.content"/>
            </div>
            <div v-else>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ConfigurableModal :visible.sync="dialogVisible"
      :title="isEditMode ? diversityModalConfig.title.edit : diversityModalConfig.title.add" :form.sync="volumeForm"
      :width="diversityModalConfig.width" :config="diversityModalConfig" :is-edit-mode="isEditMode"
      :editable-keys="isEditMode ? ['diversityName', 'diversityCover'] : null" :upload-file-fn="handleCommonUpload"
      :cover-upload-fn="handleCommonUpload" @confirm="handleDiversitytConfirm" @cancel="handleDialogCancel" />
  </div>
</template>

<script>
import { projectDetail, getRoleList, getSceneList, getProductList, getVolumeList, addVolume, uploadFile, deleteVolume, editVolume, getStoryboardList, volumeDetail, projectModify } from '@/api'
import ConfigurableModal from '@/components/common/ConfigurableModal.vue'
import CardCarousel from '@/components/common/CardCarousel.vue'
export default {
  name: "StoryboardManager",
  components: {
    ConfigurableModal,
    CardCarousel
  },
  data() {
    return {
      projectId: "3c5407d3-beb7-469e-bc0e-5a38a16b4e36",//项目id
      dialogVisible: false,
      activeAssetTab: "character",
      mainTitle: "射雕英雄传",
      originTitle: '',
      isEditingTitle: false,
      volumeId: null,//分集id
      isEditMode: false, // 是否为编辑分集模式
      isSaving: false,
      volumeForm: {
        diversityName: '',
        diversityCover: '',
        originalFile: null,
        splitMode: [],
      },
      // 新建编辑项目弹窗配置
      diversityModalConfig: {
        title: {
          add: '新增分集',
          edit: '编辑分集'
        },
        width: '567px', // 宽度一致，无需区分
        fields: [
          {
            label: '分集名称',
            key: 'diversityName',
            type: 'input',
            required: true, // 新增/编辑都必填
            placeholder: '请输入分集名称'
          },
          {
            label: '项目封面',
            key: 'diversityCover',
            type: 'custom-upload',
            required: false, // 新增/编辑都非必填
            defaultValue: ''
          },
          {
            label: '添加分镜方式',
            key: 'splitMode',
            type: 'checkbox-group',
            required: true, // 新增必填，编辑时动态禁用/隐藏
            options: [
              { label: '批量导入分镜', value: 'import' },
              { label: '手动添加分镜', value: 'manual' },
              { label: 'Agent自动分镜', value: 'agent' }
            ],
            // 编辑态的控制（可根据需求选一种）
            edit: {
              disabled: true, // 编辑时禁用
            }
          },
          {
            label: '原始文件',
            key: 'originalFile',
            type: 'upload',
            required: true, // 新增必填，编辑时动态禁用/隐藏
            buttonText: '上传文件',
            tip: '上传文件限制10万字以内，支持格式：txt,pdf,docx',
            linkText: '导入模板下载',
            // 编辑态的控制
            edit: {
              disabled: true,
              // hidden: true
            }
          }
        ],
        buttons: [
          { text: '取消', action: 'cancel' },
          { text: '确认', type: 'primary', action: 'confirm' }
        ]
      },
      shotList: [],
      selectedSceneId: null,
      characterList: [], // 人物列表
      sceneCarouselList: [], // 场景轮播列表（每个元素包含父场景和轮播项数组）
      itemList: [], // 物品列表
      volumeList: [],//分集列表
      // 数据加载状态标记，避免重复请求
      dataLoaded: {
        character: false,
        scene: false,
        item: false
      },
    };
  },
  created() {
    // this.projectId = this.$route.params.id;
    // console.log("编辑的项目ID：", this.projectId);
    // this.projectDetailList();
    this.loadCharacterList();
    // 加载分集列表
    this.loadVolumeList().then(() => {
      if (this.volumeList.length > 0) {
        this.volumeId = this.volumeList[0].id;
        this.loadStoryboardList();
      }
    });
  },
  watch: {
    // 监听tab切换
    activeAssetTab(newTab) {
      if (newTab === 'scene' && !this.dataLoaded.scene) {
        this.loadSceneList();
      } else if (newTab === 'item' && !this.dataLoaded.item) {
        this.loadProductList();
      }
    },
    // 监听volumeId变化，自动重新加载分镜列表
    volumeId(newId) {
      if (newId) {
        this.loadStoryboardList();
      } else {
        this.shotList = [];
      }
    }
  },
  methods: {

    //回到上一页
    goBack() {
      window.history.back();
    },
    // 开始编辑主标题
    startEditTitle() {
      this.originTitle = this.mainTitle;
      this.isEditingTitle = true;
      this.$nextTick(() => {
        if (this.$refs.titleInput) {
          this.$refs.titleInput.focus();
        }
      });
    },
    // 保存主标题
    async saveTitle() {
      if (this.isSaving) return;
      this.isEditingTitle = false;
      this.isSaving = true;
      if (this.mainTitle === this.originTitle) {
        this.isSaving = false;
        return
      }
      try {
        await projectModify({
          pro_no: this.projectId,
          name: this.mainTitle
        })
        this.$message.success('标题修改成功！')
      } catch (error) {
        console.error('修改标题出错：', error)
        this.mainTitle = this.originTitle
      } finally {
        this.isSaving = false;
      }
  },
  editAllTitle() {
    this.startEditTitle();
  },
  //资产库编辑
  handleToEdit() {
    this.$router.push({
      path: "/assetConfig",
      query: {
        projectId: this.projectId
      }
    })
  },
  //获取项目详情数据
  async projectDetailList() {
    try {
      const res = await projectDetail({ pro_no: this.projectId })
      console.log('项目详情', res)
    } catch (error) {
      console.error('获取项目详情失败:', error)  }

  },
  handleSceneChange(id, item, parentScene) {
    // 切换场景后的业务逻辑
    console.log('切换场景:', id, item, '父场景:', parentScene)
  },
  // 获取分集详情
  async handleEditVolume(id) {
    try {
      this.isEditMode = true
      this.volumeId = id
      const res = await volumeDetail({ id })
      if (res && res.data) {
        const way = {
          manual: 'manual',
          import: 'import',
          agent: 'agent'
        };
        const importFile = res.data.import_file;
        let originalFileVal = importFile;
        if (importFile && typeof importFile === 'string') {
          const name = importFile.split('/').pop() || '已上传文件';
          originalFileVal = { name, url: importFile, fullurl: importFile };
        }

        this.volumeForm = {
          diversityName: res.data.title || '',
          diversityCover: res.data.cover_image || '',
          originalFile: originalFileVal,
          splitMode: way[res.data.way] != null ? way[res.data.way] : ''
        }
      } else {
        this.$message.error('获取分集详情失败')
        return
      }
      this.dialogVisible = true
    } catch (error) {
      console.error('获取分集详情失败:', error)  }
  },
  // 加载人物列表
  async loadCharacterList() {
    if (this.dataLoaded.character) return;
    try {
      const res = await getRoleList({ pro_no: this.projectId });
      if (res && res.data && res.data.list) {
        this.characterList = res.data.list.map(item => ({
          id: item.id,
          title: item.title || '',
          appearance_image: item.image.replace(/\\/g, '')|| '',
          description: (item.statuslist && item.statuslist[0] && item.statuslist[0].description) || ''
        }));
        this.dataLoaded.character = true;
      }
    } catch (error) {
      console.error('获取人物列表失败:', error);    }
  },
  // 加载场景列表
  async loadSceneList() {
    if (this.dataLoaded.scene) return;
    try {
      const res = await getSceneList({ pro_no: this.projectId });
      if (res && res.data && res.data.list) {
        // 过滤出 parent_id=0 的场景（父场景）
        const parentScenes = res.data.list.filter(item => item.parent_id === 0);

        // 为每个父场景创建一个轮播组件数据
        this.sceneCarouselList = parentScenes.map(parentScene => {
          // 轮播项 = 父场景 + 所有子场景
          const carouselItems = [
            {
              title: parentScene.title,
              image: parentScene.image || '',
            }
          ];

          // 添加所有子场景到轮播项
          if (parentScene.child_list && Array.isArray(parentScene.child_list) && parentScene.child_list.length > 0) {
            parentScene.child_list.forEach(child => {
              carouselItems.push({
                title: child.title,
                image: child.image || '',
              });
            });
          }

          return {
            parentScene: {
              title: parentScene.title,
              image: parentScene.image || '',
            },
            carouselItems: carouselItems,
            selectedId: parentScene.scene_id // 默认选中父场景
          };
        });

        this.dataLoaded.scene = true;
      }
    } catch (error) {
      console.error('获取场景列表失败:', error);   }
  },
  // 加载物品列表
  async loadProductList() {
    if (this.dataLoaded.item) return;
    try {
      const res = await getProductList({ pro_no: this.projectId });
      if (res && res.data && res.data.list) {
        this.itemList = res.data.list.map(item => ({
          id: item.id || Math.random(),
          title: item.title || '',
          image: item.image || ''
        }));
        this.dataLoaded.item = true;
      }
    } catch (error) {
      console.error('获取物品列表失败:', error);   }
  },
  //加载分集列表
  async loadVolumeList() {
    try {
      const res = await getVolumeList({ pro_no: this.projectId })
      console.log('分集数据', res)
      this.volumeList = res.data.list.map(item => ({
        id: item.volume_id,
        title: item.title || '',
        percentage: item.percentage || '',
        cover: item.cover_image || '',
        shotCount: item.shotCount || 0,
        imageCount: item.imageCount || 0,
        videoCount: item.videoCount || 0,
        desc: item.desc || '',

      }));
      return this.volumeList;
    } catch (error) {
      console.error('获取分集列表失败:', error);   }
  },


  //上传分集图片/文件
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
  //添加分集事件
  async handleDiversitytConfirm(volumetFormData) {
    // console.log('当前表单数据：', this.volumeForm);
    // console.log('添加分集')

    try {
      // 公共校验：名称、封面
      if (!volumetFormData.diversityName || !String(volumetFormData.diversityName).trim()) {
        this.$message.error('请输入分集名称');
        return;
      }
      const coverImageUrl = typeof volumetFormData.diversityCover === 'string'
        ? volumetFormData.diversityCover.trim()
        : '';
      if (!coverImageUrl) {
        this.$message.error('请上传分集封面图片');
        return;
      }

      if (this.isEditMode) {
        // 编辑模式：仅更新标题与封面
        const editPayload = {
          id: this.volumeId,
          pro_no: this.projectId,
          title: String(volumetFormData.diversityName).trim(),
          cover_image: coverImageUrl,
        }
        await editVolume(editPayload)
        this.$message.success('编辑分集成功')
      } else {
        // 新增模式：调用 addVolume 接口
        const splitModeArr = Array.isArray(volumetFormData.splitMode)
          ? volumetFormData.splitMode
          : (volumetFormData.splitMode ? [volumetFormData.splitMode] : []);

        if (splitModeArr.length === 0) {
          this.$message.error('请选择至少一种分镜添加方式');
          return;
        }

        // 取第一个选中的方式（如果支持多选，可能需要调整逻辑）
        const splitMode = splitModeArr[0];
        const needFile = splitMode === 'agent' || splitMode === 'import';
        const originalFileVal = volumetFormData.originalFile;
        const originalFileUrl = typeof originalFileVal === 'string'
          ? originalFileVal
          : (originalFileVal && (originalFileVal.fullurl || originalFileVal.url)) || '';
        if (needFile && !originalFileUrl) {
          this.$message.error('选择批量导入分镜/Agent自动分镜时，必须上传原始文件');
          return;
        }
        const payload = {
          pro_no: this.projectId,
          title: String(volumetFormData.diversityName).trim(),
          cover_image: coverImageUrl,
          way: splitMode,
          import_file: needFile ? originalFileUrl : undefined,
        };
        await addVolume(payload);
        this.$message.success('新增分集成功');
      }
      this.dialogVisible = false
      this.isEditMode = false
      this.loadVolumeList()
    } catch (error) {
      console.error('分集提交失败:', error);    }
  },
  //删除分集
  async handleDeleteVolume(id) {

    try {
      await this.$confirm('确定要删除该分集吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })

      await deleteVolume({ id })
      this.$message.success('删除成功！')
      await this.loadVolumeList()
    } catch (e) {
      if (e === 'cancel' || e === 'close') {
        this.$message({ type: 'info', message: '已取消删除' })
        return
      }
      console.error('删除分集失败:', e)  }
  },
  //打开分集弹框
  addeDiversity() {
    // 进入新增模式并重置表单
    this.isEditMode = false
    this.volumeForm = {
      diversityName: '',
      diversityCover: '',
      originalFile: null,
      splitMode: []
    }
    this.dialogVisible = true
  },
  //关闭分集添加弹框
  handleDialogCancel() {
    this.dialogVisible = false;
    this.isEditMode = false
  },
  // 点击分集项，切换选中的分集并加载分镜
  selectVolume(volumeId) {
    this.volumeId = volumeId;
  },
  //获取分镜列表
  async loadStoryboardList() {
    try {
      const res = await getStoryboardList({ volume_id: this.volumeId })
      this.shotList = res.data.list.map(item => ({
        id: item.volume_id,
        desc: item.desc || '',
        hasImage: Array.isArray(item.image_list) && item.image_list.length > 0,
        hasVideo: Array.isArray(item.video_list) && item.video_list.length > 0,
        content: Array.isArray(item.image_list) && item.image_list.length > 0
          ? item.image_list[0].image || ''
          : ''
      }));
    } catch (error) {
      console.error('获取分镜列表失败:', error);   }
  },
},
};
</script>

<style scoped lang="scss">
@import "@/styles/element-variables.scss";

.storyboard-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #03101A;
  color: #fff;
  overflow: hidden;
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background-color: #03101A;
  border-bottom: 1px solid #1e293b;
  flex-shrink: 0;
  height: 40px;
}

.top-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background-color: rgba(255, 255, 255, 0.1);
  border: none;
  color: #fff;

  &:hover,
  &:focus {
    background-color: rgba(255, 255, 255, 0.2);
    color: #fff;
  }
}

.title-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.main-title-text {
  font-size: 20px;
  font-weight: bold;
  height: 20px;
  background: linear-gradient(90deg, #7A4CFF, #2A91F1);
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 8px rgba(139, 92, 246, 0.5);
}

.edit {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.panel {
  background-color: #121212;
  border-radius: 8px;
  margin: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.panel-title {
  font-size: 18px;
  font-weight: 600;
}

.edit-btn,
.add-btn,
.workbench-btn {
  @include primary-button-style;

  &:hover,
  &:focus,
  &:active {
    @include primary-button-style;
  }
}

.asset-panel {
  flex: 4;
  min-width: 260px;
  overflow: hidden;
}

.asset-tabs {
  margin-bottom: 16px;
  flex-shrink: 0;
}


.tab-btn:hover,
.tab-btn.active {
  @include primary-button-style;
}



.asset-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;
}

.asset-item {
  background: #242424;
  border-radius: 8px;
  padding: 5px;
  display: flex;
  gap: 12px;
  padding: 8px 0;
}

.asset-cover img {
  width: 100px;
  height: 120px;
  border-radius: 6px;
  object-fit: cover;
}

.asset-info h4 {
  margin: 0 0 8px 0;
  font-size: 14px;
  line-height: 1.4;
}

.asset-info p {
  margin: 0;
  font-size: 12px;
  color: #a0a0b8;
  line-height: 1.5;
}

.item-grid {
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.item-card {

  background-color: #242424;
  border-radius: 10px;
  padding: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.item-card-image {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: #0a0a0a;
  aspect-ratio: 3 / 4;
}

.item-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.item-card-title {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  line-height: 20px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.episode-panel {
  flex: 7;
  min-width: 0;
  overflow: hidden;
}

.episode-list {
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;
}

.episode-item {
  display: flex;
  gap: 12px;
  padding: 2px;
  height: 125px;
  background-color: #242424;
  border-radius: 6px;
  margin-bottom: 12px;
  align-items: center;
}

.episode-item-active {
  background-color: rgba(64, 158, 255, 0.05);
}

.episode-cover img {
  width: 97px;
  height: 115px;
  border-radius: 4px;
  object-fit: cover;
}

.episode-info {
  flex: 1;
  overflow: hidden;
}

.episode-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.episode-name {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
}

.episode-progress {
  width: 67px;
  height: 20px;
}

.episode-desc {
  margin: 0 0 20px 0;
  font-size: 12px;
  color: #a0a0b8;
  overflow: hidden;
}

.episode-stats {
  font-size: 12px;
  color: #80809a;
  display: flex;
  align-items: center;
  gap: 35px;

  .num-large {
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    margin-left: 8px;
  }
}

.episode-actions {
  display: flex;
  gap: 2px;
  flex-shrink: 0;
  margin-right: 5px;
}

.leftTitle {
  display: flex;
  align-items: center;
  gap: 5px;
}

.icon-btn-14 {
  width: 14px;
  height: 14px;
  padding: 0;

}


.shot-panel {
  flex: 7;
  min-width: 0;
  overflow: hidden;
}

.shot-list {
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;
}

.shot-item {
  background-color: #242424;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 12px;
}

.shot-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.shot-type {
  display: flex;
  gap: 12px;
  font-size: 12px;
}

.text-success {
  color: #2D8FF2;
}

.text-danger {
  color: #FF1919;
}

.shot-content {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 0;
}

.shot-content img {
  width: 440px;
  height: 180px;
  border-radius: 4px;
  object-fit: cover;
  display: block;
}

.shot-content p {
  color: #a0a0b8;
  line-height: 1.5;
}

.scene-list {
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;
}

.scene-carousel-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.scene-carousel-item {
  width: 100%;
  flex-shrink: 0;
}

.empty-tip {
  text-align: center;
  color: #a0a0b8;
  padding: 20px;
  font-size: 14px;
}

.asset-scroll-container {
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px 0
}
</style>
<style lang="scss">
.asset-tab-container .el-tabs__content {
  height: 100vh;
}
</style>
