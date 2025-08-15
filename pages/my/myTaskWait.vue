<template>
	<view v-show="i === index">
		<mescroll-body @init="mescrollInit" top="0" :bottom="0" :down="downOption" @down="downCallback" :up="upOption"
			@up="upCallback" @emptyclick="emptyClick">
			<view class=" px-20 mt20">
				<view v-for="item in goods" class="mb20 u-border-radius  u-p-10 a-center" style=" background-color: white;">
					<view @click="gotaskgo(item)">
						<view class="ppt j-sb a-center">
							<view class="px-20 rw fwb">
								<span style="font-size: 20px;">{{item.taskEntity.taskName}}</span>
							</view>
							<view class="rws">
								<u-tag  v-if="item.status==1" text="进行中" plain> </u-tag>
									<u-tag type="warning" v-else-if="item.status==2" text="审核中" plain> </u-tag>
									<u-tag type="warning" v-else-if="item.status==3" text="待打款" plain> </u-tag>
									<u-tag type="success" v-else="item.status==4" text="已完成" plain> </u-tag>
								</view>
						</view>
						
						<span class="tag ">{{item.taskEntity.mpIndustry}}</span>
						<span class="addw">{{item.taskEntity.mpType}}</span>
						<u-row customStyle="margin-bottom: 5px">
						</u-row>
						<view v-if="item.status==4" class="px-20 ">
							<text style="color: red;">¥{{item.money}}</text>
						</view>
						<view class="px-20 py-20">
							<u-text :lines="2" :text="removen(item.taskEntity.taskDescribe)"></u-text>
						</view>
						<view class="ppt sj j-end pb20">
						
								<u-input v-if="item.status==1" readonly color="#919398"  inputAlign="right" border="none" v-model="'领取时间：'+item.createTime"></u-input>
							<u-input v-else-if="item.status==2||item.status==3" readonly color="#919398"  inputAlign="right" border="none" v-model="'上传时间：'+item.updateTime"></u-input>
							<u-input v-else="item.status==4" readonly color="#919398"  inputAlign="right" border="none" v-model="'结束时间：'+item.endTime"></u-input>
						
						</view>
					</view>
				</view>
			</view>
		</mescroll-body>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import MescrollMoreItemMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mixins/mescroll-more-item.js";export default {
		mixins: [MescrollMixin,MescrollMoreItemMixin], // 使用mixin
		data() {
			return {
					goods: [], // 数据列表
			};
		},
		methods:{
				gotaskgo(item){
					uni.navigateTo({
						url:`/pages/my/myTaskGo?data=${item.id}`
					})
				},
				upCallback(page) {
					var ttff = {
						"pageSize": page.size,
						"currPage": page.num,
						"cutPage": true,
						"queryMap": {
						        "status": 3
						    }
					}
					this.$api.mylist(ttff).then(res => {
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
			}
	}
</script>

<style lang="scss">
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
</style>
