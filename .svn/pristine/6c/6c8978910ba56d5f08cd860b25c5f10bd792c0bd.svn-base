<!-- 登录页 -->
<template>
	<div class="login-page">
		<!-- 背景图容器 -->
		<!-- <div class="background"></div> -->

		<!-- 主体内容区 -->
		<div class="login-container">
			<!-- 左侧介绍区 -->
			<div class="intro-panel">
				<h2>
					<img src="@/assets/ai_logo.png" />
					<span>驱动内容创新，赋能创作者</span>
				</h2>
				<p>团队漫剧&真人剧创作一体化平台——<span>一站式完成AI影视创作</span></p>
				<ul>
					<li>
						<span>省时省力</span>
						<p>
							自研多模态AI漫剧&真人剧创作系统，生产效率提升4-5倍，制作成本狂省80%
						</p>
					</li>
					<li>
						<span>官方同价</span>
						<p>
							算力价格与官方一致，主流AI模型全覆盖，平台不赚差价，制作成本一降到底
						</p>
					</li>
					<li>
						<span>真懂AI创作</span>
						<p>内部大量导演真实创作，长期打磨工作流，无需费力磨合</p>
					</li>
					<li>
						<span>企业版折上折</span>
						<p>漫剧&真人剧创作专属陪跑，包培训、包教包会</p>
					</li>
				</ul>
			</div>

			<!-- 右侧动态面板 -->
			<div class="dynamic-panel">
				<div class="close-btn" v-show="currentStep === 2" @click="handleClose">
					×
				</div>

				<!-- 登录表单 -->
				<div v-if="currentStep === 1" class="login-panel">
					<img src="@/assets/logo.png" />
					<p class="subtitle">欢迎回来，请登录您的账号</p>

					<div class="form-group">
						<div class="phone-input">
							<!-- 下拉框容器 -->
							<div class="country-select" @click="toggleSelect">
								<span class="selected-code">{{ selectedCountry.code }}</span>
								<span class="arrow-icon"
									:class="isOpen ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"></span>
							</div>
							<!-- 下拉选项列表 -->
							<ul class="country-options" v-show="isOpen">
								<li v-for="country in countryList" :key="country.code" @click="selectCountry(country)">
									{{ country.code }} {{ country.name }}
								</li>
							</ul>
							<input type="tel" placeholder="请输入手机号" v-model="formData.phone" />
						</div>
					</div>

					<div class="form-group">
						<div class="captcha-group">
							<input placeholder="请输入验证码" v-model="formData.captcha" />
							<button class="code-btn" @click="handleGetCode" v-if="!getCode">
								获取验证码
							</button>
							<button class="dis-btn" disabled v-else>
								{{time_num}}秒后重试
							</button>
						</div>
					</div>

					<div class="form-group">
						<label class="agreement-label">
							<input type="checkbox" v-model="formData.agreed" />
							已阅读并同意本站<a>《用户协议》</a>和<a>《隐私政策》</a>
						</label>
					</div>
				</div>

				<!-- 团队选择 -->
				<div v-if="currentStep === 2" class="team-panel">
					<h3 class="team-title">选择登录团队</h3>
					<p class="team-subtitle">
						当前有
						<span>{{ teams.length }}</span>
						个关联团队，请选择登录团队
					</p>

					<div class="team-list">
						<div class="team-item" :class="{ active: selectedTeamId === team.team_id }"
							@click="selectedTeamId = team.team_id" v-for="team in teams" :key="team.team_id">
							(我的团队) 用户{{ team.nickname }}的团队
						</div>
					</div>
				</div>

				<!-- 登录按钮 -->
				<button class="login-btn" :disabled="!canLogin" @click="handleLogin">
					登录
				</button>
			</div>
		</div>
	</div>
</template>

<script>
	export default {
		name: "LoginWithTeam",
		data() {
			return {
				currentStep: 1,
				formData: {
					phone: "",
					captcha: "",
					agreed: false
				},
				teams: [],
				selectedTeamId: null,
				isOpen: false, // 下拉框展开状态
				selectedCountry: {
					code: "+86",
					name: "中国大陆"
				}, // 默认选中
				countryList: [{
						code: "+86",
						name: "中国大陆"
					},
					{
						code: "+1",
						name: "美国"
					},
					{
						code: "+44",
						name: "英国"
					},
					{
						code: "+852",
						name: "中国香港"
					},
					{
						code: "+886",
						name: "中国台湾"
					}
					// 可以继续添加更多国家/地区
				],
				time_num: 240,
				getCode: false,
				timerId: null,
			};
		},
		computed: {
			canLogin() {
				return (
					this.formData.phone && this.formData.captcha && this.formData.agreed
				);
			}
		},
		created() {
			 sessionStorage.clear()
		},
		methods: {
			handleLogin() {
				if (this.currentStep === 2) {
					if (!this.selectedTeamId) {
						return this.$message.warning("请选择登录团队");
					}
					const teamData = this.teams.filter(e => e.team_id == this.selectedTeamId)
					sessionStorage.setItem("team_id", this.selectedTeamId)
					this.$store.commit('user/setTeamData', teamData[0]);
					this.$message.success("登录成功");
					setTimeout(() => {
						this.$router.push({
							path: "/home"
						});
					}, 500);
					return;
				}
				if (this.canLogin) {
					this.$postJson("/index/member/login", {
						username: this.formData.phone,
						smscode: this.formData.captcha
					}).then(res => {
						if (res.code == 1) {
							sessionStorage.setItem("token", res.data.token)
							sessionStorage.setItem("user_id", res.data.id)
							this.$store.commit('user/setUserData', res.data)
							this.$get("/index/member/teamList").then(res1 => {
								this.currentStep = 2;
								this.teams = res1.data
								this.selectedTeamId = res1.data.length > 0 ? this.teams[0].team_id : null;
							})
						}
					})
				}
			},
			async handleGetCode() {
				if (!this.formData.phone) {
					return this.$message.warning("请先输入手机号!");
				}
				await this.$postJson("/index/sms/send", {mobile: this.formData.phone})
				this.getCode = true
				this.timerId = setInterval(() => {
					if (this.time_num < 1) {
						this.getCode = false
						clearInterval(this.timerId)
						this.timerId = null
					} else {
						this.time_num -= 1
					}
				}, 1000)
				this.$message.success("验证码已发送");
			},
			handleClose() {
				this.currentStep = 1;
			},
			// 切换下拉框展开/收起
			toggleSelect() {
				this.isOpen = !this.isOpen;
			},
			// 选择国家/地区代码
			selectCountry(country) {
				this.selectedCountry = country;
				this.isOpen = false;
			},
			// 点击页面其他区域收起下拉框
			closeSelect(e) {
				const selectEl = this.$el.querySelector(".country-select");
				if (!selectEl.contains(e.target)) {
					this.isOpen = false;
				}
			}
		}
	};
</script>

<style lang="scss" scoped>
	$primary-color: #409eff;
	$primary-dark: #0069d9;
	$bg-main: #0a0a12;
	$panel-bg: rgba(18, 20, 32, 0.9);
	$text-light: #a8accc;
	$text-gray: #b0b4d4;
	$border-color: rgba(255, 255, 255, 0.1);
	$hover-bg: rgba(255, 255, 255, 0.1);

	@mixin btn-style {
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.3s;
	}

	@mixin input-style {
		flex: 1;
		padding: 12px;
		background: transparent;
		border: 1px solid $border-color;
		border-radius: 6px;
		color: #fff;
		outline: none;
		font-size: 14px;

		&::placeholder {
			color: #666a84;
		}

		&:focus {
			border-color: $primary-color;
		}
	}

	.login-page {
		width: 100vw;
		height: 100vh;
		overflow: hidden;
		position: relative;
		background: $bg-main;
		display: flex;
		align-items: center;
		justify-content: center;
		background: url(~_assets/bg.png) no-repeat center center / cover;

		// .background {
		//   position: absolute;
		//   top: 0;
		//   left: 0;
		//   width: 100%;
		//   height: 100%;
		//   background: url(~_assets/bg.png) no-repeat center center / cover;
		//   opacity: 0.7;
		//   z-index: -1;
		// }

		.login-container {
			width: 1000px;
			height: 580px;
			display: flex;
			background: #01030f;
			box-sizing: border-box;
			/* 边框渐变 */
			border: 1px solid;
			border-radius: 10px;
			// border-image: linear-gradient(295deg, #384270 30%, #00c4f9 50%, #232947 73%)
			//   1;
			// backdrop-filter: blur(10px);

			.intro-panel {
				flex-shrink: 0;
				width: 34%;
				padding: 40px;
				background:
					linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)),
					url(~_assets/bg.png) center/cover;
				opacity: 1;
				color: #fff;

				h2 {
					font-size: 20px;
					font-weight: bold;
					margin-bottom: 20px;
					display: flex;
					align-items: center;

					span {
						margin-left: 18px;
					}
				}

				p {
					font-size: 12px;
					color: #999999;
					margin-bottom: 30px;

					span {
						color: #276ef1;
					}
				}

				ul {
					list-style: none;
					padding: 0 80px 0 0;

					li {
						margin-bottom: 20px;

						span {
							font-size: 14px;
							font-weight: bold;
							background: linear-gradient(0deg, #0040e4 0%, #00c4f9 100%);
							-webkit-background-clip: text;
							-webkit-text-fill-color: transparent;
							background-clip: text;
						}

						p {
							font-size: 12px;
							line-height: 24px;
							color: white;
						}
					}
				}
			}

			.dynamic-panel {
				width: 60%;
				padding: 50px;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.close-btn {
					@include btn-style;
					position: absolute;
					top: 20px;
					right: 20px;
					color: #fff;
					font-size: 24px;
					width: 30px;
					height: 30px;
					display: flex;
					align-items: center;
					justify-content: center;
					border-radius: 50%;

					&:hover {
						background: $hover-bg;
					}
				}

				.login-panel {
					width: 100%;
					display: flex;
					flex-direction: column;
					align-items: center;

					.subtitle {
						margin: 10px 0 50px;
						font-size: 16px;
						color: #9e9e9e;
					}

					.form-group {
						width: 100%;
						margin-bottom: 20px;

						.phone-input {
							height: 46px;
							display: flex;
							align-items: center;
							background: rgba(255, 255, 255, 0.05);
							border-radius: 6px;
							padding: 0 12px;
							border: 1px solid $border-color;
							position: relative;

							// 国家代码选择器
							.country-select {
								display: flex;
								align-items: center;
								gap: 4px;
								color: white;
								padding: 12px 10px 12px 0;
								border-right: 1px solid $border-color;
								margin-right: 10px;
								cursor: pointer;
								user-select: none;

								.arrow-icon {
									font-size: 12px;
									transition: transform 0.2s;
								}
							}

							// 下拉选项列表
							.country-options {
								position: absolute;
								top: 100%;
								left: 0;
								background: rgba(18, 20, 32, 0.95);
								border: 1px solid $border-color;
								border-radius: 6px;
								width: 180px;
								max-height: 200px;
								overflow-y: auto;
								z-index: 100;
								margin-top: 4px;
								list-style: none;
								padding: 8px 0;

								// 隐藏下拉列表的滚动条
								&::-webkit-scrollbar {
									width: 0;
								}

								scrollbar-width: none;

								li {
									padding: 10px 12px;
									cursor: pointer;
									color: $text-light;
									font-size: 14px;
									transition: background 0.2s;

									&:hover {
										background: rgba(255, 255, 255, 0.1);
									}
								}
							}

							input {
								@include input-style;
								border: none;
								padding: 12px 0;
							}
						}

						.captcha-group {
							height: 46px;
							display: flex;
							gap: 12px;

							input {
								@include input-style;
								background: rgba(255, 255, 255, 0.05);
								border: 1px solid rgba(255, 255, 255, 0.1);
							}

							.code-btn {
								@include btn-style;
								padding: 0 20px;
								width: 120px;
								background: rgba($primary-color, 0.2);
								border: 1px solid $primary-color;
								color: $primary-color;

								&:hover {
									background: $primary-color;
									color: #fff;
								}
							}

							.dis-btn {
								@include btn-style;
								padding: 0 20px;
								width: 120px;
								background: rgba(#999, 0.2);
								border: 1px solid #999;
								color: #999;

								&:hover {
									background: #999;
									color: #fff;
								}
							}
						}

						.agreement-label {
							color: #9e9e9e;
							font-size: 12px;
							font-weight: normal;
							display: flex;
							align-items: center;
							user-select: none;

							input {
								width: auto;
								margin: 0;
								margin-right: 8px;
							}

							a {
								color: #276ef1;

								&:hover {
									cursor: pointer;
									text-decoration: underline;
								}
							}
						}
					}
				}

				.team-panel {
					width: 100%;
					display: flex;
					flex-direction: column;
					align-items: center;
					color: #fff;

					.team-title {
						margin: 0;
						font-size: 24px;
						font-weight: normal;
						background: linear-gradient(90deg, #00c5f9 0%, #114adb 100%);
						-webkit-background-clip: text;
						-webkit-text-fill-color: transparent;
						background-clip: text;
					}

					.team-subtitle {
						color: white;
						font-size: 14px;
						margin: 10px 0 30px;

						span {
							color: #276ef1;
						}
					}

					.team-list {
						width: 100%;
						max-height: 265px;
						margin-bottom: 30px;
						overflow: auto;

						// 隐藏滚动条但保留滚动功能
						&::-webkit-scrollbar {
							width: 0; // 宽度设为0，直接隐藏
						}

						// Firefox 兼容
						scrollbar-width: none;

						.team-item {
							@include btn-style;
							padding: 14px;
							background: rgba(255, 255, 255, 0.05);
							border: 1px solid $border-color;
							margin-bottom: 12px;

							&:hover,
							&.active {
								color: #00c4f9;
								border-color: #00c4f9;
								background: rgba(#00c4f9, 0.1);
							}
						}
					}
				}

				.login-btn {
					@include btn-style;
					position: absolute;
					bottom: 100px;
					width: calc(100% - 100px);
					height: 56px;
					font-size: 18px;
					font-weight: bold;
					color: white;
					border: none;
					border-radius: 10px;
					background: linear-gradient(90deg, #7a4cff 0%, #2a91f1 100%);
					box-shadow: 0px 6px 12px 0px rgba(0, 196, 249, 0.3);

					&:hover:not(:disabled) {
						background: linear-gradient(90deg, #693ce8 0%, #1a80e0 100%);
						transform: translateY(-2px); // 轻微上移，增强交互反馈
					}

					&:disabled {
						background: linear-gradient(90deg,
								rgba(122, 76, 255, 0.3) 0%,
								rgba(42, 145, 241, 0.3) 100%);
						box-shadow: none;
						background-color: rgba(200, 200, 200, 0.2);
						background-blend-mode: overlay;
						cursor: not-allowed;
						color: #999;
						transform: none;
					}
				}
			}
		}
	}
</style>