// import { getToken } from '@/utils/auth'
import * as common from '@/common/common.js' //引入common
import * as db from '@/common/db.js'
import errorCode from '@/utils/errorCode'
import { toast, showConfirm, tansParams } from '@/utils/common'

let timeout = 10000
const baseUrl = 'https://zhaopin.peiyu.group/prod-api'
// const baseUrl = 'http://127.0.0.1:6019'

const request = config => {
  // 是否需要设置 token
  const isToken = (config.headers || {}).isToken === false
  config.header = config.header || {}
  var token = db.get('token');
  if (token && !isToken) {
    config.header['Authorization'] = 'Bearer ' + token
  }
  // get请求映射params参数
  if (config.params) {
    let url = config.url + '?' + tansParams(config.params)
    url = url.slice(0, -1)
    config.url = url
  }
  return new Promise((resolve, reject) => {
    uni.request({
        method: config.method || 'get',
        timeout: config.timeout ||  timeout,
        url: config.baseUrl || baseUrl + config.url,
        data: config.data,
        header: config.header,
        dataType: 'json'
      }).then(res => {
        const code = res.data.code || 200
        const msg = res.data.msg || errorCode[code] || errorCode['default']
        if (code === 401) {
          showConfirm('登录状态已过期，您可以继续留在该页面，或者重新登录?').then(res => {
            if (res.confirm) {
				uni.reLaunch({
					url: '/pages/login/login'
				});
            }
          })
          reject('无效的会话，或者会话已过期，请重新登录。')
        } else if (code === 200) {
          resolve(res.data);
        } else {
		  toast(msg)
		  reject(res.data)
        }
      })
      .catch(error => {
        let { message } = error
        if (message === 'Network Error') {
          message = '后端接口连接异常'
        } else if (message.includes('timeout')) {
          message = '系统接口请求超时'
        } else if (message.includes('Request failed with status code')) {
          message = '系统接口' + message.substr(message.length - 3) + '异常'
        }
        toast(message)
        reject(error)
      })
  })
}

export default request
