import request from '@/common/request.js'
// 发送登录验证码
export const sendLoginCode = (data)=>{
	return request.post('/acc/sendLoginCode',data)
}
//登录
export const login = (data)=>{
	return request.post('/acc/login',data)
}
// 发送注册验证码
export const sendRegCode = (data)=>{
	return request.post('/acc/sendRegCode',data)
}
// 发送提交注册
export const register = (data)=>{
	return request.post('/acc/register',data)
}
//查询可签约服务商列表
export const myfws = ()=>{
	return request.get('/sign/canSignList')
}
//查询返回签约文档
export const createFile = (data)=>{
	return request.post('/sign/createFile',data)
}
// 返回签约合同
export const getSignFlow = (data,taxId)=>{
	return request.post(`/sign/getSignFlow/${taxId}`,data)
}
// 返回签约合同链接
export const getUrl = (data,signFlow)=>{
	return request.post(`/sign/getUrl/${signFlow}`,data)
}
// 查询用户信息
export const info = ()=>{
	return request.get('/info')
}
// 查询签约列表
export const list = (data)=>{
	return request.post('/sign/list',data)
}
// 解约
export const signdel = (taxId)=>{
	return request.delete(`/sign/del/${taxId}`)
}
// 更新用户信息
export const putinfo = (data)=>{
	return request.put('/info',data)
}
// 字典值获取
export const indexMsg = ()=>{
	return request.get('/getDict/indexMsg')
}
// 字典值获取
export const indexPic = ()=>{
	return request.get('/getDict/indexPic')
}
// 任务广场查询
export const tasklist = (data)=>{
	return request.post('/task/list',data)
}
// 领取任务
export const recTask = (taskId)=>{
	return request.get(`/ojTask/recTask/${taskId}`)
}
// 任务广场查询
export const mylist = (data)=>{
	return request.post('/ojTask/list',data)
}
// 我的任务查询根据ID
export const 我的任务查询根据ID = (id)=>{
	return request.get(`/ojTask/list/${id}`)
}
// 上传任务结果
export const subtask = (taskId,data)=>{
	return request.post(`/ojTask/overTask/${taskId}`,data)
}
// 总收益查询
export const total = ()=>{
	return request.get('/ojOrder/total')
}
// 收益查询
export const maolist = (data)=>{
	return request.post('/ojOrder/list',data)
}
// 根据ID查服务商基本信息
export const 根据ID查服务商基本信息 = (taxId)=>{
	return request.get(`/sign/${taxId}`)
}
// // 用户管理
// export const userLogin = (data)=>{
// 	return request.post('/user/login',data)
// }

// export const getUserPhone = (data)=>{
// 	return request.post('/user/getPhone',data)
// }

// export const userChangePasswd = (data)=>{
// 	return request.put('/user/changePasswd',data)
// }

// export const userChangeBind = (data)=>{
// 	return request.post('/user/changeBind',data)
// }

// export const userListUser = (data)=>{
// 	return request.post('/user/listUser',data)
// }

// // 设备类
// export const addDevice = (data)=>{
// 	return request.post('/device/addDevice',data)
// }
// export const listDevice = (data)=>{
// 	return request.post('/device/listDevice',data)
// }
// export const listDeviceById = (data)=>{
// 	return request.post('/device/'+data,null)
// }
// export const updateDeviceById = (id,data)=>{
// 	return request.put('/device/'+id,data)
// }
// export const delDeviceById = (data)=>{
// 	return request.delete('/device/'+data,null)
// }
// export const queryQRCode = (data)=>{
// 	return request.get('/device/queryQRCode/'+data,null)
// }
// export const bindQRCode = (data)=>{
// 	return request.post('/device/bindQRCode',data)
// }
// export const unBindQRCode = (data)=>{
// 	return request.post('/device/unBindQRCode',data)
// }
// // 工序管理
// export const addProcedure = (data)=>{
// 	return request.post('/procedure/addProcedure',data)
// }
// export const listProcedure = (data)=>{
// 	return request.post('/procedure/listProcedure',data)
// }
// export const listProcedureDict = (data)=>{
// 	return request.post('/procedure/listProcedureDict',data)
// }
// export const listProcedureById = (data)=>{
// 	return request.post('/procedure/'+data,null)
// }
// export const updateProcedureById = (id,data)=>{
// 	return request.put('/procedure/'+id,data)
// }
// export const delProcedureById = (data)=>{
// 	return request.delete('/procedure/'+data,null)
// }
// // 检查项管理
// export const addInspection = (data)=>{
// 	return request.post('/inspection/addInspection',data)
// }
// export const listInspectionByProcedureId = (id,data)=>{
// 	return request.post('/inspection/listInspection/'+id,data)
// }
// export const listInspectionById = (data)=>{
// 	return request.post('/inspection/'+data,null)
// }
// export const updateInspectionById = (id,data)=>{
// 	return request.put('/inspection/'+id,data)
// }
// export const delInspectionById = (data)=>{
// 	return request.delete('/inspection/'+data,null)
// }

// // 项目管理
// export const addProject = (data)=>{
// 	return request.post('/project/addProject',data)
// }
// export const listProject = (data)=>{
// 	return request.post('/project/listProject',data)
// }
// export const listRemindProject = (data)=>{
// 	return request.post('/project/listRemindProject',data)
// }
// export const listProjectByDeviceId = (id,data)=>{
// 	return request.post('/project/listProject/'+id,data)
// }
// export const listProjectById = (data)=>{
// 	return request.post('/project/'+data,null)
// }
// export const updateProjectById = (id,data)=>{
// 	return request.put('/project/'+id,data)
// }
// export const delProjectById = (data)=>{
// 	return request.delete('/project/'+data,null)
// }

// // 记录管理
// export const addRecord = (data)=>{
// 	return request.post('/record/addRecord',data)
// }
// export const listRecord = (data)=>{
// 	return request.post('/record/listRecord',data)
// }
// export const listRecordWithUser = (data,id)=>{
// 	return request.post('/record/listRecordUser/'+id,data)
// }
// export const listRecordByProjectId = (id,data)=>{
// 	return request.post('/record/listRecord/'+id,data)
// }
// export const listRecordById = (data)=>{
// 	return request.post('/record/'+data,null)
// }
// export const updateRecordById = (id,data)=>{
// 	return request.put('/record/'+id,data)
// }
// export const delRecordById = (data)=>{
// 	return request.delete('/record/'+data,null)
// }

// // 记录审核管理
// export const addCheck = (data)=>{
// 	return request.post('/check/addCheck',data)
// }
// export const listCheck = (data)=>{
// 	return request.post('/check/listCheck',data)
// }
// export const listCheckByRecordId = (id,data)=>{
// 	return request.post('/check/listCheck/'+id,data)
// }
// export const listCheckById = (data)=>{
// 	return request.post('/check/'+data,null)
// }
// export const updateCheckById = (id,data)=>{
// 	return request.put('/check/'+id,data)
// }
// export const delCheckById = (data)=>{
// 	return request.delete('/check/'+data,null)
// }

// // 报修管理
// export const addTickets = (data)=>{
// 	return request.post('/tickets/addTickets',data)
// }

// export const listTickets = (data)=>{
// 	return request.post('/tickets/listTickets',data)
// }
// export const listTicketsById = (data)=>{
// 	return request.post('/tickets/'+data,null)
// }
// export const updateTicketsById = (id,data)=>{
// 	return request.put('/tickets/'+id,data)
// }
// export const delTicketsById = (data)=>{
// 	return request.delete('/tickets/'+data,null)
// }

// export const addFeedback = (data)=>{
// 	return request.post('/feedback/addFeedback',data)
// }


// export const addMtTickets = (data)=>{
// 	return request.post('/mtTickets/addTickets',data)
// }
// export const listMtTickets = (data)=>{
// 	return request.post('/mtTickets/listTickets',data)
// }
// export const listMtTicketsById = (data)=>{
// 	return request.post('/mtTickets/'+data,null)
// }
// export const updateMtTicketsById = (id,data)=>{
// 	return request.put('/mtTickets/'+id,data)
// }
// export const delMtTicketsById = (data)=>{
// 	return request.delete('/mtTickets/'+data,null)
// }
// export const listMtTicketsByProjectId = (id,data)=>{
// 	return request.post('/mtTickets/listTickets/'+id,data)
// }