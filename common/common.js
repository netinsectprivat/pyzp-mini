//common js 
import * as db from '@/common/db.js'

function getLocation(callback) {
	uni.getLocation({
		geocode: true,
		success: res => {
			if (callback) {
				callback(res)
			}
		},
		fail: () => {
			uni.getSetting({
				success(res) {
					if (!res.authSetting["scope.userLocation"]) {
						uni.showModal({
							title: '获取位置失败',
							content: '您未开启小程序的定位权限，是否前往设置页重新开启',
							success: ops => {
								if (ops.confirm) {
									uni.switchTab({
										url: '/pages/user/user'
									})
								}
							}
						})
					}
				}
			})
		}
	})
}

function getWxUser(callback) {
	// #ifdef MP
	wx.getSetting({
		success: (response) => {
			if (response.authSetting['scope.userInfo']) {
				wx.getUserInfo({
					success: (e) => {
						if (callback) {
							callback(e.userInfo)
						}
					}
				})
			}
		}
	})
	// #endif
}

//操作成功后，的提示信息
function showSuc(msg = '操作成功', callback = function() {}) {
	setTimeout(function() {

		uni.showToast({
			title: msg,
			icon: 'success',
			duration: 1000,
			success() {
				setTimeout(function() {
					callback()
				}, 500)
			}
		})
	}, 100)
}

//操作失败的提示信息
function showErr(msg = '操作失败', callback = function() {}) {
	setTimeout(function() {
		uni.showToast({
			title: msg,
			icon: 'none',
			duration: 1500,
			success() {
				setTimeout(function() {
					callback()
				}, 1500)
			}
		})
	}, 100)
}

function checkBlank(arr, callback) {
	if (typeof(arr) == 'object') {
		arr = Object.values(arr)
	}
	let flag = arr.some((item) => {
		return item == '' || typeof(item) == 'undefined'
	})
	if (flag) {
		uni.showToast({
			title: '请将信息补充完整',
			icon: 'none'
		})
		return false
	} else {
		callback()
	}
}

function cd(ts) {
	var leftTime = ts;
	var days = parseInt(leftTime / 1000 / 60 / 60 / 24, 10); //计算剩余的天数 
	var hours = parseInt(leftTime / 1000 / 60 / 60 % 24, 10); //计算剩余的小时 
	var minutes = parseInt(leftTime / 1000 / 60 % 60, 10); //计算剩余的分钟 
	var seconds = parseInt(leftTime / 1000 % 60, 10); //计算剩余的秒数 
	return hours + '时' + minutes + '分' + seconds + '秒'
}

function checkTime(i) { //将0-9的数字前面加上0，例1变为01 
	if (i < 10) {
		i = "0" + i;
	}
	return i;
}


export {
	showSuc,
	showErr,
	checkBlank,
	getWxUser,
	getLocation,
	cd
}