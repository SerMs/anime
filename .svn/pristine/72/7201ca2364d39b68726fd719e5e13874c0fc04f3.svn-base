<template>
  <el-dialog :visible="dialogVisible" width="800px" :show-close="false" class="right-side-dialog"
    custom-class="select-desc-dialog" @update:visible="handleDialogVisibleChange">
    <!-- 上传图片的隐藏 input：点击“替换图片”后打开文件选择框 -->
    <input type="file" ref="imageInput" accept="image/*" style="display: none" @change="handleImageFileChange" />
    <!-- 自定义标题 -->
    <div slot="title" class="header">
      <div class="header-left">
        <i v-if="resourceTypeConfig.iconType === 'class'" :class="resourceTypeConfig.icon + ' header-icon'"></i>
        <img v-else-if="resourceTypeConfig.iconType === 'image'" :src="resourceTypeConfig.iconImage"
          class="header-icon-image" alt="" />
        <span class="header-title">{{ resourceTypeConfig.title }}</span>
      </div>
      <i class="el-icon-close header-close" @click="handleClose"></i>
    </div>

    <!-- 弹窗主体 -->
    <div class="body">
      <!-- 角色主标题行：角色名 + 自定义下拉 -->
      <div class="main-title">
        <span class="role-name">{{ roleName }}</span>
        <el-popover v-model="statusPopoverVisible" placement="bottom-start" popper-class="appearance-status-popover"
          trigger="click" :visible-arrow="false">
          <div class="appearance-status-panel">
            <!-- 搜索 -->
            <div class="appearance-status-search input-border-radius-asset">
              <el-input v-model="statusSearch" placeholder="搜索" size="small" clearable prefix-icon="el-icon-search">
              </el-input>
            </div>

            <!-- 列表 -->
            <div class="appearance-status-list">
              <template v-if="resourceType === 'scene'">
                <el-tree ref="sceneTree" :data="sceneStatusList" :props="{ label: 'name', children: 'children' }"
                  node-key="id" :filter-text="statusSearch" :default-expand-all="true"
                  :current-key="String(currentStatusId)" :indent="20" :show-icon="false" :highlight-current="true"
                  class="custom-scene-tree" :filter-node-method="filterSceneTreeNode"
                  @current-change="handleTreeCurrentChange">
                  <div slot-scope="{ data }" class="appearance-status-item appearance-tree"
                    :class="{ 'is-active': data.id === currentStatusId }"
                    @click="editingStatusId !== data.id ? handleSelectStatus(data) : null">
                    <!-- 保留原有节点图片逻辑 -->
                    <div class="appearance-status-image-box">
                      <img v-if="data.imageUrl" :src="data.imageUrl" alt="" class="appearance-status-image" />
                      <div v-else class="appearance-status-image-placeholder">
                        <i class="el-icon-picture-outline"></i>
                      </div>
                    </div>

                    <!-- 编辑状态切换 -->
                    <template v-if="editingStatusId !== data.id">
                      <span class="appearance-status-name">{{ data.name }}</span>
                    </template>
                    <div v-else class="appearance-status-edit-wrapper" @click.stop>
                      <el-input v-model="editingStatusName" size="small"
                        class="input-border-radius-asset appearance-status-edit-input"
                        @keyup.enter.native="handleSaveStatus(data)" @keyup.esc.native="cancelEditStatus"
                        @click.native.stop :ref="'statusInput_' + data.id" />
                      <div class="appearance-status-edit-actions">
                        <i class="el-icon-check section-right" @click.stop="handleSaveStatus(data)"></i>
                        <i class="el-icon-close section-wrong" @click.stop="cancelEditStatus"></i>
                      </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div v-if="editingStatusId !== data.id" class="appearance-status-ops">
                      <i class="el-icon-edit" @click.stop="handleEditStatus(data)"></i>
                      <i class="el-icon-delete" @click.stop="handleDeleteStatus(data)"></i>
                    </div>
                  </div>
                </el-tree>
              </template>

              <!-- 角色 / 武器：平铺结构 -->
              <template v-else>
                <div v-for="item in filteredStatusList" :key="item.id" class="appearance-status-item"
                  :class="{ 'is-active': item.id === currentStatusId }"
                  @click="editingStatusId !== item.id ? handleSelectStatus(item) : null">
                  <span v-if="editingStatusId !== item.id" class="appearance-status-name">{{ item.name }}</span>
                  <div v-else class="appearance-status-edit-wrapper" @click.stop>
                    <el-input v-model="editingStatusName" size="small" class="input-border-radius-asset"
                      @keyup.enter.native="handleSaveStatus(item)" @keyup.esc.native="cancelEditStatus"
                      @click.native.stop :ref="'statusInput_' + item.id" />
                    <div class="appearance-status-edit-actions">
                      <i class="el-icon-check section-right" @click.stop="handleSaveStatus(item)"></i>
                      <i class="el-icon-close section-wrong" @click.stop="cancelEditStatus"></i>
                    </div>
                  </div>
                  <div v-if="editingStatusId !== item.id" class="appearance-status-ops">
                    <i class="el-icon-edit " @click.stop="handleEditStatus(item)"></i>
                    <i class="el-icon-delete " @click.stop="handleDeleteStatus(item)"></i>
                  </div>
                </div>
              </template>
            </div>

            <!-- 新增 -->
            <div class="appearance-status-add">
              <el-input v-model="newStatusName" :placeholder="resourceTypeConfig.statusPlaceholder" size="small"
                class="appearance-status-add-input input-border-radius-asset"></el-input>
              <span class="appearance-status-add-btn" @click="handleAddStatus">+ 添加</span>
            </div>
          </div>

          <span slot="reference" class="role-type">
            {{ currentStatusName }}
            <i class="el-icon-arrow-down role-type-arrow"></i>
          </span>
        </el-popover>
      </div>

      <!-- 描述块（角色/物品都显示） -->
      <section v-if="resourceType === 'character' || resourceType === 'product'" class="section">
        <div class="section-header">
          <span class="section-title">{{ resourceTypeConfig.descLabel }}</span>
          <div class="section-divider"></div>
          <i v-if="!editingDesc" class="el-icon-edit section-edit" @click="onEditDescription"></i>
          <div v-else class="section-edit-actions">
            <i class="el-icon-check section-right" @click="onSaveDescription"></i>
            <i class="el-icon-close section-wrong" @click="onCancelEditDesc"></i>
          </div>
        </div>
        <div class="section-content">
          <p v-if="!editingDesc" class="text">
            {{ description }}
          </p>
          <el-input v-else v-model="editingDescDraft" type="textarea" :rows="4" class="edit-input"
            @keyup.esc.native="onCancelEditDesc" @keyup.ctrl.enter.native="onSaveDescription" ref="descriptionInput" />
        </div>
      </section>

      <!-- 外观块（图片） -->
      <section class="section">
        <div class="section-header">
          <span class="section-title">{{ resourceTypeConfig.imageLabel }}</span>
          <div class="section-divider"></div>
        </div>
        <div class="section-content">
          <div class="image-wrapper">
            <img v-if="appearanceImageUrl" :src="appearanceImageUrl" :alt="resourceTypeConfig.imageLabel"
              class="image" />
            <div v-else class="image-placeholder">
              <i class="el-icon-picture-outline"></i>
              <span>暂无{{ resourceTypeConfig.imageLabel }}</span>
            </div>

            <div class="image-actions">
              <div class="action-item" @click="onReplaceImage">
                <i class="el-icon-picture-outline"></i>
              </div>
              <div class="action-item" :class="{ 'is-disabled': !appearanceImageUrl }"
                @click="appearanceImageUrl && onDownloadImage()">
                <i class="el-icon-download"></i>
              </div>
              <div class="action-item" :class="{ 'is-disabled': !appearanceImageUrl }"
                @click="appearanceImageUrl && onDeleteImage()">
                <i class="el-icon-delete"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 外观提示词 -->
      <section class="section">
        <div class="section-header">
          <span class="section-title">{{ resourceTypeConfig.promptLabel }}</span>
          <div class="section-divider"></div>
          <i v-if="!editingPrompt && !(resourceType === 'scene' && !currentDetail.isSceneChild)"
            class="el-icon-edit section-edit" @click="onEditPrompt"></i>
          <div v-else class="section-edit-actions">
            <i class="el-icon-check section-right" @click="onSavePrompt"></i>
            <i class="el-icon-close section-wrong" @click="onCancelEditPrompt"></i>
          </div>
        </div>
        <div class="section-content">
          <p v-if="!editingPrompt" class="text">
            {{ promptText }}
          </p>
          <el-input v-else v-model="editingPromptDraft" type="textarea" :rows="6" class="edit-input"
            @keyup.esc.native="onCancelEditPrompt" @keyup.ctrl.enter.native="onSavePrompt" ref="promptInput" />
        </div>
      </section>
    </div>

    <!-- 底部操作区 -->
    <div slot="footer" class="footer">
      <div class="bottom-btn">
        <el-button type="primary" class="generate-btn" @click="onGenerate">
          <div class="footer-btn">
            <span>{{ resourceTypeConfig.genBtnText }}</span>
            <img src="@/assets/icons/star.png" style="width: 16px;height: 16px;" />
            <span class="generate-badge">10</span>
          </div>
        </el-button>

      </div>
    </div>
  </el-dialog>
</template>

<script>
import {
  addChildScene,
  addProductStatus,
  addRoleStatus,
  deleteProductStatus,
  deleteRoleStatus,
  deleteScene,
  editProductStatus,
  editRoleStatus,
  editScene,
  getProductStatusList,
  getRoleStatusList,
  getSceneList,
  uploadFile
} from '@/api';
import sceneIcon from '@/assets/icons/scene.png';
import weaponIcon from '@/assets/icons/weapon.png';

export default {
  name: 'SelectDescDialog',
  props: {
    // 控制弹窗显示
    visible: {
      type: Boolean,
      default: false
    },
    // 资源类型：character / scene / product
    resourceType: {
      type: String,
      default: 'character'
    },
    resourceId: {
      type: [String, Number],
      default: ''
    },
    projectId: {
      type: [String, Number],
      default: ''
    },
    sceneParentId: {
      type: [String, Number],
      default: 0
    }
  },
  data() {
    return {
      currentStatusId: 'default',
      statusPopoverVisible: false,
      statusSearch: '',
      newStatusName: '',
      isStatusLoading: false,
      statusList: [], //人物/物品状态列表
      sceneStatusList: [],//场景列表
      // 编辑状态
      editingDesc: false,
      editingPrompt: false,
      editingDescDraft: '',
      editingPromptDraft: '',
      editingStatusName: '',
      editingStatusId: null,
      statusDetails: {},
      isImageUploading: false
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit('update:visible', val);
      }
    },
    currentDetail() {
      return (this.statusDetails && this.statusDetails[this.currentStatusId]) || {};
    },
    roleName() {
      const detail = this.currentDetail;
      const defaultName = this.resourceTypeConfig.defaultName || '名称';
      return detail.roleName || defaultName;
    },
    description() {
      const detail = this.currentDetail;
      return detail.description || '';
    },
    appearanceImageUrl() {
      const detail = this.currentDetail;
      return detail.appearanceImageUrl || '';
    },
    promptText() {
      const detail = this.currentDetail;
      return detail.promptText || '';
    },
    currentStatusName() {
      if (this.resourceType === 'scene') {
        const detail = this.currentDetail;
        return detail && detail.roleName ? detail.roleName : '未选择';
      }
      const option = this.statusList.find(item => item.id === this.currentStatusId);
      return option ? option.name : '未选择';
    },
    filteredStatusList() {
      const list = this.statusList || [];
      const keyword = this.statusSearch;
      if (!keyword) {
        return list;
      }
      //转小写
      const lower = keyword.toLowerCase();
      return list.filter(item => {
        const name = item && item.name ? String(item.name) : '';
        return name.toLowerCase().includes(lower);
      });
    },
    resourceTypeConfig() {
      const type = this.resourceType || 'character';
      const configMap = {
        character: {
          iconType: 'class',
          icon: 'el-icon-user',
          title: '角色配置',
          descLabel: '角色描述',
          imageLabel: '角色外观',
          promptLabel: '提示词',
          statusPlaceholder: '输入状态名称',
          genBtnText: '生成形象',
        },
        product: {
          iconType: 'image',
          iconImage: weaponIcon,
          title: '武器配置',
          descLabel: '物品描述',
          imageLabel: '武器',
          promptLabel: '提示词',
          statusPlaceholder: '输入状态名称',
          genBtnText: '生成形象',
        },
        scene: {
          iconType: 'image',
          iconImage: sceneIcon,
          title: '场景配置',
          imageLabel: '场景外观',
          promptLabel: '提示词',
          statusPlaceholder: '输入状态名称',
          genBtnText: '生成形象',
        }
      };
      return configMap[type] || configMap.character;
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.initDialogData();
      }
    },
    // 监听选中的资源ID变化：弹窗打开时切换资源，重新加载数据
    selectedAssetId() {
      if (this.visible && this.resourceType === 'character') {
        this.loadRoleStatusList(); // 重新加载角色状态
      }
      if (this.visible && this.resourceType === 'product') {
        this.loadProductStatusList(); // 重新加载武器状态
      }
      if (this.visible && this.resourceType === 'scene') {
        this.loadSceneStatusList(); // 重新加载场景状态
      }
    },
    // 监听资源类型变化：弹窗打开时切换类型，重新加载数据
    resourceType() {
      if (this.visible && this.resourceType === 'character') {
        this.loadRoleStatusList();
      }
      if (this.visible && this.resourceType === 'product') {
        this.loadProductStatusList();
      }
      if (this.visible && this.resourceType === 'scene') {
        this.loadSceneStatusList();
      }
    },
    currentStatusId() {
      // 切换外观类型时，取消编辑状态
      if (this.editingDesc) {
        this.onCancelEditDesc();
      }
      if (this.editingPrompt) {
        this.onCancelEditPrompt();
      }
    },
    statusPopoverVisible(val) {
      // 关闭 popover 时，取消状态编辑
      if (!val && this.editingStatusId) {
        this.cancelEditStatus();
      }
      // 打开 popover 时，如果是场景类型且当前没有有效选中项，默认选中第一个父级
      if (val && this.resourceType === 'scene' && this.sceneStatusList && this.sceneStatusList.length > 0) {
        // 如果当前选中的是默认值或无效值，设置为第一个父级
        if (!this.currentStatusId || this.currentStatusId === 'default') {
          this.currentStatusId = this.sceneStatusList[0].id;
        }
      }
    },
    statusSearch() {
      // 场景类型
      if (this.resourceType === 'scene' && this.$refs.sceneTree) {
        this.$nextTick(() => {
          this.$refs.sceneTree.filter(this.statusSearch);
        });
      }
    }
  },
  methods: {
    async initDialogData() {
      this.statusPopoverVisible = false;
      this.statusSearch = '';
      this.newStatusName = '';
      this.editingStatusId = null;
      this.editingStatusName = '';
      this.editingDesc = false;
      this.editingPrompt = false;
      this.statusList = [];
      this.sceneStatusList = [];
      this.statusDetails = {};
      this.currentStatusId = 'default';
      if (this.resourceType === 'character') {
        await this.loadRoleStatusList();
      }
      if (this.resourceType === 'product') {
        await this.loadProductStatusList();
      }
      if (this.resourceType === 'scene') {
        await this.loadSceneStatusList();
      }
    },
    getRoleStatusId(item) {
      return item.role_status_id;
    },

    getProductStatusId(item) {
      return item.product_status_id;
    },
    //人物状态列表
    async loadRoleStatusList() {
      const role_id = this.resourceId;
      if (!role_id) return;

      this.statusList = [];
      this.statusDetails = {};
      this.currentStatusId = 'default';
      this.isStatusLoading = true;
      try {
        const res = await getRoleStatusList({ role_id });
        const list = res && Array.isArray(res.data) ? res.data : [];

        const detailMap = {};
        this.statusList = list.map((item, index) => {
          const id = this.getRoleStatusId(item, index);
          detailMap[id] = {
            roleName: item.title || '',
            description: item.desc || '',
            appearanceImageUrl: item.image || '',
            promptText: item.prompt || ''
          };
          return {
            id,
            name: item.title || `状态${index + 1}`
          };
        });
        this.statusDetails = detailMap;

        // 默认选中第一个
        this.currentStatusId = this.statusList[0] ? this.statusList[0].id : 'default';
      } finally {
        this.isStatusLoading = false;
      }
    },
    //物品状态列表
    async loadProductStatusList() {
      const product_id = this.resourceId;
      if (!product_id) return;

      this.statusList = [];
      this.statusDetails = {};
      this.currentStatusId = 'default';
      this.isStatusLoading = true;

      try {
        const res = await getProductStatusList({ product_id });
        const list = res && Array.isArray(res.data) ? res.data : [];

        const detailMap = {};
        this.statusList = list.map((item, index) => {
          const id = this.getProductStatusId(item, index);
          detailMap[id] = {
            roleName: item.title || '',
            description: item.desc || '',
            appearanceImageUrl: item.image || '',
            promptText: item.prompt || ''
          };
          return {
            id,
            name: item.title || `状态${index + 1}`
          };
        });

        this.statusDetails = detailMap;
        this.currentStatusId = this.statusList[0] ? this.statusList[0].id : 'default';
      } finally {
        this.isStatusLoading = false;
      }
    },

    //场景状态列表
    async loadSceneStatusList() {
      const pro_no = this.projectId;
      const parent_id = this.sceneParentId;
      if (!pro_no) return;

      this.sceneStatusList = [];
      this.statusList = [];
      this.statusDetails = {};
      this.currentStatusId = 'default';
      this.isStatusLoading = true;

      try {
        const res = await getSceneList({ pro_no, parent_id });
        const list = res && res.data && Array.isArray(res.data.list) ? res.data.list : [];

        const detailMap = {};
        this.sceneStatusList = list.map(parent => {
          const parentId = String(parent.scene_id)
          const parentNode = {
            id: parentId,
            name: parent.title || '',
            imageUrl: parent.image || '',
            children: []
          };

          const childList = Array.isArray(parent.child_list) ? parent.child_list : [];
          parentNode.children = childList.map(child => ({
            id: String(child.scene_id),
            name: child.title || '',
            imageUrl: child.image || ''
          }));

          detailMap[parentId] = {
            roleName: parentNode.name,
            description: '',
            appearanceImageUrl: parentNode.imageUrl,
            promptText: '',
            isSceneChild: false,
            parentSceneId: parentId
          };

          childList.forEach(child => {
            const childId = String(child.scene_id);
            detailMap[childId] = {
              roleName: child.title || '',
              description: '',
              appearanceImageUrl: child.image || '',
              promptText: child.prompt || '',
              isSceneChild: true,
              parentSceneId: parentId
            };
          });

          return parentNode;
        });

        this.statusDetails = detailMap;

        // 默认高亮父级：如果当前 resourceId 指向子场景，就自动切回其父级
        const selectedDetail = this.statusDetails[String(this.resourceId)];
        if (selectedDetail) {
          this.currentStatusId = selectedDetail.isSceneChild
            ? selectedDetail.parentSceneId
            : String(this.resourceId);
        } else if (this.sceneStatusList[0]) {
          this.currentStatusId = this.sceneStatusList[0].id;
        }
      } finally {
        this.isStatusLoading = false;
      }
    },

    // 场景状态：添加子场景
    async addChildSceneItem({ parent_id, title } = {}) {
      if (!parent_id || !title || !this.projectId) return;
      await addChildScene({ parent_id, pro_no: this.projectId, title });
      await this.loadSceneStatusList();
      this.newStatusName = '';
    },

    // 场景状态：编辑场景
    async editSceneStatus({ scene_id, params } = {}) {
      if (!scene_id || !params) return;
      await editScene({ scene_id, params });
      await this.loadSceneStatusList();
      this.currentStatusId = scene_id;
      this.editingStatusId = null;
    },

    // 场景状态：删除场景
    async deleteSceneStatusItem(scene_id) {
      if (!scene_id || !this.projectId) return;
      await deleteScene({ scene_id, pro_no: this.projectId });
      await this.loadSceneStatusList();
    },

    // 人物状态：添加
    async addRoleStatusItem({ role_id, title } = {}) {
      if (!role_id || !title) return;
      await addRoleStatus({ role_id, title });
      await this.loadRoleStatusList();
      this.newStatusName = '';
    },
    // 物品状态：添加
    async addProductStatusItem({ product_id, title } = {}) {
      if (!product_id || !title) return;
      await addProductStatus({ product_id, title });
      await this.loadProductStatusList();
      this.newStatusName = '';
    },
    // 人物状态：删除
    async deleteRoleStatusItem(role_status_id) {
      if (!role_status_id) return;
      await deleteRoleStatus({ role_status_id });
      await this.loadRoleStatusList();
    },
    // 物品状态：删除
    async deleteProductStatusItem(product_status_id) {
      if (!product_status_id) return;
      await deleteProductStatus({ product_status_id });
      await this.loadProductStatusList();
    },
    //人物状态：编辑
    async editRoleStatus({ role_status_id, params } = {}) {
      if (!role_status_id || !params) return;

      const cleanedParams = {};
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== null) cleanedParams[key] = value;
      });

      await editRoleStatus({ role_status_id, params: cleanedParams });
      await this.loadRoleStatusList();
      const keep = this.statusList.find(s => String(s.id) === String(role_status_id));
      if (keep) this.currentStatusId = keep.id;
      this.editingStatusId = null;
    },
    // 物品状态：编辑
    async editProductStatus({ product_status_id, params } = {}) {
      if (!product_status_id || !params) return;

      const cleanedParams = {};
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== undefined && value !== null) cleanedParams[key] = value;
      });

      await editProductStatus({ product_status_id, params: cleanedParams });
      await this.laodProductStatusList();
      const keep = this.statusList.find(s => String(s.id) === String(product_status_id));
      if (keep) this.currentStatusId = keep.id;
      this.editingStatusId = null;
    },
    // 通用的输入框聚焦方法
    focusInput(refName, selector = 'input') {
      this.$nextTick(() => {
        const ref = this.$refs[refName];
        if (!ref) return;
        const comp = Array.isArray(ref) ? ref[0] : ref;
        if (comp && comp.$el) {
          const inputEl = comp.$el.querySelector(selector);
          if (inputEl) {
            inputEl.focus();
            if (selector === 'input') {
              inputEl.select();
            }
          }
        }
      });
    },
    // 树节点过滤方法
    filterSceneTreeNode(value, data) {
      if (!value) return true;
      const name = data && data.name ? String(data.name) : '';
      return name.toLowerCase().includes(String(value).toLowerCase());
    },
    // 树节点选中变化处理
    handleTreeCurrentChange(data) {
      if (!data || this.editingStatusId === data.id) return;
      this.handleSelectStatus(data);
    },
    //弹框的打开
    handleDialogVisibleChange(val) {
      this.dialogVisible = val;
    },
    //弹框的关闭
    handleClose() {
      this.dialogVisible = false;
    },
    //编辑输入框
    handleSelectStatus(item) {
      if (!item) {
        return;
      }
      this.currentStatusId = item.id;
      this.statusPopoverVisible = false;
    },
    //保存输入框内容
    handleEditStatus(item) {
      if (!item) {
        return;
      }
      this.editingStatusId = item.id;
      this.editingStatusName = item.name;
      this.focusInput('statusInput_' + item.id);
    },
    handleSaveStatus(item) {
      if (!item || !this.editingStatusName || !this.editingStatusName.trim()) {
        this.cancelEditStatus();
        return;
      }

      // 人物
      if (this.resourceType === 'character') {
        const title = this.editingStatusName.trim();
        const payload = { role_status_id: item.id, params: { title: title } };
        this.cancelEditStatus();
        this.editRoleStatus(payload);
        return;
      }

      // 物品
      if (this.resourceType === 'product') {
        const title = this.editingStatusName.trim();
        const payload = { product_status_id: item.id, params: { title } };
        this.cancelEditStatus();
        this.editProductStatus(payload);
        return;
      }

      // 场景
      if (this.resourceType === 'scene') {
        const title = this.editingStatusName.trim();
        const payload = { scene_id: item.id, params: { title } };
        this.cancelEditStatus();
        this.editSceneStatus(payload);
        return;
      }

      item.name = this.editingStatusName.trim();
      this.editingStatusId = null;
      this.editingStatusName = '';
    },
    //取消编辑
    cancelEditStatus() {
      this.editingStatusId = null;
      this.editingStatusName = '';
    },
    //删除下拉框的内容
    handleDeleteStatus(item) {
      if (!item) {
        return;
      }
      if (this.resourceType === 'character') {
        // 若正在编辑当前项，先退出编辑态
        if (this.editingStatusId === item.id) {
          this.cancelEditStatus();
        }
        this.deleteRoleStatusItem(item.id);
        return;
      }

      if (this.resourceType === 'product') {
        if (this.editingStatusId === item.id) {
          this.cancelEditStatus();
        }
        this.deleteProductStatusItem(item.id);
        return;
      }

      let deleted = false;
      // 场景类型
      if (this.resourceType === 'scene') {
        if (this.editingStatusId === item.id) {
          this.cancelEditStatus();
        }
        this.deleteSceneStatusItem(item.id);
        return;
      } else {
        // 其他类型：在平铺列表中查找并删除
        const index = this.statusList.findIndex(status => status.id === item.id);
        if (index !== -1) {
          this.statusList.splice(index, 1);
          deleted = true;
        }
      }
      if (deleted) {
        // 如果删除的是当前选中的，切换到第一个可用项
        if (this.currentStatusId === item.id) {
          if (this.resourceType === 'scene' && this.sceneStatusList.length > 0) {
            this.currentStatusId = this.sceneStatusList[0].id;
          } else if (this.statusList.length > 0) {
            this.currentStatusId = this.statusList[0].id;
          }
        }
      }
    },
    //添加下拉框的内容
    handleAddStatus() {
      const title = String(this.newStatusName || '').trim();
      if (!title) return;

      // 人物
      if (this.resourceType === 'character') {
        this.addRoleStatusItem({ role_id: this.resourceId, title });
        return;
      }

      // 物品
      if (this.resourceType === 'product') {
        this.addProductStatusItem({ product_id: this.resourceId, title });
        return;
      }

      // 场景
      if (this.resourceType === 'scene') {
        const currentDetail = this.statusDetails[this.currentStatusId] || {};
        const parentId = currentDetail.parentSceneId || this.currentStatusId;
        this.addChildSceneItem({ parent_id: parentId, title });
        return;
      }

    },
    //描述 / 提示词编辑
    onEditDescription() {
      this.editingDescDraft = this.description;
      this.editingDesc = true;
      this.focusInput('descriptionInput', 'textarea');
    },
    //保存描述编辑
    async onSaveDescription() {
      const value = this.editingDescDraft;

      if (this.resourceType === 'character') {
        try {
          await this.editRoleStatus({
            role_status_id: this.currentStatusId,
            params: { desc: value }
          });
          this.editingDesc = false;
          this.editingDescDraft = '';
        } catch (e) {
        }
        return;
      }

      if (this.resourceType === 'product') {
        try {
          await this.editProductStatus({
            product_status_id: this.currentStatusId,
            params: { desc: value }
          });
          this.editingDesc = false;
          this.editingDescDraft = '';
        } catch (e) {
        }
        return;
      }

      if (!this.statusDetails[this.currentStatusId]) {
        this.$set(this.statusDetails, this.currentStatusId, {});
      }
      this.statusDetails[this.currentStatusId].description = value;
      this.editingDesc = false;
      this.editingDescDraft = '';
    },
    //取消描述编辑
    onCancelEditDesc() {
      this.editingDesc = false;
      this.editingDescDraft = '';
    },

    onEditPrompt() {
      this.editingPromptDraft = this.promptText;
      this.editingPrompt = true;
      this.focusInput('promptInput', 'textarea');
    },
    onSavePrompt() {
      const value = this.editingPromptDraft;

      if (this.resourceType === 'character') {
        this.editRoleStatus({
          role_status_id: this.currentStatusId,
          params: { prompt: value }
        }).then(() => {
          this.editingPrompt = false;
          this.editingPromptDraft = '';
        }).catch(() => {
        });
        return;
      }

      if (this.resourceType === 'product') {
        this.editProductStatus({
          product_status_id: this.currentStatusId,
          params: { prompt: value }
        }).then(() => {
          this.editingPrompt = false;
          this.editingPromptDraft = '';
        }).catch(() => {
        });
        return;
      }

      if (this.resourceType === 'scene') {
        this.editSceneStatus({
          scene_id: this.currentStatusId,
          params: { prompt: value }
        }).then(() => {
          this.editingPrompt = false;
          this.editingPromptDraft = '';
        }).catch(() => {
        });
        return;
      }

      if (!this.statusDetails[this.currentStatusId]) {
        this.$set(this.statusDetails, this.currentStatusId, {});
      }
      this.statusDetails[this.currentStatusId].promptText = value;
      this.editingPrompt = false;
      this.editingPromptDraft = '';
    },
    onCancelEditPrompt() {
      this.editingPrompt = false;
      this.editingPromptDraft = '';
    },
    //换图
    onReplaceImage() {
      if (this.resourceType !== 'character' && this.resourceType !== 'product' && this.resourceType !== 'scene') {
        this.$message && this.$message.warning('当前类型暂不支持替换图片');
        return;
      }
      this.$refs.imageInput && this.$refs.imageInput.click();
    },
    onDownloadImage() {
      const url = this.appearanceImageUrl;
      if (!url) return;
      window.open(url, '_blank');
    },
    async onDeleteImage() {
      if (this.resourceType !== 'character' && this.resourceType !== 'product' && this.resourceType !== 'scene') {
        this.$message && this.$message.warning('当前类型暂不支持删除图片');
        return;
      }
      if (!this.appearanceImageUrl) return;

      try {
        if (this.resourceType === 'character') {
          await this.editRoleStatus({
            role_status_id: this.currentStatusId,
            params: { image: '' }
          });
        } else if (this.resourceType === 'product') {
          await this.editProductStatus({
            product_status_id: this.currentStatusId,
            params: { image: '' }
          });
        } else if (this.resourceType === 'scene') {
          await this.editSceneStatus({
            scene_id: this.currentStatusId,
            params: { image: '' }
          });
        }
      } catch (e) {
        this.$message && this.$message.error('删除图片失败，请稍后重试');
      }
    },
    async handleImageFileChange(event) {
      const file = event && event.target && event.target.files ? event.target.files[0] : null;
      if (!file) return;

      if (this.resourceType !== 'character' && this.resourceType !== 'product' && this.resourceType !== 'scene') return;

      try {
        this.isImageUploading = true;
        const formData = new FormData();
        formData.append('file', file);
        const res = await uploadFile(formData);
        const fullurl = res && res.code ? (res.code.fullurl || res.code.url || '') : '';

        if (!fullurl) {
          this.$message && this.$message.error('上传失败：未返回图片地址');
          return;
        }

        if (this.resourceType === 'character') {
          await this.editRoleStatus({
            role_status_id: this.currentStatusId,
            params: { image: fullurl }
          });
        } else if (this.resourceType === 'product') {
          await this.editProductStatus({
            product_status_id: this.currentStatusId,
            params: { image: fullurl }
          });
        } else if (this.resourceType === 'scene') {
          await this.editSceneStatus({
            scene_id: this.currentStatusId,
            params: { image: fullurl }
          });
        }
      } catch (e) {
        this.$message && this.$message.error('图片替换失败，请稍后重试');
      } finally {
        this.isImageUploading = false;
        if (event && event.target) event.target.value = '';
      }
    },
    //触发「生成」事件
    onGenerate() {
      this.$message && this.$message.warning('当前页面尚未接入“生成形象”接口');
    }
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/element-variables.scss";

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-icon {
  color: #00C4F9;
  font-size: 18px;
}

.header-icon-image {
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.header-title {
  font-size: 16px;
  color: #00C4F9;
}



.body {
  padding: 8px 32px 24px 32px;
}

.main-title {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.role-name {
  font-size: 24px;
  font-weight: 600;
  color: #ffffff;
}

.role-type {
  font-size: 16px;
  color: #00C4F9;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.role-type-arrow {
  font-size: 14px;
}

.section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.section-title {
  font-size: 14px;
  color: #e6e6e6;
  white-space: nowrap;
}

.section-divider {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0));
}

.section-edit {
  font-size: 16px;
  color: #999999;
  cursor: pointer;
}

.section-edit-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}


.section-right,
.section-wrong {
  font-size: 18px;
  cursor: pointer;
  transition: color 0.2s;
}


.section-right {
  color: #52C41A;
}

.section-wrong {
  color: #F00A0A;

}


.edit-input {
  width: 100%;
}

.section-content {
  text-align: center;
  color: #e6e6e6;
  font-size: 14px;
}


.image-wrapper {
  width: 300px;
  height: 500px;
  position: relative;
  display: inline-block;
}

.image {
  display: block;
  max-width: 100%;
  border-radius: 8px;
}

.image-actions {
  position: absolute;
  right: -140px;
  top: 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: rgba(40, 40, 40, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  padding: 4px;
  gap: 0;
}

.action-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  cursor: pointer;
  color: #ffffff;
  font-size: 16px;
  transition: all 0.2s;
  border-radius: 4px;
  position: relative;
}


.appearance-status-panel {
  width: 330px;
  display: flex;
  flex-direction: column;
}

.appearance-status-search {
  padding: 8px 12px 4px;
  margin-bottom: 10px;
}

.appearance-status-list {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 15px;
  padding-bottom: 15px;
  overflow-y: auto;
}

.appearance-status-menu {
  background: transparent;
  border: none;
}


.appearance-status-item {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 10px 16px;
  font-size: 14px;
  color: #e6e6e6;
  cursor: pointer;
}


.appearance-tree {
  flex: 1;
  min-width: 0;
  padding-right: 8px;
}

.appearance-status-item.is-active {
  background-color: #212930;
}

.appearance-status-name {
  font-weight: 600;
  text-align: left;
}

.appearance-status-image-box {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.appearance-status-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
}

.appearance-status-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 18px;
}

.appearance-status-child {
  display: flex;
  align-items: center;
}

.appearance-status-ops {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-left: auto;
  flex-shrink: 0;
}

.appearance-status-ops i {
  cursor: pointer;
  transition: color 0.2s;
}

.appearance-status-ops i:hover {
  color: rgba(255, 255, 255, 0.9);
}

.appearance-status-add {
  display: flex;
  align-items: center;
  padding: 8px 12px 10px;
  gap: 10px;
}

.appearance-status-add-input {
  flex: 1;
}

.appearance-status-add-btn {
  font-size: 14px;
  color: #ffffff;
  cursor: pointer;
  white-space: nowrap;
}

.appearance-status-edit-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.appearance-status-edit-input {
  flex: 1;
}

.appearance-status-edit-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
}

.footer-btn {
  align-items: center;
  display: flex;
  justify-content: center;
  gap: 5px;
  height: 20px;
}
</style>


<style lang="scss">
.right-side-dialog .el-dialog {
  position: fixed !important;
  top: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  left: auto !important;
  margin: 0 !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
  transform: translateX(0);
  transition: transform 0.3s ease-in-out;
  height: 100vh !important;
  max-height: 100vh !important;
  border-radius: 0 !important;
  display: flex !important;
  flex-direction: column;
  width: 800px !important;
}

.appearance-status-list .el-tree-node__expand-icon {
  display: none !important;
}

.appearance-status-list .el-tree-node__content {
  height: 60px;
}
</style>
