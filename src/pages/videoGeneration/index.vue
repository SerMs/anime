<!-- 视频生成页 -->
<template>
	<div class="image-generate-page-outer">
		<div class="image-generate-page">
			<div class="search-container">
				<Search @select="callBack" />
			</div>
			<!-- 生成结果区 -->
			<div class="result-section" @scroll="handleScroll" ref="scrollBox">
				<template v-for="(item, index) in res_data">
					<p class="current-date">{{$parseTime(item.createtime, "{y}年{m}月{d}日")}}</p>
					<!-- 提示词卡片 -->
					<div class="prompt-card">
						<div class="prompt-img" v-if="item.input_assets">
							<img v-for="item1 in item.input_assets" :src="apiConfig.baseApi + item1" />
						</div>
						<div :style="{marginLeft: item.input_assets ? '100px' : '0'}">
							<p class="prompt-text">{{item.prompt}}</p>
							<div class="prompt-meta">
								<span>模型:{{item.model_name}}</span>
								
								<template v-for="item1 in item.params" v-if="item1">
									<span>|</span>
									<span>{{item1}}</span>
								</template>
							</div>
						</div>
					</div>
					
					<!-- 成功 -->
					<template v-if="item.status == 'completed'">
						<div class="preview-grid">
							<div class="preview-item">
								<video id="video_player" controls preload="auto">
									<source :src="item.url" type="video/mp4" />
								</video>
								<div class="preview-actions">
									<el-tooltip effect="dark" content="下载">
										<span class="el-icon-download"></span>
									</el-tooltip>
									<el-tooltip effect="dark" content="收藏">
										<span class="el-icon-star-on" style="color:#00C4F9"></span>
									</el-tooltip>
								</div>
							</div>
						</div>
						<!-- 操作按钮 -->
						<div class="action-buttons">
							<button class="btn" @click="edit(item)">
								<i class="el-icon-edit-outline"></i>&nbsp;重新编辑
							</button>
							<button class="btn" @click="edit(item, 'agent')">
								<i class="el-icon-refresh"></i>&nbsp;再次生成
							</button>
							<button class="btn" @click="del(index)">
								<i class="el-icon-delete"></i>&nbsp;删除该批次结果
							</button>
							<!--
							<button class="btn more-btn">•••</button>
							-->
						</div>
					</template>
					
					<!-- 等待 -->
					<div class="demo-item" v-if="item.status == 'pending'">
						<div class="pulse-spinner"></div>
						<div class="label">正在生成中，请稍候...</div>
					</div>

					<!-- 失败 -->
					<template v-if="item.status == 'failed'">
						<div class="error-item">
							<img src="@/assets/error_01.png" />
							<div class="label"><img src="@/assets/error_02.png" /> 生成失败，本次不消耗积分</div>
							<!--
							<div class="label">{{item.error_message}}</div>
							-->
						</div>
						<!-- 操作按钮 -->
						<div class="action-buttons">
							<button class="btn" @click="edit(item)">
								<i class="el-icon-edit-outline"></i>&nbsp;重新编辑
							</button>
							<button class="btn" @click="edit(item, 'agent')">
								<i class="el-icon-refresh"></i>&nbsp;再次生成
							</button>
							<button class="btn" @click="del(index)">
								<i class="el-icon-delete"></i>&nbsp;删除该批次结果
							</button>
							<!--
							<button class="btn more-btn">•••</button>
							-->
						</div>
					</template>
				</template>
			</div>

			<!-- 生成配置区 -->
			<div class="config-section">
				<div class="config-row">
					<select class="config-select model-select" @change="changModel">
						<option v-for="item in modelList" :key="item.id" :value="item.id" :selected="item == nowModel">模型: {{item.model_name}}
						</option>
					</select>
					<select class="config-select ratio-select" v-for="(item, index) in nowModel.prop_list"
						@change="changData($event, index)">
						<option v-for="item1 in item.prop_values_list" :value="item1.prop_value_name">
							{{item.prop_name}}: {{item1.prop_value_name}}</option>
					</select>
					<span class="cost-info">预计消耗: {{now_point}}积分</span>
				</div>

				<div class="prompt-editor">
					<div class="editor-sidebar">
						<div class="sidebar-btn" @click="triggerUpload(0)">
							<template v-if="input_assets[0]">
								<img :src="apiConfig.baseApi + input_assets[0]" />
							</template>
							<template v-else>
								<span>+</span>
								<span>首帧</span>
							</template>
						</div>
						<div class="sidebar-btn-center" @click="extChange">
							<i class="el-icon-back"></i>
							<i class="el-icon-right"></i>
						</div>
						<div class="sidebar-btn" @click="triggerUpload(1)">
							<template v-if="input_assets[1]">
								<img :src="apiConfig.baseApi + input_assets[1]" />
							</template>
							<template v-else>
								<span>+</span>
								<span>尾帧</span>
							</template>
						</div>
						<input
						    type="file"
						    ref="fileInput"
						    accept="image/png,image/jpeg,image/jpg,image/gif"
						    @change="handleFileChange"
						    style="display: none"
						/>
					</div>
					<textarea class="prompt-input" placeholder="描述你想要生成的视频，例如：一只可爱的猫咪在花园里玩耍。"
						v-model="inputValue"></textarea>
					<div class="submit-btn" :class="{ 'submit-btn-disabled': !hasValidContent }" @click="handleSend">
						<i class="el-icon-top"></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import Search from "@/components/Search.vue";
	import apiConfig from "@/utils/config";
	import { uploadFile } from '@/api/upload'

	export default {
		name: "ImageGenerate",
		components: {
			Search
		},
		data() {
			return {
				inputValue: "",
				modelList: [],
				nowModel: {},
				task_id: "",
				input_assets: [],
				now_image: 0,
				res_data: [],
				apiConfig: apiConfig,
				
				now_point: 0,
				now_point_list: "",
				params: {},
				page: 1,
				total: 0,

				timerId: null,  // 定时器ID,
				status: "",
				keyword: "",
			};
		},
		computed: {
			hasValidContent() {
				return this.inputValue.trim().length > 0;
			}
		},
		created() {
			this.$postJson("/index/aicreate/getModelSku", {
				model_type: "1"
			}).then(res => {
				this.modelList = res.data
				this.nowModel = res.data[0]
				let data = {}
				let point_key = []
				res.data[0].prop_list.forEach(e => {
					data[e.prop_str] = e.prop_values_list[0].prop_value_name
					point_key.push(e.prop_values_list[0].prop_value_id)
				})
				this.params = data
				
				this.now_point_list = point_key
				this.sortNum(point_key)
			})
			//获取正在生成中的任务
			this.getTaskList()
			this.startTimer()
		},
		beforeDestroy() {
			this.stopTimer();
		},
		methods: {
			callBack(e){
				this[e.type] = e.value
				this.page = 1
				this.getTaskList()
			},
			handleScroll() {
				if (this.loading) return;
				const box = this.$refs.scrollBox
				//console.log("2222222", box.scrollTop, box.clientHeight, box.scrollHeight)
				// 滚动到底部 80px 触发
				if (box.scrollTop + box.clientHeight + 80 >= box.scrollHeight) {
					console.log("到底啦")
					if(this.total > this.page * 10){
						this.page += 1
						this.getTaskList()
					}
				}
				/*
				if (this.loading) return;

				const dom = this.$refs.scrollBox;
				const scrollTop = dom.scrollTop;
				const clientHeight = dom.clientHeight;
				const scrollHeight = dom.scrollHeight;
				console.log("2222222", scrollTop, clientHeight, scrollHeight)
				// 距离底部 80px 触发加载
				if (scrollTop + clientHeight + 80 >= scrollHeight) {
					console.log("到底啦")
					if(this.total > this.page * 10){
						setTimeout(() => {
							this.page += 1
							this.getTaskList()
						}, 500)
					}
				}
				*/
			},
			
			// 打开定时器
			startTimer() {
				//const user_id = this.$store.state.common.userData.id
				const user_id = sessionStorage.getItem("user_id")
				const ws = new WebSocket(`ws://123.56.97.249/ws/${user_id}`)
				
				ws.onopen = () => {
					console.log("webSocket connected")
				}
				
				ws.onmessage = (event) => {
					const message = JSON.parse(event.data)
					console.log("Event:", message.event, message.data)
					if(message.event == "task_completed"){
						if(message.data.output_assets.length > 0){
							this.task_id = message.data.task_id
							this.getResult()
						}
						//ws.close()
					}
					
					if(message.event == "task_failed"){
						this.task_id = message.data.task_id
						this.getResult()
						ws.close()
						//this.$message.error(message.data.error_message)
					}
					
					if(message.event == "queue_positions"){
						
					}
				}
				
				ws.onclose = (event) => {
					console.log("webSocket discommected")
				}
				/*
				this.timerId = setInterval(() => {
					this.getTaskList()
				}, 10000)
				*/
			},
			// 关闭定时器
			stopTimer() {
				if (this.timerId) {
					clearInterval(this.timerId)
					this.timerId = null
				}
			},
			extChange(){
				if(this.input_assets.length > 1){
					let arr = [...this.input_assets]
					let new_arr = [arr[1], arr[0]]
					this.input_assets = new_arr
				}
			},
			triggerUpload(num){
				this.now_image = num
			  	this.$refs.fileInput.click()
			},
			handleFileChange(e){
				const file = e.target.files[0]
				if (!file) return
		
				// 1. 文件格式校验
				const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif']
				if (!validTypes.includes(file.type)) {
					this.uploadErrorMsg = '仅支持 PNG/JPG/JPEG/GIF 格式的图片！'
					this.uploadStatus = 'error'
					return
				}
		
				// 2. 文件大小校验（限制 5MB）
				const maxSize = 5 * 1024 * 1024 // 5MB
				if (file.size > maxSize) {
					this.uploadErrorMsg = '图片大小不能超过 5MB！'
					this.uploadStatus = 'error'
					return
				}
		
				// 3. 生成本地预览图
				this.selectedFile = file
				this.previewUrl = URL.createObjectURL(file)
				this.uploadStatus = '' // 清空状态
				this.uploadErrorMsg = ''

				this.uploadImage()
			},
			async uploadImage() {
			    if (!this.selectedFile) return
			    try {
			        const formData = new FormData()
			        formData.append('file', this.selectedFile)
			
			        // 发送上传请求
					const response = await uploadFile(formData)
			
			        // 上传成功处理
			       // console.log('上传结果：', response.code)
					let arr = [...this.input_assets]
					arr[this.now_image] = response.code.url
					this.input_assets = arr
					console.log('input_assetsinput_assetsinput_assets', this.input_assets)
			    } catch (error) {
			        // 上传失败处理
			        this.uploadStatus = 'error'
					console.log(1111111, error)
			        this.uploadErrorMsg = error.response.data.msg || '上传失败，请重试！'
			        console.error('上传失败：', error)
			    }
			},
			changModel(event) {
				this.nowModel = this.modelList.filter(e => e.id == event.target.value)[0]
				let data = {}
				let point_key = []
				this.nowModel.prop_list.forEach(e => {
					data[e.prop_str] = e.prop_values_list[0].prop_value_name
					point_key.push(e.prop_values_list[0].prop_value_id)
				})
				this.params = data
				this.now_point_list = point_key
				this.sortNum(point_key)
			},
			changData(event, index) {
				if (event) {
					this.params[this.nowModel.prop_list[index].prop_str] = event.target.value
					
					const arr = this.nowModel.prop_list[index].prop_values_list.filter(e => e.prop_value_name == event.target.value)
					//console.log("选中的值", arr[0].prop_value_id, arr[0].prop_value_name)
					//console.log("选中的值的index", index)
					//console.log("原来的值", this.now_point_list)
					//console.log("积分列表", this.nowModel.point_list)
					let new_arr = [...this.now_point_list]
					new_arr[index] = arr[0].prop_value_id
					//console.log("现在的值", new_arr)
					this.now_point_list = new_arr
					this.sortNum([...new_arr])
				}
			},
			sortNum(point_key){
				const sortedArr = point_key.sort((a, b) => {
				  return Number(a) - Number(b)
				})
				
				if(this.nowModel.point_list[sortedArr.join()]){
					this.now_point = this.nowModel.point_list[sortedArr.join()]
				}else{
					this.now_point = 0
				}
				//console.log("point_key=now_point", point_key, this.now_point)
				
			},
			getResult() {
				if (this.task_id) {
					this.$postJson("/index/aicreate/getTaskStatus", {
						task_id: this.task_id
					}).then(res => {
						this.inputValue = ""
						this.input_assets = []
						if(res.data.output_assets.length > 0){
							this.page = 1
							this.getTaskList()
							/*
							this.res_data = [...this.res_data, {
								...res.data,
								url: res.data.output_assets[0].url,
								params: JSON.parse(res.data.params),
								task_id: res.data.id
							}]
							*/	
						}else{
							this.$message.error(res.data.error_message)
						}
					})
				}
			},
			edit(item, type){
				this.input_assets = item.input_assets || []
				this.inputValue = item.prompt
				this.nowModel = this.modelList.filter(e => e.model_name == item.model_name)[0]
				this.params = item.params
				
				if(type){
					this.handleSend()
				}
			},
			del(index){
				let arr = [...this.res_data]
				arr.splice(index, 1);
				this.res_data = arr
			},
			getTaskList(){
				this.loading = true
				const team_id = sessionStorage.getItem("team_id")
				this.$postJson("/index/tasks/index", {
					team_id,
					type: "video",
					status: this.status,
					page: this.page,
					keyword: this.keyword,
					limit: 10,
				}).then(res => {
					const arr = res.data.list.map(e => {
						if(e.output_assets){
							return {
								...e,
								url: JSON.parse(e.output_assets)[0].url,
								params: JSON.parse(e.params),
								task_id: e.id,
								input_assets: e.input_assets ? JSON.parse(e.input_assets) : "",
							}
						}else{
							return {
								...e,
								url: "",
								params: JSON.parse(e.params),
								task_id: e.id,
								input_assets: e.input_assets ? JSON.parse(e.input_assets) : "",
							}
						}
					}) 
					this.total = res.data.total
					if(this.page == 1){
						this.res_data = [...arr]
					}else{
						this.res_data = [...this.res_data, ...arr]
					}
					
					this.loading = false
					console.log("res_data", this.res_data)
				})
			},
			async handleSend() {
				const content = this.inputValue.trim();
				if (!content) return;
				
				const team_id = sessionStorage.getItem("team_id")
				let data = {
					provider: this.nowModel.model_company,
					model_name: this.nowModel.model_name,
					prompt: content,
					negative_prompt: "",
					vip_weight: "",
					task_type: "video",
					params: this.params,
					team_id,
				}
				let ext_params = ""
				let input_assets = ""
				if(this.input_assets.length > 0){
					data.input_assets = this.input_assets
					if(this.input_assets.length < 2){
						data.ext_params = {
							image_roles: ["first_frame"],
						}
					}else{
						data.ext_params = {
							image_roles: ["first_frame", "last_frame"],
						}
					}
				}
				this.stopTimer() // 关闭定时器，使用 WebSocket 更新状态

				try{
					await this.$postJson("/index/aicreate/createContent", data)

					/*
					this.task_id = res.data.id
					setTimeout(() => {
						this.inputValue = ""
						this.input_assets = []
						this.res_data = [...this.res_data, {
							url: "@/assets/video1.mp4",
							input_assets: input_assets_arr,
							inputValue: content,
							nowModel: this.nowModel,
							params: this.params,
						}]
					}, 3000)
					*/

					this.page = 1
					this.getTaskList()
					this.inputValue = ""
					this.input_assets = []
				}catch(err){
					/*
					if(err.code != 0){
						this.page = 1
						this.getTaskList()
						//this.$message.error(err)
					}
					*/
				}
			}
		}
	};
</script>

<style lang="scss" scoped>
	// 全局变量
	$bg-main: #0a0a12; // 页面主背景
	$card-bg: #121420; // 卡片背景
	$text-white: #ffffff; // 纯白文字
	$text-light: #a8accc; // 浅灰文字
	$text-gray: #888c9e; // 深灰文字
	$border-color: rgba(255, 255, 255, 0.1); // 边框色
	$primary-color: #00c4f9; // 主题蓝
	$btn-bg: rgba(255, 255, 255, 0.05); // 按钮背景

	.image-generate-page-outer {
		height: 100%;
		display: flex;
		justify-content: center;
	}
	
	.pointer{
		cursor: pointer;
	}

	.image-generate-page {
		max-width: 1100px;
		display: flex;
		flex-direction: column;
	}

	.search-container {
		display: flex;
		justify-content: flex-end;
		padding-bottom: 20px;
	}

	// 结果区
	.result-section {
		flex: auto;
		overflow: auto;
		margin: 12px 0 36px;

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

	// 提示词卡片
	.prompt-card {
		border-radius: 20px;
		background: #212930;
		padding: 20px;
		min-height: 70px;
		position: relative;

		.prompt-img {
			img {
				width: 50px;
				height: 70px;
				border: 1px solid #ffffff;
				border-radius: 8px;
				position: absolute;

				&:nth-child(1) {
					left: 20px;
					transform: rotate(-10deg);
				}

				&:nth-child(2) {
					left: 50px;
					transform: rotate(10deg);
				}
			}
		}

		>div {
			display: flex;
			flex-direction: column;

			.prompt-text {
				font-size: 14px;
				color: white;
				line-height: 1.6;
				margin: 0 0 12px;
				text-align: justify;
				letter-spacing: 0.3px;
			}

			.prompt-meta {
				font-size: 12px;
				color: #999999;
				display: flex;
				align-items: center;
				gap: 8px;

				span {
					&:nth-child(1) {
						color: $text-light; // 模型名称颜色稍亮
					}
				}
			}
		}
	}

	// 视频预览区
	.preview-grid {
		margin: 20px 0 8px;
		align-items: start;

		.preview-item {
			width: 480px;
			height: 270px;
			border-radius: 10px;
			background: rgba(0, 0, 0, 0.5);
			box-sizing: border-box;
			position: relative;
			border: 1px solid transparent;

			video {
				width: 100%;
				height: 100%;
				border-radius: 10px;
				object-fit: cover;
				display: block;
			}

			.preview-actions {
				position: absolute;
				top: 10px;
				right: 10px;
				display: flex;
				gap: 8px;

				span {
					width: 30px;
					height: 30px;
					line-height: 30px;
					text-align: center;
					border-radius: 5px;
					background: rgba(#0b0c0d, 0.4);
					color: white;
					font-size: 16px;

					&:hover {
						cursor: pointer;
						opacity: 0.8;
					}
				}
			}
		}
	}

	// 操作按钮
	.action-buttons {
		display: flex;
		gap: 6px;

		.btn {
			padding: 8px 10px;
			border: 1px solid $border-color;
			border-radius: 4px;
			cursor: pointer;
			transition: all 0.2s;
			font-size: 12px;
			border-radius: 5px;
			background: #212930;
			color: white;

			&:hover {
				background: rgba($primary-color, 0.1);
				color: $primary-color;
				border-color: $primary-color;
			}

			// 更多按钮（圆形）
			&.more-btn {
				display: flex;
				align-items: center;
				justify-content: center;
				font-size: 12px;
			}
		}
	}

	// 配置区
	.config-section {
		flex-shrink: 0;
		width: 100%;
	}

	// 配置行
	.config-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;

		.config-select {
			padding: 8px;
			color: white;
			font-size: 12px;
			outline: none;
			border: 1px solid #595959;
			border-radius: 10px;
			background: #242424;
			box-sizing: border-box;
			cursor: pointer;

			&:hover,
			&:focus {
				border-color: $primary-color;
			}

			option {
				background: $card-bg;
				color: $text-light;
			}
		}

		.cost-info {
			margin-left: auto;
			font-size: 12px;
			color: #999999;
		}
	}

	// 提示词编辑器
	.prompt-editor {
		display: flex;
		background: #242628;
		border-radius: 8px;
		overflow: hidden;
		border: 1px solid #303136;
		height: 120px;
		box-sizing: border-box;
		position: relative;

		.editor-sidebar {
			flex-shrink: 0;
			display: flex;
			gap: 10px;
			padding: 20px;

			.sidebar-btn-center {
				height: 100%;
				display: flex;
				flex-direction: column;
				padding-top: 18px;

				i {
					color: #999999;
					font-weight: bold;

					&:last-of-type {
						margin: -4px 0 0 4px;
					}
				}
			}

			.sidebar-btn {
				width: 60px;
				height: 75px;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				background: #343740;
				border-radius: 6px;
				cursor: pointer;
				
				img{
					width: 60px;
					height: 75px;
				}

				&:first-of-type {
					transform: rotate(-10deg);
				}

				&:last-of-type {
					transform: rotate(10deg);
				}

				span {
					&:first-of-type {
						color: #999999;
						font-size: 24px;
						font-weight: bold;
					}

					&:last-of-type {
						color: #999999;
						font-size: 14px;
						margin-top: 6px;
					}
				}
			}
		}

		.prompt-input {
			flex: 1;
			padding: 16px 20px;
			background: transparent;
			border: none;
			color: white;
			resize: none;
			font-size: 14px;
			line-height: 1.6;
			outline: none;
			letter-spacing: 0.3px;

			&::placeholder {
				color: $text-gray;
			}
		}

		.submit-btn {
			position: absolute;
			right: 10px;
			bottom: 10px;
			width: 40px;
			height: 40px;
			line-height: 40px;
			text-align: center;
			border-radius: 50%;
			background: #0066ff;
			color: white;
			font-size: 24px;
			font-weight: bold;

			&:hover {
				cursor: pointer;
				opacity: 0.9;
			}
		}

		.submit-btn-disabled {
			opacity: 0.3;

			&:hover {
				cursor: not-allowed;
				opacity: 0.3;
			}
		}
	}

	.error-item{
		padding: 20px 0;
		width: 260px;
		height: 140px;
		border-radius: 10px;
		background: #000000;
		margin: 20px 0;
		text-align: center;
		
		& > img{
			padding: 50px 0;
		}
		
		.label{
			font-size: 12px;
			color: #999999;
			
			& > img{
				vertical-align: middle;
			}
		}
	}
	
	/* ========== 加载圈 ========== */
	.demo-item{
		width: 300px;
		height: 200px;
		text-align: center;
		padding-top: 50px;
		box-sizing: border-box;
	}
	.pulse-spinner {
	    width: 60px;
	    height: 60px;
	    border-radius: 50%;
	    background: linear-gradient(45deg, #4361ee, #7209b7); /* 渐变底色 */
	    position: relative;
	    animation: pulse 1.5s ease-in-out infinite;
		margin: 0 auto;
		margin-bottom: 15px;
	}
	.pulse-spinner::after {
	    content: '';
	    position: absolute;
	    inset: 0;
	    border-radius: 50%;
	    border: 3px solid rgba(255, 255, 255, 0.2);
	    animation: pulse-border 1.5s ease-in-out infinite;
	}
	@keyframes pulse {
	    0%, 100% { transform: scale(0.9); opacity: 1; }
	    50% { transform: scale(1.1); opacity: 0.8; }
	}
	@keyframes pulse-border {
	    0% { transform: scale(0.8); opacity: 1; }
	    50% { transform: scale(1.2); opacity: 0; }
	    100% { transform: scale(0.8); opacity: 1; }
	}
</style>