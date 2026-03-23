<!-- 添加用户弹窗 -->
<template>
  <!-- 弹窗遮罩层 -->
  <div class="modal-overlay" v-if="visible">
    <div class="add-user-modal" @click.stop>
      <div class="modal-header">
        <h3>{{title}}用户</h3>
        <button class="close-btn" @click="closeModal">×</button>
      </div>
      <div class="modal-body">
        <div class="form-item" v-if="!formData.id">
          <span class="label">手机号</span>
          <input
            type="tel"
            placeholder="请输入手机号"
            v-model="formData.phone"
            class="input-field"
          />
        </div>
        <div class="form-item">
          <span class="label">用户类型</span>
          <select v-model="formData.positioning" class="select-field">
            <option :value="1">导演</option>
            <option :value="2">前期</option>
            <option :value="3">后期</option>
          </select>
        </div>
        <div class="form-item">
          <span class="label">每日积分限额</span>
		  <input
		    placeholder="请输入每日积分限额"
		    v-model="formData.point_limit"
		    class="input-field"
		  />
		  <!--
          <select v-model="formData.point_limit" class="select-field">
            <option value="none">无（默认）</option>
            <option :value="100">100 积分</option>
            <option :value="500">500 积分</option>
            <option :value="1000">1000 积分</option>
          </select>
		  -->
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-sub" @click="closeModal">取消</button>
        <button class="btn-main" @click="confirmAdd">确认</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AddUserDialog",
  data() {
    return {
      visible: false,
	  title: "",
      formData: {
        phone: "",
        positioning: 1,
        point_limit: ""
      }
    };
  },
  methods: {
    resetForm() {
      // 重置表单
      this.formData = {
        phone: "",
        positioning: 1,
        point_limit: ""
      };
    },
	showEdit(row) {
		if (!row) {
			this.title = '添加'
		} else {
			this.title = '编辑'
			this.formData = {
			  ...this.formData,
			  ...row,
			}
		}
		this.visible = true
	},
    closeModal() {
		this.resetForm()
		this.visible = false
    },
    confirmAdd() {
		if(!this.formData.phone){
			this.$message({ type: 'info', message: '请填写手机号' })
			return
		}
		if(!this.formData.positioning){
			this.$message({ type: 'info', message: '请选择用户类型' })
			return
		}
		if(!this.formData.point_limit){
			this.$message({ type: 'info', message: '请填写每日积分限额' })
			return
		}
		let url = ""
		const team_id = sessionStorage.getItem("team_id")
		let data = { team_id }
		if(this.formData.id){
			url = "/index/team/userEdit"
			data.positioning = this.formData.positioning
			data.point_limit = this.formData.point_limit
		}else{
			url = "/index/team/userAdd"
			data.phone = this.formData.phone
			data.positioning = this.formData.positioning
			data.point_limit = this.formData.point_limit
		}
		
		this.$postJson(url, data).then(res => {
			this.$emit('fetch-data')
			this.closeModal()
		})
    }
  }
};
</script>

<style lang="scss" scoped>
// 遮罩层
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

// 弹窗容器
.add-user-modal {
  width: 420px;
  background: #2d313f;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  color: #e5e7eb;
  background: #1d1d1d;
  box-sizing: border-box;
  border: 1px solid #3c3c3c;

  // 弹窗头部
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    border-bottom: 1px solid #3c3c3c;

    h3 {
      margin: 0;
      font-size: 18px;
      color: white;
    }

    .close-btn {
      background: transparent;
      border: none;
      color: #9ca3af;
      font-size: 28px;
      cursor: pointer;
      padding: 0;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        color: #e5e7eb;
      }
    }
  }

  // 弹窗主体
  .modal-body {
    padding: 24px 24px 0;

    .form-item {
      margin-bottom: 20px;

      .label {
        display: block;
        font-size: 14px;
        color: white;
        margin-bottom: 8px;
      }

      .input-field,
      .select-field {
        width: 100%;
        height: 44px;
        background: #242424;
        box-sizing: border-box;
        border: 1px solid #333333;
        border-radius: 6px;
        padding: 0 12px;
        color: #e5e7eb;
        font-size: 14px;
        outline: none;
      }

      .select-field {
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
        background-position: right 12px center;
        background-repeat: no-repeat;
        background-size: 16px;
        padding-right: 36px;
      }
    }
  }

  // 弹窗底部
  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding: 0 24px 20px;

    button {
      height: 36px;
    }
  }
}
</style>
