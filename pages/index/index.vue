<template>
	<view style=" ">
		<u-navbar title="佩心众包" :titleStyle="{'color':'#fff'}" @rightClick="rightClick" :autoBack="false"
			placeholder="true" leftIconSize="0rpx" :bgColor="bgColor">
		</u-navbar>
		<!-- <u-swiper  :list="list3" indicator indicatorMode="dot" circular height="330rpx"></u-swiper>
		<view>
			<u-notice-bar :text="text"></u-notice-bar>
		</view> -->
		<view class=" px-20">
			<view class="u-border-radius  u-p-10 a-center" style=" background-color: white;">
				<view class="first px-20">
					<u--text bold="true" size="20" text="服务流程"></u--text>
				</view>
				<view class="first2 px-20">
					<u-row customStyle="margin-bottom: 30px">
						<u--text type="info" text="推动灵活就业成为一种主流的方式"></u--text>
					</u-row>
				</view>
				<view class="first3" style=" ">
					<u-steps current="10">
						<u-steps-item title="创客认证">
							<text class="slot-icon" slot="icon">创</text>
						</u-steps-item>
						<u-steps-item title="寻找项目">
							<text class="slot-icon" slot="icon">项</text>
						</u-steps-item>
						<u-steps-item title="考核管理">
							<text class="slot-icon" slot="icon">考</text>
						</u-steps-item>
						<u-steps-item title="费用结算">
							<text class="slot-icon" slot="icon">费</text>
						</u-steps-item>
						<u-steps-item title="依法纳税">
							<text class="slot-icon" slot="icon">纳</text>
						</u-steps-item>
					</u-steps>
				</view>
			</view>
		</view>
		<u-gap height="10" bgColor="#f5f5f5 "></u-gap>
		<view class=" px-20">
			<view class="too u-border-radius  u-p-10 a-center" style=" background-color: white;">
				<view class="px-20 wz">
					<u-row customStyle="margin-bottom: 10px">
						<u--text bold="true" size="20" text="快捷工具"></u--text>
					</u-row>
				</view>
<!-- 				<view class="px-20">
					<u-row customStyle="margin-bottom: 10px">
						<view class="shadow u-border-radius d-flex u-p-10 a-center "
							style="height: 160rpx;width: 100%;  background-color: antiquewhite;" @click="gotask()">
							<image src="../../static/taskk.png" class="mx-10 flex-shrink img-160 u-border-radius">
							</image>
							<view class="d-flex flex-column j-sb h-100 u-p-r-10 u-line-1">
								<view class="rw">
									<u-text call="u-font-32 u-line-1 u-m-b-10" text="任务大厅" size="20"></u-text>
									<u-text call="u-font-32 u-line-1 gray-color" text="Receiving  task"
										size="15"></u-text>
								</view>
							</view>
						</view>
					</u-row>
				</view> -->
				<view class="px-20">
					<u-row customStyle="margin-bottom: 10px">
						<view class="shadow u-border-radius d-flex u-p-10 a-center "
							style="height: 160rpx;width: 100%;  background-color: powderblue" @click="gomypurse()">
							<image src="../../static/mony.png" class="mx-10 flex-shrink img-160 u-border-radius">
							</image>
							<view class="d-flex flex-column j-sb h-100 u-p-r-10 u-line-1">
								<view class="u-m-t-10 rw">
									<u-text call="u-font-32 u-line-1 u-m-b-10" text="我的收益" size="20"></u-text>
									<u-text call="u-font-32 u-line-1 gray-color" text="My earnings" size="15"></u-text>
								</view>
							</view>
						</view>
					</u-row>
				</view>
				<view class="px-20">
					<u-row customStyle="margin-bottom: 10px">
						<view class="shadow u-border-radius d-flex u-p-10 a-center "
							style="height: 160rpx; width: 100%; background-color: lemonchiffon;" @click="gomytask()">
							<image src="../../static/mytask.png" class="mx-10 flex-shrink img-160 u-border-radius">
							</image>
							<view class="d-flex flex-column j-sb h-100 u-p-r-10 u-line-1">
								<view class="u-m-t-10 rw">
									<u-text call="u-font-32 u-line-1 u-m-b-10" text="我的任务" size="20"></u-text>
									<u-text call="u-font-32 u-line-1 gray-color" text="Task order" size="15"></u-text>
								</view>
								<!-- 		<view class="d-flex j-sb w-100 ">
			<view class=" ">
			<u-button  shape="circle" :plain="true"   color="#dc143c  " hairline="true">找任务</u-button>
			</view>
		</view> -->
							</view>
						</view>
					</u-row>
				</view>
			</view>
		</view>
		<view style="height: 15rpx;"></view>

	</view>
</template>



<script>
	export default {
		data() {
			return {
				bgColor: '#409EFF',
				list3: [],
				loginFlag: false,
				text: '',
			}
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
		async onLoad() {
			this.text = (await this.$api.indexMsg()).value
			this.list3 = (await this.$api.indexPic()).value
			this.list3 = JSON.parse(this.list3)
			console.log("ccc", this.list3);
		},
		methods: {
			gotask() {
				uni.switchTab({
					url: `/pages/task/task`
				})
			},
			gomypurse() {
				if (this.loginFlag)
					uni.navigateTo({
						// url: `/pages/my/myNote`
						url: `/pages/my/wage`
					})
				else {
					this.tanchuan()
				}
			},
			gomytask() {
				if (this.loginFlag)
					uni.navigateTo({
						// url: `/pages/my/myTask`
						url: `/pages/my/clock`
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
		}
	}
</script>

<style lang="scss" scoped>
	.slot-icon {
		width: 21px;
		height: 21px;
		background-color: salmon;
		border-radius: 100px;
		font-size: 12px;
		color: white;
		line-height: 21px;
		text-align: center;
	}

	.first {
		margin-top: 20rpx;
		padding-top: 20rpx;
		padding-bottom: 20rpx;
	}

	.first3 {

		padding-bottom: 20rpx;
	}

	.button {
		width: 200rpx;
		height: 40rpx;
		// border-width: 200rpx;
	}

	.task {
		background: papayawhip;
		padding-left: 100px;
		border-style: hidden;

		.buttons {}
	}

	.rw {
		padding-top: 40rpx;
	}

	.wz {
		padding-top: 20rpx;
	}

	.too {
		padding-bottom: 20rpx;
	}
</style>