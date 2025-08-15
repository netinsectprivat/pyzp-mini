<template>
	<view>
		<view class="px-20 main">
			<view class="px-20 u-border-radius  u-p-10 a-center" style="background-color: white ">
				<u-form labelPosition="left">
					<u-form-item  label="描述" borderBottom required prop="ticketsScribe">
						<u--input v-model="name" border="none"></u--input>
					</u-form-item>
					<u-form-item label="图片" required>
						<u-upload @afterRead="afterRead" @delete="deletePic" :fileList="fileList1" name="1" multiple
							:maxCount="10"></u-upload>
					</u-form-item>
				</u-form>
			</view>
		</view>
		<view style="height: 120rpx;"></view>
		<view class="bg-white-colorf go">
			<view class="px-20">
				<u-button :disabled="name==''||fileList1.length==0" type="warning"  shape="circle" @click="toBngling()">上传</u-button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				rules: {
					ticketsScribe: [{
							required: true,
							message: '请输入故障描述',
							trigger: ['blur', 'change']
						},
						{
							min: 1,
							max: 200,
							message: '长度在1-200个字符之间',
							trigger: ['blur', 'change']
						}
					],
					
				},
				fileList1: [],
				loginFlag:false,
				name:'',
				id:'',
			};
		},
		onLoad(eee) {
			console.log("sss", eee);
			this.id=eee.data
			// this.goods = JSON.parse(eee.data)
			// this.goods.taskPicList = JSON.parse(this.goods.taskPicList)
			// console.log("sss", this.goods);
		},
		methods: {
			onSuccess(data) {
				this.picList = [];
				let files = [];
				// 通过filter（过滤数组），筛选出上传进度为100的文件
				files = this.$refs.picUp.lists.filter(val => {
					return val.progress == 100;
				})

				files.forEach((elem) => {
					this.picList.push(elem.response.data)
				})
				console.log(this.picList);
			},
			
			onRemove(index) {
				console.log('图片已被移除', index);
				this.picList.splice(index, 1); // arr.splice(i,n) 删除从i(索引值)开始之后的那个元素。返回值是删除的元素
				console.log(this.picList);
			},
			async afterRead(event) {
				console.log(event);
				// 当设置 multiple 为 true 时, file 为数组格式，否则为对象格式
				let lists = [].concat(event.file)
				console.log(this.fileList1);
				let fileListLen = this[`fileList${event.name}`].length
				console.log(fileListLen);
				lists.map((item) => {
					this[`fileList${event.name}`].push({
						...item,
						status: 'uploading',
						message: '上传中'
					})
				})
				for (let i = 0; i < lists.length; i++) {
					const result = await this.uploadFilePromise(lists[i].url)
					let item = this[`fileList${event.name}`][fileListLen]
					this[`fileList${event.name}`].splice(fileListLen, 1, Object.assign(item, {
						status: 'success',
						message: '',
						url: result
					}))
					fileListLen++
				}
			},
			uploadFilePromise(url) {
				return new Promise((resolve, reject) => {
					let a = uni.uploadFile({
						url: 'https://peiyu.peixin.online/api/oddjobmp/uploadImg', // 仅为示例，非真实的接口地址
						filePath: url,
						name: 'file',
						header: {
							token: this.$db.get("token"),
						},
						success: (res) => {
						console.log(res);
								resolve(res.data)
						}
					});
				})
			},
		async	toBngling(){
		
				var piclist=this.fileList1.map(item =>{
					return item.url
				})
				console.log(piclist);
				await this.$api.subtask(this.id,{
					 "resultText":this.name,
					    "resultPic": JSON.stringify(piclist),
				})
				uni.navigateBack({
					delta:1
				})
			},
			deletePic(event){
				this[`fileList${event.name}`].splice(event.index, 1)
			}
		}
	}
</script>

<style lang="scss">
	.main {
		margin-top: 30rpx;

	}

	.go {
		position: fixed;
		bottom: 0;
		width: 100%;
		padding-bottom: 15px;
	}
</style>