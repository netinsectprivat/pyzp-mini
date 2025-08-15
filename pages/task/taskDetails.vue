<template>
	<u-loading-page v-if="loading" :loading="loading"></u-loading-page>
	<view v-else style="background-color: white;">
		<view class="">
			<u--image :src="goods.mpBanner" width="100%"></u--image>
		</view>
		<u-gap height="10" bgColor="#f5f5f5 "></u-gap>
		<view>
			<view class="px-20 texts">
				<text style="color: red;">¥：{{goods.mpCostDes}}</text>
			</view>
			<u-row customStyle="margin-bottom: 10px">
			</u-row>
			<view class="px-20 rw">
				<u-text bold="true" size="22px" :text="goods.taskName"></u-text>
			</view>
			<u-row customStyle="margin-bottom: 10px">
			</u-row>
			<view class="px-20">
				<u-text color="#626262" prefixIcon="car" iconStyle="font-size: 25px" size="17px"
					:text="'所属行业：'+goods.mpIndustry"></u-text>
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u-text color="#626262" prefixIcon="file-text" iconStyle="font-size: 25px" size="17px"
					:text="'业务类型：'+goods.mpType"></u-text>
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u-text color="#626262" prefixIcon="clock" iconStyle="font-size: 23px" size="17px"
					:text="'截止时间：'+goods.taskTimeStart+'至'+goods.taskTimeEnd"></u-text>
				<u-row customStyle="margin-bottom: 20px">
				</u-row>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view class="">
			<view class="px-20 texts">
				<u-text bold="true" size="20px" text="任务描述"></u-text>
			</view>
			<u-row customStyle="margin-bottom: 10px">
			</u-row>
			<view class="px-20">
				<p style="white-space: pre-wrap;">{{goods.taskDescribe}}</p>
			</view>
			<view v-for="item in goods.taskPicList" class="px-30">
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u--image :src="item" width="100%"></u--image>
			</view>
			<u-row customStyle="margin-bottom: 50px">
			</u-row>
		</view>

		<view class="bg-white-colorf go">
			<view class="px-20 ">
				<u-button type="primary" @click="submit()" shape="circle">领取任务</u-button>
			</view>
		</view>
		<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		<view :class="{'scrollLock':isStopBodyScroll}">
			<u-modal @confirm="confirms(goods)" @cancel="show=false" showCancelButton :show="show" :title="title">
				<view class="slot-content">
					<scroll-view scroll-y="true" style="height: 200px;">
						<rich-text :nodes="content"></rich-text>
					</scroll-view>
				</view>
			</u-modal>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				loading: false,
				isStopBodyScroll: false,
				loginFlag: false,
				src: 'https://cdn.uviewui.com/uview/album/1.jpg',
				show: false,
				goods: [],
				title: '协议',
				content: `灵活用工，本协议项下您通过佩心众包平台承揽第三方外包的业务形成的法律关系符合人力资源社会保障部、国家发展改革委、交通运输部、应急部、市场监管总局、国家医保局、最高人民法院以及全国总工会发布的《关于维护新就业形态劳动者劳动保障权益的指导意见》(人社部发[2021〕56号)第一条第二项的规定:“个人依托平台自主开展经营活动、从事自由职业等，按照民事法律调整双方的权利义务。”您属于以自然人名义从事生产经营活动的个人，符合灵活用工的相关法律规定，您与佩心众包平台及任何第三方均不存在劳动关系、劳务关系、雇佣关系、劳务派遣、人力资源外包、关联方外派/委派或其他类似的劳动人事法律关系，您不是佩心众包平台及任何第三方的法定代表人、股东、董事、监事等人员，您不是现役军人、在职公职人员等法律规定禁止从事兼职或经商的人员。二、协议的效力
1.在您按照注册页面提示填写信息、阅读并同意本协议并完成全部注册程序后或以其他佩心众包平台允许的方式实际使用佩心众包平台服务时，您即受本协议的约束。在注册时，您应当按照法律法规要求，或注册页面的提示，准确填写并及时更新您提供的联系电话等联系方式，以便佩心众包平台或其他会员与您进行有效联系。如您的资料发生变更，您应及时更新您的资料，以使之真实、及时，完整和准确。如有合理理由怀疑您提供的资料错误、不实、过时或不完整的，佩心众包平台有权向您发出询问及/或要求改正的通知，并有权直接做出删除相应资料的处理，直至中止/终止对您提供部分或全部服务。由此导致您在使用佩心众包平台服务过程中产生任何损失或增加费用的，应由您完全独自承担。2.对于您提供的资料及数据信息，您授予稻米仓平台独家免费使用的权利。您同意，佩心众包平台有权(全部或部分地)使用、复制、更正、发布、翻译、分发、执行和展示您的资料数据(包括但不限于注册资料、行为数据及全部展示于稻米仓平台的各类信息)或制作其派生作品，并以现在已知或日后开发的任何形式、媒体或技术，将上述信息纳入其它作品内。
3.您应当在使用佩心众包平台服务之前认真阅读全部协议内容。如您对协议有任何疑问的，应向佩心众包平台咨询。但无论您事实上是否在使用稻米仓平台服务之前认真阅读了本协议内容，只要您使用佩心众包平台服务，则本协议即对您产生约束，届时您不应以未阅读本协议的内容或者未获得佩心众包平台对您问询的解答等理由，主张本协议无效或要求撤销本协议。4.本协议内容包括协议正文及所有佩心众包平台已经发布的或将来可能发布的各类规则。所有规则为本协议不可分割的组成部分，与协议正文具有同等法律效力。除另行明确声明外，任何稻米仓平台及其关联公司提供的服务(以下称为佩心众包平台服务)均受本协议约束。您承诺接受并遵守本协议的约定。如果您不同意本协议的约定，您应立即停止注册程序或停止使用佩心众包平台服务。5.佩心众包平台有权根据国家法律法规的更新、产品和服务规则的调整需要不时地制订、修改本协议及/或各类规则。5.佩心众包平台有权根据国家法律法规的更新、产品和服务规则的调整需要不时地制订、修改本协议及/或各类规则并以网站公示的方式进行公示。如您继续使用佩心众包平台服务的，即表示您接受经修订的协议和规则。`
			};
		},
		onShow() {
			const jsonArray = JSON.parse(this.$db.get("userInfo"));
			this.phone = jsonArray.phone
			console.log(this.$db.get("token"));
			console.log(this.phone);
			if (this.$db.get("token")) {
				this.loginFlag = true
			} else {
				this.loginFlag = false
			}
		},
		onLoad(eee) {
			this.goods = JSON.parse(eee.data)
			this.goods.taskPicList = JSON.parse(this.goods.taskPicList)
			console.log("sss", this.goods);
		},
		methods: {
			qc(eee) {
				return eee.replace(/\\n/g, '<br>')

			},
			submit(e) {
				if (this.loginFlag)
					this.show = true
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
			async confirms(e) {

				var _this = this
				this.show = false
				// await this.$api.recTask(e.id)
				var work = await this.$api.recTask(e.id)
				console.log(work);
				if (work.data) {
					if (work.data.url) {
						uni.showModal({
							title: '提示',
							content: '您需要继续与' + work.data.name + '完成签约，才能领取该任务',
							success: function(res) {
								if (res.confirm) {
									_this.$db.set("needFresh", true)
									uni.navigateTo({
										url: '../view/index?redirectUrl=' + encodeURIComponent(work
											.data.url),
									});
								}
							}
						});
					} else {
						uni.showModal({
							title: '提示',
							content: '您需要先与' + work.data.name + '完成签约，才能领取该任务',
							success:  async function(res) {
								
								if (res.confirm) {
									_this.$db.set("needFresh", true)
								var rw = await _this.$api.根据ID查服务商基本信息(work.data.id)
								_this.startQS(rw.data)
									// uni.navigateTo({
									// 	url: '../view/index?redirectUrl=' + encodeURIComponent(work
									// 		.data.url),
									// });
								}
							}
						});
					}
				} else {
					uni.showModal({
						showCancel: false,
						title: '提示',
						content: '领取成功，请至我的任务查看',
						success: function(res) {
							if (res.confirm) {
								_this.$db.set("needFresh", true)
								uni.switchTab({
									url: `/pages/task/task`
								})

							}
						}
					});
				}

		
			},
			async startQS(fws) {
				this.loading = true

				try {
					let taxData = {}
					taxData.id = fws.id
					taxData.esignPsnId = fws.esignPsnId
					taxData.esignOrgId = fws.esignOrgId
					taxData.eSignAssignedSealId = JSON.parse(fws.taxAccountInfo).eSignAssignedSealId
					taxData.taxSourcesName = fws.taxSourcesName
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
	.texts {
		margin-top: 30rpx;
	}

	.scrollLock {
		width: 100%;
		position: fixed;
	}

	.go {
		position: fixed;
		bottom: 0;
		width: 100%;
		padding-bottom: 15px;
	}
</style>