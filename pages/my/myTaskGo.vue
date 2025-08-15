<template>
		<u-loading-page v-if="loading" :loading="loading"></u-loading-page>
	<view v-else style="background-color: white;">
	
		<view class="">
			<u--image :src="goods.taskEntity.mpBanner" width="100%"></u--image>
		</view>
		<u-gap height="10" bgColor="#f5f5f5 "></u-gap>
		<view>
			<view class="px-20 texts">
				<text v-if="goods.status==3||goods.status==4" style="color: red;">任务收益 ¥{{goods.money}}</text>
			</view>
			<u-row customStyle="margin-bottom: 10px">
			</u-row>
			<view class="px-20 rw">
				<u-text bold="true" size="20px" :text="goods.taskEntity.taskName"></u-text>
			</view>
			<u-row customStyle="margin-bottom: 10px">
			</u-row>
			<view class="px-20">
				<u-text color="#626262" prefixIcon="car" iconStyle="font-size: 25px" size="17px"
					:text="'所属行业：'+goods.taskEntity.mpIndustry"></u-text>
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u-text color="#626262" prefixIcon="file-text" iconStyle="font-size: 25px" size="17px"
					:text="'业务类型：'+goods.taskEntity.mpType"></u-text>
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u-text color="#626262" prefixIcon="clock" iconStyle="font-size: 23px" size="17px"
					:text="'截止时间：'+goods.taskEntity.taskTimeStart+'至'+goods.taskEntity.taskTimeEnd"></u-text>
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
				<p style="white-space: pre-wrap;">{{goods.taskEntity.taskDescribe}}</p>
			</view>
			<view v-for="item in goods.taskEntity.taskPicList" class="px-30">
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<u--image :src="item" width="100%"></u--image>
			</view>
			<u-gap height="20" bgColor="#f5f5f5 "></u-gap>
		</view>
		<view v-if="goods.status!=1">

			<view class="px-20 texts">
				<u--text bold="true" size="20px" text="结果"></u--text>
			</view>
			<u-row customStyle="margin-bottom: 10px"></u-row>
			<view class="px-20">
				文字说明：{{goods.resultText}}
			</view>
			<u-row customStyle="margin-bottom: 10px"></u-row>
			<view class="px-20 mag">
				图片：
			</view>
			<view v-for="item in goods.resultPic" class="px-30">
				<u-row customStyle="margin-bottom: 10px"></u-row>
				<u-image :src="item" width="100%"></u-image>
			</view>

		</view>
		<view style="height: 120rpx;"></view>
		<view v-if="goods.status==1" class="bg-white-colorf go">
			<view class="px-20">
				<u-button type="warning" shape="circle" @click="toBngling()">上传</u-button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				goods: '',
				loading: true,
				id:''
			};
		},
		 onLoad(eee) {
	this.id=eee.data
	this.tesx()
		},
		onShow(){
			
			this.tesx()
		},
		methods: {
			toBngling() {
				uni.navigateTo({
					url: `/pages/my/myTaskUp?data=${this.goods.id}`
				})
			},
	async tesx(){
			this.loading=true
			this.goods = await this.$api.我的任务查询根据ID(this.id)
			this.goods = this.goods.data
			this.goods.taskEntity.taskPicList = JSON.parse(this.goods.taskEntity.taskPicList)
			this.goods.resultPic = JSON.parse(this.goods.resultPic)
			this.loading = false
		}
		}
	}
</script>

<style scoped lang="scss">
	.texts {
		margin-top: 30rpx;
	}

	.go {
		position: fixed;
		bottom: 0;
		width: 100%;
		padding-bottom: 15px;
	}

	.mag {
		display: flex;
	}

	.mags {
		margin-top: 30rpx;
	}
</style>