<!-- 用户管理页面 -->
<template>
	<div class="user-management-container">
		<!-- 头部 -->
		<div class="header">
			<div class="header-icon">
				<img src="@/assets/user.png" />
			</div>
			<div class="header-text">
				<h2>用户管理</h2>
				<p>管理平台用户和权限分配</p>
			</div>
		</div>

		<div class="container">
			<!-- 筛选区 -->
			<div class="filter-bar">
				<div class="filter-item">
					<span class="lable">加入日期：</span>
					<el-date-picker v-model="join_time" value-format="yyyy/MM/dd" size="small" type="daterange" range-separator="至" start-placeholder="开始日期"
						end-placeholder="结束日期" style="width:260px;">
					</el-date-picker>
				</div>
				<div class="filter-item">
					<span class="label">用户名</span>
					<el-input size="small" v-model="phone" placeholder="请输入用户名"></el-input>
				</div>
				<button class="btn-main" @click="getData">查询</button>
				<button class="btn-main" style="margin-left: auto;" @click="edit">
					<span>+</span>添加用户
				</button>
			</div>

			<!-- 用户表格 -->
			<div class="table-container">
				<table class="user-table">
					<thead>
						<tr>
							<th>用户名</th>
							<th>用户定位</th>
							<th>是否负责人</th>
							<th>每日积分限额</th>
							<th>当前项目</th>
							<th>加入时间</th>
							<th>最后活跃</th>
							<th>操作</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="user in userList" :key="user.id">
							<td>{{ user.nickname }}</td>
							<td>
								<span v-if="user.positioning == 1">导演</span>
								<span v-if="user.positioning == 2">前期</span>
								<span v-if="user.positioning == 3">后期</span>
							</td>
							<td>{{user.is_leader == 1 ? "是" : "否"}}</td>
							<td>{{ user.point_limit }}</td>
							<td>{{ user.project }}</td>
							<td>{{ user.joinTime }}</td>
							<td>{{ user.lastActive }}</td>
							<td>
								<el-button size="mini" plain type="primary" @click="edit(user)">编辑</el-button>
								<el-button size="mini" plain type="danger" @click="del(user.id)">删除</el-button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<!-- 分页 -->
			<el-pagination 
				@size-change="handleSizeChange" 
				@current-change="handleCurrentChange" 
				:page-sizes="[10, 15, 20]"
				layout="total, prev, pager, next, sizes"
				:total="total"
				class="pagination"
			>
			</el-pagination>
		</div>

		<AddUserDialog ref="edit" @fetch-data="getData" />
	</div>
</template>

<script>
	import AddUserDialog from "./component/addUserDialog.vue";

	export default {
		name: "UserManagement",
		components: {
			AddUserDialog
		},
		data() {
			return {
				userList: [],
				showDialog: false,

				phone: "",
				join_time: "",
				page: 1,
				page_size: 10,
				total: 0,
			};
		},
		created() {
			this.getData()
		},
		methods: {
			edit(row) {
				this.$refs['edit'].showEdit(row)
			},
			del(id){
				this.$confirm('你确定要删除该用户吗, 是否继续?', '提示', {
				    confirmButtonText: '确定',
				    cancelButtonText: '取消',
				    type: 'warning'
				}).then(() => {
				    const team_id = sessionStorage.getItem("team_id")
				    this.$postJson("/index/team/userDel", {
				    	team_id,
				    	id,
				    }).then(res => {
				    	this.$message({ type: 'success', message: '删除成功！' })
				    	this.getData()
				    })
				}).catch(() => {
				    //this.$message({ type: 'info', message: '已取消删除' })
				});
			},
			getData() {
				let new_join_time = ""
				if(this.join_time){
					new_join_time = this.join_time.join("-")	
				}
				const team_id = sessionStorage.getItem("team_id")
				this.$postJson("/index/team/userList", {
					team_id,
					phone: this.phone,
					join_time: new_join_time,
					page: this.page,
					page_size: this.page_size,
				}).then(res => {
					this.userList = res.data.list
					this.total = res.data.total
				})
			},
			onConfirm(formData) {
				console.log("formData", formData);
			},
			handleSizeChange(val) {
			  this.page_size = val
			  this.getData()
			},
			handleCurrentChange(val) {
			  this.page = val
			  this.getData()
			},
		}
	};
</script>

<style lang="scss" scoped>
	// 头部
	.header {
		display: flex;
		align-items: center;
		background: linear-gradient(90deg, #1e222d 0%, #2d313f 100%);
		padding: 16px 24px;
		border-radius: 8px;
		margin-bottom: 24px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

		.header-icon {
			position: relative;
			margin-right: 16px;
		}

		.header-text {
			h2 {
				margin: 0;
				font-size: 16px;
				font-weight: bold;
				color: white;
			}

			p {
				margin: 8px 0 0;
				font-size: 14px;
				color: #999999;
			}
		}
	}

	.container {
		border-radius: 10px;
		background: #1e222d;

		// 筛选栏
		.filter-bar {
			display: flex;
			align-items: center;
			gap: 24px;
			padding: 16px 24px;
			flex-wrap: wrap;

			.filter-item {
				display: flex;
				align-items: center;
				gap: 8px;

				.label {
					flex-shrink: 0;
					font-size: 14px;
					color: white;
				}

				.date-separator {
					color: #9ca3af;
				}
			}
		}

		// 表格
		.table-container {
			overflow: hidden;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

			.user-table {
				width: 100%;
				border-collapse: collapse;

				thead {
					background: #2d313f;

					th {
						padding: 16px;
						text-align: left;
						font-size: 14px;
						font-weight: bold;
						color: white;
						border-bottom: 1px solid #374151;
					}
				}

				tbody {
					tr {
						border-bottom: 1px solid #2d313f;
						transition: background 0.2s;

						&:hover {
							background: #2d313f;
						}

						td {
							padding: 16px;
							font-size: 14px;
							color: #e5e7eb;
						}

						.edit-btn {
							background: transparent;
							border: 1px solid #3b82f6;
							color: #3b82f6;
							padding: 6px 12px;
							border-radius: 4px;
							cursor: pointer;
							font-size: 12px;
							transition: all 0.3s;

							&:hover {
								background: #3b82f6;
								color: #fff;
							}
						}
					}
				}
			}
		}
	}

	// 分页
	.pagination {
		text-align: right;
		padding: 16px 24px;
	}
</style>
<style scoped>
	.filter-bar>>>.el-input__inner {
		background-color: #242628;
		border: 1px solid #333333;
		border-radius: 6px;
	}

	.filter-bar>>>.el-date-editor .el-range-input {
		background: transparent;
	}

	.filter-bar>>>.el-range-separator {
		color: #c0c4cc;
	}
</style>
<style>
.el-date-table td.in-range div{
	background-color: #666;
}
.el-button--primary{
	box-shadow: none;
	border: 1px solid #3b82f6;
}
</style>