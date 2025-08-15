import * as common from '@/common/common.js' //引入common
import * as db from '@/common/db.js'
import {login}  from '@/common/api.js'
export default function request(api,method,data){
	
	// let url = 'https://equip.hanliangroup.com:8000/testapi/wxmp'
	let url = 'https://peiyu.peixin.online/api/oddjobmp'
	// let url = 'http://192.168.1.108:8006/api/oddjobmp'
	let header = {
		'Content-Type': 'application/json'
	};
	
	// if(!api.includes('login')){
	var token = db.get('token');
	if (token) {
		// header.Authorization= 'Bearer '+token
		header.token= token
	}
	// }
	
	return new Promise((resolve,reject)=>{
		uni.request({
			url: url + api,
			method: method || 'GET',
			data: data || {},
			header: header,
			success: res=>{
				console.log(res);
				if(res.data.code == 401){
					console.log("未登录");
					common.showErr(res.data.msg)
					uni.reLaunch({
						url: '/pages/login/login'
					});
					resolve(res);
				}
				else if(res.data.code == 200){
					// common.showSuc(res.data.message)
					resolve(res.data);
				
				}else{
					common.showErr(res.data.msg)
					reject(res.data);
				}
			},
			fail: (err)=>{
				reject('系统错误');
			}
		})
	})
}

['options', 'get', 'post', 'put', 'head', 'delete', 'trace', 'connect'].forEach((method) => {
  request[method] = (api, data, opt) => request(api, method, data)
});
