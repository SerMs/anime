<template>
  <div class="project-management">
    <h1>项目管理</h1>
    <div class="top">
      <el-input v-model="searchKeyword" placeholder="搜索项目" clearable @keyup.enter="handleSearch" @clear="handleSearch">
        <template #prefix>
          <img src="@/assets/search.png" alt="搜索" class="el-input__prefix"
            style="width: 16px; height: 16px; cursor: pointer;" />
        </template>
      </el-input>

      <div class="operation-wrapper">
        <!-- 批量操作/删除/退出 核心操作按钮 -->
        <template v-if="!isBatchMode">
          <el-button class="operation-text" @click="enterBatchMode">
            批量操作
          </el-button>
        </template>
        <template v-else>
          <el-button class="operation-text" @click="handleBatchDelete" :disabled="selectedProjects.length === 0">
            删除
          </el-button>
          <el-button class="operation-text" @click="exitBatchMode">
            退出批量操作
          </el-button>
        </template>

        <!-- 时间相关按钮（两种模式下都显示，提取为公共部分） -->
        <el-button class="operation-text" @click="toggleSort">
          时间倒序
          <i class="el-icon-sort" />
        </el-button>

        <DateRangeSelector :display-text="dateRangeLabel" @confirm="handleDateConfirm" @cancel="handleCancelDate"/>
      </div>

    </div>

    <!-- 项目卡片列表 -->
    <div class="project-list-container" ref="scrollContainer">
      <div class="project-list" v-loading="isLoading">
        <!-- 新建项目卡片 -->
        <el-card class="project-card new-project-card" shadow="never">
          <div class="new-project-content" @click="handleCreateProject">
            <i class="el-icon-plus"></i>
            <span>新建项目</span>
          </div>
        </el-card>

        <!-- 项目卡片循环渲染 -->
        <el-card v-for="project in filteredProjectList" :key="project.id" class="project-card" shadow="never"
          :class="{ 'is-batch-mode': isBatchMode }" :body-style="{ padding: '0px' }">
          <div class="card-inner" @mouseenter="handleCardHover(project.id, true)"
            @mouseleave="handleCardHover(project.id, false)">
            <div class="project-cover">
              <img :src="project.cover" :alt="project.name" style="height: 178px;" />
              <!-- 批量操作模式下的选择框 -->
              <el-checkbox v-if="isBatchMode" class="batch-checkbox" :value="selectedProjects.includes(project.id)"
                @change="val => handleBatch(project.id, val)" @click.native.stop />
              <!-- AI标签和删除按钮：批量模式下隐藏 -->
              <span v-if="project.isAI && hoveredCardId === project.id && !isBatchMode" class="tag">AI生成</span>
              <i v-if="project.isAI && hoveredCardId === project.id && !isBatchMode" class="el-icon-delete delete-btn"
                @click.stop="handleDeleteProject(project.id)"></i>
            </div>

            <!-- 基础信息：批量模式下隐藏hover切换逻辑 -->
            <div class="project-info" v-show="hoveredCardId !== project.id || isBatchMode">
              <div class="project-name">{{ project.name }}</div>
              <div class="project-time">{{ project.createTime }} 创建</div>
            </div>

            <!-- 操作按钮：批量模式下隐藏 -->
            <div class="project-actions" v-show="hoveredCardId === project.id && !isBatchMode">
              <el-button v-if="project.isAI" type="primary" class="action-btn edit-btn"
                @click="handleEditProject(project.id)" icon="el-icon-edit">
                编辑
              </el-button>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <div class="list-footer">
      <span>—— 到了 ——</span>
    </div>
    <ConfigurableModal :visible.sync="dialogVisible" :title="projectModalConfig.title" :width="projectModalConfig.width"
      :config="projectModalConfig" :form.sync="projectForm" :upload-file-fn="handleCommonUpload"
      :cover-upload-fn="handleCommonUpload" @confirm="handleProjectConfirm" @cancel="handleDialogCancel" />
  </div>
</template>

<script>
import { getVisal, projectAdd, getProjectList, projectDelete, projectBatchDelete } from '@/api'
import { uploadFile } from '@/api/upload'
import ConfigurableModal from '@/components/common/ConfigurableModal.vue'
import DateRangeSelector from '@/components/common/DateRangeSelector.vue'
export default {
  name: 'ProjectManagement',
  components: {
    ConfigurableModal,
    DateRangeSelector
  },
  computed: {
    filteredProjectList() {
      const keyword = String(this.searchKeyword || '').trim().toLowerCase()
      if (!keyword) return this.projectList
      return this.projectList.filter(p => String(p.name || '').toLowerCase().includes(keyword))
    },
    // 日期范围展示文案
    dateRangeLabel() {
      if (!this.dateRange || this.dateRange.length !== 2) return ''
      const [start, end] = this.dateRange
      return `${start} 至 ${end}`
    }
  },
  data() {
    return {
      searchKeyword: '',
      projectList: [],
      isLoading: false,
      loadingMore: false, // 加载更多状态
      hasMore: true, // 是否还有更多数据
      deletingProNo: null,
      hoveredCardId: null, // 仅记录当前hover的卡片ID
      dialogVisible: false,
      isDescSort: true,// 初始排序：时间倒序（createtime desc）
      dateRange: null,
      projectForm: {
        projectName: '',
        projectCover: '', // 预留：后续接入封面上传/选择后传 url/资源id
        projectType: 'agent',
        originalFile: null,
        agentAbility: '',
        aspectRatio: '16:9',
        visualStyle: ''
      },
      pageParams: {
        page: 1,
        pageSize: 20,
        total: 0
      },
      isBatchMode: false,
      selectedProjects: [],
      // 新建项目弹窗配置
      projectModalConfig: {
        title: '新建项目',
        width: '567px',
        fields: [
          {
            label: '项目名称',
            key: 'projectName',
            type: 'input',
            required: true,
            placeholder: '请输入项目名称'
          },
          {
            label: '项目封面',
            key: 'projectCover',
            type: 'custom-upload',
            required: false,
            defaultValue: ''
          },
          {
            label: '项目类型',
            key: 'projectType',
            type: 'checkbox-group',
            required: true,
            defaultValue: 'agent', // 默认选中Agent模式
            options: [
              { label: '自由创作', value: 'free' },
              { label: 'Agent模式', value: 'agent' }
            ]
          },
          {
            label: '原始文件',
            key: 'originalFile',
            type: 'upload',
            required: true,
            //uploadUrl: '/api/upload/file', // 替换为实际接口
            buttonText: '上传文件',
            tip: '上传文件限制10万字以内，支持格式：txt,pdf,docx',
            linkText: '',
            //linkUrl: '/api/template/download' // 替换为实际模板地址
          },
          {
            label: 'Agent能力',
            key: 'agentAbility',
            type: 'checkbox-group', // 多选按钮组
            required: true,
            options: [
              { label: '自动分集/分镜', value: 'split' },
              { label: '自动生成资产库', value: 'generate' }
            ]
          },
          {
            label: '',
            key: 'aspectRatioAndStyle',
            type: 'combo',
            required: true,
            subFields: [
              {
                label: '画面比例',
                key: 'aspectRatio',
                type: 'radio',
                required: true,
                width: '50%',
                defaultValue: '16:9',
                options: [
                  { label: '16:9 横屏', value: '16:9' },
                  { label: '9:16 竖屏', value: '9:16' }
                ]
              },

              {
                label: '画面风格',
                key: 'visualStyle',
                type: 'select',
                required: true,
                width: '50%',
                placeholder: '请选择画面风格',
                options: [
                ]
              }
            ]
          }
        ],
        buttons: [
          { text: '取消', action: 'cancel' },
          { text: '确认', type: 'primary', action: 'confirm' }
        ]
      }
    }
  },
  created() {
    this.getVisualStyles()
    this.fetchProjectList(false)
  },
  mounted() {
    // 监听滚动容器滚动事件
    const container = this.$refs.scrollContainer
    console.log('滚动容器是否获取到：', container)
    if (container) {
      container.addEventListener('scroll', this.handleScroll)
      console.log('滚动监听已绑定')
    } else {
      console.error('未找到scrollContainer引用！')
    }
  },
  beforeDestroy() {
    // 清理事件监听
    const container = this.$refs.scrollContainer
    if (container) {
      container.removeEventListener('scroll', this.handleScroll)
    }
  },

  methods: {
    // 处理滚动事件
    handleScroll() {

      const container = this.$refs.scrollContainer
      console.log('滚啦')
      if (!container) return
      const { scrollTop, scrollHeight, clientHeight } = container
      console.log('滚动信息：', { scrollTop, scrollHeight, clientHeight })
      // 滚动到底部时加载更多（距离底部50px时触发）
      if (scrollHeight - scrollTop - clientHeight < 50 &&
        this.hasMore &&
        !this.loadingMore &&
        !this.isLoading) {
        console.log('满足加载更多条件，触发加载')
        this.loadMore()
      }
    },
    // 加载更多数据
    async loadMore() {
      if (this.loadingMore || !this.hasMore) return

      this.loadingMore = true
      try {
        this.pageParams.page++
        const newData = await this.fetchProjectList(true)

        if (newData.length > 0) {
          this.projectList = [...this.projectList, ...newData]
          this.projectIds = [...this.projectIds, ...newData.map(item => item.id)]
        } else {
          this.hasMore = false
        }
      } catch (error) {
        console.error('加载更多失败:', error)
        this.pageParams.page--
        this.$message.error('加载失败，请稍后重试')
      } finally {
        this.loadingMore = false
      }
    },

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
    //重置表单数据
    resetProjectForm() {
      this.pageParams.page = 1,
        this.hasMore = true
      this.projectForm = {
        projectName: '',
        projectCover: '',
        projectType: 'agent',
        originalFile: null,
        agentAbility: '',
        aspectRatio: '16:9',
        visualStyle: ''
      }
    },
    //时间格式化
    normalizeProject(item) {
      const createTime = item.createtime
        ? new Date(item.createtime * 1000).toLocaleString('zh-CN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).replace(/\//g, '-').replace(/\s+/, ' ')
        : '';
      return {
        id: item.pro_no,
        name: item.name,
        cover: item.cover_image,
        createTime,
        isAI: true
      }
    },
    // 进入批量操作模式
    enterBatchMode() {
      this.isBatchMode = true;
      this.selectedProjects = [];
      this.hoveredCardId = null;
    },
    // 退出批量操作模式
    exitBatchMode() {
      this.isBatchMode = false;
      this.selectedProjects = [];
      this.hoveredCardId = null;
    },
    // 处理卡片点击（批量模式下选择/取消选择）
    handleCardClick(projectId) {
      if (!this.isBatchMode) return;

      const index = this.selectedProjects.indexOf(projectId);
      if (index > -1) {
        this.selectedProjects.splice(index, 1);
      } else {
        this.selectedProjects.push(projectId);
      }
    },

    handleBatch(projectId, checked) {
      if (!this.isBatchMode) return
      const index = this.selectedProjects.indexOf(projectId)
      if (checked) {
        if (index === -1) this.selectedProjects.push(projectId)
      } else {
        if (index > -1) this.selectedProjects.splice(index, 1)
      }
    },
    handleDialogCancel() {
      this.dialogVisible = false;
      //console.log('弹窗取消触发');
    },

    //搜索
    handleSearch() {
      this.fetchProjectList()
    },
    //排序
    toggleSort() {
      this.isDescSort = !this.isDescSort // 切换排序状态
       this.fetchProjectList()
    },
    // 接收日期选择结果
    handleDateConfirm(dateRange) {
      //console.log('选中的日期范围父组件：', dateRange)
      this.dateRange = dateRange
      // 每次选择日期重新从第一页开始查
      this.pageParams.page = 1
      this.hasMore = true
      // 立即按新的日期范围刷新列表
      this.fetchProjectList(false)
    },
    //清除选择的日期
    handleCancelDate() {
      this.dateRange = null
      this.pageParams.page = 1
      this.hasMore = true
      this.fetchProjectList(false)
    },
    //获取项目列表
    async fetchProjectList(isLoadMore = false) {
      this.isLoading = true
      try {
        // 处理日期参数
        let create_date = undefined
        if (this.dateRange && this.dateRange.length === 2) {
          const [startDate, endDate] = this.dateRange
          create_date = `${startDate}-${endDate}`
        }

        const params = {
          team_id: sessionStorage.getItem("team_id"),
          name: this.searchKeyword.trim() || undefined ,// 无关键词则不传该参
          // 根据排序状态传对应的sort值
          sort: this.isDescSort ? 'createtime desc' : 'createtime asc',
          //传递时间参数
          create_date: create_date,
          page: this.pageParams.page,
          limit: this.pageParams.pageSize

        };
        const res = await getProjectList(params)
        const list = (res && res.data && Array.isArray(res.data.list)) ? res.data.list : []
        const normalizedList = list.map(this.normalizeProject);
        //首次加载
        if (!isLoadMore) {
          this.projectList = normalizedList;
        }
        this.pageParams.total = Number(res.data.total) || 0;
        this.hasMore = this.pageParams.page * this.pageParams.pageSize < this.pageParams.total;
        this.projectList = normalizedList
        this.projectIds = list.map(item => item.pro_no)
        return normalizedList;
      } catch (e) {
        console.error('获取项目列表失败:', e)
        this.$message.error('获取项目列表失败，请稍后重试')
        if (!isLoadMore) {
          this.projectList = [];
        }
      } finally {
        this.isLoading = false
      }
    },
    //获取画面风格
    async getVisualStyles() {
      try {
        const response = await getVisal()
        const styles = response.data || []
        const styleOptions = styles.map(style => ({
          label: style.style_name,
          value: style.style_id.toString()
        }))
        const styleField = this.projectModalConfig.fields.find(field =>
          field.key === 'aspectRatioAndStyle'
        ).subFields.find(subField => subField.key === 'visualStyle')

        styleField.options = styleOptions
      } catch (error) {
        console.error('获取画面风格失败:', error)
        this.$message.error('获取画面风格数据失败，请稍后重试')
      }
    },

    // 通用新建项目
    handleCreateProject() {
      this.dialogVisible = true
    },
    async handleProjectConfirm(projectFormData) {
      const projectType = projectFormData.projectType === 'free' ? 1 : 2

      if (!projectFormData.projectName || !String(projectFormData.projectName).trim()) {
        this.$message.error('请输入项目名称')
        return
      }
      if (![1, 2].includes(projectType)) {
        this.$message.error('请选择项目类型')
        return
      }
      if (!projectFormData.aspectRatio) {
        this.$message.error('请选择画面比例')
        return
      }
      if (!projectFormData.visualStyle) {
        this.$message.error('请选择画面风格')
        return
      }
      //校验封面图片
      const coverImageUrl = typeof projectFormData.projectCover === 'string'
        ? projectFormData.projectCover.trim()
        : '';
      if (!coverImageUrl) {
        this.$message.error('请上传分集封面图片');
        return;
      }
      if (projectType === 2) {
        if (!projectFormData.originalFile) {
          this.$message.error('请上传原始文件')
          return
        }
        if (!(projectFormData.originalFile.fullurl || projectFormData.originalFile.url)) {
          this.$message.error('原始文件上传失败，请重新上传')
          return
        }
        if (!projectFormData.agentAbility) {
          this.$message.error('请选择Agent能力')
          return
        }
      }
      //传递的创建参数
      const aspect_ratio = projectFormData.aspectRatio === '16:9' ? 1 : 2
      const agent_type =
        projectFormData.agentAbility === 'split' ? 1
          : projectFormData.agentAbility === 'generate' ? 2
            : undefined
      const payload = {
        team_id: sessionStorage.getItem("team_id"),
        name: String(projectFormData.projectName).trim(),
        cover_image: coverImageUrl,
        type: projectType,
        source_file: projectType === 2 ? (projectFormData.originalFile.fullurl || projectFormData.originalFile.url) : undefined,
        agent_type: projectType === 2 ? agent_type : undefined,
        aspect_ratio,
        aspect_style_id: Number(projectFormData.visualStyle)
      }

      try {
        await projectAdd(payload)
        this.$message.success('新建项目成功')
        this.dialogVisible = false
        this.resetProjectForm()
        await this.fetchProjectList()
      } catch (e) {
        console.error('新建项目失败:', e)
        this.$message.error('新建项目失败，请稍后重试')
      }
    },


    // 编辑项目
    handleEditProject(projectId) {
      this.$router.push({
        name: "projectManagementEdit",
        params: { id: projectId }
      });

    },
    // 删除项目
    async handleDeleteProject(id) {
      const pro_no = String(id || '').trim()
      if (!pro_no) return
      if (this.deletingProNo) return

      try {
        await this.$confirm('确定要删除该项目吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        this.deletingProNo = pro_no
        await projectDelete({ pro_no })
        this.$message.success('删除成功！')
        await this.fetchProjectList()
      } catch (e) {
        if (e === 'cancel' || e === 'close') {
          this.$message({ type: 'info', message: '已取消删除' })
          return
        }
        console.error('删除项目失败:', e)
        this.$message.error('删除失败，请稍后重试')
      } finally {
        this.deletingProNo = null
      }
    },

    // 批量删除项目
    async handleBatchDelete() {
      if (this.selectedProjects.length === 0) {
        this.$message.warning('请选择要删除的项目');
        return;
      }

      try {
        await this.$confirm(`确定要删除选中的 ${this.selectedProjects.length} 个项目吗？`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        });

        // 准备参数：将选中的项目ID数组转换为逗号分隔的字符串
        const pro_no_list = this.selectedProjects.join(',');

        // 调用批量删除接口
        await projectBatchDelete({ pro_no_list });

        this.$message.success(`成功删除 ${this.selectedProjects.length} 个项目`);

        // 刷新列表并退出批量模式
        await this.fetchProjectList();
        this.exitBatchMode();
      } catch (e) {
        if (e === 'cancel' || e === 'close') {
          this.$message({ type: 'info', message: '已取消删除' });
          return;
        }
        console.error('批量删除失败:', e);
        this.$message.error('删除失败，请稍后重试');
      }
    },

    // 处理卡片hover事件
    handleCardHover(cardId, isHover) {
      if (this.isBatchMode) {
        this.hoveredCardId = null
        return
      }
      this.hoveredCardId = isHover ? cardId : null
    }
  }
}
</script>

<style lang="scss" scoped>
.operation-text{
  background: transparent;
}

.project-management {
  background-color:transparent;
  height: 100vh;
  padding: 24px;
  color: #fff;
  display: flex;
    flex-direction: column;
}
.project-list-container {
  flex: 1;
  overflow-y: auto;
  padding-right: 4px;
  }
.top {
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.el-input {
  width: 300px;
}
.el-input__prefix {
  top: 12px;
}

.operation-wrapper {
  display: flex;
  align-items: center;
  gap: 24px;

}

.project-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 20px;
}

.empty-state {
  width: 100%;
  text-align: center;
  color: #999;
  padding: 24px 0;
}

.project-card {
  width: 310px;
  height: 260px;
  background-color: #1f1f1f;
  border: none;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.2s ease;

  // hover时卡片轻微提亮
  &:hover {
    background-color: #282828;
    transform: translateY(-2px);
  }
  .project-cover {
    position: relative;
    width: 100%;
    height: 160px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: all 0.2s ease;
    }

    // hover时图片轻微缩放
    &:hover img {
      transform: scale(1.02);
    }
    .project-card.is-batch-mode & {
      &:hover img {
        transform: none;
      }
    }

    .batch-checkbox {
      position: absolute;
      top: 10px;
      left: 10px;

    }

    .tag {
      position: absolute;
      top: 8px;
      left: 8px;
      background-color: rgba(0, 0, 0, 0.7);
      color: #fff;
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 4px;
    }

    .delete-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      color: #fff;
      cursor: pointer;
      background-color: rgba(0, 0, 0, 0.7);
      border-radius: 4px;
      padding: 4px;
      font-size: 16px;
    }

    .delete-btn:hover {
      background-color: rgba(255, 0, 0, 0.7);
    }
  }

  // 基础信息区域：默认显示，和按钮区域占同一位置
  .project-info {
    padding: 20px;
    transition: all 0.2s ease;

    .project-name {
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 15px;
      width: 90px;
      height: 18px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #fff;
    }

    .project-time {
      font-size: 12px;
      color: #999;
    }
  }


  .project-actions {
    padding: 12px;
    transition: all 0.2s ease;

    .action-btn {
      width: 100%;
      border-radius: 4px;
      height: 36px;
      border: none;
      background-color: #409eff;
    }

    .edit-btn:hover,
    .create-btn:hover {
      background-color: #66b1ff;
    }
  }
}

.new-project-card {
  border: 2px dashed #444;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 260px;
  width: 310px;
  transition: all 0.2s ease;
  cursor: pointer;
}
.list-footer {
  text-align: center;
  color: #999;
  margin-top: 40px;
  font-size: 14px;
}
</style>
