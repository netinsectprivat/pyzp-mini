import request from '@/utils/request.js'

// 密码登录
export const _login = (data) => {
  return request({
    url: '/app/login',
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'isToken': false,
    },
    params: data,
  });
}

// 发送验证码
export const _send_code = (data) => {
  return request({
    url: '/app/sendCode',
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'isToken': false,
    },
    params: data,
  });
}

// 验证码登录
export const _loginWithCode = (data) => {
  return request({
    url: '/app/loginWithCode',
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'isToken': false,
    },
    params: data,
  });
}

// 发送登录验证码
export const sendLoginCode = (data) => {
  return request({
    url: '/app/sendLoginCode',
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'isToken': false,
    },
    params: data,
  });
}

// 提交注册
export const _register = (data) => {
  return request({
    url: '/app/register',
    method: 'POST',
    headers: {
      'isToken': false,
    },
    data: data,
  });
}

// 忘记密码
export const _forget = (data) => {
  return request({
    url: '/app/forget',
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'isToken': false,
    },
    params: data,
  });
}

// 工资条
export const _wage = () => {
  return request({
    url: '/app/wage',
    method: 'POST',
  });
}

// 打卡项目
export const _clock_project = () => {
  return request({
    url: '/app/getClockProject',
    method: 'POST',
  });
}

// 打卡项目
export const _add_clock = (data) => {
  return request({
    url: '/app/addClock',
    method: 'POST',
    data: data
  });
}