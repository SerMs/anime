<template>
  <div class="date-filter-wrap">
    <el-popover v-model="popoverVisible" placement="bottom" width="350" trigger="click" popper-class="date-popper"
      :visible-arrow="false">
      <div class="date-picker-content">
        <div class="custom-range">
          <el-date-picker v-model="dateRange" type="daterange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期" value-format="yyyy/MM/dd" @change="dateChange"
            popper-class="transparent-date-popper">
          </el-date-picker>
        </div>
        <div class="shortcut-list">
          <div class="shortcut-item" @click="selectShortcut(0)">今天</div>
          <div class="shortcut-item" @click="selectShortcut(1)">昨天</div>
          <div class="shortcut-item" @click="selectShortcut(7)">近7天</div>
          <div class="shortcut-item" @click="selectShortcut(30)">近30天</div>
          <div class="shortcut-item" @click="selectShortcut(90)">近90天</div>
        </div>


      </div>

      <div slot="reference" class="trigger-btn">
        {{ displayText || '时间' }} <i class="el-icon-arrow-down"></i>
        <i v-if="dateRange && dateRange.length === 2" class="el-icon-circle-close delete-icon"
          @click.stop="clearDate"></i>
      </div>
    </el-popover>
  </div>
</template>

<script>
export default {
  name: "CustomDateFilter",
  props: {

    displayText: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      popoverVisible: false, // 控制下拉显隐
      dateRange: [] // 绑定选中的日期范围
    };
  },
  methods: {
    // 快捷选项选择逻辑
    selectShortcut(days) {
  const end = new Date();
  const start = new Date();


  if (days === 0) {
    start.setDate(end.getDate());
  } else if (days === 1) {
    start.setDate(end.getDate() - 1);
    end.setDate(end.getDate() - 1);
  } else {
    // 近N天：结束=今天，开始=N天前
    start.setDate(end.getDate() - days);
  }
  this.dateRange = [this.formatDate(start), this.formatDate(end)];

  this.triggerFilter();
  this.popoverVisible = false;
},

    // 自定义日期选完后的处理
    dateChange() {
      if (this.dateRange && this.dateRange.length === 2) {
        this.triggerFilter();
        this.popoverVisible = false;
      }
    },
    clearDate() {
      this.dateRange = [];
      this.$emit('cancel', []);
    },
    triggerFilter() {
      console.log('当前选中的日期范围子组件：', this.dateRange);
      this.$emit('confirm', this.dateRange);
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const day = date.getDate().toString().padStart(2, '0');
      return `${year}/${month}/${day}`;
    }
  }
};
</script>

<style scoped lang="scss">
.delete-icon {
  font-size: 14px;
  margin-left: 4px;
  cursor: pointer;
  transition: color 0.2s;
}
.date-filter-wrap {
  display: inline-block;
}

.trigger-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  cursor: pointer;
  color: #fff;
}

.shortcut-list {
  padding: 8px 0;
}

.shortcut-item {
  padding: 12px 16px;
  text-align: center;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
  border-radius: 4px;
  margin: 2px 8px;
}

.shortcut-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.date-popper {
  background: rgba(28, 32, 52, 0.92);
  backdrop-filter: blur(4px);
}

.transparent-date-popper {
  background: #1D1D1D;
  backdrop-filter: blur(4px);
}

.transparent-date-popper .el-date-picker__header,
.transparent-date-popper .el-month-table,
.transparent-date-popper .el-date-table {
  background: transparent;
  color: #1D1D1D;
}
</style>



