<template>
	<view>
		<view style="margin: 30rpx;" v-for="temp in wageData">
			<scroll-view class="scroll-view-h" scroll-x enable-flex type="list">
				<view class="clock-time">打印时间：{{temp.createTime}}</view>
				<view style="display: flex;">
					<t-table>
						<t-tr fontSize="12">
							<t-th style="width: 50px;">#</t-th>
							<t-th style="width: 160px;" v-for="item in Object.keys(temp.paySheet)">
								{{ item }}
							</t-th>
						</t-tr>
						<t-tr fontSize="12">
							<t-td style="width: 50px;">{{temp.id}}</t-td>
							<t-td style="width: 160px;" v-for="item in Object.keys(temp.paySheet)">
								{{temp.paySheet[item]}}
							</t-td>
						</t-tr>
					</t-table>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	import tTable from '@/components/t-table/t-table.vue';
	import tTh from '@/components/t-table/t-th.vue';
	import tTr from '@/components/t-table/t-tr.vue';
	import tTd from '@/components/t-table/t-td.vue';
	export default {
		components: {
			tTable,
			tTh,
			tTr,
			tTd
		},
		data() {
			return {
				wageData: null,
			}
		},
		created() {
			this.getWage()
		},
		methods: {
			getWage() {
				uni.showLoading({
					title: '请稍后',
					mask: true
				});
				this.$api._wage().then(res => {
					this.wageData = res.data
					this.wageData.forEach((item) => {
						item.paySheet = JSON.parse(item.paySheet);
					})
					uni.hideLoading();
				}).catch(res => {
					uni.hideLoading();
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	.scroll-view-h {
		width: 100%;
		white-space: nowrap;
		flex-direction: row;
	}
	.clock-time {
		color: #4D80F0;
		font-weight: bold;
		font-size: 10px;
		margin-bottom: 10rpx;
	}
</style>