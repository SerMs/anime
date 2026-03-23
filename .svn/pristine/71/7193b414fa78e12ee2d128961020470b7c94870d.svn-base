<template>
	<div class="filter-bar" >
		<!-- 搜索框 -->
		<div class="search-item" v-show="isShowSearch" @mousemove="showInput(true)" @mouseout="showInput(false)">
			<i class="el-icon-search search-icon"></i>
			<input class="search-input" type="text" placeholder="搜索..." v-model="searchText" @keyup.enter="handleEnter" />
		</div>
		<div class="search-item2" @mousemove="showInput(true)" v-show="!isShowSearch">
			<i class="el-icon-search search-icon"></i>
		</div>
		<el-dropdown @command="handleCommand">
			<span class="el-dropdown-link">
				{{selectedStatus.label}}<i class="el-icon-arrow-down el-icon--right"></i>
			</span>
			<el-dropdown-menu slot="dropdown">
				<el-dropdown-item v-for="item in statusOptions" :key="item.value"
					:command="item">{{ item.label }}</el-dropdown-item>
			</el-dropdown-menu>
		</el-dropdown>
	</div>
</template>

<script>
	export default {
		name: "FilterBar",
		data() {
			return {
				// 搜索文本
				searchText: "",
				isShowSearch: false,
				// 当前展开的下拉菜单
				activeDropdown: null,
				// 项目筛选选项
				statusOptions: [{
						label: "全部状态",
						value: "",
						type: "status"
					},
					{
						label: "已创建",
						value: "pending",
						type: "status"
					},
					{
						label: "处理中",
						value: "processing",
						type: "status"
					},
					{
						label: "完成",
						value: "completed",
						type: "status"
					},
					{
						label: "失败",
						value: "failed",
						type: "status"
					},
					{
						label: "取消",
						value: "cancelled",
						type: "status"
					}
				],
				// 时间筛选选项
				timeOptions: [{
						label: "全部时间",
						value: ""
					},
					{
						label: "今天",
						value: "today"
					},
					{
						label: "昨天",
						value: "yesterday"
					},
					{
						label: "近7天",
						value: "7days"
					},
					{
						label: "近30天",
						value: "30days"
					}
				],
				// 生成类型筛选选项
				typeOptions: [{
						label: "全部类型",
						value: "",
					},
					{
						label: "类型1",
						value: "type1"
					},
					{
						label: "类型2",
						value: "type2"
					},
					{
						label: "类型3",
						value: "type3"
					}
				],
				// 操作类型筛选选项
				operationOptions: [{
						label: "全部操作",
						value: ""
					},
					{
						label: "生成",
						value: "generate"
					},
					{
						label: "下载",
						value: "download"
					}
				],
				// 选中的选项
				selectedTime: {
					label: "全部时间",
					value: ""
				},
				selectedType: {
					label: "全部类型",
					value: ""
				},
				selectedOperation: {
					label: "全部操作",
					value: ""
				},
				selectedStatus: {
					label: "生成状态",
					value: ""
				}
			};
		},
		methods: {
			showInput(type){
				this.isShowSearch = type
			},
			handleCommand(e) {
				this[`selected${e.type.charAt(0).toUpperCase() + e.type.slice(1)}`] = e;
				this.$emit("select", e);
			},
			handleEnter(){
				this.$emit("select", {
					type: "keyword",
					label: "查询",
					value: this.searchText,
				});
				this.searchText = ""
			},
		}
	};
</script>

<style lang="scss" scoped>
	// 全局变量
	$bg-main: #121420; // 筛选栏背景
	$dropdown-bg: #181a28; // 下拉面板背景
	$text-light: #ffffff; // 普通文字颜色
	$text-white: #ffffff; // 选中文字颜色
	$border-color: rgba(255, 255, 255, 0.1); // 边框颜色
	$hover-bg: rgba(255, 255, 255, 0.05); // 悬停背景
	$selected-bg: rgba(0, 196, 249, 0.15); // 选中背景
	$primary-color: #00c4f9; // 主题蓝

	.filter-bar {
		display: flex;
		align-items: center;
		background: $bg-main;
		border-radius: 8px;
		padding: 0 24px;
		height: 40px;
		width: fit-content;
		gap: 32px;
		background: #252528;
		border-radius: 10px;
		position: relative; // 为下拉面板提供定位上下文
		transition: width 20s ease;
	}

	// 搜索框
	.search-item {
		display: flex;
		align-items: center;
		padding: 0 8px;
		height: 32px;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.03);
		width: 180px;

		.search-icon {
			color: $text-light;
			font-size: 16px;
			margin-right: 8px;
		}

		.search-input {
			flex: 1;
			background: transparent;
			border: none;
			color: $text-light;
			font-size: 14px;
			outline: none;

			&::placeholder {
				color: #888c9e;
				font-size: 14px;
			}
		}
	}

	.search-item2 {
		color: $text-light;
		font-size: 16px;
		margin-right: 8px;
	}
	
	.el-dropdown-link {
	    cursor: pointer;
	}
</style>