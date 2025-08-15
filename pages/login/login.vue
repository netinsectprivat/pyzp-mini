<template>
	<view style="background-color: white; height: 100%;">
		<view class="mags">
			<image class="log img-160 mt100" style="" src="/static/head.png" mode="widthFix"></image>
			<view class=" texts mt40">佩心众包</view>
		</view>
		<view class="box2 mt80">
			<view class="item px-50">
				<u-input clearable border="bottom" placeholder="请输入手机号" v-model="phone" ></u-input>
			</view>
			<!-- 登录方式切换按钮 -->
			<view class="px-50" style="margin: 20rpx 0;">
				<u-subsection :list="loginModeList" v-model="loginMode" @change="changeLoginMode"></u-subsection>
			</view>
			<!-- 密码登录 -->
			<view class="item .px-50" v-if="loginMode === 0">
				<u-input clearable border="bottom" placeholder="请输入密码" v-model="password" password="true"></u-input>
			</view>
			<!-- 验证码登录 -->
			<view class="item .px-50" v-if="loginMode === 1">
				<u-input v-model="code" border="bottom" placeholder="请输入验证码">
					<template slot="suffix">
						<u-code ref="uCode" @change="(tipss)=>{
							tips = tipss
						}" seconds="60" changeText="X秒"></u-code>
						<u-button @tap="getCode" :text="tips" size="mini" type="primary"></u-button>
					</template>
				</u-input>
			</view>
<!-- 			<button class="ml20 mr20 px-20 mt20 mb20 tc br10 bc22ac38 cfff h80 lh80" open-type="getPhoneNumber"
				@getphonenumber="handleGetPhone($event)">
				<view class="rowjcic">
					<u-icon size="40" name="weixin-fill" color="#fff"></u-icon> <span> 快速获取手机号</span>
				</view>
			</button> -->
			<view class="px-50" style="margin-top: 50rpx;">
				<u-button type="primary" shape="circle" @click="toBngling() ">登 录</u-button>
			</view>
			<view class="px-50" style="">
				<u-gap height="15" bgColor="#00000"></u-gap>
				<u-button type="success" shape="circle" @click="goRegister()">注 册</u-button>
			</view>
			<view class="px-50">
				<u-gap height="15" bgColor="#00000"></u-gap>
				<view style="justify-content: flex-end; display: flex;">
					<view>
						<u--text type="primary" @click="goForget()" text="忘记密码？"></u--text>
					</view>
				</view>
			</view>
			<u-gap height="15" bgColor="#00000"></u-gap>
			<view class="px-50 last">
				<u-gap height="15" bgColor="#00000"></u-gap>
				    <u-checkbox-group placement="row"  v-model="treaty">
					       <u-checkbox activeColor="#00aaff" shape="circle">
					</u-checkbox>
					    </u-checkbox-group>
					<span style="color: #adadad;">同意</span>
				<u--text type="primary"  @click="goAgreement()"  text="《平台隐私协议》"></u--text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				phone:"",
				password:"",
				code:"",
				tips: '',
				treaty: [],
				loginMode: 0, // 0:密码登录 1:验证码登录
				loginModeList: ['密码登录', '验证码登录'],
			};
		},
		methods: {
			changeLoginMode(index) {
				this.loginMode = index;
				// 切换登录方式时清空输入框
				this.password = '';
				this.code = '';
			},
			login(){
				uni.getNetworkType({
					success: function(res) {
						if (this.phone == '') {
							uni.showToast({
								title: "请输入手机号",
								icon: 'error',
								duration: 2000
							})
						} else if (this.loginMode === 0 && this.password == '') {
							// 密码登录模式
							uni.showToast({
								title: "请输入密码",
								icon: 'error',
								duration: 2000
							})
						} else if (this.loginMode === 1 && this.code == '') {
							// 验证码登录模式
							uni.showToast({
								title: "请输入验证码",
								icon: 'error',
								duration: 2000
							})
						} else if (res.networkType == '') {
							uni.showToast({
								title: "网络未连接",
								icon: 'error',
								duration: 2000
							})
						} else {
							if (this.loginMode === 0) {
								// 密码登录
								this.loginApi(this.phone, this.password)
							} else {
								// 验证码登录
								this.loginWithCode(this.phone, this.code)
							}
						}
					}.bind(this)
				});
			},
			loginApi(phone, password) {
				uni.showLoading({ title: '登录中', mask: true });
				let data = {
					userName: phone,
					password: password
				};
				this.$api._login(data).then(res => {
					uni.hideLoading();
					this.$db.set("needFresh", true)
					this.$common.showSuc("登录成功")
					this.$db.set('token', res.token)
					this.$db.set('userInfo', JSON.stringify(res.user))
					uni.switchTab({
						url: '/pages/index/index',
					});
				}).catch(res => {
					uni.hideLoading();
				})
			},
			loginWithCode(phone, code) {
				uni.showLoading({ title: '登录中', mask: true });
				let data = {
					userName: phone,
					code: code,
					loginType: 'code' // 标识这是验证码登录
				};
				// 使用验证码登录接口 - 如果后端支持验证码登录，使用_loginWithCode，否则可能需要修改为_login
				this.$api._loginWithCode(data).then(res => {
					uni.hideLoading();
					this.$db.set("needFresh", true)
					this.$common.showSuc("登录成功")
					this.$db.set('token', res.token)
					this.$db.set('userInfo', JSON.stringify(res.user))
					uni.switchTab({
						url: '/pages/index/index',
					});
				}).catch(res => {
					uni.hideLoading();
					// 如果验证码登录接口不存在，可以尝试使用普通登录接口
					console.log('验证码登录失败，可能需要后端支持');
					uni.showToast({
						title: "登录失败",
						icon: 'error',
						duration: 2000
					});
				})
			},
			codeChange(text) {
				this.tips = text;
			},
			goAgreement() {
				uni.navigateTo({
					url: `/pages/login/agreement`
				})
			},
			getCode() {
				if (this.$refs.uCode.canGetCode) {
					if(this.phone==''||this.phone.length!=11){
						uni.$u.toast('请检查手机号');
						return
					}
					// 发送登录验证码
					uni.showLoading({
						title: '正在获取验证码'
					})
					let data = {
						phone: this.phone,
						sign: 1 // 登录验证码标识
					}
					this.$api._send_code(data).then((res)=>{
						uni.hideLoading();
						uni.$u.toast('验证码已发送');
						this.$refs.uCode.start();
					}).catch((err) => {
						uni.hideLoading();
						uni.$u.toast('验证码发送失败');
					})
				} else {
					uni.$u.toast('请等倒计时结束后再发送');
				}
			},
			goRegister() {
				uni.navigateTo({
					url: `/pages/login/register`
				})
			},
			goForget() {
				uni.navigateTo({
					url: `/pages/login/forget`
				})
			},
			//确定绑定
			toBngling() {
				if (this.treaty.length == 0) {
					uni.$u.toast('请勾选《平台隐私协议》！')
				} else {
					this.login()
				}
			}
		}
	}
</script>

<style scoped lang="scss">
	.box2 {
		.item {
			// width: 600rpx;
			display: flex;
			align-items: center;
			padding: 0 20px;
			margin: 10px;
		}
	}

	.mags {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 30rpx;

		// justify-content: center;
		// align-items: center;
		.log {}

		.texts {
			font-weight: bold;
			display: flex;
			/* 将容器设置为flex布局 */
			align-items: center;
		}
	}

	.last {
		display: flex;
	}
</style>