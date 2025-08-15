<template>
	<view style="background-color: whitesmoke">
		<u-navbar title="我的" :titleStyle="{'color':'#fff'}" @rightClick="rightClick" :autoBack="false"
			placeholder="true" leftIconSize="0rpx" :bgColor="bgColor">
		</u-navbar>
		<view>
			<u-popup :closeOnClickOverlay="closeOnClickOverlay" overlay="false" :show="show" mode="center"
				:closeable="closeable && !loading" :round="10" @close="close">
				<view class="w700 h500 p40">
					<view class="test">
						<view class="fwb fs50 tc">签署协议</view>
						<view class="h40">
							<u-input readonly border="bottom" v-model="fws.label" placeholder="请选择服务商">
								<template slot="suffix">
									<u-button @tap="gofws()" type="primary">选择服务商</u-button>
								</template>
							</u-input>
						</view>
						<view>
							<u-button :loading="loading" :disabled="fws==''" @click="startQS()" type="primary"
								text="签署"></u-button>
						</view>
					</view>
				</view>
			</u-popup>
		</view>
		<view>
			<u-picker :show="shows" :columns="columns" @cancel="cancel" @confirm="confirm" @change="changeHandler"
				keyName="label"></u-picker>

		</view>
		<view class="lbg sqbg">
			<view class="head_bg">
				<view class="head_inner_bg">
					<image @click="goLogin()" style="width: 70px;height: 70px;" src="/static/head.png"
						class="head_logo" />
				</view>
			</view>
			<view>
				<view class="tex">
					<u--text @click="goLogin()" bold="true" size="20" color="white" align="center"
						:text="loginFlag?'微信用户':'未登录'">
					</u--text>
					<u--text v-if="loginFlag" color="white" align="center" :text="'绑定手机:'+(loginFlag?phone:'')">
					</u--text>
				</view>
			</view>
			<u-row customStyle="margin-bottom: 10px"></u-row>
			<!-- 		<view class="btn" style="width: 20%;">
					<u-button size="large" @click="goLogin()">登录</u-button>
				</view> -->
			<!-- 			<view class="crowjcic mt10">
				<u-button class="fs48 fwb cfff" size="large" @click="goLogin()">登录</u-button>
			</view> -->
		</view>
		<!-- <view class="head"> -->
		<!-- 				<view class="">
					<view class="">
						<image style="width: 55px;height: 65px;" src="/static/head.png" class="head_logo" />
					</view>
				</view> -->
		<!-- </view> -->

		<!-- 				<view class="mage">
					<image style="width: 55px;height: 65px;" src="/static/head.png" class="head_logo" />
				</view> -->
		<!-- 				<view class="btn">
					<image style="width: 55px;height: 65px;" src="/static/head.png" class="head_logo" />
					<u-button size="large" @click="goLogin()">登录</u-button>
				</view> -->
		<u-gap height="10" bgColor="#f5f5f5 "></u-gap>
		<view class="px-20">
			<view class=" u-border-radius  u-p-10 a-center" style=" background-color:white;">
				<view class="work px-20">
					<u--text bold="true" size="20" text="我的考勤"></u--text>
				</view>
				<u-line margin="30rpx 0rpx" :hairline="false"></u-line>
				<view class="grids">
					<u-grid :border="false" :col="3">
						<u-grid-item @click="goClock()">
							<image src="../../static/images/clock.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">考勤打卡</view>
						</u-grid-item>
						<u-grid-item @click="goWage()">
							<image src="../../static/images/wage.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">工资条</view>
						</u-grid-item>
					</u-grid>
				</view>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view class="px-20">
			<view class=" u-border-radius  u-p-10 a-center" style=" background-color:white;">
				<view class="work px-20">
					<u--text bold="true" size="20" text="我的工作"></u--text>
				</view>
				<u-line margin="30rpx 0rpx" :hairline="false"></u-line>
				<view class="grids">
					<u-grid :border="false" :col="3">
						<u-grid-item @click="gomytask()">
							<image src="../../static/images/rw.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">我的任务</view>
						</u-grid-item>
						<u-grid-item @click="gomynews()">
							<image src="../../static/images/qs.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">签署协议</view>
						</u-grid-item>
						<u-grid-item @click="goagr()">
							<image src="../../static/images/ck.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">查看协议</view>
						</u-grid-item>
					</u-grid>
				</view>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view class="px-20">
			<view class=" u-border-radius  u-p-10 a-center" style=" background-color: white;">
				<view class="work px-20">
					<u--text bold="true" size="20" text="个人中心"></u--text>
				</view>
				<u-line margin="30rpx 0rpx" :hairline="false"></u-line>
				<view class="grids">
					<u-grid :border="false" :col="3">
						<!-- 						<u-grid-item>
							<image src="../../static/images/sm.png" class="img-80"></image>
							<view class="">我的认证</view>
						</u-grid-item> -->
						<u-grid-item @click="gomypurse()">
							<image src="../../static/images/qb.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">我的收益</view>
						</u-grid-item>
						<u-grid-item @click="gomydata()">
							<image src="../../static/images/zl.png" class="img-80"></image>
							<u-row customStyle="margin-bottom: 5px"></u-row>
							<view class="">我的资料</view>
						</u-grid-item>
					</u-grid>
				</view>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view class="px-20">
			<view class=" u-border-radius  u-p-10 a-center" style=" background-color: white;">
				<view class="work px-20">
					<u--text bold="true" size="20" text="我的工具"></u--text>
				</view>
				<u-line margin="30rpx 0rpx" :hairline="false"></u-line>
				<view class="grids">
					<u-grid :border="false" :col="3">
						<u-grid-item>
							<button open-type="share" class="">
								<image src="../../static/images/238.png" class="img-80"></image>
								<u-row customStyle="margin-bottom: 5px"></u-row>分享</button>
						</u-grid-item>
					</u-grid>
				</view>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view v-if="loginFlag" class="px-20 " style=" ">
			<u-button type="error" @click="submit()" shape="circle">退出登录</u-button>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
	</view>

</template>

<script>
	export default {
		data() {
			return {
				loading: false,
				closeable: true,
				closeOnClickOverlay: false,
				fws: '',
				show: false,
				shows: false,
				columns: [
					[]
				],
				phone: '',
				loginFlag: false,
				example_drive: '../../static/loginbg.png',
				tips: '',
				value: '',
				bgColor: '#409EFF',
				showLogin: false
			};
		},
		onShow() {
			const jsonArray = JSON.parse(this.$db.get("userInfo"));
			this.phone = jsonArray.userName
			// console.log(this.$db.get("token"));
			// console.log(this.phone);
			this.show = false;
			this.shows = false;
			if (this.$db.get("token")) {
				this.loginFlag = true
			} else {
				this.loginFlag = false
			}
		},
		onLoad() {

			// console.log(res);

			// if(res.data.length==1 && res.data[0].qrBind!=null){
			// 	uni.reLaunch({
			// 		url:'/pages/device-detail/device-detail?deviceId='+res.data[0].qrBind
			// 	})
			// }
			// else{
			// 	this.isOk=false
			// }
			// if(res.data)

		},
		onShareAppMessage(res) {
		  if (res.from === 'button') {// 来自页面内分享按钮
		    console.log(res.target)
		  }
		  return {
		    title: '佩心众包',
		    path: '/pages/index/index'
		  }
		},
		methods: {
			codeChange(text) {
				this.tips = text;
			},
			getCode() {
				if (this.$refs.uCode.canGetCode) {
					// 模拟向后端请求验证码
					uni.showLoading({
						title: '正在获取验证码'
					})
					setTimeout(() => {
						uni.hideLoading();
						// 这里此提示会被this.start()方法中的提示覆盖
						uni.$u.toast('验证码已发送');
						// 通知验证码组件内部开始倒计时
						this.$refs.uCode.start();
					}, 2000);
				} else {
					uni.$u.toast('倒计时结束后再发送');
				}
			},
			goClock() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/clock`
					})
				else {
					this.tanchuan()
				}
			},
			goWage() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/wage`
					})
				else {
					this.tanchuan()
				}
			},
			goLogin() {
				if (this.loginFlag)
					return
				else {
					uni.navigateTo({
						url: `/pages/login/login`
					})
				}
			},
			gomytask() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/myTask`
					})
				else {
					this.tanchuan()
				}
			},
			gomypurse() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/myNote`
					})
				else {
					this.tanchuan()
				}
			},
			async gomynews() {
				if (this.loginFlag){
					this.fws = ''
					uni.showLoading({
						title: '正在获取服务商列表'
					})
					let data = await this.$api.myfws()
					uni.hideLoading()
					var list = data.list.map(item => {
						return {
							id: item.id,
							label: item.taxSourcesName,
							esignOrgId: item.esignOrgId,
							taxAccountInfo: item.taxAccountInfo,
							esignPsnId: item.esignPsnId
						}
					})
					console.log(list);
					this.columns[0] = list
					console.log(this.columns);
					this.show = true}
				else {
					this.tanchuan()
				}
				

			},
			gomydata() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/myData`
					})
				else {
					this.tanchuan()
				}
			},
			tanchuan() {
				uni.showModal({
					title: '提示',
					content: '请先登录',
					success: function(res) {
						if (res.confirm) {
							uni.navigateTo({
								url: `/pages/login/login`
							})
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			},
			goagr() {
				if (this.loginFlag)
					uni.navigateTo({
						url: `/pages/my/goagr`
					})
				else {
					this.tanchuan()
				}
			},
			submit() {
				this.$db.set("token", "")
				this.$db.set("needFresh", true)
				uni.reLaunch({
					url: `/pages/login/login`
				})
			},
			close() {
				this.show = false
				this.loading = false
				// console.log('close');
			},
			gofws() {
				this.closeable = false,
				this.shows = true
			},
			cancel() {
				this.closeable = true,
					this.shows = false
				// console.log('close');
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
			confirm(e) {
				this.fws = e.value[0]
				this.closeable = true,
					this.shows = false
			},
		
			async startQS() {
				this.loading = true
				// this.show= false
				// this.loading = false
				// var url = "https://ejj5111766784.h5.esign.cn/mesign/tosign?context=qtRd9be&flowId=7172121f07c44dd8bf7d7d5864dd271f&organ=false&appId=5111766784&linkSource=1&bizType=1&tsign_source_type=SIGN_LINK_XUANYUAN&tsign_source_detail=1vGqUyZBm8k4aIosrZzTBwR58ocSq8Asj%2FNuqOhgiG8aaKBZTUF%2FBDRNK%2FIbpdgSU7k0qVJoVwThAzV29j6Ak8M4VEu1rJM%2BKOvqOE5VnSIiHGztUrVAztH%2F9qddbhKgFmqkIm03HJGjUGUfwGQgaqlm0LIjha%2FZpIUqqAgVLEUvTMKKqnl2ANc%2BT8QHVKkOl4%2B%2BMYBGj8GmaDjmjAi%2BeBUILA2e%2BuPxHbJIBgmT6P9dWykKw8f8Y9vIbU%2FL7nJkO"
				// uni.navigateTo({
				// 	url: '../view/index?redirectUrl=' + encodeURIComponent(url),
				// });
				// return
				try {
					let taxData = {}
					taxData.id = this.fws.id
					taxData.esignPsnId = this.fws.esignPsnId
					taxData.esignOrgId = this.fws.esignOrgId
					taxData.eSignAssignedSealId = JSON.parse(this.fws.taxAccountInfo).eSignAssignedSealId
					taxData.taxSourcesName = this.fws.label
					let userInfo = (await this.$api.info()).data
					var today = new Date().format("yyyy年MM月dd日");
					let body = {
						// "docTemplateId": "5aab438bf04b4f0ea399dd9086d29ab6",
						"docTemplateId": "c39621456588443987f6cacf68b91921",
						"fileName": "创客服务协议-" + userInfo.name,
						"components": [{
								"componentKey": "name",
								"componentValue": userInfo.name
							},
							{
								"componentKey": "companyName",
								"componentValue": taxData.taxSourcesName
							},
							{
								"componentKey": "idCard",
								"componentValue": userInfo.idCard
							},
							{
								"componentKey": "date",
								"componentValue": today
							},
							{
								"componentKey": "date2",
								"componentValue": today
							}
						]
					}
					let fileId = (await this.$api.createFile(body)).data
					let signBody = {
						"docs": [{
							"fileId": fileId,
							"fileName": "创客服务协议-" + userInfo.name + ".pdf",
						}],
						"signFlowInitiator": {
							"orgInitiator": {
								"orgId": taxData.esignOrgId,
								"transactor": {
									"psnId": taxData.esignPsnId
								}
							}
						},
						"signers": [{
							"authConfig":{
								"willingnessAuthModes":["PSN_FACE_ALIPAY","PSN_FACE_TECENT","PSN_FACE_ESIGN","PSN_FACE_WECHAT"],
								"psnAvailableAuthModes":["PSN_MOBILE3","PSN_FACE","PSN_BANKCARD4"]
							},
								"psnSignerInfo": {
									"psnAccount": userInfo.phone,
									"psnInfo": {
										"psnName": userInfo.name,
										"psnIDCardNum": userInfo.idCard,
										"psnIDCardType": "CRED_PSN_CH_IDCARD",
										"psnMobile": userInfo.phone,
										"bankCardNum": userInfo.account
									}
								},
								"noticeConfig": {
									noticeTypes: "1"
								},
								"signConfig": {
									// "forcedReadingTime": "10",
									"signOrder": 1
								},
								"signFields": [{
									"fileId": fileId,
									"normalSignFieldConfig": {
										"autoSign": false,
										"freeMode": false,
										"movableSignField": false,
										// "orgSealBizTypes": "CONTRACT",
										// "psn"
										"psnSealStyles": "2",
										"signFieldPosition": {
											"positionPage": "2",
											"positionX": 196.4,
											"positionY": 65.53
										},
										"signFieldSize": 100,
										"signFieldStyle": 1
									},
									"signFieldType": 0
								}],
								"signerType": 0
							},
							{
								"noticeConfig": {
									noticeTypes: "1"
								},
								"orgSignerInfo": {
									"orgId": "c1f8bad6a6544efd98f05354ab0e52a1"
								},
								"signConfig": {
									"forcedReadingTime": "10",
									"signOrder": 1
								},
								"signFields": [{
									"fileId": fileId,
									"normalSignFieldConfig": {
										"autoSign": true,
										"freeMode": false,
										"movableSignField": false,
										"assignedSealId": taxData.eSignAssignedSealId,
										"signFieldPosition": {
											"positionPage": "2",
											"positionX": 469.78,
											"positionY": 89.62,
										},
										"signFieldSize": 100,
										"signFieldStyle": 1
									},
									"signFieldType": 0
								}],
								"signerType": 1
							},
							{
								"noticeConfig": {
									noticeTypes: "1"
								},
								"orgSignerInfo": {
									"orgId": "c1f8bad6a6544efd98f05354ab0e52a1",
								},
								"signConfig": {
									"forcedReadingTime": "10",
									"signOrder": 1
								},
								"signFields": [{
									"fileId": fileId,
									"normalSignFieldConfig": {
										"autoSign": true,
										"freeMode": false,
										"movableSignField": false,
										"assignedSealId": taxData.eSignAssignedSealId,
										"signFieldPosition": {
											"acrossPageMode": "ALL",
											"positionY": 472.22
										},
										"signFieldSize": 100,
										"signFieldStyle": 2
									},
									"signFieldType": 0
								}],
								"signerType": 1
							}

						],
						"signFlowConfig": {
							"autoFinish": true,
							"autoStart": true,
							"notifyUrl": "https://peiyu.peixin.online/api/other/callback2",
							"redirectConfig": {
								"redirectDelayTime": "3",
								"redirectUrl": "wechat://back"
							},
							"signConfig": {
								"availableSignClientTypes": "1",
								"showBatchDropSealButton": true
							},
							// "authConfig":{
							// 	"willingnessAuthModes":["CODE_SMS","PSN_FACE_ALIPAY","PSN_FACE_TECENT","PSN_FACE_ESIGN","PSN_FACE_WECHAT"],
							// 	"psnAvailableAuthModes":["PSN_MOBILE3","PSN_FACE","PSN_BANKCARD4"]
							// },
							// "authConfig": {
							// 	"psnAvailableAuthModes": ["PSN_MOBILE3"],
							// 	"willingnessAuthModes": ["CODE_SMS"],
							// 	// "orgAvailableAuthModes": ["ORG_BANK_TRANSFER", "ORG_LEGALREP"]
							// },
							"signFlowTitle": "创客服务协议合同"
						}
					}
					var FlowId = (await this.$api.getSignFlow(signBody, taxData.id)).data
					// var FlowId = "57b8a3ea0f52472b92e49fe05cf31d39"
					let fileBody = {
						"clientType": "H5",
						"needLogin": false,
						"operator": {
							"psnAccount": userInfo.phone
						},
						"urlType": 2,
						"redirectConfig": {
							"redirectUrl": "wechat://back"
						}
					}
					var url = (await this.$api.getUrl(fileBody, FlowId)).data
					
					this.show= false
					this.loading = false
					uni.navigateTo({
						url: '../view/index?redirectUrl=' + encodeURIComponent(url),
					});
				} catch (e) {
					this.loading = false
				}
			}
		},
	}
</script>

<style scoped lang="scss">
	.btn {
		margin-left: 305rpx;
	}

	.box2 {
		.item {
			width: 600rpx;
			display: flex;
			align-items: center;
			padding: 0 20px;
			margin: 10px;
		}
	}

	.work {
		padding-top: 30rpx;
	}

	.grids {
		padding-bottom: 30rpx;
	}

	.mage {
		margin-top: 30rpx;
		margin-left: 320rpx;
	}

	.crowjcic {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.fwb {
		font-weight: bold;
	}

	.cfff {
		color: #FFFFFF;
	}

	.lbg {
		background-size: 100% 100%;
		padding-top: 30rpx;
		width: 100vw;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;

		// padding-top: $logo-padding;
		// padding-bottom: $logo-padding;
		.head_bg {
			border: 1px solid #fbecf1;
			border-radius: 50px;
			width: 100px;
			height: 100px;
			display: flex;
			align-items: center;
			justify-content: center;

			// margin-left: 290rpx;

			.head_inner_bg {
				border-radius: 40px;
				width: 80px;
				height: 80px;
				display: flex;
				align-items: center;
				justify-content: center;
				overflow: hidden;
				background-color: #FFFFFF;
			}
		}

		.tex {
			margin-top: 20rpx;
			margin-bottom: 20rpx;
		}
	}

	.test {
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
</style>