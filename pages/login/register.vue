<template>
	<view>
		<view class="fist">
			<u--text bold="true" size="25" text="请填写基本信息"></u--text>
			<u-gap height="15" bgColor="#00000"></u-gap>
			<u--text type="info" size="18" text="请填写以下信息完成账号创建"></u--text>
			<u-gap height="15" bgColor="#00000"></u-gap>
		</view>
		<view class="twe" style="background-color: white ">
			<u--form ref="form" labelStyle="30rpx" labelPosition="left">
				<u-form-item prop="name" labelWidth="200rpx" borderBottom label="姓名">
					<u--input v-model="regObj.name" border="none" placeholder="请填写您的真实姓名"></u--input>
				</u-form-item>
				<u-form-item labelWidth="200rpx" borderBottom label="身份证号">
					<u--input v-model="regObj.idCard" border="none" placeholder="请填写您的身份证号"></u--input>
				</u-form-item>
				<u-form-item prop="phone" borderBottom labelWidth="200rpx" label="手机号">
					<u-input v-model="regObj.phone" border="none" placeholder="请填写手机号">
					</u-input>
				</u-form-item>
				<u-form-item prop="password" borderBottom labelWidth="200rpx" label="登录密码">
					<u-input v-model="regObj.password" border="none" placeholder="请填写登录密码" password="true">
					</u-input>
				</u-form-item>
				<u-form-item prop="passwordSure" borderBottom labelWidth="200rpx" label="确认密码">
					<u-input v-model="regObj.passwordSure" border="none" placeholder="请确认密码" password="true">
					</u-input>
				</u-form-item>
				<u-form-item @click="set()" borderBottom labelWidth="200rpx" label="性别">
					<u-picker :show="show" :columns="columns" @cancel="cancel" @confirm="confirm" keyName="label"
						@change="changeHandler"></u-picker>
					<u--input :value="getLabel(regObj)" disabled disabledColor="#ffffff" placeholder="请选择"
						border="none">
						<!-- <template slot="suffix">
							<view v-for="item in sexLabel" v-if="suffix.row == item.id">{{item.label}}</view>
						</template> -->
					</u--input>
				</u-form-item>
<!-- 				<u-form-item @click="sets()" borderBottom labelWidth="200rpx" label="民族">
					<u-picker :show="shows" :columns="columnss" @cancel="cancels" @confirm="confirms"
						@change="changeHandlers"></u-picker>
					<u--input v-model="regObj.nation" disabled disabledColor="#ffffff" placeholder="请选择"
						border="none"></u--input>
				</u-form-item> -->
<!-- 				<u-form-item labelWidth="200rpx" borderBottom label="银行卡号">
					<u--input v-model="regObj.account" border="none" placeholder="请填写您的银行卡号"></u--input>
				</u-form-item> -->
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
		<!-- 		<view class="san">
			<u-gap height="15" bgColor="#00000"></u-gap>
			<u--text type="info" size="18" text="请选择求职类型"></u--text>
			<u-gap height="15" bgColor="#00000"></u-gap>
		</view> -->
		<!-- 		<view class="twe" style="background-color: white ">
			<u--form  labelStyle="30rpx"      labelPosition="left"  >
				<u-form-item @click="set()"   labelWidth="200rpx"    label="所属行业">
					<u-picker  :show="show" ref="uPicker" :columns="columns" @confirm="confirm" @change="changeHandler"></u-picker>
					<u--input
												v-model="work"
												disabled
												disabledColor="#ffffff"
												placeholder="请选择"
												border="none"
											></u--input>
				</u-form-item>
			</u--form>
		</view> -->
		<view class="px-20 " style=" ">
			<u-gap height="15" bgColor="#00000"></u-gap>
			<u-button @click="toBngling()" type="primary">提交注册</u-button>
		</view>
		<u-gap height="15" bgColor="#00000"></u-gap>
		<view class=" px-20 last">
			<u-gap height="15" bgColor="#00000"></u-gap>
			    <u-checkbox-group placement="row" v-model="treaty">
				       <u-checkbox activeColor="#00aaff" shape="circle">
				</u-checkbox>
				    </u-checkbox-group>
			<span style="color: #adadad;">同意</span>
			<u--text type="primary" @click="goAgreement()" text="《平台隐私协议》"></u--text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				treaty: [],
				regObj: {
					sex:""
				},
				tips: '',
				show: false,
				shows: false,
				work: '',
				works: '',
				sexLabel: [
					{
					    label: '男',
					    id: 0
					}, {
					    label: '女',
					    id: 1
					}
				],
				columns: [
					[
						{
						    label: '男',
						    id: 0
						}, {
						    label: '女',
						    id: 1
						}
					]
				],
			};
		},

		methods: {
			getLabel(e){
				console.log(e);
				if(e.sex != null && (e.sex === 0 || e.sex===1)){
					return this.sexLabel.find(item=>{
										return item.id == e.sex
									}).label
				}
				else{
					return null
				}
				
			},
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
				console.log('changeHandler',e)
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
				this.regObj.sex = e.value[0].id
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
						sign: 2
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
				uni.showLoading({ title: '注册中', mask: true })
				console.log(this.regObj)
				this.$api._register(this.regObj).then(res => {
					console.log(res)
					uni.hideLoading()
					this.$common.showSuc("注册成功")
					this.$db.set('token', res.token)
					this.$db.set('userInfo', JSON.stringify(res.user))
					uni.switchTab({
						url: '/pages/index/index',
					});
				}).catch(e => {
					uni.hideLoading()
					uni.showToast({ title: e.msg, icon: 'none', duration: 2000 })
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