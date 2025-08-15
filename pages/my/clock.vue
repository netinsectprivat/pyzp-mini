<template>
	<view>
		<view class="view-card">
			<view class="vc-item">打卡半径：{{clockProject.clockDistance}}</view>
			<view class="vc-item">经纬度：{{clockProject.longitude}}，{{clockProject.latitude}}</view>
			<view class="vc-item">打卡位置：{{clockProject.clockAddress}}</view>
		</view>
		<view class="view-card">
			<view class="vc-item">经纬度：{{form.longitude}}，{{form.latitude}}</view>
			<view class="vc-item">打卡位置：{{form.address}}</view>
			<view class="vci-footer">
				<view>
					<u-button type="primary" :plain="true" size="small" @click="getPosition" text="获取位置"></u-button>
				</view>
			</view>
		</view>
		<view class="view-btn" style="margin-top: 100rpx;">
		  <u-button shape="circle" type="success" size="small" @click="clocking(0)" text="上班打卡"></u-button>
		</view>
		<view class="view-btn">
		  <u-button shape="circle" type="primary" size="small" @click="clocking(1)" text="下班打卡"></u-button>
		</view>
	</view>
</template>

<script>
	import amap from '@/common/amap-wx.130.js'
	export default {
		data() {
			return {
				form: {
					longitude:"",
					latitude:"",
					address:""
				},
				clockProject: {},
				key: '38025d75958b7eaeacdfe599ed83eee0'
			}
		},
		created() {
			this.getPosition()
			this.getData()
		},
		methods: {
			getData() {
				uni.showLoading({ title: '请稍后', mask: true });
				this.$api._clock_project().then(res => {
					this.clockProject = res.data
					uni.hideLoading();
				}).catch(res => {
					uni.hideLoading();
				})
			},
			clocking(type) {
				uni.showLoading({ title: '打卡中，请稍后...', mask: true })
				this.getPosition()
				var nowDistance = this.getDistance(
					this.form.latitude,
					this.form.longitude,
					this.clockProject.latitude,
					this.clockProject.longitude
				)
				if (nowDistance < this.clockProject.clockDistance) {
					this.form.projectId = this.clockProject.id
					this.form.type = type
					this.$api._add_clock(this.form).then(res => {
						uni.hideLoading()
						uni.showToast({ title: "打卡成功", icon: 'success', duration: 2000 })
					}).catch(e => {
						uni.hideLoading();
						uni.showToast({ title: e.msg, icon: 'none', duration: 2000 })
					})
				} else {
					uni.hideLoading()
					uni.showToast({ title: "不在打卡范围内", icon: 'error', duration: 2000 })
				}
			},
			getDistance(lat1, lon1, lat2, lon2) {
			  var R = 6371000; // 地球半径，单位为米
			  var phi1 = lat1 * Math.PI / 180; // 将纬度转换为弧度
			  var phi2 = lat2 * Math.PI / 180; // 将纬度转换为弧度
			  var deltaPhi = (lat2 - lat1) * Math.PI / 180; // 纬度差
			  var deltaLambda = (lon2 - lon1) * Math.PI / 180; // 经度差
			
			  // 使用 Haversine 公式计算距离
			  var a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
			            Math.cos(phi1) * Math.cos(phi2) *
			            Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
			  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
			
			  var distance = R * c; // 计算出距离，单位为米
			  return distance;
			},
			
		
			getPosition() {
				uni.getSetting({
					success: res => {
						if (res.authSetting && res.authSetting.hasOwnProperty("scope.userLocation")) {
							if (res.authSetting["scope.userLocation"]) {
								this.getCityInfo();
							} else {
								uni.showModal({
									title: "提示",
									content: "请重新授权获取你的地理位置，否则部分功能将无法使用",
									success: (res) => {
										if (res.confirm) {
											uni.openSetting({
												success: () => this.getCityInfo()
											});
										} else {
											rej('获取失败');
											uni.showToast({
												title: '请授权获取你的地理位置，否则部分功能将无法使用！',
												icon: 'none',
												duration: 2000
											})
										}
									},
									fail(res) {
										rej('获取失败');
										uni.showToast({
											title: '位置获取失败',
											icon: 'none',
											duration: 2000
										})
									}
								});
							}
						} else {
							this.getCityInfo();
						}
					}
				})
			},
			getCityInfo() {
				var _this = this
				uni.getLocation({
					type: 'gcj02',
					success: function(res) {
						_this.getCity(res.latitude, res.longitude);
					}
				});
			},
			getCity(latitude, longitude) {
				var _this = this
				var myAmapFun = new amap.AMapWX({ key: this.key });
				myAmapFun.getRegeo({
					location:`${longitude},${latitude}`,
					success: function(data) {
						let info = data[0];
						_this.form.address = info.regeocodeData.formatted_address;
						_this.form.longitude = info.longitude;
						_this.form.latitude = info.latitude;
						console.log(_this.form);
					},
					fail: function(e) {
						console.log(e);
					},
				});
			}

		}
	}
</script>

<style scoped lang="scss">
	.view-card {
		margin: 30rpx;
		padding: 15rpx 30rpx;
		border-radius: 5px;
		box-shadow: 1px 1px 2px 2px rgba(0, 0, 0, 0.1);
		font-size: 26rpx;
		
		.vc-item {
			margin-top: 15rpx;
			margin-bottom: 15rpx;
		}
		
		.vci-footer {
			margin-top: 15rpx;
			margin-bottom: 15rpx;
			justify-content: flex-end;
			display: flex;
		}
	}
	.view-btn {
		margin: 30rpx;
		margin-bottom: 35rpx;
	}
</style>
