<template>
	<view>
		<u-row customStyle="margin-bottom: 20px"> </u-row>
		<view class="px-20 " >
			<view class="u-border-radius  u-p-10 a-center" style="height: 300rpx;  background-color: aqua;">
				<view class=" texts">
				<u-text size="20" color="white" text="总金额(CNY)"></u-text>
			</view>
			<u-row customStyle="margin-bottom: 20px"> </u-row>
			<view class=" qian  ">
				<u-text size="30" color="white" text="¥:" width="20px"></u-text>
				<!-- <u-text size="30" color="white" text="变量钱"></u-text> -->
			</view>
			<u-row customStyle="margin-bottom: 20px"> </u-row>
			<view class=" qian  ">
				<u-text  color="white" text="今日收入¥:" width="20px"></u-text>
				<!-- <u-text size="30" color="white" text="变量钱"></u-text> -->
			</view>
			</view>
		</view>
		<u-row customStyle="margin-bottom: 20px"> </u-row>
		<view @click="gonotes()" class="" style="">
			<view class="">
					<u-cell-group border="false">
						<u-cell border="false" isLink="true" icon="tags-fill" title="相关记录" value="查看全部"></u-cell>
					</u-cell-group>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		},
		methods:{
			gonotes(){
				uni.navigateTo({
					url:`/pages/my/myNote`
				})
			}
		}
	}
</script>

<style scoped lang="scss">
.texts{
	padding-top: 30rpx;
	padding-left: 40rpx;
}
.qian{
	padding-left: 40rpx;
	
	
}
</style>
