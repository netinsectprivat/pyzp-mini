<template>
	<view>
		<mescroll-body @init="mescrollInit" top="0" :bottom="0" :down="downOption" @down="downCallback" :up="upOption"
			@up="upCallback" @emptyclick="emptyClick">
		<view class="px-20 sqbg ibg">
			<view class="u-border-radius  u-p-10 a-center">
				<view class=" texts">
					<u-text size="20" color="white" text="总收益(CNY)"></u-text>
				</view>
				<u-row customStyle="margin-bottom: 20px"> </u-row>
				<view class=" qian  ">
					<u-text size="30" color="white" :text="'¥'+money.toFixed(2)" width="20px"></u-text>
					<!-- <u-text size="30" color="white" text="变量钱"></u-text> -->
				</view>
			</view>
		</view>
		<u-gap height="20" bgColor="#f8f8f8"></u-gap>
		<view class="px-20">
			<!-- 			<u-cell-group>
				<u-cell title="公司名额" value="金额"  ></u-cell>
			</u-cell-group> -->
			<view class=" u-border-radius u-p-10 a-center" style=" background-color:white;">
				<u-row customStyle="margin-bottom: 10px">
				</u-row>
				<view v-for="item in goods" class="rowa">
					<view  class="pl20 crowjc">
					<u-icon  size="23px" color="#000000" name="rmb-circle"></u-icon>
					</view>
					<view class="w-100">
						<view class="ppt j-sb a-center px-20">
							<view class="ppt">
								<span style="font-size: 23px;">{{item.taskName}}</span>
							</view>
							<span style="color: #f56c6c; font-size: 30px;">¥{{item.money.toFixed(2)}}</span>
						</view>
						<view class="ppt j-sb a-center px-20 ove">
							<span style="color: #adadad;">{{item.endTime}}</span>
							<span class="tag ">收入</span>
						</view>
					</view>
				</view>
			</view>
		</view>
		</mescroll-body>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import MescrollMoreItemMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mixins/mescroll-more-item.js";
	
	export default {
		mixins: [MescrollMixin, MescrollMoreItemMixin], // 使用mixin
		data() {
			return {
				money: '',
				goods: [], // 数据列表
			};
		},
		methods:{
		// async upCallback() {
		// 	var tex= await this.$api.total()
		// 	console.log(tex.data);
		// 	},
		async	upCallback(page) {
				this.money= await this.$api.total()
				this.money=this.money.data
				console.log(this.money);
				var ttff = {
					"pageSize": page.size,
					"currPage": page.num,
					"cutPage": true,
				}
				this.$api.maolist(ttff).then(res => {
					this.mescroll.endBySize(res.page.list.length, res.page.totalCount);
					if (page.num == 1) this.goods = []; //如果是第一页需手动制空列表
					this.goods = this.goods.concat(res.page.list); //追加新数据
					console.log("es",this.goods);
				}).catch((eee) => {
					//联网失败, 结束加载
					this.mescroll.endErr();
				})
			},
		}
	}
</script>

<style scoped lang="scss">
	.texts {
		padding-top: 30rpx;
		padding-left: 40rpx;
	}

	.qian {
		padding-left: 40rpx;
		padding-bottom: 20rpx;

	}

	.tag {
		width: auto;
		background-color: #ff0000;
		color: #fff;
		border-radius: 5px;
		padding: 3px 6px;
		font-size: 12px;
		margin-left: 20rpx;
	}

	.ppt {
		display: flex;
	}

	.ove {
		padding-bottom: 20rpx;
	}

	.ibg {
		background-size: 100% 100%;
	}
</style>