<template>
	<view>
		<view>
			<u-popup :closeOnClickOverlay="closeOnClickOverlay" closeable :round="10" :show="show" mode="center" @close="close">
				<view class="w700 h500 p40">
					<view class="test">
						<view class="fwb fs50 tc">修改银行卡号</view>
						<view class="h40">
							<u-input type="number" border="bottom" v-model="putidcard" placeholder="请填写银行卡号">
							</u-input>
						</view>
						<view>
							<u-button :loading="loading" :disabled="putidcard==''" @click="startcard()"
								type="primary" text="确定修改"></u-button>
						</view>
					</view>
				</view>
			</u-popup>
		</view>
		<view class="px-20" style="background-color: whitesmoke;">
			<u-row customStyle="margin-bottom: 20px"> </u-row>
			<view class="px-20 u-border-radius  u-p-10 a-center" style="background-color: white;">
				<u--form :model="info" labelPosition="left" class="px-20">
					<u-form-item label="姓名" borderBottom>
						<u--input color="#919398" readonly inputAlign="right" v-model="info.name"
							border="none"></u--input>
					</u-form-item>
				</u--form>
				<u--form labelPosition="left" class="px-20">
					<u-form-item label="年龄" borderBottom>
						<u--input color="#919398" readonly inputAlign="right" v-model="age" border="none"></u--input>
					</u-form-item>
				</u--form>
				<u--form :model="info" labelPosition="left" class="px-20">
					<u-form-item label="性别" borderBottom>
						<u--input color="#919398" readonly inputAlign="right" v-model="info.sex"
							border="none"></u--input>
					</u-form-item>
				</u--form>
				<u--form :model="info" labelPosition="left" class="px-20">
					<u-form-item label="民族" borderBottom>
						<u--input color="#919398" readonly inputAlign="right" v-model="info.nation"
							border="none"></u--input>
					</u-form-item>
				</u--form>
				<u--form labelWidth="90" :model="info" labelPosition="left" class="px-20">
					<u-form-item label="电话号码" borderBottom>
						<u--input color="#919398" readonly inputAlign="right" v-model="info.phone"
							border="none"></u--input>
					</u-form-item>
				</u--form>
				<u--form labelWidth="90" :model="info" labelPosition="left" class="px-20">
					<u-form-item label="银行卡号">
						<u-input color="#919398" readonly inputAlign="right" v-model="info.account" border="none">
							<template slot="suffix">
								<u-button @click="setcard()" text="修改" size="mini" type="primary"></u-button>
							</template>
						</u-input>
					</u-form-item>
				</u--form>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				info: {},
				age: '',
				show: false,
				putidcard: '',
				loading:false,
				closeOnClickOverlay: false,
			};
		},
		onShow() {
			this.getinfo()

		},
		methods: {
			async getinfo() {
				this.info = (await this.$api.info()).data
				console.log(this.info);
				this.calculateAge()
			},
			calculateAge() {
				const birthday = this.info.idCard.substring(6, 14);
				const year = birthday.substring(0, 4);
				const month = birthday.substring(4, 6);
				const day = birthday.substring(6, 8);
				const birthDate = new Date(`${year}-${month}-${day}`);
				const today = new Date();
				let age = today.getFullYear() - birthDate.getFullYear();
				const m = today.getMonth() - birthDate.getMonth();
				if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
					age--;
				}
				this.age = age;
				console.log("sss", this.age)
			},
			setcard() {
				this.show = true
			},
			close() {
				this.show = false
				this.putidcard=''
				// console.log('close');
			},
			async startcard() {
				this.loading=true
				console.log(this.putidcard);
				await this.$api.putinfo({
					"account": this.putidcard
				})
				this.show = false
				this.getinfo()
				this.loading=false
				this.putidcard=''
			}
		}
	}
</script>

<style scoped lang="scss">
	.test {
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
</style>