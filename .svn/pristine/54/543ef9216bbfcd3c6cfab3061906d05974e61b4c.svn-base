<template>
	<div class="storyboard-container">
		<div class="top">
			<el-button class="back-btn" icon="el-icon-back" @click="goBack">返回</el-button>
		</div>
		<div class="button-content">
			<div class="left">
				<el-button size="mini" class="tab-btn">角色库</el-button>
				<el-button size="mini" class="tab-btn">场景库</el-button>
				<el-button size="mini" class="tab-btn">道具库</el-button>
			</div>
			<div class="right">
				<el-button size="mini">一键生首图</el-button>
				<el-button size="mini">一键转视频</el-button>
				<el-button size="mini" icon="el-icon-upload2">导出</el-button>
			</div>
		</div>
		<div class="result-section">
			<div class="edit">
				<!-- 左侧：编辑 -->
				<div class="panel asset-panel">
					<div class="panel-header">
						<span class="panel-title">分镜1</span>
						<div>
							<i class="el-icon-plus"></i>
							&nbsp;&nbsp;
							<i class="el-icon-delete"></i>
						</div>
					</div>
					<div class="form-item">
						<div class="title">分镜描述</div>
						<el-input type="textarea" :autosize="{ minRows: 4}"></el-input>
					</div>
					<div class="form-item">
						<div class="title">场景</div>
						<el-select filterable placeholder="请选择场景">
							<el-option label="场景1" value="场景1"></el-option>
						</el-select>
					</div>
					<div class="form-item">
						<img class="asset-box" src="http://anime.cscom.cn/uploads/20260316/9e2c442fcb8635978036ac83fb48378d.jpg" />
					</div>
					<div class="form-item">
						<div class="title">出场人物</div>
						<el-upload action="https://jsonplaceholder.typicode.com/posts/" list-type="picture-card"
							:on-preview="handlePictureCardPreview" :on-remove="handleRemove">
							<i class="el-icon-plus"></i>
						</el-upload>
					</div>
				</div>

				<!-- 中间：生图 -->
				<div class="panel image-panel">
					<div class="panel-header">
						<span class="panel-title">首图</span>
						<el-button size="mini" class="add-btn">生成</el-button>
					</div>
					<div class="form-item">
						<img class="panel-box"
							src="http://anime.cscom.cn/uploads/20260316/9e2c442fcb8635978036ac83fb48378d.jpg" />
					</div>
					<div class="form-item">
						<div class="title">模型</div>
						<div class="model-select">
							<el-select placeholder="请选择模型">
								<el-option label="模型1" value="模型1"></el-option>
								<el-option label="模型2" value="模型2"></el-option>
							</el-select>
							<el-select placeholder="请选择模型">
								<el-option label="模型1" value="模型1"></el-option>
								<el-option label="模型2" value="模型2"></el-option>
							</el-select>
						</div>
					</div>
					<div class="form-item">
						<div class="title">提示词</div>
						<el-input type="textarea" v-model="desc" :autosize="{ minRows: 6}"></el-input>
					</div>
				</div>

				<!-- 右侧：视频 -->
				<div class="panel video-panel">
					<div class="panel-header">
						<span class="panel-title">视频</span>
						<el-button size="mini" class="add-btn">生成</el-button>
					</div>
					<div class="form-item">
						<video class="panel-box" src="../../../assets/video1.mp4" controls></video>
					</div>
					<div class="form-item">
						<div class="title">模型</div>
						<div class="model-select">
							<el-select placeholder="请选择模型">
								<el-option label="模型1" value="模型1"></el-option>
								<el-option label="模型2" value="模型2"></el-option>
							</el-select>
							<el-select placeholder="请选择模型">
								<el-option label="模型1" value="模型1"></el-option>
								<el-option label="模型2" value="模型2"></el-option>
							</el-select>
						</div>
					</div>
					<div class="form-item">
						<div class="title">尾图</div>
						<el-upload action="https://jsonplaceholder.typicode.com/posts/" list-type="picture-card"
							:on-preview="handlePictureCardPreview" :on-remove="handleRemove">
							<i class="el-icon-plus"></i>
						</el-upload>
					</div>
					<div class="form-item">
						<div class="title">提示词</div>
						<el-input type="textarea" v-model="desc" :autosize="{ minRows: 2}"></el-input>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	export default {
		name: "StoryboardManagement",
		data() {
			return {
				
			};
		},
		methods: {
			goBack() {
				window.history.back();
			},
		}
	}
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

	.result-section {
		flex: auto;
		overflow: auto;
		margin: 12px 0 0;

		// 隐藏滚动条但保留滚动功能
		&::-webkit-scrollbar {
			width: 0; // 宽度设为0，直接隐藏
		}

		// Firefox 兼容
		scrollbar-width: none;

		.current-date {
			margin: 0 0 10px;
			font-size: 18px;
			color: white;
			text-align: right;
			letter-spacing: 0.5px;
		}
	}

	.top {
		margin-bottom: 20px;
		background-color: #03101A;

		.back-btn {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 80px;
			height: 30px;
			background-color: rgba(255, 255, 255, 0.1);
			border: none;
			color: #9E9E9E;
			font-size: 14px;

			&:hover,
			&:focus {
				background-color: rgba(255, 255, 255, 0.2);
				color: #fff;
			}
		}
	}

	.button-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 15px;
	}

	.edit {
		display: flex;
		background-color: #121212;
		border: 2px solid #666666;
		border-radius: 10px;
		margin-bottom: 20px;
		padding: 30px 20px;


		.form-item {
			margin-bottom: 20px;

			.title {
				margin-bottom: 10px;
				font-size: 14px;
			}
		}

		.model-select {
			display: flex;
			align-items: center;
			justify-content: space-between;

			.el-select:first-of-type {
				width: calc(65% - 10px);
				margin-right: 10px;
			}

			.el-select:last-of-type {
				width: 35%;
			}
		}

		.panel {
			min-width: 260px;
			overflow: hidden;

			.panel-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 16px;
				flex-shrink: 0;
			}
		}

		/* 编辑 */
		.asset-panel {
			flex: 5;

			.panel-title {
				font-size: 18px;
				font-weight: 600;

				&:before {
					content: "";
					display: inline-block;
					width: 4px;
					height: 18px;
					border-radius: 2px;
					background: linear-gradient(180deg, #7A4CFF 0%, #2A91F1 100%);
					vertical-align: bottom;
					margin-right: 8px;
				}
			}

			.asset-box {
				width: 100%;
				height: 180px;
				border-radius: 5px;
			}
		}

		/* 图片生成 */
		.image-panel {
			margin: 0 15px;
			background: #242424;
			box-sizing: border-box;
			border: 1px solid #333333;
			padding: 15px;
			border-radius: 10px;
			flex: 6;

			.panel-title {
				font-size: 18px;
				font-weight: 600;
				color: #00C4F9;
			}

			.panel-box {
				width: 100%;
				height: 240px;
				border-radius: 5px;
			}
		}

		/* 视频生成 */
		.video-panel {
			background: #242424;
			box-sizing: border-box;
			border: 1px solid #333333;
			padding: 15px;
			border-radius: 10px;
			flex: 6;

			.panel-title {
				font-size: 18px;
				font-weight: 600;
				color: #00C4F9;
			}

			.panel-box {
				width: 100%;
				height: 200px
			}
		}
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



	.tab-btn:hover,
	.tab-btn.active {
		@include primary-button-style;
	}
</style>
<style>
	.el-select {
		width: 100%;
	}

	.el-upload {
		background-color: #242424;
		width: 80px;
		height: 80px;
		border: 1px solid #444444;
		line-height: 90px;
	}
</style>