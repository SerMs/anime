<template>
  <el-dialog :title="title" :visible="visible" :width="width" :before-close="handleBeforeClose"
    :close-on-click-modal="closeOnClickModal" class="common-dialog" @open="handleOpen"
    @update:visible="handleDialogVisibleUpdate" :z-index="1000">
    <div class="dialog-body" :style="bodyStyle">
      <slot>
        <el-form :model="localForm" label-width="100px" class="config-form" label-position="top">
          <el-form-item v-for="field in (config.fields || [])" :key="field.key" :label="field.label"
            :required="field.required" class="config-form-item">
            <el-input v-if="field.type === 'input'" v-model="localForm[field.key]" :readonly="!isFieldEditable(field.key)"
              :placeholder="field.placeholder"></el-input>

            <div v-else-if="field.type === 'radio' || field.type === 'checkbox-group'" class="button-group">
              <el-button v-for="opt in field.options || []" :key="opt.value"
                :class="['option-btn', localForm[field.key] === opt.value && 'option-btn--active']"
                @click="handleOptionClick(field, opt)">
                {{ opt.label }}
              </el-button>
            </div>

            <div v-else-if="field.type === 'combo'" class="combo-field-wrap">
              <div v-for="subField in field.subFields || []" :key="subField.key" class="combo-sub-item"
                :style="{ width: subField.width || '50%' }">
                <label class="combo-sub-label" v-if="subField.label">
                  {{ subField.label }}
                  <span class="required-mark" v-if="subField.required">*</span>
                </label>

                <div v-if="subField.type === 'radio'" class="button-group">
                  <el-button v-for="opt in subField.options || []" :key="opt.value"
                    :class="['option-btn', localForm[subField.key] === opt.value && 'option-btn--active']"
                    @click="handleOptionClick(subField, opt)">
                    {{ opt.label }}
                  </el-button>
                </div>

                <el-select v-else-if="subField.type === 'select'" v-model="localForm[subField.key]"
                  :placeholder="subField.placeholder" class="select-field">
                  <el-option v-for="opt in subField.options || []" :key="opt.value" :label="opt.label"
                    :value="opt.value"></el-option>
                </el-select>
              </div>
            </div>

            <!-- 自定义上传区域（项目封面） -->
            <div v-else-if="field.type === 'custom-upload'" class="custom-upload"
              :style="localForm[field.key] ? { backgroundImage: 'url(' + localForm[field.key] + ')' } : {}">
              <div v-if="!isFieldEditable(field.key)" class="noninteractive-overlay"></div>
              <div class="cover-mask" :class="{ 'cover-mask--hide': !localForm[field.key] }"></div>

              <div class="custom-upload__actions">
                <el-upload class="cover-upload" action="#" :show-file-list="false" :auto-upload="true"
                  :before-upload="beforeCoverUpload" :http-request="(options) => handleCoverUpload(field, options)"
                  accept="image/*">
                  <el-button class="upload-btn gradient-btn">
                    本地上传
                  </el-button>
                </el-upload>

                <span class="upload-separator">或者</span>
                <el-button class="upload-btn gradient-btn" @click="openassetLibrary(field)">资产库选择</el-button>
              </div>
            </div>

            <!-- 上传文件区域 -->
            <div v-else-if="field.type === 'upload'" class="file-upload">
              <div v-if="!isFieldEditable(field.key)" class="noninteractive-overlay"></div>
              <div class="file-upload-row">
                <div class="file-upload-box"
                  :class="localForm[field.key] && localForm[field.key].name ? 'file-upload-box--filled' : 'file-upload-box--empty'">
                  <el-upload v-if="!(localForm[field.key] && localForm[field.key].name)" class="upload-ctrl" action="#"
                    :auto-upload="true" :show-file-list="false" :before-upload="beforeFileUpload"
                    :on-change="(file) => handleUploadFile(field, file)" :accept="field.accept || '.txt,.pdf,.docx'">
                    <el-button class="up">
                      <i class="el-icon-upload2"></i>{{ field.buttonText || '上传文件' }}
                    </el-button>
                  </el-upload>

                  <div v-else class="file-name">
                    {{ localForm[field.key].name }}
                  </div>
                </div>

                <i v-if="localForm[field.key] && localForm[field.key].name" class="el-icon-delete file-delete"
                  @click="handleRemoveFile(field)"></i>
              </div>
              <div class="upload-tip-row">
                <span class="upload-tip">{{ field.tip }}</span>
                <el-link v-if="field.linkText" type="primary" class="upload-link">
                  {{ field.linkText }}
                </el-link>
              </div>
            </div>
          </el-form-item>
        </el-form>
      </slot>
    </div>

    <div slot="footer" class="dialog-footer">
      <slot name="footer" :handleCancel="handleCancel" :handleConfirm="handleConfirm">
        <el-button v-for="btn in (config.buttons || [])" :key="btn.text" :type="btn.type"
          @click="handleButtonClick(btn)">
          {{ btn.text }}
        </el-button>
      </slot>
    </div>

    <!-- 资产库组件 -->
    <AssetLibrary :visible.sync="assetLibrary.visible" @confirm="handleAssetConfirm" />

  </el-dialog>
</template>

<script>
import AssetLibrary from './AssetLibrary.vue';

export default {
  name: 'CommonDialog',
  components: {
    AssetLibrary
  },
  props: {
    visible: {
      type: Boolean,
      required: true,
      default: false
    },
    editableKeys: {
      type: Array,
      required: false,
      default: () => null
    },
    isEditMode: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: '提示'
    },
    width: {
      type: String,
    },
    bodyMaxHeight: {
      type: String,
      default: ''
    },
    closeOnClickModal: {
      type: Boolean,
      default: false
    },
    config: {
      type: Object,
      required: false,
      default: () => ({})
    },
    form: {
      type: Object,
      required: false,
      default: () => ({})
    },
    uploadFileFn: {
      type: Function,
    },
    coverUploadFn: {
      type: Function,
    },
  },
  data() {
    return {
      assetLibrary: {
        visible: false,        // 控制弹窗显示/隐藏
        currentField: null     // 当前操作的字段
      },
      teamAssetList: [],
      localForm: { ...this.form },
      uploadRules: {
        cover: {
          allowMimeTypes: [
            'image/jpg',
            'image/jpeg',
            'image/png',
            'image/bmp',
            'image/gif',
            'image/webp'
          ],
          maxSize: 10,
          typeNames: 'JPG、PNG、BMP、JPEG、GIF、WEBP'
        },
        file: {
          allowMimeTypes: [
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/msword',
            'application/pdf',
            'text/plain',
            'text/markdown',
            'text/xml'
          ],
          maxSize: 10,
          typeNames: 'ZIP、RAR、WAV、MP4、MP3、WEBM、XLSX、XLS、DOCX、DOC、PDF、TXT、MD、XML'
        }
      }
    };
  },
  watch: {
    visible(val) {
      if (val) this.resetLocalForm();
    },
    form: {
      handler(newVal) {
        if (this.visible) this.localForm = { ...newVal };
      },
      deep: true
    }
  },
  computed: {
    bodyStyle() {
      return this.bodyMaxHeight
        ? { maxHeight: this.bodyMaxHeight, overflow: 'auto' }
        : {};
    },
  },
  methods: {
    isFieldEditable(key) {
      const field = (this.config.fields || []).find(f => f.key === key);
      // 优先让配置里的 disabled 生效（例如编辑分集时禁用原始文件上传）
      if (this.isEditMode && field && field.edit && field.edit.disabled) return false;

      if (!this.editableKeys || this.editableKeys.length === 0) return true;
      return this.editableKeys.includes(key);
    },
    resetLocalForm() {
      this.localForm = { ...this.form };
    },
    handleOpen() {
      this.resetLocalForm();
    },
    handleDialogVisibleUpdate(val) {
      this.$emit('update:visible', val);
    },
    handleOptionClick(field, opt) {
      if (!this.isFieldEditable(field.key)) return;
      this.$set(this.localForm, field.key, opt.value);
    },
    //图片上传验证
    beforeCoverUpload(file) {
      const rules = this.uploadRules.cover;
      const isAllowType = rules.allowMimeTypes.includes(file.type);
      const fileSizeMB = file.size / 1024 / 1024;
      const isAllowSize = fileSizeMB <= rules.maxSize;

      if (!isAllowType) {
        this.$message.error(`上传图片只能是 ${rules.typeNames} 格式!`);
      }
      if (!isAllowSize) {
        this.$message.error(`上传图片大小不能超过 ${rules.maxSize}MB!（当前${fileSizeMB.toFixed(2)}MB）`);
      }
      return isAllowType && isAllowSize;
    },
    //文件上传验证
    beforeFileUpload(file) {
      const rules = this.uploadRules.file;
      const isAllowType = rules.allowMimeTypes.includes(file.type);
      const fileSizeMB = file.size / 1024 / 1024;
      const isAllowSize = fileSizeMB <= rules.maxSize;

      if (!isAllowType) {
        this.$message.error(`上传文件只能是 ${rules.typeNames} 格式!`);
      }
      if (!isAllowSize) {
        this.$message.error(`上传文件大小不能超过 ${rules.maxSize}MB!（当前${fileSizeMB.toFixed(2)}MB）`);
      }
      return isAllowType && isAllowSize;
    },
    async callUploadApi(rawFile, context = {}) {
      const type = context.type || 'file'
      const customUploadFn = type === 'cover' ? this.coverUploadFn : this.uploadFileFn
      const result = await customUploadFn(rawFile, context)
      return result || {}
    },
    //上传文件
    async handleUploadFile(field, file) {
      if (!this.isFieldEditable(field.key)) return;
      const rawFile = file && file.raw ? file.raw : null
      if (!rawFile) return

      try {
        const uploaded = await this.callUploadApi(rawFile, { field, type: 'file' })
        const fileUrl = uploaded.fullurl || uploaded.url
        if (!fileUrl) {
          if (this.$message && this.$message.error) this.$message.error('上传失败：未返回文件地址')
          return
        }
        this.$set(this.localForm, field.key, {
          name: rawFile.name,
          fullurl: uploaded.fullurl,
          url: uploaded.url
        })
      } catch (e) {
        console.error('文件上传失败:', e)
        if (this.$message && this.$message.error) this.$message.error('文件上传失败，请稍后重试')
      }
    },
    handleRemoveFile(field) {
      if (!this.isFieldEditable(field.key)) return;
      this.$set(this.localForm, field.key, null)
    },
    //图片上传
    async handleCoverUpload(field, uploadOptions) {
      if (!this.isFieldEditable(field.key))  return
      const file = uploadOptions && uploadOptions.file ? uploadOptions.file : null
      if (!file) {
        if (uploadOptions && uploadOptions.onError) {
          uploadOptions.onError(new Error('未选择文件'))
        }
        return
      }

      try {
        const uploaded = await this.callUploadApi(file, { field, type: 'cover' })
        const fullurl = uploaded.fullurl || uploaded.url

        if (!fullurl) {
          if (this.$message && this.$message.error) this.$message.error('上传失败：未返回图片地址')
          if (uploadOptions && uploadOptions.onError) {
            uploadOptions.onError(new Error('未返回图片地址'))
          }
          return
        }
        this.$set(this.localForm, field.key, fullurl)
        if (uploadOptions && uploadOptions.onSuccess) {
          uploadOptions.onSuccess(uploaded, file)
        }
      } catch (e) {
        console.error('封面上传失败:', e)
        if (this.$message && this.$message.error) this.$message.error('封面上传失败，请稍后重试')
        if (uploadOptions && uploadOptions.onError) {
          uploadOptions.onError(e)
        }
      }
    },
    //弹框关闭
    handleBeforeClose(done) {
      this.handleCancel();
      done()
    },
    //取消
    handleCancel() {
      this.resetLocalForm();
      this.$emit('update:visible', false);
      this.$emit('cancel');
    },
    //确认
    handleConfirm() {
      this.$emit('update:form', { ...this.localForm });
      this.$emit('confirm', { ...this.localForm });
    },
    handleButtonClick(btn) {
      if (btn.action === 'cancel') {
        this.handleCancel();
      } else if (btn.action === 'confirm') {
        this.handleConfirm();
      } else {
        this.$emit(btn.action || 'custom', { ...this.localForm });
      }
    },
    //资产库弹框逻辑
    openassetLibrary(field) {
      if (!this.isFieldEditable(field.key)) return;
      this.assetLibrary.visible = true;
      this.assetLibrary.currentField = field;
    },
    handleAssetConfirm(asset) {
      // 接收子组件传过来的图片数据，与上传图片逻辑保持一致
      if (asset && this.assetLibrary.currentField) {
        const assetUrl = asset.fullurl || asset.url;

        if (!assetUrl) {
          this.$message.error('选择失败：未获取到图片地址');
          return;
        }

        // 赋值给表单字段，与上传图片逻辑一致
        this.$set(this.localForm, this.assetLibrary.currentField.key, assetUrl);
      }
      // 重置当前字段
      this.assetLibrary.currentField = null;
    }
  }
};
</script>

<style scoped lang="scss">
@import "@/styles/element-variables.scss";

.dialog-body {
  padding: 4px 0 12px;
}

.config-form-item+.config-form-item {
  margin-top: 18px;
}

.upload-btn {
  width: 120px;
  height: 36px;
  line-height: 36px;
  padding: 0;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;


  &.gradient-btn {
    @extend .el-button--primary;
  }

  &.gradient-btn:hover,
  &.gradient-btn:focus {
    @extend .el-button--primary;
  }
}

.combo-field-wrap {
  display: flex;
  align-items: flex-end;
  gap: 24px;
}

.button-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.el-button.option-btn {
  width: 240px;
  height: 30px;
  line-height: 30px;
  padding: 0;
  text-align: center;
  border-radius: 5px;

  &.option-btn--active {
    @extend .el-button--primary;
  }

  &.option-btn--active:hover,
  &.option-btn--active:focus {
    @extend .el-button--primary;
  }
}

.custom-upload {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80px;
  background-color: #242424;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  text-align: center;
  border-radius: 15px;
  gap: 10px;

  .upload-btn {
    width: 100px;
    height: 30px;
    line-height: 30px;
    padding: 0;
  }
}

//蒙版隐藏样式
.cover-mask {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.28);
  z-index: 2;
  pointer-events: none;

  &.cover-mask--hide {
    display: none;
  }
}

.cover-file-input {
  display: none;
}

.custom-upload__actions {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.file-upload {
  position: relative;
}

.noninteractive-overlay {
  position: absolute;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0);
  cursor: not-allowed;
}

.up {
  width: 500px;
  height: 60px;
}

.file-upload-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.file-upload-box {
  background-color: #242424;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.file-upload-box--empty {
  width: 500px;
  height: 60px;
}

.file-upload-box--filled {
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  justify-content: flex-start;
}

.file-name {
  font-size: 14px;
  color: #e6e6e6;
  line-height: 20px;
  text-align: left;
  word-break: break-all;
  white-space: normal;
}

.file-delete {
  color: #999;
  cursor: pointer;
  font-size: 18px;
  flex: 0 0 auto;
}

.file-delete:hover {
  color: #ff4d4f;
}

.upload-link {
  padding: 0;
}

.dialog-footer {
  text-align: right;
  padding: 10px 24px 8px;
}

</style>
