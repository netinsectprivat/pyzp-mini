<template>
	<view>
		<u-navbar title="任务大厅" :titleStyle="{'color':'#fff'}" @rightClick="rightClick" :autoBack="false"
			placeholder="true" leftIconSize="0rpx" :bgColor="bgColor">
		</u-navbar>

		<view class="search" style="background-color:#409EFF ;">
			<u-search @clear="search()" @search="search()" @custom="search()" v-model="searchs" margin=" 20rpx 20rpx" :actionStyle="{'color':'#fff'}" placeholder="请输入任务名称"></u-search>
		</view>
		<u-gap height="10" bgColor="#f8f8f8 "></u-gap>
		<mescroll-body  @init="mescrollInit" @down="downCallback" @up="upCallback">
		<view class="px-20">
		<view v-for="item in goods" class=" u-border-radius u-p-10 a-center" style=" background-color:white;">
		<view @click="gotaskde(item)" class="mb20" >
			<view class="px-20 rw ">
				<span  class="fwb"  style="font-size: 20px;">{{item.taskName}}</span>
			</view>
			<u-row customStyle="margin-bottom: 5px">
			</u-row>
			<span class="tag ">{{item.mpIndustry}}</span>
			<span class="addw">{{item.mpType}}</span>
			<u-row customStyle="margin-bottom: 5px">
			</u-row>
			<view class="px-20">
				<text style="color: red;">¥：{{item.mpCostDes}}</text>
			</view>
			<view class="px-20 ">
				<u-text :lines="2"
									:text="removen(item.taskDescribe)"></u-text>

				</view>
			<view class="ppt sj j-end wz" >
			<!-- 	<view class="font-color" >
				截止时间：{{item.taskTimeEnd}}
				</view> -->
				<u--input readonly color="#919398"  inputAlign="right" border="none" v-model="'截止时间：'+item.taskTimeEnd"></u--input>
			</view>
			</view>
			
			</view>
		</view>
		</mescroll-body>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";

	export default {
		mixins: [MescrollMixin], // 使用mixin
		data() {
			return {
				bgColor: '#409EFF',
				goods: [], // 数据列表
				searchs:'',
			
			};
		},
		onShow(){
			if(this.$db.get("needFresh")){
				this.mescroll.resetUpScroll()
				this.$db.set("needFresh",false)
			}
		},
		methods: {
			gotaskde(item) {
				console.log(item);
				uni.navigateTo({
					url: `/pages/task/taskDetails?data=${JSON.stringify(item)}`
				})
			},
			upCallback(page) {
				var ttff = {
					"pageSize": page.size,
					"currPage": page.num,
					"cutPage": true,
					"queryMap":{
					        "task_name":this.searchs
					    }
				}
				this.$api.tasklist(ttff).then(res => {
					console.log("es",res);
					this.mescroll.endBySize(res.page.list.length, res.page.totalCount);
					if (page.num == 1) this.goods = []; //如果是第一页需手动制空列表
					this.goods = this.goods.concat(res.page.list); //追加新数据
					console.log(this.goods);
				}).catch((eee) => {
					//联网失败, 结束加载
					this.mescroll.endErr();
				})
			},
			removen(str){
				return  str.replace(/\r\n/g, '');
			},
			search(){
				this.mescroll.resetUpScroll()
				this.searchs=''
			}
		}
	}
</script>

<style scoped lang="scss">
	.search {
		padding-top: 20rpx;
		padding-bottom: 20rpx;
	}

	.rw {
		padding-top: 20rpx;
	}
	.tag {
		width: auto;
		background-color: #2979ff;
		color: #fff;
		border-radius: 5px;
		padding: 3px 6px;
		font-size: 12px;
		margin-left: 20rpx;
	}
	.addw {
		width: auto;
		background-color: #ffaa00;
		color: #fff;
		border-radius: 5px;
		padding: 3px 6px;
		font-size: 12px;
		margin-left: 20rpx;
	}
	.wz{
		padding-bottom: 20rpx;
		padding-right: 20rpx;
	}
	.ppt {
		display: flex;
	}
	
</style>