<template>
	<view class="content">
		<view class="top-warp">
			<!-- 当设置tab-width,指定每个tab宽度时,则不使用flex布局,改用水平滑动 -->
			<me-tabs v-model="tabIndex" :tabs="tabs" height="80" @change="tabChange"></me-tabs>
		</view>
		<myTaskAll ref="mescrollItem0" :i="0" :index="tabIndex" :tabs="tabs"></myTaskAll>
		<myTaskDo ref="mescrollItem1" :i="1" :index="tabIndex" :tabs="tabs"></myTaskDo>
		<myTaskSet ref="mescrollItem1" :i="2" :index="tabIndex" :tabs="tabs"></myTaskSet>
		<myTaskWait ref="mescrollItem2" :i="3" :index="tabIndex" :tabs="tabs"></myTaskWait>
		<myTaskOver ref="mescrollItem3" :i="4" :index="tabIndex" :tabs="tabs"></myTaskOver>
	</view>
</template>

<script>
	import MescrollMoreMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mixins/mescroll-more.js";
	import myTaskAll from "../my/myTaskAll.vue"
	import myTaskDo from "../my/myTaskDo.vue"
	import myTaskSet from "../my/myTaskSet.vue"
	import myTaskWait from "../my/myTaskWait.vue"
	import myTaskOver from "../my/myTaskOver.vue"
	export default {
		mixins: [MescrollMoreMixin], // 使用mixin
		components: {
			myTaskAll,
			myTaskDo,
			myTaskSet,
			myTaskWait,
			myTaskOver
		},
		data() {
			return {
				tabs: [{
					name: '全部'
				}, {
					name: '进行中'
				},
				{
					name: '审核中'
				},{
					name: '待打款'
				},{
					name: '已完成'
				}],
				tabIndex: 0 // 当前tab下标,必须与mescroll-more.js对应,所以tabIndex是固定变量,不可以改为其他的名字
			}
		},
		onShow() {
			// 返回刷新: https://www.mescroll.com/uni.html#note 第二点
			// if(this.canReset){
			// 	let curMescroll = this.getMescroll(this.tabIndex)
			// 	curMescroll && curMescroll.resetUpScroll()
			// }
			// this.canReset = true
		},
			methods:{
				
				}

	}
</script>

<style lang="scss">
	.tabs {
		padding-bottom: 100rpx;
		min-height: 100vh;

		::v-deep .u-sticky {
			height: 100rpx;
			display: flex;
			justify-content: center;
		}

		::v-deep .u-tabs__wrapper__nav__item {
			padding: 0 90rpx;
		}
	}

	.ppt {
		display: flex;
	}

	.search {
		padding-top: 20rpx;
		padding-bottom: 20rpx;
	}

	.rw {
		padding-top: 20rpx;
	}

	.rws {
		padding-top: 30rpx;
		padding-right: 30rpx;
	}

	.sj {
		padding-right: 30rpx
	}
</style>