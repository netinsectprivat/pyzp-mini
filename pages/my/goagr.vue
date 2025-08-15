<template>
	<view>
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="upCallback">
			<!-- <good-list :list="goods"></good-list> -->
			<u-gap height="10" bgColor="#f8f8f8 "></u-gap>
			<view class="px-20">
				<!-- 			<u-cell-group>
				<u-cell title="公司名额" value="金额"  ></u-cell>
			</u-cell-group> -->
				<view @click="gourl(item)" v-for="item in goods" class=" u-border-radius u-p-10 a-center" style=" background-color:white;">
					<u-row customStyle="margin-bottom: 10px">
					</u-row>
					<view class="rowa">
						<view class="pr10 pl20 crowjc">
							<u-icon size="23px" color="#000000" name="order"></u-icon>
						</view>
						<view class="w-100">
							<view class="ppt p10 pr20 j-sb a-center px-20">
								<view class="ppt">
									<span style="font-size: 17px;">{{item.taxSourceName}}</span>
								</view>

								<span v-if="item.signStatus==0" class="tags-y ">待签约</span>
								<span v-else="item.signStatus==1" class="tags-g ">已签约</span>
							</view>
							<view class="ppt p10 pb20 j-sb a-center px-20 ove">
								<span style="color: #adadad; font-size: 15px;">创建时间:{{item.createTime}}</span>
								<span class="tag pr20" v-if="item.signStatus==0" >继续签约</span>
								<span @click.stop="tanchuan(item)" class="pr20 tag-r" v-else="item.signStatus==1"  >解约</span>
							</view>
						</view>
					</view>
					<u-gap height="10" bgColor="#f8f8f8 "></u-gap>
				</view>
			</view>
		</mescroll-body>
	</view>
</template>

<script>
	import MescrollMixin from "@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-mixins.js";
	import {
		apiGoods
	} from "@/api/mock.js"
	export default {
		mixins: [MescrollMixin], // 使用mixin
		data() {
			return {
				loginFlag: false,
				goods: [], // 数据列表
				fws: '',
				time: '',
				qy: '',
				zt: '',
			};
		},
		onShow() {
			const jsonArray = JSON.parse(this.$db.get("userInfo"));
			this.phone = jsonArray.phone
			if (this.$db.get("token")) {
				this.loginFlag = true
			} else {
				this.loginFlag = false
			}
			// console.log("onShow");
			// this.mescroll.resetUpScroll();
		},
		methods: {
			gourl(e) {
				console.log(e);
				//跳转另外一个页面webview打开h5签署地址
			  uni.navigateTo({
				  url: '../view/index?redirectUrl=' + encodeURIComponent(e.signUrl),
			  });
			},

			tanchuan(e) {
				var _this =this
				console.log(e);
				uni.showModal({
					title: '提示',
					content: '是否确定解约',
					success:async function(res) {
						if (res.confirm) {
						 await _this.$api.signdel(e.taxId)
						 _this.mescroll.resetUpScroll();
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			},
			upCallback(page) {
				// 此处可以继续请求其他接口
				// if(page.num == 1){
				// 	// 请求其他接口...
				// }

				// 如果希望先请求其他接口,再触发upCallback,可参考以下写法
				// if(!this.isInitxx){
				// 	apiGetxx().then(res=>{
				// 		this.isInitxx = true
				// 		this.mescroll.resetUpScroll() // 重新触发upCallback
				// 	}).catch(()=>{
				// 		this.mescroll.endErr()
				// 	})
				// 	return // 此处return,先获取xx
				// }
				//联网加载数据
				// 	apiGoods(page.num, page.size).then(res=>{

				// 		//联网成功的回调,隐藏下拉刷新和上拉加载的状态;
				// 		//mescroll会根据传的参数,自动判断列表如果无任何数据,则提示空;列表无下一页数据,则提示无更多数据;

				// 		//方法一(推荐): 后台接口有返回列表的总页数 totalPage
				// 		//this.mescroll.endByPage(res.list.length, totalPage); //必传参数(当前页的数据个数, 总页数)

				// 		//方法二(推荐): 后台接口有返回列表的总数据量 totalSize
				// 		//this.mescroll.endBySize(res.list.length, totalSize); //必传参数(当前页的数据个数, 总数据量)

				// 		//方法三(推荐): 您有其他方式知道是否有下一页 hasNext
				// 		//this.mescroll.endSuccess(res.list.length, hasNext); //必传参数(当前页的数据个数, 是否有下一页true/false)

				// 		//方法四 (不推荐),会存在一个小问题:比如列表共有20条数据,每页加载10条,共2页.如果只根据当前页的数据个数判断,则需翻到第三页才会知道无更多数据
				// 		// this.mescroll.endSuccess(res.list.length);

				// 		//设置列表数据
				// 	// 	if(page.num == 1) this.goods = []; //如果是第一页需手动制空列表
				// 	// 	this.goods=this.goods.concat(res.list); //追加新数据
				// 	// console.log(this.goods);
				// 	// }).catch(()=>{
				// 	// 	//联网失败, 结束加载
				// 	// 	this.mescroll.endErr();
				// 	// })
				var ttff = {
					"pageSize": page.size,
					"currPage": page.num,
					"cutPage": true
				}
				this.$api.list(ttff).then(res => {
					console.log(res);
					this.mescroll.endBySize(res.page.list.length, res.page.totalCount);
					if (page.num == 1) this.goods = []; //如果是第一页需手动制空列表
					this.goods = this.goods.concat(res.page.list); //追加新数据
					console.log(this.goods);
				}).catch(() => {
					//联网失败, 结束加载
					this.mescroll.endErr();
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.rw {
		padding-top: 20rpx;
	}

	.tag {
		width: auto;
		color: #2979ff;
	}
	.tag-r {
		width: auto;
		color: #ff0000;
	}
	.tags-y {
		width: auto;
		background-color: $u-warning;
		color: #fff;
		border-radius: 5px;
		padding: 3px 6px;
		font-size: 12px;
		margin-left: 20rpx;
	}
	.tags-g {
		width: auto;
		background-color: $u-success;
		color: #fff;
		border-radius: 5px;
		padding: 3px 6px;
		font-size: 12px;
		margin-left: 20rpx;
	}

	.wz {
		padding-bottom: 20rpx;
		padding-right: 20rpx;
	}

	.ppt {
		display: flex;
	}
</style>