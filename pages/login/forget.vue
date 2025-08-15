<template>
	<view>
		<view class="fist">
			<u--text bold="true" size="25" text="忘记密码"></u--text>
			<u-gap height="15" bgColor="#00000"></u-gap>
			<u--text type="info" size="18" text="请填写以下信息完成密码找回"></u--text>
			<u-gap height="15" bgColor="#00000"></u-gap>
		</view>
		<view class="twe" style="background-color: white ">
			<u--form ref="form" labelStyle="30rpx" labelPosition="left">
				<u-form-item prop="phone" borderBottom labelWidth="200rpx" label="手机号">
					<u-input v-model="regObj.phone" border="none" placeholder="请填写手机号">
					</u-input>
				</u-form-item>
				<u-form-item prop="password" borderBottom labelWidth="200rpx" label="新密码">
					<u-input v-model="regObj.password" border="none" placeholder="请填写登录密码" password="true">
					</u-input>
				</u-form-item>
				<u-form-item prop="passwordSure" borderBottom labelWidth="200rpx" label="确认密码">
					<u-input v-model="regObj.passwordSure" border="none" placeholder="请确认密码" password="true">
					</u-input>
				</u-form-item>
				<u-form-item labelWidth="200rpx" label="验证码">
					<u-input border="none" v-model="regObj.code" placeholder="请输入验证码">
						<template slot="suffix">
							<u-code ref="uCode" @change="(tipss)=>{
								tips = tipss
							}" seconds="60" changeText="X秒"></u-code>
							<u-button @tap="getCode" :text="tips" size="mini" type="primary"></u-button>
						</template>
					</u-input>
				</u-form-item>
			</u--form>
		</view>
		<view class="px-20 " style=" ">
			<u-gap height="15" bgColor="#00000"></u-gap>
			<u-button @click="submit()" type="primary">提交</u-button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				treaty: [],
				regObj: {},
				tips: '',
				show: false,
				shows: false,
				work: '',
				works: '',
				columns: [
					['男', '女']
				],
			};
		},

		methods: {
			goAgreement() {
				uni.navigateTo({
					url: `/pages/login/agreement`
				})
			},
			onReady() {

			},
			set() {
				this.show = true
			},
			sets() {
				this.shows = true
			},
			changeHandler(e) {
				const {
					columnIndex,
					value,
					values, // values为当前变化列的数组内容
					index,
					picker = this.$refs.uPicker
				} = e

			},
			changeHandlers(e) {
				const {
					columnIndex,
					value,
					values, // values为当前变化列的数组内容
					index,
					picker = this.$refs.uPicker
				} = e

			},
			confirm(e) {
				console.log('confirm', e)
				this.regObj.sex = e.value[0]
				this.show = false
			},
			cancel() {
				this.show = false
			},
			confirms(e) {
				this.regObj.nation = e.value[0]
				this.shows = false
			},
			cancels() {
				this.shows = false
			},
			getCode() {
				if (this.$refs.uCode.canGetCode) {
					if (this.regObj.phone == '' || this.regObj.phone.length != 11) {
						uni.$u.toast('请检查手机号');
						return
					}
					// 模拟向后端请求验证码
					uni.showLoading({
						title: '正在获取验证码'
					})
					let data = {
						phone: this.regObj.phone,
						sign: 3
					}
					this.$api._send_code(data).then((res) => {
						uni.hideLoading();
						uni.$u.toast('验证码已发送');
						this.$refs.uCode.start();
					})
				} else {
					uni.$u.toast('请等倒计时结束后再发送');
				}
			},
			codeChange(text) {
				this.tips = text;
			},
			submit() {
				if (this.regObj.password != this.regObj.passwordSure) {
					uni.showToast({
						title: "两次输入密码不一致",
						icon: 'error',
						duration: 2000
					})
					return
				}
				if (this.regObj.code == undefined || this.regObj.code == null || this.regObj.code == '') {
					uni.showToast({
						title: "请输入验证码",
						icon: 'error',
						duration: 2000
					})
					return
				}
				uni.showLoading({
					title: '修改密码中',
					mask: false
				});
				let param = {
					userName: this.regObj.phone,
					password: this.regObj.passwordSure,
					code: this.regObj.code
				}
				this.$api._forget(param).then(res => {
					uni.hideLoading()
					this.$common.showSuc("修改成功")
					uni.navigateTo({
						url: `/pages/login/login`
					})
				}).catch(res => {
					uni.hideLoading()
				})
			},
			gosbumet() {
				uni.getNetworkType({
					success: function(res) {
						if (res.networkType == '') {
							uni.showToast({
								title: "网络未连接",
								icon: 'error',
								duration: 2000
							})
						} else {
							this.submit()
						}
					}.bind(this)
				});
			},
			toBngling() {
				if (this.treaty.length == 0) {
					uni.$u.toast('请勾选《平台隐私协议》！')
				} else {
					this.submit()
				}
			}
		}
	}
</script>

<style lang="scss">
	.fist {
		margin-top: 100rpx;
		margin-left: 50rpx;
	}

	.twe {
		padding-left: 50rpx;
		padding-right: 50rpx;
	}

	.san {
		margin-top: 10rpx;
		margin-left: 50rpx;
	}

	.last {
		display: flex;
	}
</style>